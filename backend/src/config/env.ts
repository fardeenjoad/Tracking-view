import dotenv from 'dotenv';

dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
export const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cafe_management';
export const JWT_SECRET = process.env.JWT_SECRET || 'cafe_management_secret_key';
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1d';
export const LOGGING_LEVEL = process.env.LOGGING_LEVEL || 'info';

// Clerk configuration
export const CLERK_SECRET_KEY = process.env.CLERK_SECRET_KEY || '';
export const CLERK_PUBLISHABLE_KEY = process.env.CLERK_PUBLISHABLE_KEY || '';