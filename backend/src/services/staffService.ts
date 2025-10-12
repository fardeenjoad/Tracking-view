// services/staffService.ts
import { createClerkClient } from '@clerk/clerk-sdk-node';
import { CLERK_SECRET_KEY } from '../config/env';
import logger from '../utils/logger';

const clerkClient = createClerkClient({ secretKey: CLERK_SECRET_KEY });

interface StaffData {
  name: string;
  email: string;
  password: string;
  role: string;
  phone?: string;
}

interface UpdateStaffData {
  firstName?: string;
  lastName?: string;
  role?: string;
  phone?: string;
}

export class StaffService {
  static async getAll(page: number = 1, limit: number = 10, search?: string) {
    try {
      // Get all users from Clerk
      const response = await clerkClient.users.getUserList({
        limit: limit,
        offset: (page - 1) * limit,
        query: search || undefined // Search by email or name
      });

      // Filter out admins if needed
      const staff = response.data
        .filter(user => {
          const role = user.publicMetadata?.role as string;
          return role !== 'admin'; // Exclude admins from staff list
        })
        .map(user => ({
          id: user.id,
          name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
          email: user.emailAddresses[0]?.emailAddress || '',
          phone: user.phoneNumbers[0]?.phoneNumber || '',
          role: user.publicMetadata?.role || 'staff',
          createdAt: new Date(user.createdAt)
        }));

      // Get total count (approximate)
      const totalCount = response.totalCount || staff.length;

      return {
        success: true,
        data: {
          staff,
          pagination: {
            page,
            limit,
            total: totalCount,
            pages: Math.ceil(totalCount / limit)
          }
        }
      };
    } catch (error: any) {
      logger.error('Failed to fetch staff from Clerk:', error);
      throw new Error(error.message || 'Failed to fetch staff');
    }
  }

  static async getById(id: string) {
    try {
      const user = await clerkClient.users.getUser(id);
      
      if (!user) {
        throw new Error('Staff member not found');
      }

      const staff = {
        id: user.id,
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
        email: user.emailAddresses[0]?.emailAddress || '',
        phone: user.phoneNumbers[0]?.phoneNumber || '',
        role: user.publicMetadata?.role || 'staff',
        createdAt: new Date(user.createdAt)
      };

      return {
        success: true,
        data: staff
      };
    } catch (error: any) {
      logger.error('Failed to fetch staff by ID from Clerk:', error);
      throw new Error(error.message || 'Failed to fetch staff member');
    }
  }

  static async create(data: StaffData) {
    try {
      // Create user in Clerk
      const user = await clerkClient.users.createUser({
        emailAddress: [data.email],
        password: data.password,
        firstName: data.name.split(' ')[0],
        lastName: data.name.split(' ').slice(1).join(' '),
        phoneNumber: data.phone ? [data.phone] : undefined,
        publicMetadata: {
          role: data.role || 'staff'
        }
      });

      const staff = {
        id: user.id,
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
        email: user.emailAddresses[0]?.emailAddress || '',
        phone: user.phoneNumbers[0]?.phoneNumber || '',
        role: user.publicMetadata?.role || 'staff',
        createdAt: new Date(user.createdAt)
      };

      return {
        success: true,
        data: staff
      };
    } catch (error: any) {
      logger.error('Failed to create staff in Clerk:', error);
      
      if (error.errors?.[0]?.code === 'form_identifier_exists') {
        throw new Error('Staff member already exists with this email');
      }
      
      throw new Error(error.message || 'Failed to create staff member');
    }
  }

  static async update(id: string, data: UpdateStaffData) {
    try {
      // Prevent role change to admin
      if (data.role === 'admin') {
        throw new Error('Cannot change role to admin');
      }

      const updateData: any = {};
      
      if (data.firstName) updateData.firstName = data.firstName;
      if (data.lastName) updateData.lastName = data.lastName;
      
      // Update public metadata for role
      if (data.role) {
        updateData.publicMetadata = { role: data.role };
      }

      const user = await clerkClient.users.updateUser(id, updateData);

      if (!user) {
        throw new Error('Staff member not found');
      }

      const staff = {
        id: user.id,
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
        email: user.emailAddresses[0]?.emailAddress || '',
        phone: user.phoneNumbers[0]?.phoneNumber || '',
        role: user.publicMetadata?.role || 'staff',
        createdAt: new Date(user.createdAt)
      };

      return {
        success: true,
        data: staff
      };
    } catch (error: any) {
      logger.error('Failed to update staff in Clerk:', error);
      throw new Error(error.message || 'Failed to update staff member');
    }
  }

  static async delete(id: string) {
    try {
      await clerkClient.users.deleteUser(id);

      return {
        success: true,
        message: 'Staff member deleted successfully'
      };
    } catch (error: any) {
      logger.error('Failed to delete staff from Clerk:', error);
      
      if (error.status === 404) {
        throw new Error('Staff member not found');
      }
      
      throw new Error(error.message || 'Failed to delete staff member');
    }
  }
}