# API Documentation

## Service Layer Architecture

This API implements a service layer architecture for better separation of concerns:

- **Controllers**: Handle HTTP requests/responses (`src/controllers/`)
- **Services**: Contain business logic (`src/services/`)
- **Models**: Handle data persistence (`src/models/`)

This architecture provides better testability, maintainability, and scalability.

## Authentication

### Register a new user
**POST** `/api/auth/register`

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "role": "admin|manager|staff",
  "phone": "string (optional)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "string",
      "name": "string",
      "email": "string",
      "role": "string",
      "phone": "string"
    },
    "token": "string"
  }
}
```

### Login
**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "string",
      "name": "string",
      "email": "string",
      "role": "string",
      "phone": "string"
    },
    "token": "string"
  }
}
```

### Get User Profile
**GET** `/api/auth/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "name": "string",
      "email": "string",
      "role": "string",
      "phone": "string"
    }
  }
}
```

## Staff Management

### Get All Staff
**GET** `/api/staff`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search term

**Response:**
```json
{
  "success": true,
  "data": {
    "staff": [
      {
        "id": "string",
        "name": "string",
        "email": "string",
        "role": "string",
        "phone": "string",
        "createdAt": "date",
        "updatedAt": "date"
      }
    ],
    "pagination": {
      "current": "number",
      "pages": "number",
      "total": "number"
    }
  }
}
```

### Get Staff by ID
**GET** `/api/staff/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "staff": {
      "id": "string",
      "name": "string",
      "email": "string",
      "role": "string",
      "phone": "string",
      "createdAt": "date",
      "updatedAt": "date"
    }
  }
}
```

### Create Staff
**POST** `/api/staff`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "role": "admin|manager|staff",
  "phone": "string (optional)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Staff member created successfully",
  "data": {
    "staff": {
      "id": "string",
      "name": "string",
      "email": "string",
      "role": "string",
      "phone": "string",
      "createdAt": "date",
      "updatedAt": "date"
    }
  }
}
```

### Update Staff
**PUT** `/api/staff/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "role": "admin|manager|staff",
  "phone": "string (optional)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Staff member updated successfully",
  "data": {
    "staff": {
      "id": "string",
      "name": "string",
      "email": "string",
      "role": "string",
      "phone": "string",
      "createdAt": "date",
      "updatedAt": "date"
    }
  }
}
```

### Delete Staff
**DELETE** `/api/staff/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Staff member deleted successfully"
}
```

## Inventory Management

### Get All Inventory Items
**GET** `/api/inventory`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search term
- `lowStockOnly` (optional): Boolean to filter low stock items

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "string",
        "name": "string",
        "quantity": "number",
        "unit": "string",
        "price": "number",
        "addedBy": {
          "id": "string",
          "name": "string",
          "email": "string"
        },
        "lowStockThreshold": "number",
        "createdAt": "date",
        "updatedAt": "date"
      }
    ],
    "statistics": {
      "totalValue": "number",
      "lowStockItems": "number"
    },
    "pagination": {
      "current": "number",
      "pages": "number",
      "total": "number"
    }
  }
}
```

### Get Low Stock Items
**GET** `/api/inventory/low-stock`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "string",
        "name": "string",
        "quantity": "number",
        "unit": "string",
        "price": "number",
        "addedBy": {
          "id": "string",
          "name": "string",
          "email": "string"
        },
        "lowStockThreshold": "number",
        "createdAt": "date",
        "updatedAt": "date"
      }
    ]
  }
}
```

### Get Inventory Item by ID
**GET** `/api/inventory/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "item": {
      "id": "string",
      "name": "string",
      "quantity": "number",
      "unit": "string",
      "price": "number",
      "addedBy": {
        "id": "string",
        "name": "string",
        "email": "string"
      },
      "lowStockThreshold": "number",
      "createdAt": "date",
      "updatedAt": "date"
    }
  }
}
```

### Create Inventory Item
**POST** `/api/inventory`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "string",
  "quantity": "number",
  "unit": "string",
  "price": "number",
  "lowStockThreshold": "number (optional)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Inventory item created successfully",
  "data": {
    "item": {
      "id": "string",
      "name": "string",
      "quantity": "number",
      "unit": "string",
      "price": "number",
      "addedBy": {
        "id": "string",
        "name": "string",
        "email": "string"
      },
      "lowStockThreshold": "number",
      "createdAt": "date",
      "updatedAt": "date"
    }
  }
}
```

### Update Inventory Item
**PUT** `/api/inventory/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "string",
  "quantity": "number",
  "unit": "string",
  "price": "number",
  "lowStockThreshold": "number (optional)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Inventory item updated successfully",
  "data": {
    "item": {
      "id": "string",
      "name": "string",
      "quantity": "number",
      "unit": "string",
      "price": "number",
      "addedBy": {
        "id": "string",
        "name": "string",
        "email": "string"
      },
      "lowStockThreshold": "number",
      "createdAt": "date",
      "updatedAt": "date"
    }
  }
}
```

### Delete Inventory Item
**DELETE** `/api/inventory/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Inventory item deleted successfully"
}
```