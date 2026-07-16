const SecurityLog = require('../models/SecurityLog');

// ==========================================
// 1. INPUT VALIDATION & SPAM PROTECTION
// ==========================================
exports.validateSanitation = (req, res, next) => {
  const containsXSS = (obj) => {
    for (let key in obj) {
      if (typeof obj[key] === 'string' && (obj[key].includes('<script>') || obj[key].includes('javascript:'))) {
        return true;
      }
    }
    return false;
  };

  if (containsXSS(req.body) || containsXSS(req.query)) {
    return res.status(403).json({
      success: false,
      message: "Security Alert: Malicious payloads or script injection blocked by Spam Protection!"
    });
  }
  next();
};

// ==========================================
// 2. ROLE VERIFICATION & ADMIN SECURITY
// ==========================================
exports.verifyRole = (requiredRole) => {
  return async (req, res, next) => {
    // Assuming req.user is populated via your existing JWT/Session auth middleware
    if (!req.user || req.user.role !== requiredRole) {
      
      // Log architectural violation into security streams
      await SecurityLog.create({
        user: req.user ? req.user._id : null,
        role: req.user ? req.user.role : 'Guest',
        action: 'ROLE_VIOLATION',
        message: `Unauthorized attempt to access restricted path requiring explicit role: ${requiredRole}`,
        ipAddress: req.ip || req.headers['x-forwarded-for'],
        userAgent: req.headers['user-agent']
      });

      return res.status(403).json({
        success: false,
        message: `Access Denied: Administrative security privileges required.`
      });
    }
    next();
  };
};

// ==========================================
// 3. FILE UPLOAD EXTENSION VALIDATION
// ==========================================
exports.validateFileUpload = (req, res, next) => {
  if (req.files && req.files.file) {
    const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.pdf'];
    const file = req.files.file;
    const extension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      return res.status(400).json({
        success: false,
        message: "Upload Terminated: File format extension verification failed. Vulnerable shell scripts blocked."
      });
    }
  }
  next();
};
