import mongoose from 'mongoose';
import User from '../models/User';
import { MONGODB_URI } from '../config/env';
import bcrypt from 'bcryptjs';

async function fixUserPassword() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find the user created through Postman
    const user = await User.findOne({ email: 'admin@cafe.com' }); // Change this to the email you used
    
    if (!user) {
      console.log('User not found');
      process.exit(1);
    }

    console.log('Found user:', user.email);
    console.log('Current password (hashed?):', user.password);
    
    // Check if password is already hashed
    const isHashed = user.password.length > 20 && user.password.includes('$');
    console.log('Is password hashed?', isHashed);
    
    if (!isHashed) {
      // Hash the password
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(user.password, saltRounds);
      user.password = hashedPassword;
      await user.save();
      console.log('Password has been hashed and updated');
    } else {
      console.log('Password is already hashed');
    }

    console.log('User fixed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error fixing user password:', error);
    process.exit(1);
  }
}

fixUserPassword();