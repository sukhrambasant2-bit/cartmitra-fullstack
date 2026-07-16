const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'INR'
  },
  paymentMethod: {
    type: String,
    enum: ['UPI', 'DEBIT_CARD', 'CREDIT_CARD', 'NET_BANKING', 'WALLET', 'COD'],
    required: true
  },
  status: {
    type: String,
    enum: ['INITIATED', 'VERIFIED', 'SUCCESS', 'FAILURE', 'REFUNDED'],
    default: 'INITIATED'
  },
  gatewayTransactionId: {
    type: String,
    default: null
  },
  refundDetails: {
    refundId: { type: String, default: null },
    refundAmount: { type: Number, default: 0 },
    refundStatus: { type: String, default: null }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Transaction', TransactionSchema);
