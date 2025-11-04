const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');

// Load environment variables from parent directory
dotenv.config({ path: path.join(__dirname, '../.env') });

const addDateOfBirthToExistingUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Find users without dateOfBirth
    const usersWithoutDOB = await User.find({ dateOfBirth: { $exists: false } });

    if (usersWithoutDOB.length === 0) {
      console.log('All users already have date of birth field');
      process.exit(0);
    }

    console.log(`Found ${usersWithoutDOB.length} users without date of birth`);

    // Update each user with a default date
    for (const user of usersWithoutDOB) {
      user.dateOfBirth = new Date('1990-01-01');
      await user.save();
      console.log(`Updated user: ${user.email}`);
    }

    console.log('\nMigration completed successfully!');
    console.log('Note: All users without DOB have been set to 01/01/1990');
    console.log('You can update individual dates through the admin panel');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

addDateOfBirthToExistingUsers();
