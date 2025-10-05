# Frontend Service Layer Architecture

This document explains the new service layer architecture implemented in the frontend.

## Overview

The service layer in the frontend provides a clean abstraction between React components and API calls. This separation offers several benefits:

1. **Separation of Concerns**: Components handle UI logic, services handle data fetching
2. **Reusability**: Services can be used by multiple components
3. **Testability**: Services can be tested independently of React components
4. **Maintainability**: API changes only affect the service layer

## Service Structure

### AuthService (`src/services/authService.ts`)

Handles all authentication-related operations:
- User login with token storage
- User registration
- User profile retrieval
- Authentication state management
- Token management

### StaffService (`src/services/staffService.ts`)

Manages staff-related API operations:
- Staff member listing with pagination and search
- Staff member creation, retrieval, update, and deletion

### InventoryService (`src/services/inventoryService.ts`)

Manages inventory API operations:
- Item listing with pagination, search, and filtering
- Low stock item identification
- Item creation, retrieval, update, and deletion

## Benefits of This Architecture

### Before (Direct API Calls in Components)
```javascript
// Component directly making API calls
const StaffList = () => {
  const [staff, setStaff] = useState([]);
  
  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/staff', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await response.json();
        setStaff(data.staff);
      } catch (error) {
        // Handle error
      }
    };
    
    fetchStaff();
  }, []);
  
  // Render staff list
};
```

### After (Service Layer Abstraction)
```javascript
// Component using service
import { StaffService } from '../services';

const StaffList = () => {
  const [staff, setStaff] = useState([]);
  
  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const response = await StaffService.getAll();
        setStaff(response.data.staff);
      } catch (error) {
        // Handle error
      }
    };
    
    fetchStaff();
  }, []);
  
  // Render staff list
};

// Service handling API details
export class StaffService {
  static async getAll() {
    try {
      const response = await staffAPI.getAll();
      return response;
    } catch (error) {
      throw error;
    }
  }
  // ... other methods
}
```

## Implementation Details

### Error Handling

Services propagate errors to components, which can handle them appropriately:

```typescript
// In service
static async getAll() {
  try {
    const response = await staffAPI.getAll();
    return response;
  } catch (error) {
    throw error; // Propagate to component
  }
}

// In component
try {
  const response = await StaffService.getAll();
  setStaff(response.data.staff);
} catch (error) {
  setError(error.message);
  // Show error to user
}
```

### Authentication Management

AuthService handles token storage and retrieval automatically:

```typescript
// Login stores token
static async login(data: LoginData) {
  try {
    const response = await authAPI.login(data.email, data.password);
    localStorage.setItem('token', response.data.token); // Automatic storage
    return response;
  } catch (error) {
    throw error;
  }
}

// API calls automatically use token
const getToken = (): string | null => {
  return localStorage.getItem('token');
};
```

## Service Index (`src/services/index.ts`)

All services are exported through a single index file for easy imports:

```typescript
// Easy import of all services
import { AuthService, StaffService, InventoryService } from '../services';

// Or individual imports
import { AuthService } from '../services/authService';
```

## Usage Examples

### Authenticating a User
```typescript
// In Login component
const handleLogin = async (email, password) => {
  try {
    const response = await AuthService.login({ email, password });
    // Redirect to dashboard
  } catch (error) {
    // Show error message
  }
};
```

### Fetching Staff Members
```typescript
// In StaffList component
const fetchStaff = async (page = 1, search = '') => {
  try {
    const response = await StaffService.getAll({ page, limit: 10, search });
    setStaff(response.data.staff);
    setPagination(response.data.pagination);
  } catch (error) {
    // Handle error
  }
};
```

## Testing Benefits

With this architecture, unit tests can be written for services without needing to render React components:

```typescript
// Test service directly
describe('StaffService', () => {
  it('should fetch all staff members', async () => {
    const mockResponse = { 
      success: true, 
      data: { 
        staff: [], 
        pagination: { current: 1, pages: 1, total: 0 } 
      } 
    };
    
    // Mock the API call
    staffAPI.getAll = jest.fn().mockResolvedValue(mockResponse);
    
    const result = await StaffService.getAll();
    
    expect(result.success).toBe(true);
    expect(staffAPI.getAll).toHaveBeenCalled();
  });
});
```

## Migration Status

- [x] AuthService implemented
- [x] StaffService implemented
- [x] InventoryService implemented
- [x] Service index created
- [x] Test API updated
- [ ] Components updated to use new services (next step)