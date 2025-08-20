/* Constants configuration */
export const APP_NAME = 'Enterprise App';
export const API_VERSION = 'v1';
export const SUPPORT_EMAIL = 'support@enterpriseapp.com';
export const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY || 'your-secure-default-jwt-key';
export const JWT_EXPIRATION = '1h';
export const MAX_LOGIN_ATTEMPTS = 5;
export const LOCK_TIME = 2 * 60 * 60 * 1000; // 2 hours
