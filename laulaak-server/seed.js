const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

dotenv.config();

const seedUsers = async () => {
  try {

    console.log("MONGODB_URI:");
    console.log(process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI);

    // Clear existing users for a fresh start (optional, I will just create if they don't exist)
    // await User.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('User123', salt);

    const users = [
      {
        username: 'Laulaak',
        password: adminPassword,
        role: 'admin'
      }
    ];

    for (let u of users) {
      const exists = await User.findOne({ username: u.username });
      if (!exists) {
        await User.create(u);
        console.log(`Created user: ${u.username}`);
      } else {
        console.log(`User already exists: ${u.username}`);
      }
    }

    console.log('Database seeded!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedUsers();
