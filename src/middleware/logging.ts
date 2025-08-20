import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

// Logging middleware using morgan
export const loggingMiddleware = morgan('combined');

// Custom logging middleware for additional info
export const customLogger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`Request Method: ${req.method}, Request URL: ${req.url}`);
  next();
};