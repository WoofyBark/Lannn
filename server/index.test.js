import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { once } from 'node:events';

process.env.DATABASE_PATH = ':memory:';
process.env.ALLOWED_ORIGINS = 'https://woofybark.github.io';

const { app, db } = await import('./index.js');
const server = app.listen(0, '127.0.0.1');
await once(server, 'listening');
const address = server.address();
const api = `http://127.0.0.1:${address.port}/api`;
const hash = code => crypto.createHash('sha256').update(code.toUpperCase()).digest('hex');
const postCode = code => fetch(`${api}/redeem/validate`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ code }),
});

after(async () => {
  await new Promise(resolve => server.close(resolve));
  db.close();
});

test('health endpoint checks the database and responds', async () => {
  const response = await fetch(`${api}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
});

test('CORS preflight accepts only configured origins', async () => {
  const allowed = await fetch(`${api}/redeem/validate`, {
    method: 'OPTIONS',
    headers: { Origin: 'https://woofybark.github.io', 'Access-Control-Request-Method': 'POST' },
  });
  assert.equal(allowed.status, 204);
  assert.equal(allowed.headers.get('access-control-allow-origin'), 'https://woofybark.github.io');

  const denied = await fetch(`${api}/redeem/validate`, {
    method: 'OPTIONS',
    headers: { Origin: 'https://untrusted.example', 'Access-Control-Request-Method': 'POST' },
  });
  assert.equal(denied.status, 403);
});

test('redemption validator rejects malformed group formats', async () => {
  const response = await postCode('TOO-SHORT');
  assert.equal(response.status, 400);
  assert.equal((await response.json()).status, 'invalid');
});

test('active code is validated but not consumed by validation endpoint', async () => {
  const code = 'ABCDE-12345-XYZ89';
  db.prepare('INSERT INTO redemptions(code_hash, status) VALUES (?, ?)').run(hash(code), 'active');

  const first = await postCode(code);
  assert.equal(first.status, 200);
  assert.equal((await first.json()).status, 'valid');

  const second = await postCode(code);
  assert.equal(second.status, 200);
  assert.equal((await second.json()).status, 'valid');
  assert.equal(db.prepare('SELECT status FROM redemptions WHERE code_hash = ?').get(hash(code)).status, 'active');
});

test('expired and unknown codes do not validate', async () => {
  const code = 'EXPRD-12345-ABCDE';
  db.prepare('INSERT INTO redemptions(code_hash, status) VALUES (?, ?)').run(hash(code), 'expired');
  const expired = await postCode(code);
  assert.equal(expired.status, 410);
  const unknown = await postCode('UNKNW-12345-ABCDE');
  assert.equal(unknown.status, 404);
});
