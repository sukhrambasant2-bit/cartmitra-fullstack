const express = require('express');
const router = express.Router();
const { processPayment, initiateRefund } = require('../controllers/paymentController');

// Chapter 13 Routing Matrix
router.route('/process').post(processPayment);
router.route('/refund/:transactionId').post(initiateRefund);
// Chapter 31 Extended Database Telemetry Routes
const { initiatePaymentDb, verifyPaymentDb, processRefundDb } = require('../controllers/paymentController');

router.route('/db-initiate').post(initiatePaymentDb);
router.route('/db-verify').post(verifyPaymentDb);
router.route('/db-refund').post(processRefundDb);


module.exports = router;
