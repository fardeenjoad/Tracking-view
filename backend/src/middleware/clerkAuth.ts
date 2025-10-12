// middleware/clerkAuth.ts
import { Request, Response, NextFunction } from 'express';
import { createClerkClient } from '@clerk/clerk-sdk-node';
import { CLERK_SECRET_KEY } from '../config/env';
import logger from '../utils/logger';

const clerkClient = createClerkClient({ secretKey: CLERK_SECRET_KEY });

declare global {
  namespace Express {
    interface Request {
      auth?: any;
    }
  }
}

export const authenticateWithClerk = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.replace('Bearer ', '');
    
    logger.info('Authentication attempt:', { 
      hasAuthHeader: !!authHeader, 
      hasToken: !!token,
      tokenLength: token?.length
    });
    
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: 'Access denied. No token provided.' 
      });
    }

    // ✅ CORRECT: Verify JWT token, not session
    const verifiedToken = await clerkClient.verifyToken(token);
    
    logger.info('Token verified successfully:', { 
      userId: verifiedToken.sub,
      sessionId: verifiedToken.sid 
    });
    
    // Get user details from Clerk
    const user = await clerkClient.users.getUser(verifiedToken.sub);
    
    logger.info('User details retrieved:', { 
      userId: user.id, 
      email: user.emailAddresses[0]?.emailAddress,
      role: user.publicMetadata?.role
    });
    
    // Add Clerk user info to request
    (req as any).auth = {
      userId: user.id,
      sessionId: verifiedToken.sid,
      email: user.emailAddresses[0]?.emailAddress,
      name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
      role: (user.publicMetadata.role as string) || 'staff'
    };

    next();
    
  } catch (error: any) {
    logger.error('Clerk authentication error:', error);
    
    // Better error messages
    if (error.status === 401 || error.message?.includes('expired')) {
      return res.status(401).json({ 
        success: false, 
        message: 'Token expired. Please sign in again.' 
      });
    }
    
    return res.status(401).json({ 
      success: false, 
      message: 'Invalid token.',
      detail: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const authorize = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): any => {
    if (!(req as any).auth) {
      return res.status(401).json({ 
        success: false, 
        message: 'Access denied. No user found.' 
      });
    }

    const auth = (req as any).auth;
    
    logger.info('Authorization check:', { 
      userRole: auth.role, 
      requiredRoles: roles,
      userId: auth.userId
    });
    
    if (!roles.includes(auth.role)) {
      return res.status(403).json({ 
        success: false, 
        message: `Access denied. Required role: ${roles.join(' or ')}. Your role: ${auth.role}` 
      });
    }

    next();
  };
};