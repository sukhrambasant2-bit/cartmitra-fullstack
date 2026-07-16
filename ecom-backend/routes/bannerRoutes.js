const express = require('express');
const router = express.Router();
const { createBanner, getActiveBanners, toggleBannerStatus } = require('../controllers/bannerController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// 1. Get Active Banners (Public Route - Homepage / Frontend Display)
router.get('/active', getActiveBanners);

// 2. Create Banner (Strict Admin Protection)
router.post('/', protect, adminOnly, createBanner);

// 3. Toggle Banner Status (Enable/Disable Control - Admin Only)
router.put('/:id/toggle', protect, adminOnly, toggleBannerStatus);

module.exports = router;
