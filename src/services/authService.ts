import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { validateLoginInput, validateRegisterInput } from '../validators/authValidators';
import { logger } from '../utils/logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const TOKEN_EXPIRATION = '1h';

interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  profile_data: object;
}

export class AuthService {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = validateRegisterInput(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const { username, email, password } = req.body;

      const client = await pool.connect();
      try {
        const userExists = await client.query('SELECT * FROM users WHERE email = $1 OR username = $2', [email, username]);
        if (userExists.rows.length > 0) {
          return res.status(400).json({ error: 'Username or email already exists.' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const result = await client.query(
          'INSERT INTO users (username, email, password_hash, profile_data) VALUES ($1, $2, $3, $4) RETURNING id, username, email',
          [username, email, passwordHash, JSON.stringify({})]
        );

        const newUser = result.rows[0];

        const token = jwt.sign({ id: newUser.id }, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });

        return res.status(201).json({ user: newUser, token });

      } finally {
        client.release();
      }
    } catch (err) {
      logger.error('Error in register service: ', err);
      next(err);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = validateLoginInput(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const { email, password } = req.body;

      const client = await pool.connect();
      try {
        const result = await client.query('SELECT * FROM users WHERE email = $1', [email]);
        const user = result.rows[0];

        if (!user) {
          return res.status(400).json({ error: 'Invalid email or password.' });
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch) {
          return res.status(400).json({ error: 'Invalid email or password.' });
        }

        const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });

        return res.status(200).json({ user: { id: user.id, username: user.username, email: user.email }, token });

      } finally {
        client.release();
      }
    } catch (err) {
      logger.error('Error in login service: ', err);
      next(err);
    }
  }

  static async authenticateToken(req: Request, res: Response, next: NextFunction) {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Access denied, no token provided.' });
    }

    try {
      const verified = jwt.verify(token, JWT_SECRET);
      req.user = verified;
      next();
    } catch (err) {
      logger.error('Error in authenticateToken service: ', err);
      res.status(401).json({ error: 'Invalid token.' });
    }
  }
}
