const Parcel = require('../models/Parcel');
const Hub = require('../models/Hub');
const Customer = require('../models/Customer');
const parcelEvents = require('../events/parcelEvents');
const calculateCharge = require('../utils/charge');
const asyncHandler = require('../utils/asyncHandler');
const httpError = require('../utils/httpError');
const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];
exports.createParcel = asyncHandler(async (req, res) => {
  const { originHubId, destinationCity, weightKg, serviceType = 'standard' } = req.body;
  const hub = await Hub.findById(originHubId);
  if (!hub || !hub.isOperational) throw httpError(400, 'Origin hub does not exist or is not operational');
  const weight = Number(weightKg);
  const charge = calculateCharge(weight, serviceType); // any charge sent by the client is ignored
  const trackingId = 'SP' + Date.now() + Math.floor(100 + Math.random() * 900);
  const parcel = await Parcel.create({
    trackingId,
    customerId: req.user.id,
    originHubId,
    destinationCity,
    weightKg: weight,
    serviceType,
    charge,
  });
  const customer = await Customer.findById(req.user.id).select('email');
  parcelEvents.emit('parcel-booked', {
    trackingId: parcel.trackingId,
    destinationCity: parcel.destinationCity,
    email: customer ? customer.email : undefined,
  });

  res.status(201).json({ success: true, data: parcel });
});
exports.getMyParcels = asyncHandler(async (req, res) => {
  const parcels = await Parcel.find({ customerId: req.user.id })
    .sort({ createdAt: -1 })
    .populate('originHubId', 'name city');
  res.status(200).json({ success: true, count: parcels.length, data: parcels });
});
exports.cancelParcel = asyncHandler(async (req, res) => {
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) throw httpError(404, 'Parcel not found');
  if (parcel.customerId.toString() !== req.user.id) throw httpError(403, 'You can cancel only your own parcels');
  if (parcel.status !== 'booked') throw httpError(400, 'Only parcels with status booked can be cancelled');
  parcel.status = 'cancelled';
  await parcel.save();
  await parcel.populate('originHubId', 'name city');
  res.status(200).json({ success: true, data: parcel });
});
exports.updateStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!status) throw httpError(400, 'status is required');
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) throw httpError(404, 'Parcel not found');
  const current = FLOW.indexOf(parcel.status);
  const next = FLOW.indexOf(status);
  if (current === -1) throw httpError(400, `Parcel is ${parcel.status} and cannot be updated`);
  if (next !== current + 1) {
    throw httpError(400, `Invalid move ${parcel.status} -> ${status}. Next allowed status: ${FLOW[current + 1] || 'none'}`);
  }
  parcel.status = status;
  await parcel.save();
  res.status(200).json({ success: true, data: parcel });
});
