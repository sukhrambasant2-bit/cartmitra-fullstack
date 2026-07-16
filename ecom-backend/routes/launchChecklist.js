// =========================================================================
// LAUNCH CHECKLIST ROUTER (STABLE RUNTIME BACKUP)
// =========================================================================
const express = require('express');
const router = express.Router();
const { getLaunchChecklist } = require('../controllers/launchChecklistController');

router.get('/status', getLaunchChecklist);

module.exports = router;
