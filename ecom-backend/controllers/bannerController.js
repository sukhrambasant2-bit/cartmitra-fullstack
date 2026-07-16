const Banner = require('../models/Banner');

// @desc    Create New Banner (Admin Only)
// @route   POST /api/banners
// @access  Private/Admin
exports.createBanner = async (req, res) => {
  try {
    const { title, imageUrl, bannerType, categoryRef, clickUrl, startDate, endDate, priorityOrder } = req.body;

    if (!title || !imageUrl || !bannerType || !endDate) {
      return res.status(400).json({ success: false, message: 'Please provide title, imageUrl, bannerType, and endDate' });
    }

    const banner = await Banner.create({
      title,
      imageUrl,
      bannerType: bannerType.toUpperCase(),
      categoryRef,
      clickUrl,
      startDate,
      endDate,
      priorityOrder
    });

    res.status(201).json({
      success: true,
      message: 'Banner created successfully',
      data: banner
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get Active Banners by Type (Homepage / Customer Facing Flow)
// @route   GET /api/banners/active
// @access  Public
exports.getActiveBanners = async (req, res) => {
  try {
    const { type } = req.query; // Fixed: req.query added perfectly
    const currentDate = new Date();

    let filter = {
      isActive: true,
      startDate: { $lte: currentDate },
      endDate: { $gte: currentDate }
    };

    if (type) {
      filter.bannerType = type.toUpperCase();
    }

    const banners = await Banner.find(filter).sort({ priorityOrder: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: banners.length,
      message: 'Banners loaded matching current active scheduling',
      data: banners
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Toggle Banner Status (Enable / Disable Control)
// @route   PUT /api/banners/:id/toggle
// @access  Private/Admin
exports.toggleBannerStatus = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);

    if (!banner) {
      return res.status(404).json({ success: false, message: 'Banner index not found' });
    }

    banner.isActive = !banner.isActive;
    await banner.save();

    res.status(200).json({
      success: true,
      message: `Banner state shifted. Now active: ${banner.isActive}`,
      data: banner
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
