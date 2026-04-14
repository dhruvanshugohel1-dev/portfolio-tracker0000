const mongoose = require('mongoose');
const Stock = require('./src/models/Stock');

mongoose.connect('mongodb://127.0.0.1:27017/portfolio-tracker').then(async () => {
  await Stock.deleteMany({});
  await Stock.insertMany([
    {symbol: 'RELIANCE', name: 'Reliance Industries', currentPrice: 2800, category: 'NSE'},
    {symbol: 'TCS', name: 'Tata Consultancy Services', currentPrice: 3800, category: 'NSE'},
    {symbol: 'HDFCBANK', name: 'HDFC Bank', currentPrice: 1500, category: 'NSE'}
  ]);
  console.log('Seeded');
  process.exit(0);
});
