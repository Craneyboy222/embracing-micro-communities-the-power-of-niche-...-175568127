import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { isAdmin } from '../middleware/auth';
import { User, Community, Topic, Post, Message } from '../models';
import logger from '../utils/logger';

const router = express.Router();

// Middleware for handling validation errors
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Get all users
router.get('/users', isAdmin, async (req: Request, res: Response) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    logger.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a user by ID
router.delete('/users/:id', isAdmin, [param('id').isInt()], handleValidationErrors, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const user = await User.destroy({ where: { id } });
    if (user) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (error) {
    logger.error(`Error deleting user with ID ${id}:`, error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all communities
router.get('/communities', isAdmin, async (req: Request, res: Response) => {
  try {
    const communities = await Community.findAll();
    res.json(communities);
  } catch (error) {
    logger.error('Error fetching communities:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a community by ID
router.delete('/communities/:id', isAdmin, [param('id').isInt()], handleValidationErrors, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const community = await Community.destroy({ where: { id } });
    if (community) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Community not found' });
    }
  } catch (error) {
    logger.error(`Error deleting community with ID ${id}:`, error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all topics
router.get('/topics', isAdmin, async (req: Request, res: Response) => {
  try {
    const topics = await Topic.findAll();
    res.json(topics);
  } catch (error) {
    logger.error('Error fetching topics:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a topic by ID
router.delete('/topics/:id', isAdmin, [param('id').isInt()], handleValidationErrors, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const topic = await Topic.destroy({ where: { id } });
    if (topic) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Topic not found' });
    }
  } catch (error) {
    logger.error(`Error deleting topic with ID ${id}:`, error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all posts
router.get('/posts', isAdmin, async (req: Request, res: Response) => {
  try {
    const posts = await Post.findAll();
    res.json(posts);
  } catch (error) {
    logger.error('Error fetching posts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a post by ID
router.delete('/posts/:id', isAdmin, [param('id').isInt()], handleValidationErrors, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const post = await Post.destroy({ where: { id } });
    if (post) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Post not found' });
    }
  } catch (error) {
    logger.error(`Error deleting post with ID ${id}:`, error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all messages
router.get('/messages', isAdmin, async (req: Request, res: Response) => {
  try {
    const messages = await Message.findAll();
    res.json(messages);
  } catch (error) {
    logger.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a message by ID
router.delete('/messages/:id', isAdmin, [param('id').isInt()], handleValidationErrors, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const message = await Message.destroy({ where: { id } });
    if (message) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Message not found' });
    }
  } catch (error) {
    logger.error(`Error deleting message with ID ${id}:`, error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
