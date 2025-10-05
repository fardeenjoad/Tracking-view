import { Request, Response } from 'express';
import { StaffService } from '../services/staffService';
import logger from '../utils/logger';

export const getAllStaff = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const pageNumber = parseInt(page as string, 10);
    const limitNumber = parseInt(limit as string, 10);

    const result = await StaffService.getAll(pageNumber, limitNumber, search as string);

    return res.status(200).json({
      success: true,
      data: {
        staff: result.data.staff,
        pagination: {
          current: pageNumber,
          pages: result.data.pagination.pages,
          total: result.data.pagination.total
        }
      }
    });
  } catch (error: any) {
    logger.error('Get all staff error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    });
  }
};

export const getStaffById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const result = await StaffService.getById(id);

    return res.status(200).json({
      success: true,
      data: { staff: result.data }
    });
  } catch (error: any) {
    logger.error('Get staff by ID error:', error);
    if (error.message === 'Staff member not found') {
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

export const createStaff = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { name, email, password, role, phone } = req.body;

    const result = await StaffService.create({
      name,
      email,
      password,
      role: role || 'staff',
      phone
    });

    return res.status(201).json({
      success: true,
      message: 'Staff member created successfully',
      data: { staff: result.data }
    });
  } catch (error: any) {
    logger.error('Create staff error:', error);
    if (error.message === 'Staff member already exists with this email') {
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

export const updateStaff = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const { name, email, role, phone } = req.body;

    const result = await StaffService.update(id, { name, email, role, phone });

    return res.status(200).json({
      success: true,
      message: 'Staff member updated successfully',
      data: { staff: result.data }
    });
  } catch (error: any) {
    logger.error('Update staff error:', error);
    if (error.message === 'Staff member not found') {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }
    if (error.message === 'Cannot change role to admin') {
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

export const deleteStaff = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const result = await StaffService.delete(id);

    return res.status(200).json({
      success: true,
      message: result.message
    });
  } catch (error: any) {
    logger.error('Delete staff error:', error);
    if (error.message === 'Staff member not found') {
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