// =========================================================================
// CHAPTER 50 — HOMEPAGE UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getHeaderLayoutBlueprint, 
  getHeroSectionBlueprint, 
  getCategoriesStripBlueprint, 
  getShoppingSectionsBlueprint, 
  getFooterLayoutBlueprint 
} = require('../controllers/homepageUiController');

router.get('/header-layout', getHeaderLayoutBlueprint);
router.get('/hero-section', getHeroSectionBlueprint);
router.get('/categories-strip', getCategoriesStripBlueprint);
router.get('/shopping-sections', getShoppingSectionsBlueprint);
router.get('/footer-layout', getFooterLayoutBlueprint);

module.exports = router;
