import express from 'express';
import {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getLowStockItems
} from '../controllers/inventoryController';
import { authenticateWithClerk, authorize } from '../middleware/clerkAuth';

const router = express.Router();

/**
 * @route   GET /api/inventory
 * @desc    Get all inventory items
 * @access  Private
 */
router.get('/', authenticateWithClerk, getAllItems);

/**
 * @route   GET /api/inventory/low-stock
 * @desc    Get low stock inventory items
 * @access  Private
 */
router.get('/low-stock', authenticateWithClerk, getLowStockItems);

/**
 * @route   GET /api/inventory/:id
 * @desc    Get an inventory item by ID
 * @access  Private
 */
router.get('/:id', authenticateWithClerk, getItemById);

/**
 * @route   POST /api/inventory
 * @desc    Create a new inventory item
 * @access  Private (Admin/Manager)
 */
router.post('/', authenticateWithClerk, authorize('admin', 'manager', 'staff'), createItem);

/**
 * @route   PUT /api/inventory/:id
 * @desc    Update an inventory item
 * @access  Private (Admin/Manager)
 */
router.put('/:id', authenticateWithClerk, authorize('admin', 'manager', 'staff'), updateItem);

/**
 * @route   DELETE /api/inventory/:id
 * @desc    Delete an inventory item
 * @access  Private (Admin)
 */
router.delete('/:id', authenticateWithClerk, authorize('admin'), deleteItem);

export default router;