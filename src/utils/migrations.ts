import { query } from './database';

export const runMigration = async (migrationSQL: string): Promise<void> => {
  try {
    await query(migrationSQL);
    console.log('Migration executed successfully');
  } catch (err) {
    console.error('Migration failed', err);
    throw err;
  }
};

// Example usage
// runMigration('CREATE TABLE example(id SERIAL PRIMARY KEY, name VARCHAR(255));');