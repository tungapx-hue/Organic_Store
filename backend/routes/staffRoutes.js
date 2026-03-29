const express = require('express');
const router = express.Router();
const staffController = require('../controllers/staffController');

// POS
router.post('/pos/checkout', staffController.createPosOrder);

// Orders
router.patch('/orders/:id/status', staffController.updateOrderStatus);

// Inventory
router.patch('/products/:id/stock', staffController.updateStock);

// Customers
router.get('/customers/search', staffController.getCustomerByPhone);

// Personal
router.get('/shifts/:employee_id', staffController.getMyShifts);

module.exports = router;