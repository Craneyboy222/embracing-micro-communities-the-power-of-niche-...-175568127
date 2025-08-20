import { query } from './database';

export const seedDatabase = async (seedSQL: string): Promise<void> => {
  try {
    await query(seedSQL);
    console.log('Database seeded successfully');
  } catch (err) {
    console.error('Seeding failed', err);
    throw err;
  }
};

// Example usage
// seedDatabase('INSERT INTO example(name) VALUES('Test');');