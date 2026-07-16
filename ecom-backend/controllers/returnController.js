// =========================================================================
// CHAPTER 35 — RETURN & REFUND MANAGEMENT ENGINE (FRESH ISOLATED MODULE)
// =========================================================================

// @desc    Initiate a Return or Replacement Request
// @route   POST /api/v1/returns/request
// @access  Public
exports.createReturnRequest = async (req, res) => {
  try {
    const { orderId, itemId, requestType, reason } = req.body;

    if (!orderId || !itemId || !requestType || !reason) {
      return res.status(400).json({ 
        success: false, 
        message: "Fields missing: orderId, itemId, requestType (Return/Replacement), and reason are required." 
      });
    }

    const requestId = `REQ-${requestType.substring(0,3).toUpperCase()}-${Date.now()}`;
    
    console.log(`[🔄 LOGISTICS ACTION] ${requestType} filed for Order: ${orderId} | Reason: ${reason}`);

    return res.status(201).json({
      success: true,
      message: `${requestType} request submitted successfully. awaiting admin approval.`,
      data: {
        requestId,
        orderId,
        itemId,
        requestType,
        status: "Pending Approval"
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Approve/Reject Request & Trigger Pickup Workflow
// @route   PATCH /api/v1/returns/approve/:requestId
// @access  Internal/Admin
exports.approveReturnRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { decision } = req.body; // Approved or Rejected

    if (!decision) {
      return res.status(400).json({ success: false, message: "Decision (Approved/Rejected) is required." });
    }

    console.log(`[⚖️ ADMIN DECISION] Request ${requestId} has been: ${decision}`);

    return res.status(200).json({
      success: true,
      requestId,
      status: decision === 'Approved' ? "Verification Passed" : "Rejected",
      pickupStatus: decision === 'Approved' ? "Pickup Scheduled" : "N/A"
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Finalize Refund Process after successful pickup & inspection
// @route   POST /api/v1/returns/refund/complete
// @access  Internal/Finance
exports.completeRefund = async (req, res) => {
  try {
    const { orderId, refundAmount, transactionMode } = req.body;

    if (!orderId || !refundAmount) {
      return res.status(400).json({ success: false, message: "orderId and refundAmount are required." });
    }

    const refundTxnId = `TXN-REF-${Date.now()}`;
    console.log(`[💰 FINANCE LEDGER] Processing Refund of ₹${refundAmount} via ${transactionMode || 'Original Source'}`);

    return res.status(200).json({
      success: true,
      message: "Refund processed successfully and ledger closed.",
      refundDetails: {
        refundTxnId,
        orderId,
        amount: refundAmount,
        status: "Refund Completion"
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
