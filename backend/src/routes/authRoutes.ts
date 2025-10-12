import express from 'express';
import { register, login, getProfile } from '../controllers/authController';
import { authenticateWithClerk } from '../middleware/clerkAuth';

const router = express.Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user (handled by Clerk)
 * @access  Public
 */
router.post('/register', register);

/**
 * @route   POST /api/auth/login
 * @desc    Login user (handled by Clerk)
 * @access  Public
 */
router.post('/login', login);

/**
 * @route   GET /api/auth/profile
 * @desc    Get user profile (protected by Clerk)
 * @access  Private
 */
router.get('/profile', authenticateWithClerk, getProfile);

export default router;