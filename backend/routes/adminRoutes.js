const express = require('express');
const router = express.Router();
const { authAdmin, registerAdmin, getDashboardStats } = require('../controllers/adminController');
const { protectAdmin } = require('../middlewares/authMiddleware');

router.post('/login', authAdmin);
router.post('/register', registerAdmin);
router.get('/stats', protectAdmin, getDashboardStats);

module.exports = router;
