// =========================================================================
// CHAPTER 43, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84 & 85 — ADMIN DASHBOARD ROUTING MATRIX (FULLY INTEGRATED)
// =========================================================================
const express = require('express');
const router = express.Router();
const { 
  getAdminMetricsLayout, 
  getProductsManagementLayout, 
  getOrdersFulfillmentLayout, 
  getUsersAndReportsLayout,
  getSellersManagementLayout,
  getBannersManagementLayout,
  getCouponsManagementLayout,
  getReviewsManagementLayout,
  getSupportManagementLayout,
  getNotificationsManagementLayout,
  getFinanceManagementLayout,
  getPaymentsGatewayLayout,
  getRefundsManagementLayout,
  getReportsAnalyticsLayout,
  getVisualAnalyticsLayout,
  getWebsiteSettingsLayout,
  getSecurityCenterLayout,
  getRbacControlLayout,
  getActivityLogsLayout,
  getBackupRecoveryLayout // Chapter 85 function injected safely
} = require('../controllers/adminDashboardController');

router.get('/metrics', getAdminMetricsLayout);
router.get('/products-management', getProductsManagementLayout);
router.get('/orders-fulfillment', getOrdersFulfillmentLayout);
router.get('/users-reports', getUsersAndReportsLayout);

// Chapter 70 Endpoint Hook for Vendor Subsystem Layout
router.get('/sellers-management', getSellersManagementLayout);

// Chapter 71 Endpoint Hook for Marketing Banners Layout
router.get('/banners-management', getBannersManagementLayout);

// Chapter 72 Endpoint Hook for Coupon Orchestration Layout
router.get('/coupons-management', getCouponsManagementLayout);

// Chapter 73 Endpoint Hook for Review Moderation Layout
router.get('/reviews-management', getReviewsManagementLayout);

// Chapter 74 Endpoint Hook for Support & Helpdesk Layout
router.get('/support-management', getSupportManagementLayout);

// Chapter 75 Endpoint Hook for Notification Dispatch Layout
router.get('/notifications-management', getNotificationsManagementLayout);

// Chapter 76 Endpoint Hook for Finance & Treasury Ledger Layout
router.get('/finance-management', getFinanceManagementLayout);

// Chapter 77 Endpoint Hook for Payment Gateway Rails & Audit Layout
router.get('/payments-gateway', getPaymentsGatewayLayout);

// Chapter 78 Endpoint Hook for Refund Claims Processing Layout
router.get('/refunds-management', getRefundsManagementLayout);

// Chapter 79 Endpoint Hook for Platform Analytics & Business Intelligence Reports
router.get('/reports-analytics', getReportsAnalyticsLayout);

// Chapter 80 Endpoint Hook for Visual Analytics & Data Telemetry Graphs
router.get('/visual-analytics', getVisualAnalyticsLayout);

// Chapter 81 Endpoint Hook for Global Configuration & Tenant Website Settings
router.get('/website-settings', getWebsiteSettingsLayout);

// Chapter 82 Endpoint Hook for Platform Firewall & Security Configurations
router.get('/security-center', getSecurityCenterLayout);

// Chapter 83 Endpoint Hook for Role-Based Access Control & Resource Authorization
router.get('/rbac-control', getRbacControlLayout);

// Chapter 84 Endpoint Hook for Audit Trails & Global Activity Logging
router.get('/activity-logs', getActivityLogsLayout);

// Chapter 85 Endpoint Hook for Disaster Recovery & Data Archival Systems
router.get('/backup-recovery', getBackupRecoveryLayout);

module.exports = router;
