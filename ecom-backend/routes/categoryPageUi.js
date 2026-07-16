// =========================================================================
// CHAPTER 51 — CATEGORY PAGE UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getTopSectionBlueprint, 
  getFiltersConfigBlueprint, 
  getSortOptionsBlueprint, 
  getProductsFeedBlueprint 
} = require('../controllers/categoryPageUiController');

router.get('/top-section', getTopSectionBlueprint);
router.get('/filters-config', getFiltersConfigBlueprint);
router.get('/sort-options', getSortOptionsBlueprint);
router.get('/products-feed', getProductsFeedBlueprint);

module.exports = router;
