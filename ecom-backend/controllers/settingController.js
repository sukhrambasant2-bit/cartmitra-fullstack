const Setting = require('../models/Setting');

// @desc    Get Global Website Settings (Public Endpoint for Frontend Layouts)
// @route   GET /api/v1/settings
// @access  Public
exports.getSettings = async (req, res) => {
  try {
    // Find the single configuration document, if none exists, return default object structural mapping
    let settings = await Setting.findOne();
    
    if (!settings) {
      // Create single default initialization state gracefully if DB is completely fresh
      settings = await Setting.create({});
    }

    res.status(200).json({
      success: true,
      data: settings
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update or Initialize Global Website Settings
// @route   POST /api/v1/settings
// @access  Private/Admin Hook
exports.updateSettings = async (req, res) => {
  try {
    // Fixed: Replaced { new: true } with { returnDocument: 'after' } to safely remove Mongoose deprecation warning
    let settings = await Setting.findOneAndUpdate(
      {},
      { $set: req.body },
      { returnDocument: 'after', upsert: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Global Website Settings updated successfully without structural duplication.",
      data: settings
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
