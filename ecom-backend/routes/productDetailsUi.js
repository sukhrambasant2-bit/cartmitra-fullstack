// =========================================================================
// CHAPTER 52 — PRODUCT DETAILS PAGE UI ROUTING MATRIX (FRESH ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getMediaGalleryBlueprint, 
  getCoreInfoBlueprint, 
  getOptionsGridBlueprint, 
  getActionBoxBlueprint, 
  getExtendedDetailsBlueprint 
} = require('../controllers/productDetailsUiController');

router.get('/media-gallery', getMediaGalleryBlueprint);
router.get('/core-info', getCoreInfoBlueprint);
router.get('/options-grid', getOptionsGridBlueprint);
router.get('/action-box', getActionBoxBlueprint);
router.get('/extended-details', getExtendedDetailsBlueprint);

module.exports = router;
