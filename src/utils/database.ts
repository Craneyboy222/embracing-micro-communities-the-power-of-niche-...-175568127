import { Pool, PoolConfig } from 'pg';
import dotenv from 'dotenv';
import winston from 'winston';
dotenv.config();

const poolConfig: PoolConfig = {
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT) || 5432,
  max: 20,
  idleTimeoutMillis: 30000,
};

const pool = new Pool(poolConfig);

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console({ format: winston.format.simple() }),
  ],
});

export const query = async (text: string, params?: any[]): Promise<any> => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    logger.info('executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err) {
    logger.error('query error', { text, params, err });
    throw err;
  }
};

export const closePool = async (): Promise<void> => {
  try {
    await pool.end();
    logger.info('pool has ended');
  } catch (err) {
    logger.error('error closing pool', { err });
  }
};