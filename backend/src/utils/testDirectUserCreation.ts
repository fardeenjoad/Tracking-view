import mongoose from 'mongoose';
import User from '../models/User';
import { MONGODB_URI } from '../config/env';
import bcrypt from 'bcryptjs';

async function testDirectUserCreation() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB\n');

    // Create a user directly without using AuthService
    const plainPassword = 'directtest123';
    
    console.log('Creating user with plain password:', plainPassword);
    
    const user = new User({
      name: 'Direct Test User',
      email: 'directtest@cafe.com',
      password: plainPassword, // This should be hashed by the pre-save hook
      role: 'admin',
      phone: '+91 98765 43210'
    });
    
    console.log('Saving user...');
    await user.save();
    
    console.log('User saved:');
    console.log('- Email:', user.email);
    console.log('- Password (should be hashed):', user.password);
    console.log('- Password length:', user.password.length);
    
    // Test login with the same user
    console.log('\nTesting login with the same user:');
    
    const foundUser = await User.findOne({ email: 'directtest@cafe.com' });
    
    if (!foundUser) {
      console.log('User not found after saving');
      process.exit(1);
    }
    
    console.log('Found user:');
    console.log('- Email:', foundUser.email);
    console.log('- Password (hashed):', foundUser.password);
    
    // Test password comparison
    const isMatch = await bcrypt.compare(plainPassword, foundUser.password);
    console.log('- Password match:', isMatch);
    
    process.exit(0);
  } catch (error) {
    console.error('Error in direct user creation test:', error);
    process.exit(1);
  }
}

testDirectUserCreation();