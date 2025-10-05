// Simple test to verify login functionality
async function testLogin() {
  try {
    console.log('Testing login with default admin credentials...');
    
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'admin@cafe.com',
        password: 'admin123'
      })
    });
    
    const data = await response.json();
    console.log('Login response:', data);
    
    if (data.success) {
      console.log('✅ Login successful!');
      console.log('User:', data.data.user);
      console.log('Token (first 20 chars):', data.data.token.substring(0, 20) + '...');
    } else {
      console.log('❌ Login failed:', data.message);
    }
  } catch (error) {
    console.error('Test failed with error:', error);
  }
}

// Run the test
testLogin();