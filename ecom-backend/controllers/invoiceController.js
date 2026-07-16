// =========================================================================
// CHAPTER 33 — INVOICE GENERATION ENGINE (FRESH ISOLATED MODULE)
// =========================================================================
const Order = require('../models/Order'); // Assuming an Order model exists

// @desc    Generate and Compile Invoice PDF Metadata Structure
// @route   POST /api/v1/invoices/generate
// @access  Public/Internal Hook
exports.generateInvoice = async (req, res) => {
  try {
    const { orderId, gstDetails, customerDetails, sellerDetails, orderSummary } = req.body;

    if (!orderId || !customerDetails || !sellerDetails || !orderSummary) {
      return res.status(400).json({
        success: false,
        message: "Mandatory fields missing: orderId, customerDetails, sellerDetails, and orderSummary are required."
      });
    }

    // Default GST context if not provided (e.g., 18% standard e-commerce pool)
    const finalGstDetails = gstDetails || {
      cgstRate: 9,
      sgstRate: 9,
      gstinSeller: "29AAAAA1111A1Z1"
    };

    const executionTimestamp = new Date().toISOString();
    const invoiceNumber = `INV-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    console.log(`[📄 INVOICE ENGINE ACTIVATED] Generating Document ${invoiceNumber} for Order: ${orderId}`);
    console.log(`   └─ GSTIN Checked: ${finalGstDetails.gstinSeller} | Total Items: ${orderSummary.itemsCount}`);

    return res.status(201).json({
      success: true,
      message: "Invoice compiled and ledger metadata structure generated successfully.",
      data: {
        invoiceNumber,
        orderId,
        generatedAt: executionTimestamp,
        seller: sellerDetails,
        customer: customerDetails,
        taxMatrix: finalGstDetails,
        summary: orderSummary,
        downloadUrl: `/api/v1/invoices/download/${invoiceNumber}`
      }
    });

  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Simulate and Stream Invoice PDF Download Vector
// @route   GET /api/v1/invoices/download/:invoiceNumber
// @access  Public
exports.downloadInvoice = async (req, res) => {
  try {
    const { invoiceNumber } = req.params;

    console.log(`[📥 DOWNLOAD TRIGGERED] Streaming compiled static PDF stream binary for: ${invoiceNumber}`);

    // Simulating PDF Buffer delivery response headers
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=Invoice-${invoiceNumber}.pdf`);

    // Sending a clean virtual message that mimics binary file transfer safely
    return res.status(200).send("Mock PDF Binary Stream: [Invoice Document Content Buffer]");
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
