import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { Logger } from '../utils/logger';

interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  profile_data: Record<string, any>;
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const secret = process.env.JWT_SECRET || 'your_jwt_secret';

export class ProductService {
  static async registerUser(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { username, email, password } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);

      const result = await pool.query(
        'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *',
        [username, email, hashedPassword]
      );

      const user: User = result.rows[0];
      const token = jwt.sign({ id: user.id }, secret, { expiresIn: '1h' });

      res.status(201).json({ user, token });
    } catch (error) {
      Logger.error('Error registering user:', error);
      next(error);
    }
  }

  static async authenticateUser(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;
      const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

      if (result.rows.length === 0) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const user: User = result.rows[0];
      const isMatch = await bcrypt.compare(password, user.password_hash);

      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const token = jwt.sign({ id: user.id }, secret, { expiresIn: '1h' });

      res.status(200).json({ user, token });
    } catch (error) {
      Logger.error('Error authenticating user:', error);
      next(error);
    }
  }

  static async getUserById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      const user: User = result.rows[0];
      res.status(200).json(user);
    } catch (error) {
      Logger.error('Error retrieving user by ID:', error);
      next(error);
    }
  }

  // Add similar methods for updating, deleting users, and other entities like communities, topics, etc.

  static async errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
    Logger.error('Unhandled error:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

export default ProductService;