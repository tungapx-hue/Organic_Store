const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.get('/stats', adminController.getDashboardStats);
router.get('/employees', adminController.getEmployees);
// Thêm các route khác cho Coupon, User...

module.exports = router;