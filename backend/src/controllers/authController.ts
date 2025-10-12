import { Request, Response } from 'express';
import logger from '../utils/logger';

export const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    // With Clerk, login is handled on the frontend
    // This endpoint is kept for compatibility but will return a message
    return res.status(200).json({
      success: true,
      message: 'Login with Clerk is handled on the frontend. Please use the Clerk login component.',
      data: null
    });
  } catch (error: any) {
    logger.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};

export const getProfile = async (req: Request, res: Response): Promise<Response> => {
  try {
    // With Clerk, we get user info from the auth object added by middleware
    if (!(req as any).auth) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    const auth = (req as any).auth;
    
    // Return the user info from Clerk
    return res.status(200).json({
      success: true,
      data: {
        user: {
          id: auth.userId,
          name: auth.name,
          email: auth.email,
          role: auth.role
        }
      }
    });
  } catch (error: any) {
    logger.error('Get profile error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};

// This endpoint is kept for compatibility but will be handled by Clerk
export const register = async (req: Request, res: Response): Promise<Response> => {
  try {
    return res.status(200).json({
      success: true,
      message: 'Registration is handled by Clerk. Please use the Clerk signup component.',
      data: null
    });
  } catch (error: any) {
    logger.error('Registration error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};