// =========================================================================
// CHAPTER 59 — LOGIN UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = report = express.Router();
const { 
  getMobileAuthBlueprint, 
  getSessionControlsBlueprint 
} = require('../controllers/loginUiController');

router.get('/mobile-auth', getMobileAuthBlueprint);
router.get('/session-controls', getSessionControlsBlueprint);

module.exports = router;
