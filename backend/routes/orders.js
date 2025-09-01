const express = require('express');
const router = express.Router();
const orderCtrl = require('../controllers/orderController');
const { ensureAuth, ensureRole } = require('../middleware/authMiddleware');

router.post('/', ensureAuth, orderCtrl.createOrder);

// admin can list all orders
router.get('/', ensureAuth, ensureRole('admin'), orderCtrl.listOrders);

module.exports = router;