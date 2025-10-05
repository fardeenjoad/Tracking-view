// Test frontend login functionality
async function testFrontendLogin() {
  try {
    console.log('Testing frontend login with default admin credentials...');
    
    // Simulate the same request that the frontend would make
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
    console.log('Frontend login response:', data);
    
    if (data.success) {
      console.log('✅ Frontend login successful!');
      console.log('User:', data.data.user);
      console.log('Token (first 20 chars):', data.data.token.substring(0, 20) + '...');
    } else {
      console.log('❌ Frontend login failed:', data.message);
    }
  } catch (error) {
    console.error('Frontend test failed with error:', error);
  }
}

// Run the test
testFrontendLogin();