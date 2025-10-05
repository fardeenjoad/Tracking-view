import express from 'express';
import {
  getAllStaff,
  getStaffById,
  createStaff,
  updateStaff,
  deleteStaff
} from '../controllers/staffController';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

/**
 * @route   GET /api/staff
 * @desc    Get all staff members
 * @access  Private (Admin/Manager)
 */
router.get('/', authenticate, authorize('admin', 'manager'), getAllStaff);

/**
 * @route   GET /api/staff/:id
 * @desc    Get a staff member by ID
 * @access  Private (Admin/Manager)
 */
router.get('/:id', authenticate, authorize('admin', 'manager'), getStaffById);

/**
 * @route   POST /api/staff
 * @desc    Create a new staff member
 * @access  Private (Admin)
 */
router.post('/', authenticate, authorize('admin'), createStaff);

/**
 * @route   PUT /api/staff/:id
 * @desc    Update a staff member
 * @access  Private (Admin)
 */
router.put('/:id', authenticate, authorize('admin'), updateStaff);

/**
 * @route   DELETE /api/staff/:id
 * @desc    Delete a staff member
 * @access  Private (Admin)
 */
router.delete('/:id', authenticate, authorize('admin'), deleteStaff);

export default router;