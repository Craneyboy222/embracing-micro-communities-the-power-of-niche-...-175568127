/* Validation rules */
import { body, check } from 'express-validator';

export const userRegistrationValidation = [
  body('username').isLength({ min: 4 }).withMessage('Username must be at least 4 characters long'),
  body('email').isEmail().withMessage('Email is not valid'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
];

export const communityCreationValidation = [
  body('name').isLength({ min: 3 }).withMessage('Community name must be at least 3 characters long'),
  body('description').isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
];
