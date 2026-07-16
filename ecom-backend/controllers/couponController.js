const Coupon = require('../models/Coupon');
const CouponUsage = require('../models/CouponUsage');

// =========================================================================
// 1. CREATE COUPON (Admin Core Logic)
// =========================================================================
exports.createCoupon = async (req, res) => {
  try {
    const {
      code,
      offerType,
      discountValue,
      maxDiscountAmount,
      minOrderAmount,
      expiryDate,
      usageLimit,
      userWiseLimit,
      allowedUsers
    } = req.body;

    // Validation: Check if coupon code already exists
    const existingCoupon = await Coupon.findOne({ code: code.toUpperCase() });
    if (existingCoupon) {
      return res.status(400).json({ 
        success: false, 
        message: "This coupon code already exists in the system." 
      });
    }

    // Validation: Expiry date past me nahi honi chahiye
    if (new Date(expiryDate) <= new Date()) {
      return res.status(400).json({ 
        success: false, 
        message: "Expiry date must be a future date." 
      });
    }

    const newCoupon = new Coupon({
      code,
      offerType,
      discountValue,
      maxDiscountAmount: offerType === 'PERCENTAGE' ? maxDiscountAmount : null, // Sirf percentage me cap apply hoga
      minOrderAmount,
      expiryDate: new Date(expiryDate),
      usageLimit,
      userWiseLimit,
      allowedUsers
    });

    await newCoupon.save();
    
    res.status(201).json({ 
      success: true, 
      message: "Coupon created successfully on CartMitra platform.", 
      data: newCoupon 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// =========================================================================
// 2. APPLY / VALIDATE COUPON (Checkout/Cart Core Engine)
// =========================================================================
exports.applyCoupon = async (req, res) => {
  try {
    const { code, orderAmount } = req.body;
    const userId = req.user.id; // Yeh auth middleware se aayega

    if (!code || !orderAmount) {
      return res.status(400).json({ success: false, message: "Coupon code and order amount are required." });
    }

    // 1. Check Active Status
    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });
    if (!coupon) {
      return res.status(404).json({ success: false, message: "Invalid or expired coupon code." });
    }

    // 2. Check Expiry Date
    if (new Date() > new Date(coupon.expiryDate)) {
      return res.status(400).json({ success: false, message: "This coupon has expired." });
    }

    // 3. Check Minimum Order Amount Condition
    if (orderAmount < coupon.minOrderAmount) {
      return res.status(400).json({ 
        success: false, 
        message: `Minimum purchase value of ₹${coupon.minOrderAmount} required to use this coupon.` 
      });
    }

    // 4. Check Overall Platform Usage Limit (Race condition boundary guard)
    if (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit) {
      return res.status(400).json({ success: false, message: "Coupon maximum usage limit reached." });
    }

    // 5. Check Exclusive User List (User-wise Coupon Option)
    if (coupon.allowedUsers.length > 0) {
      const isUserAllowed = coupon.allowedUsers.some(id => id.toString() === userId);
      if (!isUserAllowed) {
        return res.status(403).json({ success: false, message: "This exclusive coupon is not applicable to your account." });
      }
    }

    // 6. Check User-wise Repeat Limit
    const usageRecord = await CouponUsage.findOne({ userId, couponId: coupon._id });
    if (usageRecord && usageRecord.usageCount >= coupon.userWiseLimit) {
      return res.status(400).json({ success: false, message: "You have already reached the maximum use limit for this coupon." });
    }

    // ==========================================
    // Core Discount Calculation Engine
    // ==========================================
    let discountAmount = 0;

    switch (coupon.offerType) {
      case 'FLAT':
      case 'FESTIVAL':
        discountAmount = coupon.discountValue;
        break;
        
      case 'PERCENTAGE':
        discountAmount = (orderAmount * coupon.discountValue) / 100;
        // Apply capping configuration if set
        if (coupon.maxDiscountAmount && discountAmount > coupon.maxDiscountAmount) {
          discountAmount = coupon.maxDiscountAmount;
        }
        break;
        
      case 'FREE_DELIVERY':
        discountAmount = 0; // Front-end/Delivery service check hook ko direct identify karayega
        break;
        
      default:
        discountAmount = 0;
    }

    // Security check: Discount total order se bada nahi ho sakta
    if (discountAmount > orderAmount) {
      discountAmount = orderAmount;
    }

    res.status(200).json({
      success: true,
      message: "Coupon validated and applied successfully.",
      data: {
        code: coupon.code,
        offerType: coupon.offerType,
        discountAmount: Number(discountAmount.toFixed(2)),
        finalAmount: Number((orderAmount - discountAmount).toFixed(2)),
        isFreeDelivery: coupon.offerType === 'FREE_DELIVERY'
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
