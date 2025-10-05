# Cafe Management System - Backend

A production-level backend for cafe management system built with Node.js, Express, and MongoDB.

## Features

- User authentication with JWT
- Staff management (CRUD operations)
- Inventory management (CRUD operations)
- Role-based access control
- Logging and error handling
- Security middleware (Helmet, CORS)
- API documentation

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **TypeScript** - Type safety
- **JWT** - Authentication
- **Bcrypt.js** - Password hashing
- **Winston** - Logging
- **Helmet** - Security headers
- **Cors** - Cross-origin resource sharing

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the backend directory:
   ```bash
   cd backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

5. Update the `.env` file with your configuration:
   ```
   NODE_ENV=development
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/cafe_management
   JWT_SECRET=your_jwt_secret_here
   JWT_EXPIRES_IN=1d
   ```

## Running the Application

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm run build
npm start
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires authentication)

### Staff Management

- `GET /api/staff` - Get all staff members (Admin/Manager)
- `GET /api/staff/:id` - Get a staff member by ID (Admin/Manager)
- `POST /api/staff` - Create a new staff member (Admin)
- `PUT /api/staff/:id` - Update a staff member (Admin)
- `DELETE /api/staff/:id` - Delete a staff member (Admin)

### Inventory Management

- `GET /api/inventory` - Get all inventory items
- `GET /api/inventory/low-stock` - Get low stock inventory items
- `GET /api/inventory/:id` - Get an inventory item by ID
- `POST /api/inventory` - Create a new inventory item (Admin/Manager)
- `PUT /api/inventory/:id` - Update an inventory item (Admin/Manager)
- `DELETE /api/inventory/:id` - Delete an inventory item (Admin)

## Project Structure

```
backend/
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── services/        # Business logic services
│   ├── utils/           # Utility functions
│   ├── app.ts           # Express app
│   └── server.ts        # Server entry point
├── .env                 # Environment variables
├── .gitignore           # Git ignore file
├── package.json         # NPM dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── README.md            # Project documentation
```

## Environment Variables

| Variable         | Description              | Default Value                    |
|------------------|--------------------------|----------------------------------|
| NODE_ENV         | Application environment  | development                      |
| PORT             | Server port              | 3000                             |
| MONGODB_URI      | MongoDB connection URI   | mongodb://localhost:27017/cafe_management |
| JWT_SECRET       | JWT secret key           | cafe_management_secret_key_2025  |
| JWT_EXPIRES_IN   | JWT expiration time      | 1d                               |
| LOGGING_LEVEL    | Logging level            | info                             |

## Role-Based Access Control

- **Admin**: Full access to all features
- **Manager**: Can manage staff and inventory
- **Staff**: Can view inventory and profile

## Logging

The application uses Winston for logging. Logs are stored in the `logs/` directory:
- `error.log` - Error logs
- `combined.log` - All logs

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Helmet for security headers
- CORS configuration
- Input validation
- Rate limiting (to be implemented)

## Development

### Code Structure

1. **Models**: Define the data structure and schema
2. **Services**: Contain business logic
3. **Controllers**: Handle HTTP requests/responses
4. **Routes**: Define the API endpoints
5. **Middleware**: Handle authentication and authorization
6. **Utils**: Helper functions and utilities

### Adding New Features

1. Create a new model in `src/models/`
2. Create a controller in `src/controllers/`
3. Define routes in `src/routes/`
4. Add the route to `src/app.ts`

## Testing

To run tests (to be implemented):
```bash
npm test
```

## Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Set environment variables for production

3. Start the application:
   ```bash
   npm start
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.