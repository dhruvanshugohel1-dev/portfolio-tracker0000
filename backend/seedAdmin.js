const mongoose = require('mongoose');
const User = require('./src/models/User');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://127.0.0.1:27017/portfolio-tracker').then(async () => {
  await User.deleteOne({ email: 'admin@stockfolio.com' });
  const user = await User.create({
    name: 'Super Admin',
    email: 'admin@stockfolio.com',
    password: 'adminpassword123',
    role: 'admin'
  });
  
  // Verify it works during seeding
  const isMatch = await user.matchPassword('adminpassword123');
  console.log(`Password match test: ${isMatch ? 'SUCCESS' : 'FAILED'}`);
  process.exit(0);
});
