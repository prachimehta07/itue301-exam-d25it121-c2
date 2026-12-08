
const Hub = require('../models/Hub');
const cache = require('../utils/cache');
const asyncHandler = require('../utils/asyncHandler');
const httpError = require('../utils/httpError');

// Get all hubs with 60-second caching
exports.getHubs = asyncHandler(async (req, res) => {
  const cached = cache.get('hubs:all');

  if (cached) {
    res.set('X-Cache', 'HIT');

    return res.status(200).json({
      success: true,
      count: cached.length,
      data: cached
    });
  }

  const hubs = await Hub.find().sort({ city: 1 }).lean();

  cache.set('hubs:all', hubs);
  res.set('X-Cache', 'MISS');

  res.status(200).json({
    success: true,
    count: hubs.length,
    data: hubs
  });
});

// Toggle hub operational status and clear cache
exports.toggleHub = asyncHandler(async (req, res) => {
  const hub = await Hub.findById(req.params.id);

  if (!hub) {
    throw httpError(404, 'Hub not found');
  }

  hub.isOperational = !hub.isOperational;
  await hub.save();

  // Invalidate cached hub data
  cache.del('hubs:all');

  res.status(200).json({
    success: true,
    data: hub
  });
});
