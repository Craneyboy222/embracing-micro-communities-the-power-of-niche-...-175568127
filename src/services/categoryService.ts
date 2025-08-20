import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';

const pool = new Pool();

export const createCategory = async (req: Request, res: Response, next: NextFunction) => {
  const { name, description } = req.body;
  try {
    const result = await pool.query('INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *', [name, description]);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating category:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Additional category service functions can be added here