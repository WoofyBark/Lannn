import test from 'node:test';
import assert from 'node:assert/strict';
import { products, paymentMethods, faqs } from './data.js';

test('catalogue IDs are unique and every listing is purchasable data', () => {
  assert.equal(new Set(products.map(p => p.id)).size, products.length);
  for (const p of products) {
    assert.ok(p.name && p.description, `missing copy for ${p.id}`);
    assert.ok(Number.isFinite(p.price) && p.price > 0, `invalid price for ${p.id}`);
    assert.ok(Number.isInteger(p.stock) && p.stock >= 0, `invalid stock for ${p.id}`);
    assert.ok(['Accounts', 'Boosts'].includes(p.category), `unknown category for ${p.id}`);
  }
});

test('Nitro monthly price and stackable terms remain consistent', () => {
  const nitro = products.filter(p => p.category === 'Accounts');
  assert.deepEqual(nitro.map(p => p.price), [5, 15, 60]);
  assert.deepEqual(nitro.map(p => p.term), ['1 month', '3 months', '12 months']);
});

test('boost catalogue offers 1, 3, 12 quantities for 1- and 3-month terms at £1 per boost', () => {
  const boosts = products.filter(p => p.category === 'Boosts');
  assert.equal(boosts.length, 6);
  for (const quantity of [1, 3, 12]) {
    for (const months of [1, 3]) {
      const item = boosts.find(p => p.id === `boost-${quantity}-${months}`);
      assert.ok(item, `missing ${quantity} boosts / ${months} months`);
      assert.equal(item.price, quantity);
      assert.equal(item.term, `${months} months`);
    }
  }
});

test('payment methods and FAQs are present', () => {
  assert.deepEqual(paymentMethods.map(p => p.name), ['Cryptocurrency', 'Bank transfer', 'PayPal', 'Discord Nitro Gift']);
  assert.ok(faqs.length >= 5);
});
