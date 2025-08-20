import { Request, Response, NextFunction } from 'express';

const rolesPermissions = {
  'admin': ['create', 'read', 'update', 'delete'],
  'user': ['read', 'create'],
  'moderator': ['read', 'create', 'update']
};

export const authorizeRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role;

    if (!rolesPermissions[userRole]?.includes(role)) {
      return res.sendStatus(403);
    }

    next();
  };
};