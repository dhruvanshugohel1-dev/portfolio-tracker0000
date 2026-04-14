const express = require('express');
const { getStocks, getStock, createStock, updateStock, deleteStock } = require('../controllers/stockController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, getStocks)
  .post(protect, authorize('admin'), createStock);

router.route('/:id')
  .get(protect, getStock)
  .put(protect, authorize('admin'), updateStock)
  .delete(protect, authorize('admin'), deleteStock);

module.exports = router;
