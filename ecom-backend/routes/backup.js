// =========================================================================
// CHAPTER 36 — BACKUP & RECOVERY ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { triggerSystemBackup, restoreSystemState } = require('../controllers/backupController');

router.post('/trigger', triggerSystemBackup);
router.post('/restore', restoreSystemState);

module.exports = router;
