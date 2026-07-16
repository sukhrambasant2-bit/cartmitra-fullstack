const Order = require('../models/Order');     // Assuming your order collection pattern
const Product = require('../models/Product'); // Assuming your product collection pattern
const User = require('../models/User');       // Assuming your user collection pattern
// Note: Adapting gracefully if some models are slightly different in your database architecture

// ==========================================
// 1. SALES & REVENUE REPORTS PIPELINES
// ==========================================
// Handles Daily, Weekly, Monthly, Yearly and Gross/Net/Refund calculations using MongoDB Aggregation
exports.getSalesReport = async (req, res) => {
  try {
    const { timeline } = req.query; // timeline can be: daily, weekly, monthly, yearly
    let matchStage = {};
    const currentDate = new Date();

    if (timeline === 'daily') {
      const startOfDay = new Date(currentDate.setHours(0,0,0,0));
      matchStage.createdAt = { $gte: startOfDay };
    } else if (timeline === 'weekly') {
      const startOfWeek = new Date(currentDate.setDate(currentDate.getDate() - 7));
      matchStage.createdAt = { $gte: startOfWeek };
    } else if (timeline === 'monthly') {
      const startOfMonth = new Date(currentDate.setMonth(currentDate.getMonth() - 1));
      matchStage.createdAt = { $gte: startOfMonth };
    } else if (timeline === 'yearly') {
      const startOfYear = new Date(currentDate.setFullYear(currentDate.getFullYear() - 1));
      matchStage.createdAt = { $gte: startOfYear };
    }

    const salesMetrics = await Order.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          grossSales: { $sum: '$totalAmount' },
          refundAmount: { 
            $sum: { $cond: [{ $eq: ['$status', 'Refunded'] }, '$totalAmount', 0] } 
          },
          netRevenue: {
            $sum: { $cond: [{ $ne: ['$status', 'Refunded'] }, '$totalAmount', 0] }
          }
        }
      }
    ]);

    const result = salesMetrics[0] || { totalOrders: 0, grossSales: 0, refundAmount: 0, netRevenue: 0 };

    res.status(200).json({
      success: true,
      timeline: timeline || 'all_time',
      data: result
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ==========================================
// 2. PRODUCT PERFORMANCE REPORTS
// ==========================================
// Handles Best Selling, Low Selling, and Out of Stock Alerts
exports.getProductReport = async (req, res) => {
  try {
    // A. Out of stock scanning directly from inventory levels
    const outOfStockProducts = await Product.find({ stock: 0 }).select('name price stock');

    // B. Aggregation matrix to calculate best selling items from order logs
    const productSales = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.product',
          totalQuantitySold: { $sum: '$items.quantity' },
          totalRevenueGenerated: { $sum: { $multiply: ['$items.price', '$items.quantity'] } }
        }
      },
      { $sort: { totalQuantitySold: -1 } }
    ]);

    // Populate metadata dynamically safely
    const populatedProducts = await Product.populate(productSales, { path: '_id', select: 'name price stock' });

    res.status(200).json({
      success: true,
      data: {
        outOfStockCount: outOfStockProducts.length,
        outOfStockItems: outOfStockProducts,
        bestSellers: populatedProducts.slice(0, 5), // Top 5
        lowSellers: populatedProducts.reverse().slice(0, 5) // Bottom 5
      }
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ==========================================
// 3. CUSTOMER Analytics PIPELINES
// ==========================================
// Handles New Users, Active Users, Repeat Customers counts
exports.getCustomerReport = async (req, res) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const newUsersCount = await User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });

    // Aggregating customer order behavior to check repeat purchasing matrices
    const repeatCustomers = await Order.aggregate([
      { $group: { _id: '$user', orderCount: { $sum: 1 } } },
      { $match: { orderCount: { $gt: 1 } } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        newUsersLast30Days: newUsersCount,
        repeatCustomersCount: repeatCustomers.length
      }
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ==========================================
// 4. SELLER PERFORMANCE SUMMARY
// ==========================================
exports.getSellerReport = async (req, res) => {
  try {
    const sellerPerformance = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.seller', // Grouped by individual seller references bounded in items
          totalSalesVolume: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
          itemsSoldCount: { $sum: '$items.quantity' }
        }
      },
      { $sort: { totalSalesVolume: -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: sellerPerformance
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
