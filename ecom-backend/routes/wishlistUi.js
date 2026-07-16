// =========================================================================
// CHAPTER 58 — WISHLIST UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getWishlistProductsList, 
  getWishlistActionTriggers 
} = require('../controllers/wishlistUiController');

router.get('/products-list', getWishlistProductsList);
router.get('/action-triggers', getWishlistActionTriggers);

module.exports = router;
