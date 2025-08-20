import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { validateOrder, validateOrderUpdate } from '../validators/orderValidator';
import { Order } from '../types/order';
import jwt from 'jsonwebtoken';
import { logger } from '../utils/logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Middleware for authenticating and authorizing orders
async function authenticateOrder(req: Request, res: Response, next: NextFunction) {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ error: 'No token provided' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Failed to authenticate token' });
  }
}

// Create a new order
eexport const createOrder = async (req: Request, res: Response) => {
  try {
    const { error } = validateOrder(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { userId, items, total } = req.body;
    const client = await pool.connect();
    const result = await client.query(
      'INSERT INTO orders (user_id, items, total, status) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, JSON.stringify(items), total, 'pending']
    );
    client.release();

    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Error creating order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Retrieve orders by user ID
export const getOrdersByUser = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM orders WHERE user_id = $1', [userId]);
    client.release();

    res.status(200).json(result.rows);
  } catch (error) {
    logger.error('Error retrieving orders:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Update an order by ID
export const updateOrder = async (req: Request, res: Response) => {
  try {
    const { error } = validateOrderUpdate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { orderId } = req.params;
    const { items, total, status } = req.body;
    const client = await pool.connect();
    const result = await client.query(
      'UPDATE orders SET items = $1, total = $2, status = $3 WHERE id = $4 RETURNING *',
      [JSON.stringify(items), total, status, orderId]
    );
    client.release();

    if (result.rows.length === 0) return res.status(404).json({ error: 'Order not found' });

    res.status(200).json(result.rows[0]);
  } catch (error) {
    logger.error('Error updating order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Delete an order by ID
export const deleteOrder = async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params;
    const client = await pool.connect();
    const result = await client.query('DELETE FROM orders WHERE id = $1 RETURNING *', [orderId]);
    client.release();

    if (result.rows.length === 0) return res.status(404).json({ error: 'Order not found' });

    res.status(200).json({ message: 'Order deleted successfully' });
  } catch (error) {
    logger.error('Error deleting order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export default {
  authenticateOrder,
  createOrder,
  getOrdersByUser,
  updateOrder,
  deleteOrder,
};