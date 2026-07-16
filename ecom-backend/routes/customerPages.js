// =========================================================================
// CHAPTER 42 — CUSTOMER PAGES ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getAuthFlowLayout, 
  getProfileDashboardLayout, 
  getOrdersManagementLayout, 
  getWishlistMatrixLayout 
} = require('../controllers/customerPagesController');

router.get('/auth-flow', getAuthFlowLayout);
router.get('/profile-dashboard', getProfileDashboardLayout);
router.get('/orders-management', getOrdersManagementLayout);
router.get('/wishlist-matrix', getWishlistMatrixLayout);

module.exports = router;
