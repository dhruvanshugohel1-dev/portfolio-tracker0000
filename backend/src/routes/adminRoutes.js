const express = require('express');
const { getAnalytics, getUsers, deleteUser, createUser } = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.get('/analytics', getAnalytics);
router.get('/users', getUsers);
router.post('/users', createUser);
router.delete('/users/:id', deleteUser);

module.exports = router;
