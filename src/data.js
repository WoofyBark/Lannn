export const products = [
  { id: 'nitro-1', name: 'User Nitro · 1 month', category: 'Accounts', price: 5, description: 'One month of user Nitro. The listing describes a proposed offer; ordering is not enabled.', stock: 24, badge: 'Monthly', term: '1 month' },
  { id: 'nitro-3', name: 'User Nitro · 3 months', category: 'Accounts', price: 15, description: 'Three months priced at the listed monthly rate. Ordering is not enabled.', stock: 12, badge: '3 months', term: '3 months' },
  { id: 'nitro-12', name: 'User Nitro · 12 months', category: 'Accounts', price: 60, description: 'Twelve months priced at the listed monthly rate. Ordering is not enabled.', stock: 5, badge: 'Annual', term: '12 months' },
  ...['1', '3', '12'].flatMap(quantity => [1, 3].map(months => ({
    id: 'boost-' + quantity + '-' + months,
    name: quantity + ' server boost' + (quantity === '1' ? '' : 's') + ' · ' + months + ' month' + (months === 1 ? '' : 's'),
    category: 'Boosts',
    price: Number(quantity),
    description: 'Listed at £1 per boost for ' + months + ' month' + (months === 1 ? '' : 's') + '. Availability and fulfillment have not been connected.',
    stock: 99,
    badge: months + ' month' + (months === 1 ? '' : 's'),
    term: months + ' months'
  })))
];

export const paymentMethods = [
  { name: 'Cryptocurrency', detail: 'Intended payment option. No wallet, network selection or payment verification is integrated.' },
  { name: 'Bank transfer', detail: 'Intended payment option. No bank details, reconciliation or order matching is integrated.' },
  { name: 'PayPal', detail: 'Intended payment option. No PayPal checkout or webhook integration is configured.' },
  { name: 'Discord Nitro Gift', detail: 'Intended gift-based option. No gift validation or fulfillment integration is configured.' }
];

export const faqs = [
  ['What is listed?', 'The catalogue currently shows proposed user Nitro and server boost pricing. Ordering and delivery are not enabled.'],
  ['How is user Nitro priced?', 'The displayed catalogue prices are £5 for one month, £15 for three months and £60 for twelve months. These are listings, not an active purchasable offer.'],
  ['How are server boosts priced?', 'The catalogue displays £1 per boost and one- or three-month terms. The service has not implemented order validation or fulfillment.'],
  ['What payment methods are available?', 'Cryptocurrency, bank transfer, PayPal and Discord Nitro Gift are planned options. None is connected to checkout yet.'],
  ['Can I redeem a code?', 'The API prototype can check a stored code status when configured. It does not authenticate a customer or perform a redemption/claim transaction.'],
  ['How do I contact support?', 'A support-ticket backend and contact mailbox have not been configured in this repository.']
];
