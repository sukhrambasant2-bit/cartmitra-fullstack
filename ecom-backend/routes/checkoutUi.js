// =========================================================================
// CHAPTER 54 — CHECKOUT UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getAuthCheckBlueprint, 
  getAddressHubBlueprint, 
  getDeliverySlotsBlueprint, 
  getPaymentMethodsBlueprint, 
  getFinalReviewBlueprint 
} = require('../controllers/checkoutUiController');

router.get('/auth-check', getAuthCheckBlueprint);
router.get('/address-hub', getAddressHubBlueprint);
router.get('/delivery-slots', getDeliverySlotsBlueprint);
router.get('/payment-methods', getPaymentMethodsBlueprint);
router.get('/final-review', getFinalReviewBlueprint);

module.exports = router;
