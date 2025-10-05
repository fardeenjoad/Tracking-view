import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import logger from '../utils/logger';

export const register = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { name, email, password, role, phone } = req.body;

    const result = await AuthService.register({
      name,
      email,
      password,
      role: role || 'staff',
      phone
    });

    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: result.data
    });
  } catch (error: any) {
    logger.error('Registration error:', error);
    if (error.message === 'User already exists with this email') {
      return res.status(400).json({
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

export const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    // Log the raw request body for debugging
    logger.info('Raw login request body:', { body: req.body });
    
    const { email, password } = req.body;
    
    // Log the parsed request body for debugging
    logger.info('Login request body:', { email, password: password ? '[REDACTED]' : 'undefined' });
    
    // Check if email and password are provided
    if (!email || !password) {
      logger.warn('Missing email or password in login request');
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    const result = await AuthService.login({ email, password });

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result.data
    });
  } catch (error: any) {
    logger.error('Login error:', error);
    if (error.message === 'Invalid credentials') {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};

export const getProfile = async (req: Request, res: Response): Promise<Response> => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    const userId = req.user._id as unknown as string;
    const result = await AuthService.getProfile(userId);

    return res.status(200).json({
      success: true,
      data: {
        user: result.data
      }
    });
  } catch (error: any) {
    logger.error('Get profile error:', error);
    if (error.message === 'User not found') {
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