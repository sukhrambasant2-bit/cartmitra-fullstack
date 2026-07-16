// =========================================================================
// CHAPTER 63 — CUSTOMER SUPPORT UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getContactChannelsBlueprint, 
  getHelpResolutionBlueprint 
} = require('../controllers/customerSupportUiController');

router.get('/contact-channels', getContactChannelsBlueprint);
router.get('/help-resolution', getHelpResolutionBlueprint);

module.exports = router;
