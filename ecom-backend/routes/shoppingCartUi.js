// =========================================================================
// CHAPTER 53 — SHOPPING CART UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getCartHeaderBlueprint, 
  getCartItemsBlueprint, 
  getPriceSummaryBlueprint, 
  getCheckoutActionsBlueprint 
} = require('../controllers/shoppingCartUiController');

router.get('/cart-header', getCartHeaderBlueprint);
router.get('/cart-items', getCartItemsBlueprint);
router.get('/price-summary', getPriceSummaryBlueprint);
router.get('/checkout-actions', getCheckoutActionsBlueprint);

module.exports = router;
