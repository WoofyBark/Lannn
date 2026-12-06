import test from 'node:test';
import assert from 'node:assert/strict';
import { products, paymentMethods, faqs } from './data.js';

test('catalogue IDs are unique and every listing has approved copy and valid pricing', () => {
  assert.equal(new Set(products.map(p => p.id)).size, products.length);
  for (const p of products) {
    assert.ok(p.name && p.description, 'missing copy for ' + p.id);
    assert.ok(Number.isFinite(p.price) && p.price > 0, 'invalid price for ' + p.id);
    assert.ok(Number.isInteger(p.stock) && p.stock >= 0, 'invalid stock for ' + p.id);
    assert.ok(['Accounts', 'Boosts'].includes(p.category), 'unknown category for ' + p.id);
  }
});

test('Nitro catalogue uses the approved names, descriptions and prices', () => {
  const nitro = products.filter(p => p.category === 'Accounts');
  assert.deepEqual(nitro.map(p => p.name), ['User Nitro · 1 Month', 'User Nitro · 3 Months', 'User Nitro · 12 Months']);
  assert.deepEqual(nitro.map(p => p.description), ['One month of Discord Nitro.', 'Three months of Discord Nitro.', 'Twelve months of Discord Nitro.']);
  assert.deepEqual(nitro.map(p => p.price), [5, 15, 60]);
  assert.deepEqual(nitro.map(p => p.term), ['1 Month', '3 Months', '12 Months']);
});

test('boost catalogue offers 1, 3, 12 quantities for 1- and 3-month terms at £1 per boost per month', () => {
  const boosts = products.filter(p => p.category === 'Boosts');
  assert.equal(boosts.length, 6);
  for (const quantity of [1, 3, 12]) {
    for (const months of [1, 3]) {
      const item = boosts.find(p => p.id === 'boost-' + quantity + '-' + months);
      assert.ok(item, 'missing ' + quantity + ' boosts / ' + months + ' months');
      assert.equal(item.price, quantity * months);
      assert.equal(item.term, months + (months === 1 ? ' Month' : ' Months'));
    }
  }
});

test('payment methods and six approved FAQs are present', () => {
  assert.deepEqual(paymentMethods.map(p => p.name), ['Cryptocurrency', 'Bank Transfer', 'PayPal', 'Discord Nitro Gift']);
  assert.deepEqual(faqs.map(faq => faq[0]), [
    'What’s available on HollowSpace?',
    'How much does User Nitro cost?',
    'How much do Server Boosts cost?',
    'Which payment methods will you support?',
    'Can I redeem a code?',
    'How can I contact support?'
  ]);
});
