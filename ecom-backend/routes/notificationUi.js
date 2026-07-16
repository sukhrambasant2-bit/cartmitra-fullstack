// =========================================================================
// CHAPTER 64 — NOTIFICATION UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getFeedLayoutBlueprint, 
  getManagementActionsBlueprint 
} = require('../controllers/notificationUiController');

router.get('/feed-layout', getFeedLayoutBlueprint);
router.get('/management-actions', getManagementActionsBlueprint);

module.exports = router;
