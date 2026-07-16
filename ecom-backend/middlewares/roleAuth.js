// @desc    Dynamic Role Authorization Guard (RBAC)
// @access  Private Middleware Proxy
exports.authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // 1. Guest Check: Agar route par 'Guest' allowed hai, toh bina login ke aage badhne dein
    if (allowedRoles.includes('Guest')) {
      return next();
    }

    // 2. Session Integrity Check: Agar route private hai aur user logged in nahi hai
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication Failed: Dynamic session context not found. Please login."
      });
    }

    // 3. Admin Override: Admin ke paas har cheez ka Full Control hota hai
    if (req.user.role === 'Admin') {
      return next();
    }

    // 4. Strict Role Verification Matrix
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access Denied: Your current role (${req.user.role}) does not have permissions to execute this operation.`
      });
    }

    next();
  };
};
