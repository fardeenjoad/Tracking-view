# Service Layer Architecture

This document explains the new service layer architecture implemented in the backend.

## Overview

The service layer is an abstraction layer between controllers and models that encapsulates business logic. This separation provides several benefits:

1. **Separation of Concerns**: Controllers handle HTTP requests/responses, services handle business logic
2. **Reusability**: Services can be used by multiple controllers or other services
3. **Testability**: Business logic can be tested independently of HTTP requests
4. **Maintainability**: Changes to business logic only affect the service layer

## Service Structure

### AuthService (`src/services/authService.ts`)

Handles all authentication-related business logic:
- User registration with password hashing
- User login with password verification
- JWT token generation
- User profile retrieval

### StaffService (`src/services/staffService.ts`)

Manages staff-related operations:
- Staff member listing with pagination and search
- Staff member creation, retrieval, update, and deletion
- Role management restrictions
- Data validation

### InventoryService (`src/services/inventoryService.ts`)

Manages inventory operations:
- Item listing with pagination, search, and filtering
- Low stock item identification
- Item creation, retrieval, update, and deletion
- Threshold management

## Benefits of This Architecture

### Before (Direct Controller-Model Interaction)
```javascript
// Controller directly interacting with model
export const createStaff = async (req, res) => {
  try {
    // Business logic mixed with HTTP handling
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ /* error response */ });
    }
    
    const staff = new User(data);
    await staff.save();
    
    return res.status(201).json({ /* success response */ });
  } catch (error) {
    return res.status(500).json({ /* error response */ });
  }
};
```

### After (Service Layer Abstraction)
```javascript
// Controller delegating to service
export const createStaff = async (req, res) => {
  try {
    const result = await StaffService.create(req.body);
    return res.status(201).json(result);
  } catch (error) {
    // Handle HTTP-specific error responses
  }
};

// Service containing pure business logic
static async create(data: StaffData) {
  // Business logic only
  const existingStaff = await User.findOne({ email: data.email });
  if (existingStaff) {
    throw new Error('Staff member already exists with this email');
  }
  
  const staff = new User(data);
  await staff.save();
  
  return {
    success: true,
    data: staff
  };
}
```

## Implementation Details

### Error Handling

Services throw descriptive errors that controllers can catch and convert to appropriate HTTP responses:

```typescript
// In service
throw new Error('Staff member already exists with this email');

// In controller
try {
  const result = await StaffService.create(data);
  return res.status(201).json(result);
} catch (error: any) {
  if (error.message === 'Staff member already exists with this email') {
    return res.status(400).json({ success: false, message: error.message });
  }
  return res.status(500).json({ success: false, message: 'Internal server error' });
}
```

### Data Consistency

Services ensure data consistency by:
- Validating input data
- Handling database transactions
- Implementing business rules
- Providing consistent return formats

### Return Format

All services return a consistent format:
```typescript
{
  success: boolean,
  data?: T,           // Success data
  message?: string    // Success or error message
}
```

## Usage Examples

### Creating a Staff Member
```typescript
// Controller
const result = await StaffService.create({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123',
  role: 'staff'
});

// Service handles:
// 1. Checking for existing user
// 2. Password hashing
// 3. User creation
// 4. Returning formatted response
```

### Updating Inventory
```typescript
// Controller
const result = await InventoryService.update(itemId, {
  quantity: 50,
  price: 29.99
});

// Service handles:
// 1. Finding the item
// 2. Updating fields
// 3. Validation
// 4. Returning updated item
```

## Testing Benefits

With this architecture, unit tests can be written for services without needing to mock HTTP requests:

```typescript
// Test service directly
describe('StaffService', () => {
  it('should create a new staff member', async () => {
    const result = await StaffService.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'staff'
    });
    
    expect(result.success).toBe(true);
    expect(result.data.name).toBe('John Doe');
  });
});
```

## Future Extensibility

This architecture makes it easy to add new features:

1. **New Services**: Add new service files for new domains
2. **Service Composition**: Services can use other services
3. **Middleware Integration**: Services can integrate with logging, caching, etc.
4. **Microservices**: Services can be extracted to separate microservices if needed

## Migration Status

- [x] AuthService implemented
- [x] StaffService implemented
- [x] InventoryService implemented
- [x] Controllers updated to use services
- [ ] Tests updated (optional future step)