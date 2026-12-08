const Hub = require('../models/Hub');
const asyncHandler = require('../utils/asyncHandler');
const httpError = require('../utils/httpError');
exports.getHubs = asyncHandler(async (req, res) => {
  const hubs = await Hub.find().sort({ city: 1 });
  res.status(200).json({ success: true, count: hubs.length, data: hubs });
});
exports.toggleHub = asyncHandler(async (req, res) => {
  const hub = await Hub.findById(req.params.id);
  if (!hub) throw httpError(404, 'Hub not found');
  hub.isOperational = !hub.isOperational;
  await hub.save();
  res.status(200).json({ success: true, data: hub });
});
