require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');
const hubs = [
  { name: 'Ahmedabad Central Hub', city: 'Ahmedabad', pincode: '380001', isOperational: true },
  { name: 'Mumbai Andheri Hub', city: 'Mumbai', pincode: '400058', isOperational: true },
  { name: 'Pune Hinjewadi Hub', city: 'Pune', pincode: '411057', isOperational: true },
  { name: 'Delhi Okhla Hub', city: 'Delhi', pincode: '110020', isOperational: false },
];
(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  for (const h of hubs) {
    await Hub.findOneAndUpdate({ name: h.name }, h, { upsert: true, runValidators: true, setDefaultsOnInsert: true });
  }
  console.log(`Seeded ${hubs.length} hubs (1 not operational)`);
  const email = 'agent@swiftparcel.com';
  if (!(await Customer.findOne({ email }))) {
    await Customer.create({ name: 'SwiftParcel Agent', email, password: await bcrypt.hash('Agent@123', 10), role: 'agent' });
    console.log('Created agent account: agent@swiftparcel.com / Agent@123');
  } else {
    console.log('Agent account already exists');
  }
  await mongoose.disconnect();
})();
