// =========================================================================
// CHAPTER 34 — SHIPPING SYSTEM ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { calculateShipping, dispatchShipment } = require('../controllers/shippingController');

router.post('/calculate', calculateShipping);
router.post('/dispatch', dispatchShipment);

module.exports = router;
