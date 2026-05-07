const mongoose = require('mongoose');
const User = require('./models/User');

require("dotenv").config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/capstone_project').then(async () => {
  const admin = await User.findOne({ email: 'admin@gmail.com' });
  if (admin) {
    admin.password = 'admin123';
    admin.isFirstLogin = false;
    await admin.save();
    console.log('Admin password reset');
  } else {
    await User.create({ name: 'Admin', email: 'admin@gmail.com', password: 'admin123', role: 'admin', isFirstLogin: false });
    console.log('Admin user created');
  }
  mongoose.disconnect();
});
