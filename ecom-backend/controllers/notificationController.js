const Notification = require('../models/Notification');

// @desc    Trigger Dynamic Multi-Channel System Notification (Updated for Admin Alerts)
// @route   POST /api/v1/notifications/trigger
// @access  Public (Simulated Backend Cron/Admin Hook)
exports.sendSystemNotification = async (req, res) => {
  try {
    const { userId, title, message, type, channels, metadata, isAdminAlert } = req.body;

    // 1. Structural Checks (Strict check bypass matching if it is a pure Admin Alert)
    const isAlertForAdmin = isAdminAlert === true || ['New_Order', 'Low_Stock', 'New_Seller', 'New_Support_Ticket'].includes(type);
    
    if (!isAlertForAdmin && !userId) {
      return res.status(400).json({
        success: false,
        message: "Mandatory fields missing: userId is required for customer notifications."
      });
    }

    if (!title || !message || !type) {
      return res.status(400).json({
        success: false,
        message: "Mandatory fields missing: title, message, and type are required."
      });
    }

    // 2. Set Default Delivery Channels Matrix if not explicitly specified
    const targetChannels = channels || {
      push: true,
      email: type === 'Order_Update' || type === 'Account_Alert' || isAlertForAdmin, // Auto email for critical admin alerts too
      sms: type === 'Order_Update'
    };

    // 3. Document Indexing into DB Engine (Preserving legacy user structure)
    const notification = await Notification.create({
      user: userId || null,
      isAdminAlert: isAlertForAdmin,
      title,
      message,
      type,
      channels: targetChannels,
      metadata: metadata || {}
    });

    // 4. Background Multi-Channel Dispatch Simulation (Enterprise Console Telemetry)
    if (targetChannels.push) {
      console.log(`[🚀 PUSH NOTIFICATION DISPATCHED] Destination: ${isAlertForAdmin ? 'ADMIN' : userId} | Title: ${title}`);
    }
    if (targetChannels.email) {
      console.log(`[📧 EMAIL PIPELINE ROUTED] Sending HTML Template to bounded inbox | Topic: ${type}`);
    }
    if (targetChannels.sms) {
      console.log(`[💬 SMS GATEWAY DISPATCHED] Dispatched short message tracking string to queue.`);
    }

    res.status(201).json({
      success: true,
      message: "Multi-channel notification logs stacked and broadcasted successfully.",
      data: notification
    });

  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Retrieve Active User Notification Center Feed (Legacy Unchanged)
// @route   GET /api/v1/notifications/user/:userId
// @access  Public
exports.getUserNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.params.userId, isAdminAlert: false })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notifications.length,
      data: notifications
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Retrieve Administrative Alerts Feed (New Chapter 24 Core Specs Addition)
// @route   GET /api/v1/notifications/admin
// @access  Public/Admin Hook
exports.getAdminNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ isAdminAlert: true })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notifications.length,
      data: notifications
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Mark specific notification as Read / Purged from unread counters (Legacy Unchanged)
// @route   PUT /api/v1/notifications/read/:notificationId
// @access  Public
exports.markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.notificationId,
      { isRead: true },
      { new: true, runValidators: true }
    );

    if (!notification) {
      return res.status(404).json({ success: false, message: "Notification context not found." });
    }

    res.status(200).json({
      success: true,
      message: "Notification successfully marked as read.",
      data: notification
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
// =========================================================================
// CHAPTER 32 — EMAIL & SMS DISPATCH SYSTEM ENGINE (SAFE INJECTION)
// =========================================================================

// @desc    Dynamic Gateway Router for Specific Email/SMS Templates
// @route   POST /api/v1/notifications/dispatch-communication
exports.dispatchCommunication = async (req, res) => {
  try {
    const { templateType, recipient, channel, payload } = req.body;

    if (!templateType || !recipient || !channel) {
      return res.status(400).json({
        success: false,
        message: "Missing parameters. Required: templateType, recipient, channel"
      });
    }

    const validTemplates = [
      'OTP_SMS', 
      'ORDER_CONFIRMATION', 
      'SHIPPING_UPDATE', 
      'DELIVERY_UPDATE', 
      'PASSWORD_RESET', 
      'SUPPORT_UPDATE'
    ];

    if (!validTemplates.includes(templateType.toUpperCase())) {
      return res.status(400).json({
        success: false,
        message: `Invalid template code. Supported vectors: ${validTemplates.join(', ')}`
      });
    }

    let logsMessage = '';
    const executionTimestamp = new Date().toISOString();

    // Simulating specific channel matrix actions without blocking event loops
    if (channel.toLowerCase() === 'sms') {
      logsMessage = `[💬 SMS GATEWAY INJECTION SUCCESS] Template: ${templateType} sent to mobile profile.`;
      console.log(`${logsMessage} | Payload:`, payload);
    } else if (channel.toLowerCase() === 'email') {
      logsMessage = `[📧 EMAIL SMTP DISPATCH SUCCESS] Template: ${templateType} rendered and pushed to SMTP server.`;
      console.log(`${logsMessage} | Recipient: ${recipient}`);
    } else {
      return res.status(400).json({ success: false, message: "Unsupported communication channel. Use 'email' or 'sms'." });
    }

    // Creating internal system audit document
    const communicationLog = await Notification.create({
      user: req.user ? req.user._id : null,
      isAdminAlert: false,
      title: `${templateType.replace('_', ' ')} Alert`,
      message: logsMessage,
      type: 'Account_Alert',
      channels: {
        push: false,
        email: channel.toLowerCase() === 'email',
        sms: channel.toLowerCase() === 'sms'
      },
      metadata: { templateType, recipient, executedAt: executionTimestamp }
    });

    return res.status(200).json({
      success: true,
      message: "Communication pipeline executed safely.",
      telemetry: {
        logId: communicationLog._id,
        status: "DISPATCHED",
        channel: channel.toUpperCase(),
        template: templateType.toUpperCase(),
        timestamp: executionTimestamp
      }
    });

  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
