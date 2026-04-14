const express = require('express');
const { getPortfolio, addPortfolioItem, deletePortfolioItem } = require('../controllers/portfolioController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

// All routes require protection
router.use(protect);

router.route('/')
  .get(getPortfolio)
  .post(addPortfolioItem);

router.route('/:id')
  .delete(deletePortfolioItem);

module.exports = router;
