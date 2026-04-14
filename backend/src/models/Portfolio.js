const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  stock: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Stock',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  avgBuyPrice: {
    type: Number,
    required: true,
    default: 0.0
  }
}, {
  timestamps: true
});

// Prevent duplicate stock entries per user (they should just update quantity/avgBuyPrice)
portfolioSchema.index({ user: 1, stock: 1 }, { unique: true });

module.exports = mongoose.model('Portfolio', portfolioSchema);
