// =========================================================================
// CHAPTER 62 — ADDRESS UI ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getSavedAddressesList, 
  getAddressManagementActions 
} = require('../controllers/addressUiController');

router.get('/saved-list', getSavedAddressesList);
router.get('/management-actions', getAddressManagementActions);

module.exports = router;
