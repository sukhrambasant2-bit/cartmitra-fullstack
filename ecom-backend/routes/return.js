// =========================================================================
// CHAPTER 35 — RETURN SYSTEM ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { createReturnRequest, approveReturnRequest, completeRefund } = require('../controllers/returnController');

router.post('/request', createReturnRequest);
router.patch('/approve/:requestId', approveReturnRequest);
router.post('/refund/complete', completeRefund);

module.exports = router;
