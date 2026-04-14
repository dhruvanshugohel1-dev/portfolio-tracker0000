const Stock = require('../models/Stock');

// @desc    Get all stocks
// @route   GET /api/stocks
// @access  Public (or Private if you prefer)
exports.getStocks = async (req, res, next) => {
  try {
    const stocks = await Stock.find();
    res.status(200).json({ success: true, count: stocks.length, data: stocks });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single stock
// @route   GET /api/stocks/:id
// @access  Public or Private
exports.getStock = async (req, res, next) => {
  try {
    const stock = await Stock.findById(req.params.id);
    if (!stock) return res.status(404).json({ success: false, error: 'Stock not found' });
    res.status(200).json({ success: true, data: stock });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a stock
// @route   POST /api/stocks
// @access  Private/Admin
exports.createStock = async (req, res, next) => {
  try {
    const stock = await Stock.create(req.body);
    res.status(201).json({ success: true, data: stock });
  } catch (error) {
    next(error);
  }
};

// @desc    Update stock
// @route   PUT /api/stocks/:id
// @access  Private/Admin
exports.updateStock = async (req, res, next) => {
  try {
    const stock = await Stock.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!stock) return res.status(404).json({ success: false, error: 'Stock not found' });
    res.status(200).json({ success: true, data: stock });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete stock
// @route   DELETE /api/stocks/:id
// @access  Private/Admin
exports.deleteStock = async (req, res, next) => {
  try {
    const stock = await Stock.findById(req.params.id);
    if (!stock) return res.status(404).json({ success: false, error: 'Stock not found' });
    await stock.deleteOne();
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
