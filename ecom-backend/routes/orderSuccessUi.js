// =========================================================================
// CHAPTER 55 — ORDER SUCCESS UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = report = express.Router();
const { 
  getConfirmationHeroBlueprint, 
  getSummaryDetailsBlueprint, 
  getNavigationActionsBlueprint 
} = require('../controllers/orderSuccessUiController');

router.get('/confirmation-hero', getConfirmationHeroBlueprint);
router.get('/summary-details', getSummaryDetailsBlueprint);
router.get('/navigation-actions', getNavigationActionsBlueprint);

module.exports = router;
