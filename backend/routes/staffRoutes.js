const express = require('express');
const router = express.Router();
const staffController = require('../controllers/staffController');

router.post('/pos-order', staffController.createPosOrder);
router.patch('/update-status/:id', staffController.updateOrderStatus); 

module.exports = router;