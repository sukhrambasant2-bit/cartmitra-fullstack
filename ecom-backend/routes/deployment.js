// =========================================================================
// CHAPTER 39 — DEPLOYMENT ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { getDeploymentStatus, runDeploymentDiagnostics } = require('../controllers/deploymentController');

router.get('/status', getDeploymentStatus);
router.post('/diagnose', runDeploymentDiagnostics);

module.exports = router;
