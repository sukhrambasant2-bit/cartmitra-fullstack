// =========================================================================
// CHAPTER 57 — ORDER TRACKING UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getTimelineViewBlueprint, 
  getDeliveryDetailsBlueprint, 
  getActionLinksBlueprint 
} = require('../controllers/orderTrackingUiController');

router.get('/timeline-view', getTimelineViewBlueprint);
router.get('/delivery-details', getDeliveryDetailsBlueprint);
router.get('/action-links', getActionLinksBlueprint);

module.exports = router;
