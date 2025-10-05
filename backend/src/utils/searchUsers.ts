import mongoose from 'mongoose';
import User from '../models/User';
import { MONGODB_URI } from '../config/env';

async function searchUsers(searchTerm: string) {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB\n');

    // Search for users with emails containing the search term (case insensitive)
    const users = await User.find({
      email: { $regex: searchTerm, $options: 'i' }
    });
    
    console.log(`Found ${users.length} user(s) with email containing '${searchTerm}':`);
    
    if (users.length > 0) {
      users.forEach((user, index) => {
        console.log(`\n${index + 1}. ID: ${user._id}`);
        console.log(`   Name: ${user.name}`);
        console.log(`   Email: '${user.email}'`);
        console.log(`   Role: ${user.role}`);
        console.log(`   Password (hashed): ${user.password}`);
        console.log(`   Created at: ${user.createdAt}`);
        console.log(`   Updated at: ${user.updatedAt}`);
      });
    } else {
      console.log('No users found with this search term');
    }
    
    // Also check for users with similar names
    const nameUsers = await User.find({
      name: { $regex: searchTerm, $options: 'i' }
    });
    
    if (nameUsers.length > 0 && searchTerm !== 'admin') {
      console.log(`\nFound ${nameUsers.length} user(s) with name containing '${searchTerm}':`);
      nameUsers.forEach((user, index) => {
        console.log(`\n${index + 1}. ID: ${user._id}`);
        console.log(`   Name: ${user.name}`);
        console.log(`   Email: '${user.email}'`);
        console.log(`   Role: ${user.role}`);
        console.log(`   Password (hashed): ${user.password}`);
        console.log(`   Created at: ${user.createdAt}`);
        console.log(`   Updated at: ${user.updatedAt}`);
      });
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error searching users:', error);
    process.exit(1);
  }
}

// Get search term from command line arguments
const searchTerm = process.argv[2];
if (!searchTerm) {
  console.log('Usage: npx ts-node src/utils/searchUsers.ts <search-term>');
  process.exit(1);
}

searchUsers(searchTerm);