import mongoose from 'mongoose';
import User from '../models/User';
import { MONGODB_URI } from '../config/env';
import bcrypt from 'bcryptjs';

async function checkUserPassword() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB\n');

    // Find the test user
    const user = await User.findOne({ email: 'testadmin@cafe.com' });
    
    if (!user) {
      console.log('User not found');
      process.exit(1);
    }

    console.log('User found:');
    console.log('- Email:', user.email);
    console.log('- Password (hashed):', user.password);
    console.log('- Password length:', user.password.length);
    
    // Test password comparison with the correct password
    const testPassword = 'testadmin123';
    console.log('\nTesting password comparison:');
    console.log('- Test password:', testPassword);
    
    const isMatch = await bcrypt.compare(testPassword, user.password);
    console.log('- Password match:', isMatch);
    
    // Also test with a wrong password
    const wrongPassword = 'wrongpassword';
    const isWrongMatch = await bcrypt.compare(wrongPassword, user.password);
    console.log('- Wrong password match:', isWrongMatch);
    
    process.exit(0);
  } catch (error) {
    console.error('Error checking user password:', error);
    process.exit(1);
  }
}

checkUserPassword();