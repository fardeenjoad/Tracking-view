import { AuthService } from '../services/authService';

async function testLogin() {
  try {
    console.log('Testing login with default admin credentials...');
    
    const result = await AuthService.login({
      email: 'admin@cafe.com',
      password: 'admin123'
    });
    
    console.log('Login successful!');
    console.log('User:', result.data.user);
    console.log('Token:', result.data.token.substring(0, 20) + '...'); // Show first 20 chars of token
    
    console.log('\nTesting login with invalid credentials...');
    
    try {
      await AuthService.login({
        email: 'invalid@example.com',
        password: 'wrongpassword'
      });
      console.log('ERROR: Login should have failed!');
    } catch (error: any) {
      console.log('Login correctly failed with message:', error.message);
    }
    
  } catch (error: any) {
    console.error('Test failed:', error.message);
  }
}

testLogin();