const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Customer = require('../models/Customer');
const asyncHandler = require('../utils/asyncHandler');
const httpError = require('../utils/httpError');
exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password) throw httpError(400, 'name, email and password are required');
  if (String(password).length < 6) throw httpError(400, 'Password must be at least 6 characters');
  const hash = await bcrypt.hash(String(password), 10);
  // role is never read from the request body: it always defaults to 'customer'
  const customer = await Customer.create({ name, email, password: hash, phone });
  res.status(201).json({
    success: true,
    message: 'Registration successful',
    data: { id: customer._id, name: customer.name, email: customer.email, phone: customer.phone, role: customer.role },
  });
});
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw httpError(400, 'email and password are required');
  const customer = await Customer.findOne({ email: String(email).toLowerCase() }).select('+password');
  if (!customer || !(await bcrypt.compare(String(password), customer.password))) {
    throw httpError(401, 'Invalid email or password');
  }
  const token = jwt.sign({ id: customer._id, role: customer.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.status(200).json({
    success: true,
    token,
    customer: { id: customer._id, name: customer.name, email: customer.email, role: customer.role },
  });
});
