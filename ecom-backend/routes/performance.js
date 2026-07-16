// =========================================================================
// CHAPTER 37 — PERFORMANCE ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { optimizeAssets, getPerformanceTelemetry } = require('../controllers/performanceController');

router.post('/optimize-assets', optimizeAssets);
router.get('/telemetry', getPerformanceTelemetry);

module.exports = router;
