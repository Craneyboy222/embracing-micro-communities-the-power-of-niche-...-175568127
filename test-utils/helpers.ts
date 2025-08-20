import { Pool } from 'pg';

export const pool = new Pool({
  user: 'user',
  host: 'localhost',
  database: 'testdb',
  password: 'password',
  port: 5432,
});

export const setupDatabase = async () => {
  // Initialize test database
};