const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
  symbol: {
    type: String,
    required: [true, 'Please add a stock symbol'],
    unique: true,
    trim: true,
    uppercase: true
  },
  name: {
    type: String,
    required: [true, 'Please add a company name']
  },
  currentPrice: {
    type: Number,
    required: [true, 'Please add the current price'],
    default: 0.0
  },
  category: {
    type: String,
    enum: ['NSE', 'BSE', 'BOTH'],
    default: 'NSE'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Stock', stockSchema);
