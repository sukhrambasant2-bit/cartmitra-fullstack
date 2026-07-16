// =========================================================================
// CHAPTER 65 — SETTINGS UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getGeneralSettingsBlueprint, 
  getPrivacySecurityBlueprint, 
  getLegalBlueprint 
} = require('../controllers/settingsUiController');

router.get('/general', getGeneralSettingsBlueprint);
router.get('/privacy-security', getPrivacySecurityBlueprint);
router.get('/legal', getLegalBlueprint);

module.exports = router;
