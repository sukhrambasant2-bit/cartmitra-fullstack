const express = require('express');
const router = express.Router();
const { getLoginHistory, getAdminActivityLogs } = require('../controllers/securityController');
const { validateSanitation } = require('../middlewares/securityCheck');

// Chapter 27 Secure Endpoint Operations
// Global Input sanitation applied dynamically as protection proxy vector
router.get('/login-history', validateSanitation, getLoginHistory);
router.get('/admin/logs', validateSanitation, getAdminActivityLogs);

module.exports = router;
