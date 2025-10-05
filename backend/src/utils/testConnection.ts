import mongoose from 'mongoose';
import { MONGODB_URI } from '../config/env';
import logger from './logger';

const testConnection = async (): Promise<void> => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    logger.info('Connected to MongoDB successfully');
    
    // Test basic operations
    const db = mongoose.connection;
    logger.info(`Database name: ${db.name}`);
    logger.info(`Database host: ${db.host}`);
    logger.info(`Database port: ${db.port}`);
    
    // Close connection
    await mongoose.connection.close();
    logger.info('Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    logger.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

testConnection();