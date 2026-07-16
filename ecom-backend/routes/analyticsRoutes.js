const express = require('express');
const router = express.Router();
const {
  getSalesReport,
  getProductReport,
  getCustomerReport,
  getSellerReport
} = require('../controllers/analyticsController');

// Clean Enterprise Analytics Endpoints (Chapter 25 Scope)
router.get('/sales', getSalesReport);       // Daily, Weekly, Monthly, Yearly & Gross/Net Revenue
router.get('/products', getProductReport);   // Best Selling, Low Selling, Out of Stock
router.get('/customers', getCustomerReport); // New Users, Active Users, Repeat Customers
router.get('/sellers', getSellerReport);     // Top Sellers & Seller Performance

module.exports = router;
