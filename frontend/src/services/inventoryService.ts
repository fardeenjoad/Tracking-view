import { inventoryAPI } from './api';

interface InventoryData {
  name: string;
  quantity: number;
  unit: string;
  price: number;
  lowStockThreshold?: number;
}

interface UpdateInventoryData {
  name?: string;
  quantity?: number;
  unit?: string;
  price?: number;
  lowStockThreshold?: number;
}

export class InventoryService {
  static async getAll(params?: { page?: number; limit?: number; search?: string; lowStockOnly?: boolean }) {
    try {
      const response = await inventoryAPI.getAll(params);
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async getLowStock() {
    try {
      const response = await inventoryAPI.getLowStock();
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async getById(id: string) {
    try {
      const response = await inventoryAPI.getById(id);
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async create(data: InventoryData) {
    try {
      const response = await inventoryAPI.create(data);
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async update(id: string, data: UpdateInventoryData) {
    try {
      const response = await inventoryAPI.update(id, data);
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id: string) {
    try {
      const response = await inventoryAPI.delete(id);
      return response;
    } catch (error) {
      throw error;
    }
  }
}