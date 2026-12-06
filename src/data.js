export const products = [
  { id: 'nitro-1', name: 'User Nitro · 1 Month', category: 'Accounts', price: 5, description: 'One month of Discord Nitro.', stock: 24, badge: '1 Month', term: '1 Month' },
  { id: 'nitro-3', name: 'User Nitro · 3 Months', category: 'Accounts', price: 15, description: 'Three months of Discord Nitro.', stock: 12, badge: '3 Months', term: '3 Months' },
  { id: 'nitro-12', name: 'User Nitro · 12 Months', category: 'Accounts', price: 60, description: 'Twelve months of Discord Nitro.', stock: 5, badge: '12 Months', term: '12 Months' },
  ...['1', '3', '12'].flatMap(quantity => [1, 3].map(months => ({
    id: 'boost-' + quantity + '-' + months,
    name: quantity + ' Server Boost' + (quantity === '1' ? '' : 's') + ' · ' + months + ' Month' + (months === 1 ? '' : 's'),
    category: 'Boosts',
    price: Number(quantity) * months,
    description: '£1 per boost, per month.',
    stock: 99,
    badge: months + (months === 1 ? ' Month' : ' Months'),
    term: months + (months === 1 ? ' Month' : ' Months')
  })))
];

export const paymentMethods = [
  { name: 'Cryptocurrency', detail: 'Cryptocurrency payments are planned. Wallet and payment verification aren’t configured yet.' },
  { name: 'Bank Transfer', detail: 'Bank transfers are planned. Payment details and order verification aren’t available yet.' },
  { name: 'PayPal', detail: 'PayPal is planned. Checkout integration isn’t configured yet.' },
  { name: 'Discord Nitro Gift', detail: 'Nitro Gift payments are planned. Gift verification and delivery aren’t available yet.' }
];

export const faqs = [
  ['What’s available on HollowSpace?', 'You can browse our User Nitro and Server Boost listings and view their prices. Ordering and delivery aren’t available yet.'],
  ['How much does User Nitro cost?', 'Our listed prices are: 1 Month: £5; 3 Months: £15; 12 Months: £60. These are catalogue prices, not currently purchasable offers.'],
  ['How much do Server Boosts cost?', 'Server Boosts are listed at £1 per boost, per month. We currently display one-, three- and twelve-boost plans for one or three months. Ordering and delivery aren’t available yet.'],
  ['Which payment methods will you support?', 'We’re planning to support Cryptocurrency, Bank Transfer, PayPal and Discord Nitro Gift. None of these payment methods is connected to checkout yet.'],
  ['Can I redeem a code?', 'Code validation isn’t currently available. The redemption system is not connected to a complete claiming or delivery process.'],
  ['How can I contact support?', 'Our support system isn’t configured yet. Please use an official contact channel if one has been provided.']
];
