const express = require('express');
const router = express.Router();
const { getSettings, updateSettings } = require('../controllers/settingController');

// Clean Website Settings Endpoints (Chapter 26 Scope)
router.get('/', getSettings);       // Public endpoint for frontend to fetch brand details & policies
router.post('/', updateSettings);   // Admin endpoint to dynamically update corporate configs

module.exports = router;
