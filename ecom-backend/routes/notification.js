const express = require('express');
const router = express.Router();
const {
  sendSystemNotification,
  getUserNotifications,
  getAdminNotifications, // Merged: Chapter 24 Admin Controller Link
  markAsRead
} = require('../controllers/notificationController');

// Clean Enterprise API Endpoints
router.post('/trigger', sendSystemNotification); // Engine trigger route for mock automated events
router.get('/user/:userId', getUserNotifications); // Get user notification center feed
router.put('/read/:notificationId', markAsRead); // Mark notification as read

// Chapter 24 Addition: Retrieve Administrative Alerts Feed Safely
router.get('/admin', getAdminNotifications); 
// Chapter 32 — Extended Email & SMS Communication Routing Matrix
const { dispatchCommunication } = require('../controllers/notificationController');
router.post('/dispatch-communication', dispatchCommunication);


module.exports = router;
