const mongoose = require('mongoose');

const couponUsageSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
    index: true // User wise analytics aur query indexing ke liye
  },
  couponId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Coupon',
    required: [true, 'Coupon ID is required'],
    index: true
  },
  usageCount: {
    type: Number,
    required: true,
    default: 1,
    min: [1, 'Usage count cannot be less than 1']
  }
}, { 
  timestamps: true,
  versionKey: false 
});

// Ek user aur ek coupon ka single unique combination tracking banayein
couponUsageSchema.index({ userId: 1, couponId: 1 }, { unique: true });

module.exports = mongoose.model('CouponUsage', couponUsageSchema);
