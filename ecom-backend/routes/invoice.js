// =========================================================================
// CHAPTER 33 — INVOICE SYSTEM ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { generateInvoice, downloadInvoice } = require('../controllers/invoiceController');

// Legal & Document Compilation Endpoints
router.post('/generate', generateInvoice);
router.get('/download/:invoiceNumber', downloadInvoice);

module.exports = router;
