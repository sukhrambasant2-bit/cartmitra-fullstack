const mongoose = require('mongoose');

const SecurityLogSchema = new mongoose.Schema({
  // 1. Target Entity Context
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  role: {
    type: String,
    enum: ['User', 'Admin', 'Seller', 'Guest'],
    default: 'User'
  },
  
  // 2. Action Context (Login History & Activity Logs)
  action: {
    type: String,
    required: true // e.g., 'LOGIN_SUCCESS', 'LOGIN_FAILED', 'ROLE_VIOLATION', 'SETTINGS_UPDATE'
  },
  message: {
    type: String,
    required: true
  },
  
  // 3. Network & Device Telemetry (Website Security Vectors)
  ipAddress: {
    type: String,
    default: '0.0.0.0'
  },
  userAgent: {
    type: String,
    default: 'Unknown Device'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('SecurityLog', SecurityLogSchema);
