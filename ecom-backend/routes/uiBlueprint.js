// =========================================================================
// CHAPTER 41 — UI/UX BLUEPRINT ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { getHomepageLayout, getCategoryLayout, getProductDetailsLayout } = require('../controllers/uiBlueprintController');

router.get('/homepage', getHomepageLayout);
router.get('/category', getCategoryLayout);
router.get('/product-details', getProductDetailsLayout);

module.exports = router;
