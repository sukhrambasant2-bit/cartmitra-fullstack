// =========================================================================
// CHAPTER 60 — SIGNUP UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getRegistrationFormBlueprint, 
  getAccountActionsBlueprint 
} = require('../controllers/signupUiController');

router.get('/registration-form', getRegistrationFormBlueprint);
router.get('/account-actions', getAccountActionsBlueprint);

module.exports = router;
