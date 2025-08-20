import { SecurityConfig } from '../types/security';

export const securityConfig: SecurityConfig = {
  jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret',
  encryptionSecret: process.env.ENCRYPTION_SECRET || 'your_encryption_secret',
  saltRounds: 10
};

export const JWT_SECRET = securityConfig.jwtSecret;
export const ENCRYPTION_SECRET = securityConfig.encryptionSecret;
export const SALT_ROUNDS = securityConfig.saltRounds;