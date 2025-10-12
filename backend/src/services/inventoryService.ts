import Inventory from '../models/Inventory';

interface InventoryData {
  name: string;
  quantity: number;
  unit: string;
  price: number;
  lowStockThreshold?: number;
  addedBy: string; // ✅ Required field
}

interface UpdateInventoryData {
  name?: string;
  quantity?: number;
  unit?: string;
  price?: number;
  lowStockThreshold?: number;
}

export class InventoryService {
  static async getAll(page: number = 1, limit: number = 10, search?: string, lowStockOnly?: boolean) {
    try {
      // Create filter object
      const filter: any = {};
      
      // Add search functionality
      if (search) {
        filter.name = { $regex: search, $options: 'i' };
      }
      
      // Add low stock filter
      if (lowStockOnly) {
        filter.$expr = { $lte: ["$quantity", "$lowStockThreshold"] };
      }

      // Calculate skip for pagination
      const skip = (page - 1) * limit;

      // Get inventory items
      const items = await Inventory.find(filter)
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

      // Get total count for pagination
      const total = await Inventory.countDocuments(filter);

      return {
        success: true,
        data: {
          items,
          pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
          }
        }
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch inventory');
    }
  }

  static async getLowStock() {
    try {
      const items = await Inventory.find({
        $expr: { $lte: ["$quantity", "$lowStockThreshold"] }
      }).sort({ quantity: 1 });

      return {
        success: true,
        data: items
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch low stock items');
    }
  }

  static async getById(id: string) {
    try {
      const item = await Inventory.findById(id);
      if (!item) {
        throw new Error('Inventory item not found');
      }

      return {
        success: true,
        data: item
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch inventory item');
    }
  }

  static async create(data: InventoryData) {
    try {
      // ✅ Validate required field
      if (!data.addedBy) {
        throw new Error('User ID (addedBy) is required');
      }

      // Set default low stock threshold if not provided
      if (!data.lowStockThreshold) {
        data.lowStockThreshold = Math.max(1, Math.floor(data.quantity * 0.1));
      }

      // Create inventory item with all fields including addedBy
      const item = new Inventory({
        name: data.name,
        quantity: data.quantity,
        unit: data.unit,
        price: data.price,
        lowStockThreshold: data.lowStockThreshold,
        addedBy: data.addedBy // ✅ Include addedBy field
      });
      
      await item.save();

      return {
        success: true,
        data: item
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to create inventory item');
    }
  }

  static async update(id: string, data: UpdateInventoryData) {
    try {
      const item = await Inventory.findByIdAndUpdate(
        id,
        { $set: data },
        { new: true, runValidators: true }
      );

      if (!item) {
        throw new Error('Inventory item not found');
      }

      return {
        success: true,
        data: item
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to update inventory item');
    }
  }

  static async delete(id: string) {
    try {
      const item = await Inventory.findByIdAndDelete(id);
      if (!item) {
        throw new Error('Inventory item not found');
      }

      return {
        success: true,
        message: 'Inventory item deleted successfully'
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to delete inventory item');
    }
  }
}