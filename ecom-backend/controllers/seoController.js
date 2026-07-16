// =========================================================================
// CHAPTER 38 — SEO & MARKETING ENGINE (FRESH ISOLATED MODULE)
// =========================================================================

// @desc    Generate Meta Tags and SEO Friendly Slugs for Products/Categories
// @route   POST /api/v1/seo/generate-metadata
// @access  Public/Internal
exports.generateSeoMetadata = async (req, res) => {
  try {
    const { entityId, type, title, description } = req.body; // type: 'product' or 'category'

    if (!entityId || !type || !title) {
      return res.status(400).json({ success: false, message: "entityId, type, and title are required." });
    }

    // Creating a clean, SEO-friendly URL Slug
    const urlSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    console.log(`[🔍 SEO MATRIX ACTIVATED] Compiling SEO attributes for ${type.toUpperCase()}: ${entityId}`);
    console.log(`   └─ URL Slug Compiled: /${type}s/${urlSlug}`);

    return res.status(200).json({
      success: true,
      message: "SEO Metadata and friendly URLs compiled successfully.",
      seoPack: {
        entityId,
        type,
        seoFriendlyUrl: `/${type}s/${urlSlug}`,
        metaTags: {
          title: `${title} | Buy Online at Best Price`,
          metaDescription: description || `Shop the latest ${title} exclusively on our platform with secure checkouts.`,
          ogTitle: title,
          robots: "index, follow"
        }
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Fetch Automated Dynamic Sitemap and Robots.txt Configuration
// @route   GET /api/v1/seo/crawl-config
// @access  Public
exports.getCrawlConfiguration = async (req, res) => {
  try {
    console.log('[🤖 CRAWLER ENGINE] Dispatching Sitemap Matrix and Robots.txt allocation map...');
    
    return res.status(200).json({
      success: true,
      sitemapUrl: "/sitemap.xml",
      robotsConfig: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/v1/admin/", "/api/v1/checkout/"],
        sitemap: "https://yourdomain.com/sitemap.xml"
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
