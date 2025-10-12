import express from 'express';
import {
  getAllStaff,
  getStaffById,
  createStaff,
  updateStaff,
  deleteStaff
} from '../controllers/staffController';
import { authenticateWithClerk, authorize } from '../middleware/clerkAuth';

const router = express.Router();

/**
 * @route   GET /api/staff
 * @desc    Get all staff members
 * @access  Private (Admin/Manager)
 */
router.get('/', authenticateWithClerk, authorize('admin', 'manager', 'staff'), getAllStaff);

/**
 * @route   GET /api/staff/:id
 * @desc    Get a staff member by ID
 * @access  Private (Admin/Manager)
 */
router.get('/:id', authenticateWithClerk, authorize('admin', 'manager', 'staff'), getStaffById);

/**
 * @route   POST /api/staff
 * @desc    Create a new staff member
 * @access  Private (Admin)
 */
router.post('/', authenticateWithClerk, authorize('admin'), createStaff);

/**
 * @route   PUT /api/staff/:id
 * @desc    Update a staff member
 * @access  Private (Admin)
 */
router.put('/:id', authenticateWithClerk, authorize('admin'), updateStaff);

/**
 * @route   DELETE /api/staff/:id
 * @desc    Delete a staff member
 * @access  Private (Admin)
 */
router.delete('/:id', authenticateWithClerk, authorize('admin'), deleteStaff);

export default router;