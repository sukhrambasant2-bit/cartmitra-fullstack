const express = require('express');
const router = express.Router();
const { createCoupon, applyCoupon } = require('../controllers/couponController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// 1. Create Coupon Route (Strict Admin Protection)
router.post('/create', protect, adminOnly, createCoupon);

// 2. Apply Coupon Route (Logged In User Verification)
router.post('/apply', protect, applyCoupon);

module.exports = router;
