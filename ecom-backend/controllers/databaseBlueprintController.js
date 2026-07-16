const mongoose = require('mongoose');

// @desc    Get Global Database Analytics and Integrity Blueprint
// @route   GET /api/v1/database-blueprint/stats
// @access  Private/Admin Hook
exports.getDatabaseStats = async (req, res) => {
  try {
    const connection = mongoose.connection;
    
    if (connection.readyState !== 1) {
      return res.status(500).json({
        success: false,
        message: "Database engine connection is not active or ready."
      });
    }

    // Dynamic extraction of all active registered models inside Mongoose environment
    const models = Object.keys(connection.models);
    const collectionStats = [];

    // Loop through each dynamic collection to pull metadata safely without memory leaks
    for (const modelName of models) {
      const model = connection.models[modelName];
      const count = await model.countDocuments({});
      collectionStats.push({
        collection: model.collection.name,
        mappedModel: modelName,
        activeRecordsCount: count
      });
    }

    res.status(200).json({
      success: true,
      databaseName: connection.name,
      host: connection.host,
      port: connection.port,
      monitoredBlueprints: {
        totalCollectionsTracked: models.length,
        metrics: collectionStats
      }
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
