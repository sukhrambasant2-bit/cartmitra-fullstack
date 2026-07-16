const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Banner title is required'],
    trim: true
  },
  imageUrl: {
    type: String,
    required: [true, 'Banner image URL is required']
  },
  bannerType: {
    type: String,
    enum: ['HOMEPAGE', 'CATEGORY', 'FESTIVAL', 'FLASH_SALE', 'OFFER'],
    required: [true, 'Banner type is required']
  },
  // Agar specific category banner hai toh us category ka link block
  categoryRef: {
    type: String,
    default: null
  },
  // Front-end click validation redirection link (jaise specific product, target route ya category query)
  clickUrl: {
    type: String,
    default: ''
  },
  // Enable / Disable Control State
  isActive: {
    type: Boolean,
    default: true
  },
  // Banner Scheduling Configuration
  startDate: {
    type: Date,
    required: [true, 'Scheduling start date is required'],
    default: Date.now
  },
  endDate: {
    type: Date,
    required: [true, 'Scheduling end date is required']
  },
  // Visual presentation priority (jaise carousel slide order: 1, 2, 3)
  priorityOrder: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Middleware index compound framework scheduling state optimization ke liye
bannerSchema.index({ isActive: 1, startDate: 1, endDate: 1 });

module.exports = mongoose.model('Banner', bannerSchema);
