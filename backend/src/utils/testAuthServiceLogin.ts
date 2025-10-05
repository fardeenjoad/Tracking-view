import mongoose from 'mongoose';
import { AuthService } from '../services/authService';
import { MONGODB_URI } from '../config/env';

async function testAuthServiceLogin() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB\n');

    console.log('Testing AuthService.login with correct credentials...');
    
    try {
      const result = await AuthService.login({
        email: 'admin@cafe.com',
        password: 'admin123'
      });
      
      console.log('✅ Login successful!');
      console.log('- User ID:', result.data.user.id);
      console.log('- User Name:', result.data.user.name);
      console.log('- User Email:', result.data.user.email);
      console.log('- User Role:', result.data.user.role);
      console.log('- Token (first 20 chars):', result.data.token.substring(0, 20) + '...');
    } catch (error: any) {
      console.log('❌ Login failed:', error.message);
    }
    
    console.log('\nTesting AuthService.login with wrong password...');
    
    try {
      const result = await AuthService.login({
        email: 'admin@cafe.com',
        password: 'wrongpassword'
      });
      
      console.log('⚠️  Login should have failed but succeeded!');
    } catch (error: any) {
      console.log('✅ Login correctly failed:', error.message);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error testing AuthService login:', error);
    process.exit(1);
  }
}

testAuthServiceLogin();