const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, 'Coupon code is required'],
    unique: true,
    trim: true,
    uppercase: true,
    index: true // Enterprise scaling ke liye index zaroori hai
  },
  offerType: {
    type: String,
    enum: {
      values: ['PERCENTAGE', 'FLAT', 'FREE_DELIVERY', 'FESTIVAL'],
      message: '{VALUE} is not a valid offer type'
    },
    required: [true, 'Offer type is required']
  },
  discountValue: {
    type: Number,
    required: function() {
      return this.offerType !== 'FREE_DELIVERY';
    },
    min: [0, 'Discount value cannot be negative'],
    default: 0
  },
  maxDiscountAmount: {
    type: Number, 
    default: null, // Percentage discounts me max limit lagane ke liye
    min: [0, 'Max discount amount cannot be negative']
  },
  minOrderAmount: {
    type: Number,
    default: 0, // Minimum kitne ka samaan hona chahiye
    min: [0, 'Minimum order amount cannot be negative']
  },
  expiryDate: {
    type: Date,
    required: [true, 'Expiry date is required'],
    index: true
  },
  usageLimit: {
    type: Number,
    default: null, // Total globally kitni baar use ho sakta hai
    min: [1, 'Usage limit must be at least 1']
  },
  usedCount: {
    type: Number,
    default: 0,
    min: [0, 'Used count cannot be negative']
  },
  userWiseLimit: {
    type: Number,
    default: 1, // Ek banda maximum kitni baar use kar sakta hai
    min: [1, 'User-wise limit must be at least 1']
  },
  allowedUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: [],
    index: true // Personal coupons ko fast track karne ke liye
  }],
  isActive: {
    type: Boolean,
    default: true,
    index: true
  }
}, { 
  timestamps: true,
  versionKey: false 
});

module.exports = mongoose.model('Coupon', couponSchema);
