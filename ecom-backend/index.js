const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const auth = require('./routes/auth');
const product = require('./routes/product');
const cart = require('./routes/cart');
const order = require('./routes/order');
const errorHandler = require('./middlewares/errorMiddleware');
const headerRoutes = require('./routes/header');
const locationRoutes = require('./routes/location');
const wishlistRoutes = require('./routes/wishlist');
const categoryRoutes = require('./routes/category');
const adminRoutes = require('./routes/admin');
const sellerRoutes = require('./routes/seller');
const supportRoutes = require('./routes/support');
const authSystemRoutes = require('./routes/authSystem');
const profileRoutes = require('./routes/profile');
const addressRoutes = require('./routes/address');
const checkoutRoutes = require('./routes/checkout');
const paymentRoutes = require('./routes/payment');
const reviewRoutes = require('./routes/review');
const notificationRoutes = require('./routes/notification');
const inventoryRoutes = require('./routes/inventory');
const couponRoutes = require('./routes/couponRoutes');
const bannerRoutes = require('./routes/bannerRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const settingRoutes = require('./routes/settingRoutes');
const securityRoutes = require('./routes/securityRoutes');
const databaseBlueprintRoutes = require('./routes/databaseBlueprintRoutes');
const apiBlueprintRoutes = require('./routes/apiBlueprintRoutes');
const roleTestRoutes = require('./routes/roleTestRoutes');
// Chapter 32 & 33 Safe Injection Imports
const invoiceRoutes = require('./routes/invoice');
const shippingRoutes = require('./routes/shipping');
const returnRoutes = require('./routes/return');
const backupRoutes = require('./routes/backup');
const performanceRoutes = require('./routes/performance');
const seoRoutes = require('./routes/seo');
const deploymentRoutes = require('./routes/deployment');
const launchRoutes = require('./routes/launch');
const uiBlueprintRoutes = require('./routes/uiBlueprint');
const customerPagesRoutes = require('./routes/customerPages');
const adminDashboardRoutes = require('./routes/adminDashboard');
const sellerPanelRoutes = require('./routes/sellerPanel');
const customerSupportRoutes = require('./routes/customerSupport');
const websiteManagementRoutes = require('./routes/websiteManagement');
const financeManagementRoutes = require('./routes/financeManagement');
const systemSettingsRoutes = require('./routes/systemSettings');
const launchChecklistRoutes = require('./routes/launchChecklist');
const homepageUiRoutes = require('./routes/homepageUi');
const categoryPageUiRoutes = require('./routes/categoryPageUi');
const productDetailsUiRoutes = require('./routes/productDetailsUi');
const shoppingCartUiRoutes = require('./routes/shoppingCartUi');
const checkoutUiRoutes = require('./routes/checkoutUi');
const orderSuccessUiRoutes = require('./routes/orderSuccessUi');
const myOrdersUiRoutes = require('./routes/myOrdersUi');
const orderTrackingUiRoutes = require('./routes/orderTrackingUi');
const wishlistUiRoutes = require('./routes/wishlistUi');
const loginUiRoutes = require('./routes/loginUi');
const signupUiRoutes = require('./routes/signupUi');
const profileUiRoutes = require('./routes/profileUi');
const addressUiRoutes = require('./routes/addressUi');
const customerSupportUiRoutes = require('./routes/customerSupportUi');
const notificationUiRoutes = require('./routes/notificationUi');
const settingsUiRoutes = require('./routes/settingsUi');


// Load environment variables
dotenv.config();

const app = express();

// Global Middlewares
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Base Route Test
// Mount Routes
app.use('/api/v1/auth', auth);
app.use('/api/v1/products', product);
app.use('/api/v1/cart', cart);
app.use('/api/v1/orders', order);
app.use(errorHandler);
app.use('/api/v1/header', headerRoutes);
app.use('/api/v1/user/location', locationRoutes);
app.use('/api/v1/wishlist', wishlistRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/seller', sellerRoutes);
app.use('/api/v1/support', supportRoutes);
app.use('/api/v1/auth-system', authSystemRoutes);
app.use('/api/v1/profile', profileRoutes);
app.use('/api/v1/addresses', addressRoutes);
app.use('/api/v1/checkout', checkoutRoutes);
app.use('/api/v1/payment', paymentRoutes);
app.use('/api/v1/reviews', reviewRoutes);
app.use('/api/v1/notifications', notificationRoutes);
app.use('/api/v1/inventory', inventoryRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/banners', bannerRoutes);
app.use('/api/v1/analytics', analyticsRoutes);
app.use('/api/v1/settings', settingRoutes);
app.use('/api/v1/security', securityRoutes);
app.use('/api/v1/database-blueprint', databaseBlueprintRoutes);
app.use('/api/v1/api-blueprint', apiBlueprintRoutes);
app.use('/api/v1/role-matrix', roleTestRoutes);
app.use('/api/v1/invoices', invoiceRoutes);
app.use('/api/v1/shipping', shippingRoutes);
app.use('/api/v1/returns', returnRoutes);
app.use('/api/v1/backup', backupRoutes);
app.use('/api/v1/performance', performanceRoutes);
app.use('/api/v1/seo', seoRoutes);
app.use('/api/v1/deployment', deploymentRoutes);
app.use('/api/v1/launch', launchRoutes);
app.use('/api/v1/ui-blueprint', uiBlueprintRoutes);
app.use('/api/v1/customer-pages', customerPagesRoutes);
app.use('/api/v1/admin-dashboard', adminDashboardRoutes);
app.use('/api/v1/seller-panel', sellerPanelRoutes);
app.use('/api/v1/customer-support', customerSupportRoutes);
app.use('/api/v1/website-management', websiteManagementRoutes);
app.use('/api/v1/finance-management', financeManagementRoutes);
app.use('/api/v1/system-settings', systemSettingsRoutes);
app.use('/api/v1/launch-checklist', launchChecklistRoutes);
app.use('/api/v1/homepage-ui', homepageUiRoutes);
app.use('/api/v1/category-page-ui', categoryPageUiRoutes);
app.use('/api/v1/product-details-ui', productDetailsUiRoutes);
app.use('/api/v1/shopping-cart-ui', shoppingCartUiRoutes);
app.use('/api/v1/checkout-ui', checkoutUiRoutes);
app.use('/api/v1/order-success-ui', orderSuccessUiRoutes);
app.use('/api/v1/my-orders-ui', myOrdersUiRoutes);
app.use('/api/v1/order-tracking-ui', orderTrackingUiRoutes);
app.use('/api/v1/wishlist-ui', wishlistUiRoutes);
app.use('/api/v1/login-ui', loginUiRoutes);
app.use('/api/v1/signup-ui', signupUiRoutes);
app.use('/api/v1/profile-ui', profileUiRoutes);
app.use('/api/v1/address-ui', addressUiRoutes);
app.use('/api/v1/customer-support-ui', customerSupportUiRoutes);
app.use('/api/v1/notification-ui', notificationUiRoutes);
app.use('/api/v1/settings-ui', settingsUiRoutes);



app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to E-Commerce Enterprise Backend API'
  });
});

// Database Connection & Server Setup
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecom_db';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('📦 MongoDB Connected Successfully...');
    app.listen(PORT, () => {
      console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Database Connection Error:', err.message);
    process.exit(1);
  });
