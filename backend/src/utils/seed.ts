import mongoose from 'mongoose';
import User from '../models/User';
import Inventory from '../models/Inventory';
import { MONGODB_URI } from '../config/env';
import logger from './logger';

const seedDatabase = async (): Promise<void> => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    logger.info('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Inventory.deleteMany({});
    logger.info('Cleared existing data');

    // Create admin user
    const admin = new User({
      name: 'Admin User',
      email: 'admin@cafe.com',
      password: 'admin123',
      role: 'admin',
      phone: '+91 98765 43210'
    });

    await admin.save();
    logger.info('Created admin user');

    // Create sample staff members
    const staffMembers = [
      {
        name: 'Rajesh Kumar',
        email: 'rajesh@cafe.com',
        password: 'rajesh123',
        role: 'staff',
        phone: '+91 98765 43211'
      },
      {
        name: 'Priya Sharma',
        email: 'priya@cafe.com',
        password: 'priya123',
        role: 'staff',
        phone: '+91 98765 43212'
      },
      {
        name: 'Amit Patel',
        email: 'amit@cafe.com',
        password: 'amit123',
        role: 'manager',
        phone: '+91 98765 43213'
      }
    ];

    for (const staffData of staffMembers) {
      const staff = new User(staffData);
      await staff.save();
    }
    logger.info('Created sample staff members');

    // Create sample inventory items
    const inventoryItems = [
      {
        name: 'Coffee Beans',
        quantity: 50,
        unit: 'kg',
        price: 800,
        addedBy: admin._id,
        lowStockThreshold: 10
      },
      {
        name: 'Milk',
        quantity: 100,
        unit: 'liters',
        price: 50,
        addedBy: admin._id,
        lowStockThreshold: 20
      },
      {
        name: 'Sugar',
        quantity: 30,
        unit: 'kg',
        price: 40,
        addedBy: admin._id,
        lowStockThreshold: 5
      },
      {
        name: 'Tea Leaves',
        quantity: 25,
        unit: 'kg',
        price: 600,
        addedBy: admin._id,
        lowStockThreshold: 5
      },
      {
        name: 'Cups',
        quantity: 1000,
        unit: 'pcs',
        price: 5,
        addedBy: admin._id,
        lowStockThreshold: 100
      }
    ];

    for (const itemData of inventoryItems) {
      const item = new Inventory(itemData);
      await item.save();
    }
    logger.info('Created sample inventory items');

    logger.info('Database seeding completed successfully');
    process.exit(0);
  } catch (error) {
    logger.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();