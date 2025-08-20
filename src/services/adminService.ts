import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../middlewares/authMiddleware';
import { User } from '../models/User';

class AdminService {
  public async getAllUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const users = await User.findAll();
      res.status(200).json(users);
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public async changeUserRole(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { userId, newRole } = req.body;
      const user = await User.findByPk(userId);
      if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
      }
      user.role = newRole;
      await user.save();
      res.status(200).json({ message: 'User role updated successfully' });
    } catch (error) {
      console.error('Error updating user role:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const adminService = new AdminService();