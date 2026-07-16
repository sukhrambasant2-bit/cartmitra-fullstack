// =========================================================================
// CHAPTER 44 — SELLER PANEL ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getSellerDashboard, 
  getSellerProductsConfig, 
  getOrdersAndInventory, 
  getPayoutsAndProfile 
} = require('../controllers/sellerPanelController');

router.get('/dashboard', getSellerDashboard);
router.get('/products-config', getSellerProductsConfig);
router.get('/orders-inventory', getOrdersAndInventory);
router.get('/payouts-profile', getPayoutsAndProfile);

module.exports = router;
