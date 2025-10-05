# Frontend-Backend Integration Guide

This guide explains how to use the integrated cafe management system with the connected frontend and backend.

## System Architecture

- **Frontend**: React + TypeScript + Vite + Shadcn UI
- **Backend**: Node.js + Express + TypeScript + MongoDB
- **API Communication**: RESTful APIs with JSON
- **Authentication**: JWT tokens stored in localStorage

## Prerequisites

1. **MongoDB**: Make sure MongoDB is running on your system
2. **Node.js**: Version 14 or higher
3. **npm**: Package manager

## Setup Instructions

### 1. Start the Backend Server

Navigate to the backend directory and start the server:

```bash
cd backend
npm run dev
```

The backend will start on `http://localhost:3000`

### 2. Start the Frontend Development Server

In a separate terminal, navigate to the frontend directory:

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:8080` (or the next available port if 8080 is in use)

## Default User Credentials

The system comes with a default admin user:

- **Email**: admin@cafe.com
- **Password**: admin123

## API Integration Details

### Authentication Flow

1. User logs in with email/password
2. Backend returns JWT token
3. Token is stored in localStorage
4. Token is included in Authorization header for all subsequent requests

### Services Structure

All API calls are handled through service files in `src/services/`:

- `api.ts`: Main API service with all endpoints
- `authService.ts`: Authentication service
- `staffService.ts`: Staff management service
- `inventoryService.ts`: Inventory management service
- `index.ts`: Service exports aggregator
- `AuthContext.tsx`: Authentication context for managing user state

### Protected Routes

The application uses protected routes to ensure only authenticated users can access certain pages:

- `/dashboard` - Requires authentication
- `/staff` - Requires authentication (admin/manager only)
- `/inventory` - Requires authentication

## Key Features

### 1. Authentication
- Login/logout functionality
- JWT token management
- Protected routes

### 2. Staff Management
- View all staff members
- Add new staff members
- Delete staff members
- Search functionality

### 3. Inventory Management
- View all inventory items
- Add new inventory items
- Delete inventory items
- Low stock alerts
- Search functionality

### 4. Dashboard
- Real-time statistics
- Low stock alerts
- Data visualization

## Error Handling

The system includes comprehensive error handling:

- Network errors
- Authentication errors
- Validation errors
- Server errors

All errors are displayed to the user through toast notifications.

## Data Models

### User
```typescript
{
  id: string,
  name: string,
  email: string,
  role: 'admin' | 'manager' | 'staff',
  phone?: string
}
```

### Staff Member
```typescript
{
  _id: string,
  name: string,
  email: string,
  role: string,
  phone?: string,
  createdAt: string,
  updatedAt: string
}
```

### Inventory Item
```typescript
{
  _id: string,
  name: string,
  quantity: number,
  unit: string,
  price: number,
  addedBy: {
    _id: string,
    name: string,
    email: string
  },
  lowStockThreshold?: number,
  createdAt: string,
  updatedAt: string
}
```

## Customization

### Adding New API Endpoints

1. Add new methods to the appropriate service in `src/services/api.ts`
2. Create new components or update existing ones to use the new endpoints
3. Handle loading states and errors appropriately

### Styling

The application uses Tailwind CSS for styling with Shadcn UI components. Custom styles can be added to:
- `src/index.css`
- Individual component files

## Troubleshooting

### Common Issues

1. **API Connection Failed**
   - Ensure backend is running on port 3000
   - Check if MongoDB is running
   - Verify network connectivity

2. **Authentication Errors**
   - Clear localStorage and try logging in again
   - Check if user exists in the database
   - Verify email/password

3. **Data Not Loading**
   - Check browser console for errors
   - Verify API endpoints are working
   - Check MongoDB connection

### Debugging

To debug API calls, you can:
1. Check browser developer tools Network tab
2. Add console.log statements in service files
3. Use the test script in `src/services/test-api.ts`

## Deployment

### Backend Deployment

1. Build the backend:
   ```bash
   cd backend
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

### Frontend Deployment

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Deploy the `dist` folder to your web server

## Security Considerations

1. **JWT Tokens**: Stored in localStorage (consider httpOnly cookies for production)
2. **CORS**: Configured in backend for development
3. **Input Validation**: Implemented on both frontend and backend
4. **Password Security**: Hashed with bcrypt in backend

For production deployment, consider:
- Using HTTPS
- Implementing CSRF protection
- Using httpOnly cookies for tokens
- Adding rate limiting
- Implementing proper logging

## Future Enhancements

1. **Role-based UI**: Show/hide components based on user role
2. **Real-time Updates**: WebSocket integration for live updates
3. **Advanced Reporting**: Charts and analytics
4. **File Upload**: Staff photos and inventory images
5. **Notifications**: System notifications for low stock, etc.