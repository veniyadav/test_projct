require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const email = 'admin@example.com';
  const exists = await User.findOne({ email });
  if (exists) { console.log('Admin exists'); process.exit(0); }
  const password = await bcrypt.hash('Admin@123', 10);
  const user = new User({ name: 'Administrator', email, password, role: 'admin' });
  await user.save();
  console.log('Admin created: admin@example.com / Admin@123');
  process.exit(0);
})();