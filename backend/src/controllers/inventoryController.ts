import { Request, Response } from 'express';
import { InventoryService } from '../services/inventoryService';
import logger from '../utils/logger';

export const getAllItems = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { page = 1, limit = 10, search = '', lowStockOnly = false } = req.query;
    const pageNumber = parseInt(page as string, 10);
    const limitNumber = parseInt(limit as string, 10);

    const result = await InventoryService.getAll(pageNumber, limitNumber, search as string, lowStockOnly === 'true');

    // Calculate total inventory value
    const totalValue = result.data.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);

    // Find low stock items
    const lowStockItems = await InventoryService.getLowStock();

    return res.status(200).json({
      success: true,
      data: {
        items: result.data.items,
        statistics: {
          totalValue,
          lowStockItems: lowStockItems.data.length
        },
        pagination: {
          current: pageNumber,
          pages: result.data.pagination.pages,
          total: result.data.pagination.total
        }
      }
    });
  } catch (error: any) {
    logger.error('Get all inventory items error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};

export const getItemById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const result = await InventoryService.getById(id);

    return res.status(200).json({
      success: true,
      data: { item: result.data }
    });
  } catch (error: any) {
    logger.error('Get inventory item by ID error:', error);
    if (error.message === 'Inventory item not found') {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};

export const createItem = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { name, quantity, unit, price, lowStockThreshold } = req.body;

    // Get user ID from Clerk authentication
    const auth = (req as any).auth;
    
    if (!auth || !auth.userId) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    // Create inventory item with addedBy field
    const result = await InventoryService.create({
      name,
      quantity,
      unit,
      price,
      lowStockThreshold,
      addedBy: auth.userId // ✅ Pass Clerk user ID
    });

    return res.status(201).json({
      success: true,
      message: 'Inventory item created successfully',
      data: { item: result.data }
    });
  } catch (error: any) {
    logger.error('Create inventory item error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};

export const updateItem = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const { name, quantity, unit, price, lowStockThreshold } = req.body;

    const result = await InventoryService.update(id, { name, quantity, unit, price, lowStockThreshold });

    return res.status(200).json({
      success: true,
      message: 'Inventory item updated successfully',
      data: { item: result.data }
    });
  } catch (error: any) {
    logger.error('Update inventory item error:', error);
    if (error.message === 'Inventory item not found') {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};

export const deleteItem = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const result = await InventoryService.delete(id);

    return res.status(200).json({
      success: true,
      message: result.message
    });
  } catch (error: any) {
    logger.error('Delete inventory item error:', error);
    if (error.message === 'Inventory item not found') {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};

export const getLowStockItems = async (req: Request, res: Response): Promise<Response> => {
  try {
    const result = await InventoryService.getLowStock();

    return res.status(200).json({
      success: true,
      data: { items: result.data }
    });
  } catch (error: any) {
    logger.error('Get low stock items error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};