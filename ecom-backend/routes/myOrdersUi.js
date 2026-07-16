// =========================================================================
// CHAPTER 56 — MY ORDERS UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getStatusTabsBlueprint, 
  getOrderCardBlueprint, 
  getActionAnchorsBlueprint 
} = require('../controllers/myOrdersUiController');

router.get('/status-tabs', getStatusTabsBlueprint);
router.get('/order-card', getOrderCardBlueprint);
router.get('/action-anchors', getActionAnchorsBlueprint);

module.exports = router;
