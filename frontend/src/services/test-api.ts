// Test script to verify API connection
import { AuthService, StaffService, InventoryService } from './index';

const testAPI = async () => {
  console.log('Testing API connection...');
  
  try {
    // Test health endpoint
    const healthResponse = await fetch('/health');
    const healthData = await healthResponse.json();
    console.log('Health check:', healthData);
    
    // Test login (with default admin credentials)
    try {
      const loginResponse = await AuthService.login({ email: 'admin@cafe.com', password: 'admin123' });
      console.log('Login successful:', loginResponse);
      
      // Test get profile
      const profileResponse = await AuthService.getProfile();
      console.log('Profile:', profileResponse);
      
      // Test get staff
      const staffResponse = await StaffService.getAll({ page: 1, limit: 5 });
      console.log('Staff:', staffResponse);
      
      // Test get inventory
      const inventoryResponse = await InventoryService.getAll({ page: 1, limit: 5 });
      console.log('Inventory:', inventoryResponse);
      
    } catch (loginError) {
      console.log('Login failed (this is expected if no user exists yet):', loginError);
    }
    
    console.log('API test completed successfully!');
  } catch (error) {
    console.error('API test failed:', error);
  }
};

// Run the test
testAPI();