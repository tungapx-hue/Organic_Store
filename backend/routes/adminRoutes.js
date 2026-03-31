const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Sửa 'getDashboardStats' thành 'getDashboardData'
router.get('/stats', adminController.getDashboardData); 

router.get('/employees', adminController.getEmployees);
router.get('/coupons', adminController.getCoupons); // Đừng quên thêm route này nếu cần

module.exports = router;