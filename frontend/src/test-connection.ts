// Simple test to verify frontend-backend connection
async function testConnection() {
  try {
    console.log('Testing frontend-backend connection...');
    
    // Test health endpoint through proxy
    const healthResponse = await fetch('/health');
    const healthData = await healthResponse.json();
    console.log('Health check (direct):', healthData);
    
    // Test API endpoint through proxy
    const apiResponse = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'test123'
      })
    });
    
    const apiData = await apiResponse.json();
    console.log('API test (through proxy):', apiData);
    
    console.log('Connection test completed successfully!');
  } catch (error) {
    console.error('Connection test failed:', error);
  }
}

// Run the test
testConnection();