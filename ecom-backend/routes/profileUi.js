// =========================================================================
// CHAPTER 61 — PROFILE UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getPersonalInfoBlueprint, 
  getAccountNavigationBlueprint, 
  getAccountActionsBlueprint 
} = require('../controllers/profileUiController');

router.get('/personal-info', getPersonalInfoBlueprint);
router.get('/account-navigation', getAccountNavigationBlueprint);
router.get('/account-actions', getAccountActionsBlueprint);

module.exports = router;
