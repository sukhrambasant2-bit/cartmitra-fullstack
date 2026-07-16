// =========================================================================
// CHAPTER 45 — CUSTOMER SUPPORT ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getHelpCenterLayout, 
  getSupportChannels, 
  getTicketsConfig, 
  getComplaintsMatrix 
} = require('../controllers/customerSupportController');

router.get('/help-center', getHelpCenterLayout);
router.get('/channels', getSupportChannels);
router.get('/tickets-config', getTicketsConfig);
router.get('/complaints-matrix', getComplaintsMatrix);

module.exports = router;
