import mongoose from 'mongoose';
import User from '../models/User';
import { MONGODB_URI } from '../config/env';

async function checkAllUsers() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB\n');

    // Find all users and display detailed information
    const users = await User.find({}).sort({ createdAt: 1 });
    
    console.log(`Found ${users.length} users:`);
    
    for (const user of users) {
      console.log('\n--- User ---');
      console.log('- ID:', user._id);
      console.log('- Name:', `'${user.name}'`);
      console.log('- Email:', `'${user.email}'`);
      console.log('- Role:', user.role);
      console.log('- Password (hashed):', user.password);
      console.log('- Password length:', user.password.length);
      console.log('- Created at:', user.createdAt);
      console.log('- Updated at:', user.updatedAt);
      
      // Check if email has extra spaces
      if (user.email !== user.email.trim()) {
        console.log('  ⚠️  Email has leading/trailing spaces!');
      }
      
      // Check if name has extra spaces
      if (user.name !== user.name.trim()) {
        console.log('  ⚠️  Name has leading/trailing spaces!');
      }
    }
    
    // Check for duplicate emails
    const emailCounts: { [key: string]: number } = {};
    users.forEach(user => {
      const email = user.email.trim().toLowerCase();
      emailCounts[email] = (emailCounts[email] || 0) + 1;
    });
    
    const duplicates = Object.entries(emailCounts).filter(([email, count]) => count > 1);
    
    if (duplicates.length > 0) {
      console.log('\n⚠️  Duplicate emails found:');
      duplicates.forEach(([email, count]) => {
        console.log(`  - '${email}': ${count} users`);
      });
    } else {
      console.log('\n✅ No duplicate emails found');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error checking all users:', error);
    process.exit(1);
  }
}

checkAllUsers();