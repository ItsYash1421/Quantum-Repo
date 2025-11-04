const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');

// Load environment variables from parent directory
dotenv.config({ path: path.join(__dirname, '../.env') });

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Check if admin exists
    const adminExists = await User.findOne({ email: 'admin@example.com' });

    if (adminExists) {
      console.log('Admin user already exists');
      process.exit(0);
    }

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      dateOfBirth: new Date('1990-01-01'),
      email: 'admin@example.com',
      password: 'admin123',
      role: 'Admin',
      status: 'Active'
    });

    console.log('Admin user created successfully');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');

    // Create some sample users
    const sampleUsers = [
      {
        name: 'Michael Holz',
        dateOfBirth: new Date('1985-04-10'),
        email: 'michael@example.com',
        password: 'password123',
        role: 'Admin',
        status: 'Active'
      },
      {
        name: 'Paula Wilson',
        dateOfBirth: new Date('1992-05-08'),
        email: 'paula@example.com',
        password: 'password123',
        role: 'Publisher',
        status: 'Active'
      },
      {
        name: 'Antonio Moreno',
        dateOfBirth: new Date('1988-11-05'),
        email: 'antonio@example.com',
        password: 'password123',
        role: 'Publisher',
        status: 'Suspended'
      },
      {
        name: 'Mary Saveley',
        dateOfBirth: new Date('1995-06-09'),
        email: 'mary@example.com',
        password: 'password123',
        role: 'Reviewer',
        status: 'Active'
      },
      {
        name: 'Martin Sommer',
        dateOfBirth: new Date('1987-12-08'),
        email: 'martin@example.com',
        password: 'password123',
        role: 'Moderator',
        status: 'Inactive'
      }
    ];

    await User.insertMany(sampleUsers);
    console.log('Sample users created successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

seedAdmin();
