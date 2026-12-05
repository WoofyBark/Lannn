export const products=[
{id:'nitro-1',name:'User Nitro · 1 month',category:'Accounts',price:5,description:'One month of user Nitro. Stack purchases to cover additional months.',stock:24,badge:'Monthly',term:'1 month'},
{id:'nitro-3',name:'User Nitro · 3 months',category:'Accounts',price:15,description:'Three months of user Nitro, stacked as consecutive months.',stock:12,badge:'3 months',term:'3 months'},
{id:'nitro-12',name:'User Nitro · 12 months',category:'Accounts',price:60,description:'A full year of user Nitro, stacked month by month.',stock:5,badge:'Annual',term:'12 months'},
...['1','3','12'].flatMap(q=>[1,3].map(months=>({id:'boost-'+q+'-'+months,name:q+' server boost'+(q==='1'?'':'s')+' · '+months+' month'+(months===1?'':'s'),category:'Boosts',price:Number(q),description:'£1 per boost. '+q+' boost'+(q==='1'?'':'s')+' for '+months+' month'+(months===1?'':'s')+'. Maximum two boosts on any one server.',stock:99,badge:months+' month'+(months===1?'':'s'),term:months+' months'})))
];
export const paymentMethods=[
{name:'Cryptocurrency',detail:'Crypto payment options and supported networks are shown at checkout.'},
{name:'Bank transfer',detail:'Transfer instructions and your payment reference are provided with the order.'},
{name:'PayPal',detail:'PayPal checkout, subject to provider availability and eligibility.'},
{name:'Discord Nitro Gift',detail:'Gift-based payment using Discord Nitro gift links.'}
];
export const faqs=[
['What can I buy?','One-month user Nitro, stackable for longer periods, and server boosts for one or three months.'],
['How is user Nitro priced?','£5 per month. Multiple months can be stacked together.'],
['How are server boosts priced?','£1 per boost. Choose 1, 3 or 12 boosts and a one- or three-month term. A server may receive no more than two boosts from this service.'],
['What payment methods are offered?','Cryptocurrency, bank transfer, PayPal and Discord Nitro Gift. Checkout shows the current availability and instructions.'],
['Can I redeem a code?','Yes. Enter your purchased code on the redeem page. Codes are single-use.'],
['Need help?','Send a support request with your order reference.']
];