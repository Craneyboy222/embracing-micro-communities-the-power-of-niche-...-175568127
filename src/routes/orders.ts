import express, { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../middleware/auth';
import { validateOrderRequest, validateOrderId } from '../middleware/validators';
import { createOrder, getOrder, updateOrder, deleteOrder, listOrders } from '../controllers/orderController';
import { logger } from '../middleware/logger';

const router = express.Router();

// Error handler middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// GET /api/orders - Retrieve a list of orders
router.get('/', verifyToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await listOrders(req.user.id);
    res.status(200).json(orders);
  } catch (err) {
    next(err);
  }
});

// POST /api/orders - Create a new order
router.post('/', verifyToken, validateOrderRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order = await createOrder(req.user.id, req.body);
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
});

// GET /api/orders/:id - Retrieve an order by ID
router.get('/:id', verifyToken, validateOrderId, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order = await getOrder(req.user.id, req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(200).json(order);
  } catch (err) {
    next(err);
  }
});

// PUT /api/orders/:id - Update an order by ID
router.put('/:id', verifyToken, validateOrderId, validateOrderRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const updatedOrder = await updateOrder(req.user.id, req.params.id, req.body);
    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found or unauthorized' });
    }
    res.status(200).json(updatedOrder);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/orders/:id - Delete an order by ID
router.delete('/:id', verifyToken, validateOrderId, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const success = await deleteOrder(req.user.id, req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Order not found or unauthorized' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

router.use(errorHandler);

export default router;
