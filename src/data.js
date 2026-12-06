export const products = [
  { id: 'nitro-basic-1', name: 'User Nitro · Basic · 1 Month', category: 'Accounts', tier: 'Basic', price: 2, description: 'One month of basic Discord Nitro.', stock: 24, badge: 'Basic', term: '1 Month' },
  { id: 'nitro-basic-3', name: 'User Nitro · Basic · 3 Months', category: 'Accounts', tier: 'Basic', price: 10, description: 'Three months of basic Discord Nitro.', stock: 12, badge: 'Basic', term: '3 Months' },
  { id: 'nitro-basic-12', name: 'User Nitro · Basic · 12 Months', category: 'Accounts', tier: 'Basic', price: 30, description: 'Twelve months of basic Discord Nitro.', stock: 5, badge: 'Basic', term: '12 Months' },
  { id: 'nitro-premium-1', name: 'User Nitro · Premium · 1 Month', category: 'Accounts', tier: 'Premium', price: 6, description: 'One month of premium Discord Nitro.', stock: 24, badge: 'Premium', term: '1 Month' },
  { id: 'nitro-premium-3', name: 'User Nitro · Premium · 3 Months', category: 'Accounts', tier: 'Premium', price: 20, description: 'Three months of premium Discord Nitro.', stock: 12, badge: 'Premium', term: '3 Months' },
  { id: 'nitro-premium-12', name: 'User Nitro · Premium · 12 Months', category: 'Accounts', tier: 'Premium', price: 60, description: 'Twelve months of premium Discord Nitro.', stock: 5, badge: 'Premium', term: '12 Months' },
  { id: 'boost-4-1', name: '4 Server Boosts · 1 Month', category: 'Boosts', price: 4, description: '£1 per boost.', stock: 99, badge: '1 Month', term: '1 Month', quantity: 4 },
  { id: 'boost-4-3', name: '4 Server Boosts · 3 Months', category: 'Boosts', price: 12, description: '£1 per boost.', stock: 99, badge: '3 Months', term: '3 Months', quantity: 4 },
  { id: 'boost-8-1', name: '8 Server Boosts · 1 Month', category: 'Boosts', price: 8, description: '£1 per boost.', stock: 99, badge: '1 Month', term: '1 Month', quantity: 8 },
  { id: 'boost-8-3', name: '8 Server Boosts · 3 Months', category: 'Boosts', price: 24, description: '£1 per boost.', stock: 99, badge: '3 Months', term: '3 Months', quantity: 8 },
  { id: 'boost-12-1', name: '12 Server Boosts · 1 Month', category: 'Boosts', price: 12, description: '£1 per boost.', stock: 99, badge: '1 Month', term: '1 Month', quantity: 12 },
  { id: 'boost-12-3', name: '12 Server Boosts · 3 Months', category: 'Boosts', price: 36, description: '£1 per boost.', stock: 99, badge: '3 Months', term: '3 Months', quantity: 12 },
  { id: 'boost-24-1', name: '24 Server Boosts · 1 Month', category: 'Boosts', price: 24, description: '£1 per boost.', stock: 99, badge: '1 Month', term: '1 Month', quantity: 24 },
  { id: 'boost-24-3', name: '24 Server Boosts · 3 Months', category: 'Boosts', price: 72, description: '£1 per boost.', stock: 99, badge: '3 Months', term: '3 Months', quantity: 24 }
];

export const paymentMethods = [
  { name: 'Cryptocurrency', detail: 'Cryptocurrency payments are planned. Wallet and payment verification aren’t configured yet.' },
  { name: 'Bank Transfer', detail: 'Bank transfers are planned. Payment details and order verification aren’t available yet.' },
  { name: 'PayPal', detail: 'PayPal is planned. Checkout integration isn’t configured yet.' },
  { name: 'Discord Nitro Gift', detail: 'Nitro Gift payments are planned. Gift verification and delivery aren’t available yet.' }
];

export const faqs = [
  ['What’s available on HollowSpace?', 'You can browse our Basic and Premium User Nitro plans and Server Boost listings. Ordering and delivery aren’t available yet.'],
  ['How much does User Nitro cost?', 'Basic Nitro: 1 Month £2; 3 Months £10; 12 Months £30. Premium Nitro: 1 Month £6; 3 Months £20; 12 Months £60. These are catalogue prices, not currently purchasable offers.'],
  ['How much do Server Boosts cost?', 'Server Boosts cost £1 per boost. Choose 4, 8, 12 or 24 boosts for either one or three months. Ordering and delivery aren’t available yet.'],
  ['Which payment methods will you support?', 'We’re planning to support Cryptocurrency, Bank Transfer, PayPal and Discord Nitro Gift. None of these payment methods is connected to checkout yet.'],
  ['Can I redeem a code?', 'Code validation isn’t currently available. The redemption system is not connected to a complete claiming or delivery process.'],
  ['How can I contact support?', 'Our support system isn’t configured yet. Please use an official contact channel if one has been provided.']
];
