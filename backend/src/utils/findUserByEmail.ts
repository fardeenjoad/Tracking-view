import mongoose from 'mongoose';
import User from '../models/User';
import { MONGODB_URI } from '../config/env';

async function findUserByEmail(email: string) {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB\n');

    // Find users with the specified email
    const users = await User.find({ email: email });
    
    console.log(`Found ${users.length} user(s) with email '${email}':`);
    
    if (users.length > 0) {
      users.forEach((user, index) => {
        console.log(`\n${index + 1}. ID: ${user._id}`);
        console.log(`   Name: ${user.name}`);
        console.log(`   Role: ${user.role}`);
        console.log(`   Password (hashed): ${user.password}`);
        console.log(`   Created at: ${user.createdAt}`);
        console.log(`   Updated at: ${user.updatedAt}`);
      });
    } else {
      console.log('No users found with this email');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error finding user by email:', error);
    process.exit(1);
  }
}

// Get email from command line arguments
const email = process.argv[2];
if (!email) {
  console.log('Usage: npx ts-node src/utils/findUserByEmail.ts <email>');
  process.exit(1);
}

findUserByEmail(email);