// =========================================================================
// CHAPTER 46 — WEBSITE MANAGEMENT ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getHomepageLayoutConfig, 
  getCategoriesCrudLayout, 
  getBrandsCrudLayout, 
  getCouponsConfigAndReports 
} = require('../controllers/websiteMgmtController');

router.get('/homepage-layout', getHomepageLayoutConfig);
router.get('/categories-crud', getCategoriesCrudLayout);
router.get('/brands-crud', getBrandsCrudLayout);
router.get('/coupons-config', getCouponsConfigAndReports);

module.exports = router;
