import mongoose from 'mongoose';
import User from '../models/User';
import { MONGODB_URI } from '../config/env';

async function checkDuplicateEmails() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB\n');

    // Aggregate users by email to find duplicates
    const duplicates = await User.aggregate([
      {
        $group: {
          _id: "$email",
          count: { $sum: 1 },
          users: {
            $push: {
              id: "$_id",
              name: "$name",
              role: "$role",
              createdAt: "$createdAt"
            }
          }
        }
      },
      {
        $match: {
          count: { $gt: 1 }
        }
      }
    ]);
    
    if (duplicates.length > 0) {
      console.log('Found duplicate emails:');
      duplicates.forEach(dup => {
        console.log(`\nEmail: ${dup._id} (Count: ${dup.count})`);
        dup.users.forEach((user: any, index: number) => {
          console.log(`  ${index + 1}. ID: ${user.id}, Name: ${user.name}, Role: ${user.role}, Created: ${user.createdAt}`);
        });
      });
    } else {
      console.log('No duplicate emails found');
    }
    
    // Also check if there's a user with the email you're trying to log in with
    // Replace 'your-email@example.com' with the email you're using
    const loginEmail = 'admin@cafe.com'; // Change this to the email you're using to login
    const users = await User.find({ email: loginEmail });
    
    console.log(`\nUsers with email '${loginEmail}':`);
    if (users.length > 0) {
      users.forEach((user, index) => {
        console.log(`\n${index + 1}. ID: ${user._id}, Name: ${user.name}, Role: ${user.role}`);
        console.log(`   Password (hashed): ${user.password}`);
        console.log(`   Created: ${user.createdAt}`);
      });
    } else {
      console.log('No users found with this email');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error checking duplicate emails:', error);
    process.exit(1);
  }
}

checkDuplicateEmails();