// =========================================================================
// CHAPTER 34 — SHIPPING MANAGEMENT ENGINE (FRESH ISOLATED MODULE)
// =========================================================================

// @desc    Calculate Shipping Charges based on Delivery Zone
// @route   POST /api/v1/shipping/calculate
// @access  Public
exports.calculateShipping = async (req, res) => {
  try {
    const { deliveryZone, weightKg } = req.body;

    if (!deliveryZone) {
      return res.status(400).json({ success: false, message: "Delivery Zone is required." });
    }

    // Dynamic Zone Matrix Calculation
    let baseCharge = 40; // Default local/inner-state zone
    if (deliveryZone.toUpperCase() === 'METRO') baseCharge = 60;
    if (deliveryZone.toUpperCase() === 'REMOTE') baseCharge = 120;

    const weightSurge = weightKg ? Math.ceil(weightKg) * 10 : 0;
    const totalShippingCharges = baseCharge + weightSurge;

    return res.status(200).json({
      success: true,
      deliveryZone,
      shippingCharges: totalShippingCharges,
      currency: "INR"
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Initialize Courier Shipment and Generate Tracking Details
// @route   POST /api/v1/shipping/dispatch
// @access  Internal/Admin
exports.dispatchShipment = async (req, res) => {
  try {
    const { orderId, courierPartner, deliveryZone } = req.body;

    if (!orderId || !courierPartner) {
      return res.status(400).json({ success: false, message: "orderId and courierPartner are required." });
    }

    const trackingNumber = `TRK-${courierPartner.substring(0,3).toUpperCase()}-${Date.now()}`;
    
    // Calculate Estimated Delivery Date (Standard 3-5 days matrix)
    const estimatedDate = new Date();
    estimatedDate.setDate(estimatedDate.getDate() + (deliveryZone === 'REMOTE' ? 7 : 4));

    return res.status(201).json({
      success: true,
      message: "Shipment successfully initialized with partner framework.",
      shipment: {
        orderId,
        courierPartner,
        trackingNumber,
        estimatedDelivery: estimatedDate.toISOString().split('T')[0],
        deliveryStatus: "Dispatched"
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
