// =========================================================================
// CHAPTER 40 — LAUNCH SYSTEM ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { runLaunchAudit, executeGoLiveCheck } = require('../controllers/launchController');

router.get('/audit', runLaunchAudit);
router.post('/go-live', executeGoLiveCheck);

module.exports = router;
