import express from 'express';
import {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getLowStockItems
} from '../controllers/inventoryController';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

/**
 * @route   GET /api/inventory
 * @desc    Get all inventory items
 * @access  Private
 */
router.get('/', authenticate, getAllItems);

/**
 * @route   GET /api/inventory/low-stock
 * @desc    Get low stock inventory items
 * @access  Private
 */
router.get('/low-stock', authenticate, getLowStockItems);

/**
 * @route   GET /api/inventory/:id
 * @desc    Get an inventory item by ID
 * @access  Private
 */
router.get('/:id', authenticate, getItemById);

/**
 * @route   POST /api/inventory
 * @desc    Create a new inventory item
 * @access  Private (Admin/Manager)
 */
router.post('/', authenticate, authorize('admin', 'manager'), createItem);

/**
 * @route   PUT /api/inventory/:id
 * @desc    Update an inventory item
 * @access  Private (Admin/Manager)
 */
router.put('/:id', authenticate, authorize('admin', 'manager'), updateItem);

/**
 * @route   DELETE /api/inventory/:id
 * @desc    Delete an inventory item
 * @access  Private (Admin)
 */
router.delete('/:id', authenticate, authorize('admin'), deleteItem);

export default router;