import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { products, faqs, paymentMethods } from './data.js';
import './style.css';

function ProductCard({ product }) {
  return <article className="card">
    <div className="product-mark" aria-hidden="true"><span>HS</span><b>{product.badge}</b></div>
    <div className="inside">
      <small>{product.category === 'Boosts' ? 'SERVER BOOSTS' : 'USER NITRO'} · {product.term}</small>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      {product.category === 'Boosts' && <p className="fineprint">Availability and delivery aren’t currently confirmed.</p>}
      <div className="price"><strong>£{product.price.toFixed(2)}</strong><button type="button" disabled title="Checkout is not yet available">Checkout Unavailable</button></div>
    </div>
  </article>;
}

const routes = {
  '/': 'HollowSpace',
  '/boosts': 'Server Boosts',
  '/accounts': 'User Nitro',
  '/payments': 'Payment Methods',
  '/redeem': 'Redeem a Code',
  '/support': 'Need Help?',
  '/faq': 'Frequently Asked Questions',
  '/reviews': 'What People Say',
  '/login': 'Sign In',
  '/register': 'Create Account',
  '/dashboard': 'Dashboard',
  '/terms': 'Terms of Service',
  '/privacy': 'Privacy Policy',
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
      setMessage('Code validation isn’t available right now. Please contact the service operator.');
      return;
    }
    if (busy || submittedCode.current === value) return;
    submittedCode.current = value;
    setBusy(true);
    setMessage('Checking Code…');
    try {
      const response = await fetch(apiBase + '/redeem/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: value }),
      });
      const payload = await response.json().catch(() => ({}));
      setMessage(payload.message || (response.ok ? 'Code Checked.' : 'We couldn’t validate your code.'));
    } catch {
      submittedCode.current = '';
      setMessage('The redemption service is unavailable. Please try again later.');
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

  const heading = routes[path] || 'Page Not Found';
  const listed = path === '/boosts' ? products.filter(p => p.category === 'Boosts') : products.filter(p => p.category === 'Accounts');

  return <>
    <header>
      <div className="nav wrap">
        {link('/', <><img src={base + '/hollowspace-logo.svg'} alt="" />HollowSpace</>, 'logo')}
        <nav aria-label="Main Navigation" className={menuOpen ? 'show' : ''}>
          {link('/accounts', 'User Nitro')}
          {link('/boosts', 'Server Boosts')}
          {link('/payments', 'Payments')}
          {link('/redeem', 'Redeem')}
          {link('/support', 'Support')}
        </nav>
        <div className="right">
          {link('/support', 'Contact')}
          {action('/boosts', 'View Plans')}
          <button type="button" className="hamb" aria-label={menuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? '×' : '☰'}</button>
        </div>
      </div>
    </header>

    <main>
      {path === '/' ? <>
        <section className="hero wrap">
          <label>HOLLOWSPACE / DISCORD SERVICES</label>
          <h1>Discord services.<br/><em>Made simple.</em></h1>
          <p>Straightforward listings, clear prices, no unnecessary fuss.<br/>Browse our catalogue and explore available plans.</p>
          <div className="actions">{action('/boosts', 'Browse Listings')}<button className="secondary" type="button" onClick={() => navigate('/redeem')}>Have a Code?</button></div>
          <div className="visual" aria-hidden="true"><div className="sphere"/><div className="ring r1"/><div className="ring r2"/><aside>Catalogue <span>Live</span></aside><aside className="aside2">Checkout Unavailable</aside></div>
          <div className="trust"><span>PRICES LISTED</span><span>CHECKOUT COMING SOON</span><span>SUPPORT INFORMATION</span></div>
        </section>
        <section className="wrap section">
          <label>OUR CATALOGUE</label><h2>Find what <em>you need.</em></h2>
          <div className="grid">{products.slice(0, 3).map(product => <ProductCard key={product.id} product={product}/>)}</div>
          <div className="actions">{action('/accounts', 'User Nitro')}{action('/boosts', 'Server Boosts')}</div>
        </section>
        <section className="wrap section payment-section">
          <label>PAYMENT OPTIONS</label><h2>Flexible payment <em>options.</em></h2>
          <p>We’re planning to support several payment methods. Checkout isn’t available yet.</p>
          <div className="payment-grid">{paymentMethods.map(method => <article className="payment-card" key={method.name}><h3>{method.name}</h3><p>{method.detail}</p></article>)}</div>
        </section>
        <section className="how"><div className="wrap">
          <label>SERVICE STATUS</label><h2>What’s <em>available?</em></h2>
          <div className="steps">{[['01','Browse the Catalogue','Explore listings and view prices.'],['02','Checkout','Orders and payments aren’t available yet.'],['03','Delivery','Automated delivery is still in development.']].map(step=><article key={step[0]}><small>{step[0]}</small><h3>{step[1]}</h3><p>{step[2]}</p></article>)}</div>
        </div></section>
        <section className="wrap section"><label>NEED TO KNOW?</label><h2>Frequently asked <em>questions.</em></h2>{faqs.map(faq=><details key={faq[0]}><summary>{faq[0]} <span aria-hidden="true">＋</span></summary><p>{faq[1]}</p></details>)}{link('/faq','View All FAQs')}</section>
      </> : path === '/boosts' || path === '/accounts' ? <section className="wrap section page">
        <label>{path === '/boosts' ? 'CATALOGUE / SERVER BOOSTS' : 'CATALOGUE / USER NITRO'}</label><h1>{heading}</h1>
        <p>{path === '/boosts' ? 'Explore our server boost plans and pricing. Ordering and delivery aren’t available yet.' : 'Explore our Nitro plans and pricing. Ordering and delivery aren’t available yet.'}</p>
        <div className="grid">{listed.map(product => <ProductCard key={product.id} product={product}/>)}</div>
        {path === '/boosts' && <p className="fineprint">£1 per boost, per month. Availability and delivery aren’t currently confirmed.</p>}
      </section> : path === '/redeem' ? <section className="wrap formpage">
        <label>CODE REDEMPTION</label><h1>Redeem a <em>Code.</em></h1>
        <p>Enter your 15-character code below. Code validation isn’t currently available.</p>
        <div className="code-groups" aria-label="Redemption Code">{parts.map((part, i)=><React.Fragment key={i}>{i > 0 && <span className="code-dash" aria-hidden="true">—</span>}<input ref={el => inputs.current[i] = el} aria-label={'Code Group ' + (i+1)} autoComplete="off" autoCapitalize="characters" maxLength={5} value={part} onChange={e => updateCodeGroup(i, e.target.value)} placeholder="XXXXX" /></React.Fragment>)}</div>
        <p className="code-hint">15 characters · Letters and numbers</p>{message && <p className="notice" role="status" aria-live="polite">{busy ? 'Validating…' : message}</p>}
      </section> : path === '/payments' ? <section className="wrap section page"><label>PAYMENT OPTIONS</label><h1>Payment Methods</h1><p>These are the payment methods we’re planning to support. None are available for checkout yet.</p><div className="payment-grid">{paymentMethods.map(method=><article className="payment-card" key={method.name}><h3>{method.name}</h3><p>{method.detail}</p></article>)}</div></section>
      : path === '/faq' ? <section className="wrap formpage"><label>FREQUENTLY ASKED QUESTIONS</label><h1>{heading}</h1>{faqs.map(faq=><details key={faq[0]}><summary>{faq[0]} <span aria-hidden="true">＋</span></summary><p>{faq[1]}</p></details>)}</section>
      : path === '/support' ? <section className="wrap formpage"><label>SUPPORT</label><h1>Need Help?</h1><p>Our support system isn’t available yet.</p><p>Please use an official contact channel if one has been provided.</p></section>
      : path === '/reviews' ? <section className="wrap formpage"><label>CUSTOMER REVIEWS</label><h1>What People Say</h1><p>Customer reviews aren’t available yet.</p></section>
      : path === '/login' || path === '/register' || path === '/dashboard' ? <section className="wrap formpage"><h1>{heading}</h1><p>Accounts aren’t available yet.</p><p>Sign-in and registration aren’t currently supported.</p>{link('/support','Contact Information')}</section>
      : path === '/terms' || path === '/privacy' ? <section className="wrap formpage"><label>LEGAL INFORMATION</label><h1>{heading}</h1><p>Our terms of service and privacy policy haven’t been published yet. Please check back later.</p></section>
      : <section className="wrap formpage"><h1>Page Not Found</h1><p>Sorry, we couldn’t find that page.</p>{link('/','Return Home')}</section>}
    </main>
    <footer><div className="wrap foot">
      <div>{link('/', <><img src={base + '/hollowspace-logo.svg'} alt="" />HollowSpace</>, 'logo')}<p>Discord services. Made simple.</p></div>
      <div>{[['User Nitro','/accounts'],['Server Boosts','/boosts'],['Payments','/payments'],['Redeem','/redeem'],['Support','/support'],['FAQ','/faq'],['Terms of Service','/terms'],['Privacy Policy','/privacy']].map(([label, route])=>link(route,label))}</div>
      <small>© 2026 HollowSpace. Independent service, not affiliated with Discord Inc.</small>
    </div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
