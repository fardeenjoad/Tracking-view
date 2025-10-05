import mongoose from 'mongoose';
import User from '../models/User';
import { MONGODB_URI } from '../config/env';

async function deleteUser(email: string) {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB\n');

    // Delete the user
    const result = await User.deleteOne({ email: email });
    
    if (result.deletedCount > 0) {
      console.log(`✅ User with email '${email}' deleted successfully`);
    } else {
      console.log(`⚠️  No user found with email '${email}'`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error deleting user:', error);
    process.exit(1);
  }
}

// Get email from command line arguments
const email = process.argv[2];
if (!email) {
  console.log('Usage: npx ts-node src/utils/deleteUser.ts <email>');
  process.exit(1);
}

deleteUser(email);