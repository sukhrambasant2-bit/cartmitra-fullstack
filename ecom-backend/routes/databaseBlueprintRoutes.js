const express = require('express');
const router = express.Router();
const { getDatabaseStats } = require('../controllers/databaseBlueprintController');

// Chapter 28 — Database Diagnostics Matrix Hook
router.get('/stats', getDatabaseStats);

module.exports = router;
