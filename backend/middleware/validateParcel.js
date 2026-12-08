const ALLOWED_SERVICES = ['standard', 'express'];
module.exports = (req, res, next) => {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body;
  if (!originHubId) {
    return res.status(400).json({ success: false, message: 'originHubId is required' });
  }
  if (typeof destinationCity !== 'string' || destinationCity.trim() === '') {
    return res.status(400).json({ success: false, message: 'destinationCity must be a non-empty string' });
  }
  if (weightKg === undefined || weightKg === null || weightKg === '' || Number.isNaN(Number(weightKg))) {
    return res.status(400).json({ success: false, message: 'weightKg must be a number' });
  }
  if (serviceType !== undefined && !ALLOWED_SERVICES.includes(serviceType)) {
    return res.status(400).json({ success: false, message: 'serviceType must be standard or express' });
  }
  next();
};
