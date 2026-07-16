// @desc    Get Global Registered API Endpoints (Enterprise Inventory Map)
// @route   GET /api/v1/api-blueprint/routes
// @access  Private/Admin Hook
exports.getRegisteredAPIs = async (req, res) => {
  try {
    const routesInventory = [];
    
    // Express app ke internal routing stack se dynamic paths extract karne ka safe method
    const routeStacks = req.app._router.stack;

    routeStacks.forEach((middleware) => {
      if (middleware.route) {
        // Direct routes mounted on core app
        routesInventory.push({
          path: middleware.route.path,
          methods: Object.keys(middleware.route.methods).map(m => m.toUpperCase())
        });
      } else if (middleware.name === 'router' && middleware.handle.stack) {
        // Router instances mounted via app.use()
        const routerPathBase = middleware.regexp.source
          .replace('\\/?(?=\\/|$)', '')
          .replace('^', '')
          .replace(/\\/g, '');

        middleware.handle.stack.forEach((handler) => {
          if (handler.route) {
            const path = handler.route.path;
            routesInventory.push({
              path: `${routerPathBase}${path === '/' ? '' : path}`,
              methods: Object.keys(handler.route.methods).map(m => m.toUpperCase())
            });
          }
        });
      }
    });

    res.status(200).json({
      success: true,
      totalActiveEndpoints: routesInventory.length,
      blueprints: {
        message: "CartMitra Dynamic API Blueprint Resolution Success.",
        inventory: routesInventory
      }
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
