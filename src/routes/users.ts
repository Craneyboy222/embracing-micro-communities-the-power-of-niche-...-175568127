import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { authenticateJWT } from '../middleware/authMiddleware';

const router = express.Router();
const pool = new Pool();

// Constants
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Helper functions
const generateToken = (userId: number): string => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '1h' });
};

// Error handling middleware
const handleErrors = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validation error handling middleware
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to register a new user
router.post(
  '/',
  [
    body('username').isString().isLength({ min: 3 }),
    body('email').isEmail(),
    body('password').isLength({ min: 6 })
  ],
  handleValidationErrors,
  async (req: Request, res: Response) => {
    const { username, email, password } = req.body;
    try {
      const passwordHash = await bcrypt.hash(password, 10);
      const result = await pool.query(
        'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id',
        [username, email, passwordHash]
      );
      const userId = result.rows[0].id;
      const token = generateToken(userId);
      res.status(201).json({ token, userId });
    } catch (err) {
      if ((err as any).code === '23505') {
        return res.status(400).json({ error: 'Username or email already exists' });
      }
      handleErrors(err, req, res, () => {});
    }
  }
);

// Route to authenticate a user
router.post(
  '/login',
  [
    body('email').isEmail(),
    body('password').exists()
  ],
  handleValidationErrors,
  async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
      const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      const user = result.rows[0];
      const isValid = await bcrypt.compare(password, user.password_hash);
      if (!isValid) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      const token = generateToken(user.id);
      res.json({ token, userId: user.id });
    } catch (err) {
      handleErrors(err, req, res, () => {});
    }
  }
);

// Route to retrieve a user by ID
router.get(
  '/:id',
  [
    param('id').isInt()
  ],
  handleValidationErrors,
  authenticateJWT,
  async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
      const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(result.rows[0]);
    } catch (err) {
      handleErrors(err, req, res, () => {});
    }
  }
);

// Route to update a user by ID
router.put(
  '/:id',
  [
    param('id').isInt(),
    body('profile_data').isObject()
  ],
  handleValidationErrors,
  authenticateJWT,
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const { profile_data } = req.body;
    try {
      const result = await pool.query(
        'UPDATE users SET profile_data = $1 WHERE id = $2 RETURNING *',
        [profile_data, id]
      );
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(result.rows[0]);
    } catch (err) {
      handleErrors(err, req, res, () => {});
    }
  }
);

// Route to delete a user by ID
router.delete(
  '/:id',
  [
    param('id').isInt()
  ],
  handleValidationErrors,
  authenticateJWT,
  async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
      const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.status(204).send();
    } catch (err) {
      handleErrors(err, req, res, () => {});
    }
  }
);

export default router;