import mongoose from 'mongoose';
import User from '../models/User';
import { MONGODB_URI } from '../config/env';
import bcrypt from 'bcryptjs';

async function debugLogin() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find the user
    const user = await User.findOne({ email: 'admin@cafe.com' });
    
    if (!user) {
      console.log('User not found');
      process.exit(1);
    }

    console.log('User found:');
    console.log('- Email:', user.email);
    console.log('- Password (hashed):', user.password);
    console.log('- Password length:', user.password.length);
    
    // Test password comparison
    const testPassword = 'admin123';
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
    console.error('Error debugging login:', error);
    process.exit(1);
  }
}

debugLogin();