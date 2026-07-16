// =========================================================================
// CHAPTER 48 — SYSTEM SETTINGS ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getBrandingSettings, 
  getBusinessCompliance, 
  getSecurityRbacConfig, 
  getNotificationsGateway 
} = require('../controllers/systemSettingsController');

router.get('/branding', getBrandingSettings);
router.get('/business-compliance', getBusinessCompliance);
router.get('/security-rbac', getSecurityRbacConfig);
router.get('/notifications-gateway', getNotificationsGateway);

module.exports = router;
