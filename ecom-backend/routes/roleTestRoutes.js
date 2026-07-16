const express = require('express');
const router = express.Router();
const { authorizeRoles } = require('../middlewares/roleAuth');

// Simulated Controller Handlers
const handleSuccess = (roleName) => (req, res) => {
  res.status(200).json({ success: true, message: `Access granted successfully for ${roleName} Matrix!` });
};

// Chapter 30 — RBAC Architecture Hooks Mapping
router.get('/guest-zone', authorizeRoles('Guest'), handleSuccess('Guest'));
router.get('/customer-zone', authorizeRoles('Customer'), handleSuccess('Customer'));
router.get('/seller-zone', authorizeRoles('Seller'), handleSuccess('Seller'));
router.get('/admin-zone', authorizeRoles('Admin'), handleSuccess('Admin'));

module.exports = router;
