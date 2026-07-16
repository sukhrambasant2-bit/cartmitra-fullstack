const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  // Modifying required: false strictly to allow global Admin Alerts that aren't tied to a specific user
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false,
    index: true // Fast scanning for individual user feeds
  },
  // Added specifically for Chapter 24 administrative system routing
  isAdminAlert: {
    type: Boolean,
    default: false,
    index: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: [
      // Legacy Types
      'Order_Update', 
      'Offer', 
      'Coupon', 
      'Wishlist_Alert', 
      'Price_Drop', 
      'Flash_Sale', 
      'Account_Alert',
      // Chapter 24 Additions: Customer Scope
      'Payment_Update',
      // Chapter 24 Additions: Admin Scope
      'New_Order',
      'Low_Stock',
      'New_Seller',
      'New_Support_Ticket'
    ],
    required: true
  },
  channels: {
    push: { type: Boolean, default: true },
    email: { type: Boolean, default: false },
    sms: { type: Boolean, default: false }
  },
  isRead: {
    type: Boolean,
    default: false
  },
  metadata: {
    targetId: { type: mongoose.Schema.Types.ObjectId }, // OrderId, ProductId, etc.
    actionUrl: { type: String } // Deep-linking URL for frontend/app routing
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Notification', NotificationSchema);
