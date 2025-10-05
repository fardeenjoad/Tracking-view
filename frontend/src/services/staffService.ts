import { staffAPI } from './api';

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
  static async getAll(params?: { page?: number; limit?: number; search?: string }) {
    try {
      const response = await staffAPI.getAll(params);
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async getById(id: string) {
    try {
      const response = await staffAPI.getById(id);
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async create(data: StaffData) {
    try {
      const response = await staffAPI.create(data);
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async update(id: string, data: UpdateStaffData) {
    try {
      const response = await staffAPI.update(id, data);
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id: string) {
    try {
      const response = await staffAPI.delete(id);
      return response;
    } catch (error) {
      throw error;
    }
  }
}