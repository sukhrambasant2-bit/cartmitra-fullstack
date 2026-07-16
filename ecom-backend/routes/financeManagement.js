// =========================================================================
// CHAPTER 47 — FINANCE MANAGEMENT ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getPaymentsLedger, 
  getRefundsPipeline, 
  getInvoicesConfig 
} = require('../controllers/financeMgmtController');

router.get('/payments-ledger', getPaymentsLedger);
router.get('/refunds-pipeline', getRefundsPipeline);
router.get('/invoices-config', getInvoicesConfig);

module.exports = router;
