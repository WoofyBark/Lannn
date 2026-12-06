import test from 'node:test';
import assert from 'node:assert/strict';
import { products, paymentMethods, faqs } from './data.js';

test('catalogue IDs are unique and every listing has valid copy and pricing', () => {
  assert.equal(new Set(products.map(p => p.id)).size, products.length);
  for (const p of products) {
    assert.ok(p.name && p.description, 'missing copy for ' + p.id);
    assert.ok(Number.isFinite(p.price) && p.price > 0, 'invalid price for ' + p.id);
    assert.ok(Number.isInteger(p.stock) && p.stock >= 0, 'invalid stock for ' + p.id);
    assert.ok(['Accounts', 'Boosts'].includes(p.category), 'unknown category for ' + p.id);
  }
});

test('Basic and Premium Nitro plans have the requested terms and prices', () => {
  const nitro = products.filter(p => p.category === 'Accounts');
  assert.equal(nitro.length, 6);
  const expected = [
    ['Basic', '1 Month', 2], ['Basic', '3 Months', 10], ['Basic', '12 Months', 30],
    ['Premium', '1 Month', 6], ['Premium', '3 Months', 20], ['Premium', '12 Months', 60]
  ];
  assert.deepEqual(nitro.map(p => [p.tier, p.term, p.price]), expected);
});

test('boost plans offer 4, 8, 12 and 24 boosts for one or three months at £1 per boost per month', () => {
  const boosts = products.filter(p => p.category === 'Boosts');
  assert.equal(boosts.length, 8);
  for (const quantity of [4, 8, 12, 24]) {
    for (const months of [1, 3]) {
      const item = boosts.find(p => p.id === 'boost-' + quantity + '-' + months);
      assert.ok(item, 'missing ' + quantity + ' boosts / ' + months + ' months');
      assert.equal(item.quantity, quantity);
      assert.equal(item.price, quantity * months);
      assert.equal(item.term, months + (months === 1 ? ' Month' : ' Months'));
    }
  }
});

test('payment methods and six FAQs are present with the revised pricing', () => {
  assert.deepEqual(paymentMethods.map(p => p.name), ['Cryptocurrency', 'Bank Transfer', 'PayPal', 'Discord Nitro Gift']);
  assert.deepEqual(faqs.map(faq => faq[0]), [
    'What’s available on HollowSpace?',
    'How much does User Nitro cost?',
    'How much do Server Boosts cost?',
    'Which payment methods will you support?',
    'Can I redeem a code?',
    'How can I contact support?'
  ]);
  assert.match(faqs[1][1], /Basic Nitro: 1 Month £2; 3 Months £10; 12 Months £30/);
  assert.match(faqs[1][1], /Premium Nitro: 1 Month £6; 3 Months £20; 12 Months £60/);
  assert.match(faqs[2][1], /4, 8, 12 or 24 boosts/);
});
