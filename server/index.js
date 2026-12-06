import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import Database from 'better-sqlite3';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const app = express();
const port = Number.parseInt(process.env.PORT || '3001', 10);
const databasePath = process.env.DATABASE_PATH || './data/store.db';
const allowedOrigins = new Set(
  (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean)
);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a valid TCP port.');
}

if (databasePath !== ':memory:') {
  fs.mkdirSync(path.dirname(path.resolve(databasePath)), { recursive: true });
}

const db = new Database(databasePath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.exec(`
  CREATE TABLE IF NOT EXISTS redemptions (
    code_hash TEXT PRIMARY KEY,
    status TEXT NOT NULL CHECK (status IN ('active', 'redeemed', 'expired')),
    expires_at TEXT,
    redeemed_at TEXT,
    account_id TEXT
  );
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price REAL NOT NULL CHECK (price >= 0),
    description TEXT NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
    active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1))
  );
`);

app.disable('x-powered-by');
app.use(helmet());
app.use(express.json({ limit: '12kb', strict: true }));

// CORS is opt-in. Set ALLOWED_ORIGINS to exact trusted origins, comma-separated.
app.use((req, res, next) => {
  const origin = req.get('origin');
  if (!origin) return next();
  if (!allowedOrigins.has(origin)) {
    return res.status(403).json({ error: 'Origin not allowed.' });
  }
  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  return next();
});

app.use('/api/', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 50,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
}));

const redemptionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { status: 'limited', message: 'Too many validation attempts. Try again later.' },
});

const normalizeCode = value => String(value ?? '').trim().toUpperCase();
const hashCode = value => crypto.createHash('sha256').update(value, 'utf8').digest('hex');

app.get('/api/health', (req, res) => {
  try {
    db.prepare('SELECT 1').get();
    res.json({ ok: true });
  } catch {
    res.status(503).json({ ok: false, error: 'Database unavailable.' });
  }
});

app.get('/api/products', (req, res) => {
  const products = db.prepare(
    'SELECT id, name, category, price, description, stock FROM products WHERE active = 1 AND stock > 0 ORDER BY category, name'
  ).all();
  res.setHeader('Cache-Control', 'no-store');
  res.json(products);
});

app.post('/api/redeem/validate', redemptionLimiter, (req, res) => {
  const code = normalizeCode(req.body?.code);
  if (!/^[A-Z0-9]{5}(?:-[A-Z0-9]{5}){2}$/.test(code)) {
    return res.status(400).json({ status: 'invalid', message: 'Enter a code in three groups of five characters.' });
  }

  const redemption = db.prepare(
    'SELECT status, expires_at FROM redemptions WHERE code_hash = ?'
  ).get(hashCode(code));

  if (!redemption) {
    return res.status(404).json({ status: 'unavailable', message: 'Code unavailable or not eligible.' });
  }
  if (redemption.status === 'redeemed') {
    return res.status(409).json({ status: 'redeemed', message: 'Code unavailable or not eligible.' });
  }

  const expiry = redemption.expires_at ? Date.parse(redemption.expires_at) : null;
  if (redemption.status === 'expired' || (expiry !== null && Number.isFinite(expiry) && expiry < Date.now())) {
    return res.status(410).json({ status: 'expired', message: 'Code unavailable or not eligible.' });
  }

  // Validation only. This endpoint deliberately does not mark a code redeemed or claim it.
  return res.json({ status: 'valid', message: 'Code appears eligible. Claiming and fulfillment are not implemented.' });
});

app.use((req, res) => res.status(404).json({ error: 'Not found.' }));
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Malformed JSON.' });
  }
  return res.status(500).json({ error: 'Internal server error.' });
});

const isDirectExecution = process.argv[1]
  && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

function startServer(listenPort = port) {
  return app.listen(listenPort, () => {
    console.log(`HollowSpace API listening on port ${listenPort}`);
  });
}

if (isDirectExecution) {
  const server = startServer();
  const shutdown = () => server.close(() => {
    db.close();
    process.exit(0);
  });
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

export { app, db, startServer };
