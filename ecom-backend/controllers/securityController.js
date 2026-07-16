const SecurityLog = require('../models/SecurityLog');

// @desc    Get Current User Login History
// @route   GET /api/v1/security/login-history
// @access  Private
exports.getLoginHistory = async (req, res) => {
  try {
    // Fetches security logs targeted to the authenticated session context safely
    const logs = await SecurityLog.find({ 
      user: req.user ? req.user._id : null,
      action: { $in: ['LOGIN_SUCCESS', 'LOGIN_FAILED'] }
    }).sort({ createdAt: -1 }).limit(10);

    res.status(200).json({
      success: true,
      data: logs
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get Administrative Global Security Audit Logs
// @route   GET /api/v1/security/admin/logs
// @access  Private/Admin
exports.getAdminActivityLogs = async (req, res) => {
  try {
    const logs = await SecurityLog.find({}).sort({ createdAt: -1 }).limit(50);
    
    res.status(200).json({
      success: true,
      count: logs.length,
      data: logs
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
