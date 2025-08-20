import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { ProductController } from '../controllers/ProductController';
import { logger } from '../utils/logger';

const router = express.Router();

// Initialize ProductController
const productController = new ProductController();

// Middleware for request validation
const validateProduct = [
  check('name').notEmpty().withMessage('Product name is required'),
  check('price').isFloat({ gt: 0 }).withMessage('Price must be a number greater than 0'),
  check('description').isString().withMessage('Description must be a string'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// GET /api/products - Retrieve a list of products
router.get('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const products = await productController.getProducts();
    res.json(products);
  } catch (error) {
    logger.error('Error fetching products', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/products - Create a new product
router.post('/', authenticateToken, authorizeRole('admin'), validateProduct, async (req: Request, res: Response) => {
  try {
    const product = await productController.createProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    logger.error('Error creating product', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/:id - Retrieve a product by ID
router.get('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const product = await productController.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    logger.error(`Error fetching product with ID ${req.params.id}`, error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/products/:id - Update a product by ID
router.put('/:id', authenticateToken, authorizeRole('admin'), validateProduct, async (req: Request, res: Response) => {
  try {
    const updatedProduct = await productController.updateProduct(req.params.id, req.body);
    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(updatedProduct);
  } catch (error) {
    logger.error(`Error updating product with ID ${req.params.id}`, error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/products/:id - Delete a product by ID
router.delete('/:id', authenticateToken, authorizeRole('admin'), async (req: Request, res: Response) => {
  try {
    const deleted = await productController.deleteProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(204).send();
  } catch (error) {
    logger.error(`Error deleting product with ID ${req.params.id}`, error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
