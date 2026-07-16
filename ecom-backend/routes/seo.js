// =========================================================================
// CHAPTER 38 — SEO SYSTEM ROUTING MATRIX (FRESH ISOLATED ROUTER)
// =========================================================================
const express = require('express');
const router = express.Router();
const { generateSeoMetadata, getCrawlConfiguration } = require('../controllers/seoController');

router.post('/generate-metadata', generateSeoMetadata);
router.get('/crawl-config', getCrawlConfiguration);

module.exports = router;
