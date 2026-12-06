import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { products, faqs, paymentMethods } from './data.js';
import './style.css';

const routes = {
  '/': 'HollowSpace',
  '/boosts': 'Server boosts',
  '/accounts': 'User Nitro',
  '/payments': 'Payment methods',
  '/redeem': 'Redeem a code',
  '/support': 'Support',
  '/faq': 'Frequently asked questions',
  '/reviews': 'Reviews',
  '/login': 'Sign in',
  '/register': 'Create account',
  '/dashboard': 'Dashboard',
  '/terms': 'Terms of service',
  '/privacy': 'Privacy policy',
};

function App() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const configuredApi = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '');
  const apiBase = configuredApi || null;
  const routeFromLocation = () => {
    const pathname = location.pathname;
    return pathname.startsWith(base) ? (pathname.slice(base.length) || '/') : pathname;
  };
  const [path, setPath] = useState(routeFromLocation);
  const [parts, setParts] = useState(['', '', '']);
  const [message, setMessage] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const inputs = useRef([]);
  const submittedCode = useRef('');

  useEffect(() => {
    const onPopState = () => { setPath(routeFromLocation()); setMenuOpen(false); };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [base]);

  function navigate(next) {
    const destination = base + (next === '/' ? '/' : next);
    if (location.pathname !== destination) history.pushState({}, '', destination);
    setPath(next);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function link(next, label, className) {
    return <a className={className} href={base + (next === '/' ? '/' : next)}
      onClick={event => { event.preventDefault(); navigate(next); }}>{label}</a>;
  }

  function action(next, label) {
    return <button type="button" className="primary" onClick={() => navigate(next)}>{label}</button>;
  }

  async function validateCode(value) {
    if (!apiBase) {
      setMessage('Code validation is not connected on this deployment. Please contact the service operator.');
      return;
    }
    if (busy || submittedCode.current === value) return;
    submittedCode.current = value;
    setBusy(true);
    setMessage('Checking code…');
    try {
      const response = await fetch(`${apiBase}/redeem/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: value }),
      });
      const payload = await response.json().catch(() => ({}));
      setMessage(payload.message || (response.ok ? 'Code checked.' : 'Unable to validate this code.'));
    } catch {
      submittedCode.current = '';
      setMessage('Redemption service could not be reached. Try again later.');
    } finally {
      setBusy(false);
    }
  }

  function updateCodeGroup(index, raw) {
    const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    const updated = parts.map((part, i) => i === index ? clean : part);
    setParts(updated);
    setMessage('');
    submittedCode.current = '';
    if (clean.length === 5 && index < 2) inputs.current[index + 1]?.focus();
    if (updated.every(group => group.length === 5)) validateCode(updated.join('-'));
  }

  function ProductCard({ product }) {
    return <article className="card">
      <div className="product-mark" aria-hidden="true"><span>HS</span><b>{product.badge}</b></div>
      <div className="inside">
        <small>{product.category.toUpperCase()} · {product.term || 'Listed'}</small>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="price">
          <strong>£{product.price.toFixed(2)}</strong>
          <button type="button" disabled title="Checkout has not been implemented">Checkout unavailable</button>
        </div>
      </div>
    </article>;
  }

  const heading = routes[path] || 'Page not found';
  const listed = path === '/boosts' ? products.filter(p => p.category === 'Boosts') : products.filter(p => p.category === 'Accounts');

  return <>
    <header>
      <div className="nav wrap">
        {link('/', <><img src={`${base}/hollowspace-logo.svg`} alt="" />HollowSpace</>, 'logo')}
        <nav aria-label="Main navigation" className={menuOpen ? 'show' : ''}>
          {link('/accounts', 'User Nitro')}
          {link('/boosts', 'Server boosts')}
          {link('/payments', 'Payments')}
          {link('/redeem', 'Redeem')}
          {link('/support', 'Support')}
        </nav>
        <div className="right">
          {link('/support', 'Contact')}
          {action('/boosts', 'Explore plans')}
          <button type="button" className="hamb" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? '×' : '☰'}</button>
        </div>
      </div>
    </header>

    <main>
      {path === '/' ? <>
        <section className="hero wrap">
          <label>HOLLOWSPACE / DISCORD SERVICES</label>
          <h1>Discord services.<br/><em>Without the noise.</em></h1>
          <p>A straightforward catalogue with published prices.<br/>Checkout and fulfillment are not enabled yet.</p>
          <div className="actions">{action('/boosts', 'Browse listings')}<button className="secondary" type="button" onClick={() => navigate('/redeem')}>I have a code →</button></div>
          <div className="visual" aria-hidden="true"><div className="sphere"/><div className="ring r1"/><div className="ring r2"/><aside>Catalogue <span>Published</span></aside><aside className="aside2">Checkout · Not connected</aside></div>
          <div className="trust"><span>LISTED PRICES</span><span>CHECKOUT NOT LIVE</span><span>SUPPORT INFORMATION</span></div>
        </section>
        <section className="wrap section">
          <label>THE CATALOGUE</label><h2>Find a <em>listing.</em></h2>
          <div className="grid">{products.slice(0, 3).map(product => <ProductCard key={product.id} product={product}/>)}</div>
          <div className="actions">{action('/accounts', 'User Nitro plans')}{action('/boosts', 'Server boosts')}</div>
        </section>
        <section className="wrap section payment-section">
          <label>PAYMENT METHODS</label><h2>Options planned for <em>checkout.</em></h2>
          <div className="payment-grid">{paymentMethods.map(method => <article className="payment-card" key={method.name}><h3>{method.name}</h3><p>{method.detail}</p></article>)}</div>
          <p className="fineprint">These methods are listed as intended options; no payment processor is connected.</p>
        </section>
        <section className="how"><div className="wrap">
          <label>STATUS</label><h2>What is available <em>today?</em></h2>
          <div className="steps">{[['01','Browse listings','Catalogue and pricing information are visible.'],['02','Checkout setup','Orders and payment processing are not yet available.'],['03','Fulfillment setup','Automated delivery and account claims are not implemented.']].map(step=><article key={step[0]}><small>{step[0]}</small><h3>{step[1]}</h3><p>{step[2]}</p></article>)}</div>
        </div></section>
        <section className="wrap section"><label>GOOD TO KNOW</label><h2>Quick <em>answers.</em></h2>{faqs.map(faq=><details key={faq[0]}><summary>{faq[0]} <span aria-hidden="true">＋</span></summary><p>{faq[1]}</p></details>)}{link('/faq','All FAQs →')}</section>
      </> : path === '/boosts' || path === '/accounts' ? <section className="wrap section page">
        <label>CATALOGUE / {path.slice(1).toUpperCase()}</label><h1>{heading}</h1>
        <p>Listings and prices are informational. Checkout, payment and delivery are not currently connected.</p>
        <div className="grid">{listed.map(product => <ProductCard key={product.id} product={product}/>)}</div>
      </section> : path === '/redeem' ? <section className="wrap formpage">
        <label>CODE VALIDATION</label><h1>Redeem a <em>code.</em></h1>
        <p>Enter all three five-character groups. This endpoint can only validate availability; it cannot claim or fulfill a code.</p>
        <div className="code-groups" aria-label="Redemption code">{parts.map((part, i)=><React.Fragment key={i}>{i > 0 && <span className="code-dash" aria-hidden="true">—</span>}<input ref={el => inputs.current[i] = el} aria-label={`Code group ${i+1}`} autoComplete="off" autoCapitalize="characters" maxLength={5} value={part} onChange={e => updateCodeGroup(i, e.target.value)} placeholder="XXXXX" /></React.Fragment>)}</div>
        <p className="code-hint">15 letters or numbers · Validation only</p>{message && <p className="notice" role="status" aria-live="polite">{busy ? 'Validating…' : message}</p>}
      </section> : path === '/payments' ? <section className="wrap section page"><label>PAYMENT OPTIONS</label><h1>Payment <em>methods.</em></h1><p>Planned methods, not active payment rails.</p><div className="payment-grid">{paymentMethods.map(method=><article className="payment-card" key={method.name}><h3>{method.name}</h3><p>{method.detail}</p></article>)}</div></section>
      : path === '/faq' ? <section className="wrap formpage"><h1>{heading}</h1>{faqs.map(faq=><details key={faq[0]}><summary>{faq[0]} <span aria-hidden="true">＋</span></summary><p>{faq[1]}</p></details>)}</section>
      : path === '/support' ? <section className="wrap formpage"><h1>{heading}</h1><p>There is no support-ticket backend or configured support mailbox in this repository yet. Please use the service's official contact channel, if one has been provided to you.</p></section>
      : path === '/reviews' ? <section className="wrap formpage"><h1>{heading}</h1><p>Reviews are not collected or verified here. No testimonials are displayed.</p></section>
      : path === '/login' || path === '/register' || path === '/dashboard' ? <section className="wrap formpage"><h1>{heading}</h1><p>Authentication and customer accounts are not implemented. This page is intentionally unavailable rather than presenting a fake sign-in flow.</p>{link('/support','Contact information')}</section>
      : path === '/terms' || path === '/privacy' ? <section className="wrap formpage"><label>LEGAL INFORMATION</label><h1>{heading}</h1><p>This policy has not been published. Do not rely on this placeholder as contractual terms or a privacy notice. The operator must provide reviewed, accurate information before taking orders or collecting customer data.</p></section>
      : <section className="wrap formpage"><h1>Page not found</h1><p>This route does not exist.</p>{link('/','Return home')}</section>}
    </main>
    <footer><div className="wrap foot">
      <div>{link('/', <><img src={`${base}/hollowspace-logo.svg`} alt="" />HollowSpace</>, 'logo')}<p>Clear listings. Honest status.</p></div>
      <div>{[['User Nitro','/accounts'],['Server boosts','/boosts'],['Payments','/payments'],['Redeem','/redeem'],['Support','/support'],['FAQ','/faq'],['Terms','/terms'],['Privacy','/privacy']].map(([label, route])=>link(route,label))}</div>
      <small>© 2026 HollowSpace · Independent service, not affiliated with Discord Inc.</small>
    </div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
