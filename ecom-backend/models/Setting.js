const mongoose = require('mongoose');

const SettingSchema = new mongoose.Schema({
  // 1. Core Brand Identity
  websiteName: {
    type: String,
    required: true,
    default: 'CartMitra'
  },
  logo: {
    type: String, // Cloudinary URL string mapping
    default: ''
  },
  favicon: {
    type: String, // Icon layout asset stream URL
    default: ''
  },
  
  // 2. Contact Details Matrix
  contactDetails: {
    email: { type: String, default: 'support@cartmitra.com' },
    phone: { type: String, default: '+910000000000' },
    address: { type: String, default: 'Corporate Office, India' }
  },

  // 3. Social Media Links
  socialLinks: {
    facebook: { type: String, default: '' },
    instagram: { type: String, default: '' },
    youtube: { type: String, default: '' },
    twitter: { type: String, default: '' }
  },

  // 4. Content & Corporate Policies Pages
  aboutUs: {
    type: String,
    default: 'Welcome to CartMitra, your premium marketplace.'
  },
  privacyPolicy: {
    type: String,
    default: 'Privacy Policy details go here.'
  },
  termsConditions: {
    type: String,
    default: 'Terms and Conditions details go here.'
  },
  shippingPolicy: {
    type: String,
    default: 'Shipping guidelines and turnaround times details.'
  },
  returnRefundPolicy: {
    type: String,
    default: 'Return and Refund structures.'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Setting', SettingSchema);
