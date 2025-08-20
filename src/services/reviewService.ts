import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';

const pool = new Pool();

export const createReview = async (req: Request, res: Response, next: NextFunction) => {
  const { userId, productId, rating, comment } = req.body;
  try {
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }
    const result = await pool.query('INSERT INTO reviews (user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *', [userId, productId, rating, comment]);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Additional review service functions can be added here