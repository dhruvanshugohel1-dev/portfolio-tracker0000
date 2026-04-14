const Portfolio = require('../models/Portfolio');
const Stock = require('../models/Stock');

// @desc    Get user portfolio
// @route   GET /api/portfolio
// @access  Private
exports.getPortfolio = async (req, res, next) => {
  try {
    const portfolio = await Portfolio.find({ user: req.user.id }).populate('stock');
    
    // Calculate total investment and current value
    let totalInvestment = 0;
    let currentValue = 0;

    portfolio.forEach(item => {
      totalInvestment += (item.quantity * item.avgBuyPrice);
      if (item.stock && item.stock.currentPrice) {
        currentValue += (item.quantity * item.stock.currentPrice);
      }
    });

    res.status(200).json({
      success: true,
      data: portfolio,
      summary: {
        totalInvestment,
        currentValue,
        profitLoss: currentValue - totalInvestment
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add or update portfolio item
// @route   POST /api/portfolio
// @access  Private
exports.addPortfolioItem = async (req, res, next) => {
  try {
    const { stockId, quantity, buyPrice } = req.body;

    const stock = await Stock.findById(stockId);
    if (!stock) return res.status(404).json({ success: false, error: 'Stock not found' });

    let portfolioItem = await Portfolio.findOne({ user: req.user.id, stock: stockId });

    if (portfolioItem) {
      // Calculate new moving average
      const totalCostOld = portfolioItem.quantity * portfolioItem.avgBuyPrice;
      const totalCostNew = quantity * buyPrice;
      const newQuantity = portfolioItem.quantity + Number(quantity);
      const newAvgPrice = (totalCostOld + totalCostNew) / newQuantity;

      portfolioItem.quantity = newQuantity;
      portfolioItem.avgBuyPrice = newAvgPrice;
      await portfolioItem.save();
    } else {
      portfolioItem = await Portfolio.create({
        user: req.user.id,
        stock: stockId,
        quantity,
        avgBuyPrice: buyPrice
      });
    }

    res.status(200).json({ success: true, data: portfolioItem });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete portfolio item
// @route   DELETE /api/portfolio/:id
// @access  Private
exports.deletePortfolioItem = async (req, res, next) => {
  try {
    const portfolioItem = await Portfolio.findById(req.params.id);

    if (!portfolioItem) {
      return res.status(404).json({ success: false, error: 'Portfolio item not found' });
    }

    // Make sure user owns portfolio item
    if (portfolioItem.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Not authorized' });
    }

    await portfolioItem.deleteOne();

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
