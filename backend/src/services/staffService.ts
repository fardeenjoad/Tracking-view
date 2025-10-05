import User from '../models/User';

interface StaffData {
  name: string;
  email: string;
  password: string;
  role: string;
  phone?: string;
}

interface UpdateStaffData {
  name?: string;
  email?: string;
  role?: string;
  phone?: string;
}

export class StaffService {
  static async getAll(page: number = 1, limit: number = 10, search?: string) {
    try {
      // Create filter object
      const filter: any = { role: { $ne: 'admin' } }; // Exclude admins from staff list
      
      // Add search functionality
      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { phone: { $regex: search, $options: 'i' } }
        ];
      }

      // Calculate skip for pagination
      const skip = (page - 1) * limit;

      // Get staff members
      const staff = await User.find(filter)
        .select('-password')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

      // Get total count for pagination
      const total = await User.countDocuments(filter);

      return {
        success: true,
        data: {
          staff,
          pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
          }
        }
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch staff');
    }
  }

  static async getById(id: string) {
    try {
      const staff = await User.findById(id).select('-password');
      if (!staff) {
        throw new Error('Staff member not found');
      }

      return {
        success: true,
        data: staff
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch staff member');
    }
  }

  static async create(data: StaffData) {
    try {
      // Check if staff already exists
      const existingStaff = await User.findOne({ email: data.email });
      if (existingStaff) {
        throw new Error('Staff member already exists with this email');
      }

      // Create staff member
      const staff = new User(data);
      await staff.save();

      // Remove password from response
      const staffObject: any = staff.toObject();
      delete staffObject.password;

      return {
        success: true,
        data: staffObject
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to create staff member');
    }
  }

  static async update(id: string, data: UpdateStaffData) {
    try {
      // Prevent role change to admin
      if (data.role === 'admin') {
        throw new Error('Cannot change role to admin');
      }

      const staff = await User.findByIdAndUpdate(
        id,
        { $set: data },
        { new: true, runValidators: true }
      ).select('-password');

      if (!staff) {
        throw new Error('Staff member not found');
      }

      return {
        success: true,
        data: staff
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to update staff member');
    }
  }

  static async delete(id: string) {
    try {
      const staff = await User.findByIdAndDelete(id);
      if (!staff) {
        throw new Error('Staff member not found');
      }

      return {
        success: true,
        message: 'Staff member deleted successfully'
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to delete staff member');
    }
  }
}