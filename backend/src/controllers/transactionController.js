const Transaction = require('../models/Transaction');
const Stock = require('../models/Stock');
const Portfolio = require('../models/Portfolio');

// @desc    Get user transactions
// @route   GET /api/transactions
// @access  Private
exports.getTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).populate('stock').sort('-createdAt');
    res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a transaction (Buy/Sell)
// @route   POST /api/transactions
// @access  Private
exports.createTransaction = async (req, res, next) => {
  try {
    const { stockId, type, quantity, price } = req.body;

    const stock = await Stock.findById(stockId);
    if (!stock) return res.status(404).json({ success: false, error: 'Stock not found' });

    let portfolioItem = await Portfolio.findOne({ user: req.user.id, stock: stockId });

    if (type === 'SELL') {
      if (!portfolioItem || portfolioItem.quantity < quantity) {
        return res.status(400).json({ success: false, error: 'Not enough quantity to sell' });
      }
      
      // Reduce quantity in portfolio
      portfolioItem.quantity -= quantity;
      if (portfolioItem.quantity === 0) {
        await portfolioItem.deleteOne();
      } else {
        await portfolioItem.save();
      }
    } else if (type === 'BUY') {
      if (portfolioItem) {
        const totalOld = portfolioItem.quantity * portfolioItem.avgBuyPrice;
        const totalNew = quantity * price;
        const newQty = portfolioItem.quantity + Number(quantity);
        portfolioItem.avgBuyPrice = (totalOld + totalNew) / newQty;
        portfolioItem.quantity = newQty;
        await portfolioItem.save();
      } else {
        await Portfolio.create({
          user: req.user.id,
          stock: stockId,
          quantity,
          avgBuyPrice: price
        });
      }
    } else {
      return res.status(400).json({ success: false, error: 'Invalid transaction type' });
    }

    const transaction = await Transaction.create({
      user: req.user.id,
      stock: stockId,
      type,
      quantity,
      price,
      totalAmount: quantity * price
    });

    res.status(201).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    next(error);
  }
};
