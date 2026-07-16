const express = require('express');
const router = express.Router();
const { getRegisteredAPIs } = require('../controllers/apiBlueprintController');

// Chapter 29 — API Inventory Diagnostic Hook
router.get('/routes', getRegisteredAPIs);

module.exports = router;
