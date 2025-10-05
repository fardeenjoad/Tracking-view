# Frontend Integration Guide

This guide explains how to integrate the frontend with the backend API.

## Base URL

With the proxy configuration, all API endpoints are relative to the base URL:
```
/api
```

For direct backend access (without proxy), use:
```
http://localhost:3000/api
```

## Authentication

### Login
To authenticate a user, make a POST request to `/auth/login`:

```javascript
// Example using fetch API
const login = async (email, password) => {
  try {
    // With proxy configuration, use relative URLs
const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Save token to localStorage or state management
      localStorage.setItem('token', data.data.token);
      return data.data;
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};
```

### Using the Token
For all authenticated requests, include the token in the Authorization header:

```javascript
const token = localStorage.getItem('token');

// With proxy configuration, use relative URLs
const response = await fetch('/api/staff', {
  headers: {
    'Authorization': `Bearer ${token}`,
  },
});
```

## Staff Management

### Get All Staff
```javascript
const getAllStaff = async (page = 1, limit = 10, search = '') => {
  const token = localStorage.getItem('token');
  
  // With proxy configuration, use relative URLs
const response = await fetch(`/api/staff?page=${page}&limit=${limit}&search=${search}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  
  return await response.json();
};
```

### Create Staff
```javascript
const createStaff = async (staffData) => {
  const token = localStorage.getItem('token');
  
  // With proxy configuration, use relative URLs
  const response = await fetch('/api/staff', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(staffData),
  });
  
  return await response.json();
};
```

### Update Staff
```javascript
const updateStaff = async (id, staffData) => {
  const token = localStorage.getItem('token');
  
  // With proxy configuration, use relative URLs
  const response = await fetch(`/api/staff/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(staffData),
  });
  
  return await response.json();
};
```

### Delete Staff
```javascript
const deleteStaff = async (id) => {
  const token = localStorage.getItem('token');
  
  // With proxy configuration, use relative URLs
  const response = await fetch(`/api/staff/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  
  return await response.json();
};
```

## Inventory Management

### Get All Inventory Items
```javascript
const getAllInventory = async (page = 1, limit = 10, search = '', lowStockOnly = false) => {
  const token = localStorage.getItem('token');
  
  // With proxy configuration, use relative URLs
const response = await fetch(`/api/inventory?page=${page}&limit=${limit}&search=${search}&lowStockOnly=${lowStockOnly}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  
  return await response.json();
};
```

### Get Low Stock Items
```javascript
const getLowStockItems = async () => {
  const token = localStorage.getItem('token');
  
  // With proxy configuration, use relative URLs
const response = await fetch('/api/inventory/low-stock', {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  
  return await response.json();
};
```

### Create Inventory Item
```javascript
const createInventoryItem = async (itemData) => {
  const token = localStorage.getItem('token');
  
  // With proxy configuration, use relative URLs
const response = await fetch('/api/inventory', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(itemData),
  });
  
  return await response.json();
};
```

### Update Inventory Item
```javascript
const updateInventoryItem = async (id, itemData) => {
  const token = localStorage.getItem('token');
  
  // With proxy configuration, use relative URLs
  const response = await fetch(`/api/inventory/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(itemData),
  });
  
  return await response.json();
};
```

### Delete Inventory Item
```javascript
const deleteInventoryItem = async (id) => {
  const token = localStorage.getItem('token');
  
  // With proxy configuration, use relative URLs
  const response = await fetch(`/api/inventory/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  
  return await response.json();
};
```

## Error Handling

All API responses follow a consistent format:

```javascript
{
  "success": boolean,
  "message": "string", // Present on error or success message
  "data": {} // Present on successful responses
}
```

Handle errors in your frontend code:

```javascript
try {
  // With proxy configuration, use relative URLs
  const response = await fetch('/api/staff');
  const result = await response.json();
  
  if (!result.success) {
    // Handle API error
    console.error('API Error:', result.message);
    // Show error to user
  } else {
    // Handle successful response
    console.log('Data:', result.data);
  }
} catch (error) {
  // Handle network errors
  console.error('Network Error:', error);
}
```

## Role-Based Access

The backend implements role-based access control:
- **Admin**: Full access to all endpoints
- **Manager**: Can manage staff and inventory
- **Staff**: Limited access (mostly read-only)

Check user roles in your frontend to show/hide UI elements:

```javascript
const userRole = getUserRole(); // Implement this based on your auth system

if (userRole === 'admin') {
  // Show admin-only features
}

if (userRole === 'admin' || userRole === 'manager') {
  // Show manager features
}
```

## Environment Variables

For production, update the base URL in your frontend:

```javascript
// In your .env file
REACT_APP_API_BASE_URL=/api

// In your API service
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || '/api';
```