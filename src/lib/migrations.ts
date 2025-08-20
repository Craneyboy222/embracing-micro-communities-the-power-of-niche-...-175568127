import { DatabaseService } from '../services/DatabaseService';

export const runMigrations = async (dbService: DatabaseService) => {
  const migrations = [
    'CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, username VARCHAR(255) UNIQUE NOT NULL, email VARCHAR(255) UNIQUE NOT NULL, password_hash VARCHAR(255) NOT NULL, profile_data JSONB);',
    'CREATE TABLE IF NOT EXISTS communities (id SERIAL PRIMARY KEY, name VARCHAR(255) UNIQUE NOT NULL, description TEXT, creator_id INTEGER REFERENCES users(id), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);',
    'CREATE TABLE IF NOT EXISTS topics (id SERIAL PRIMARY KEY, title VARCHAR(255) NOT NULL, community_id INTEGER REFERENCES communities(id), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);',
    'CREATE TABLE IF NOT EXISTS posts (id SERIAL PRIMARY KEY, content TEXT NOT NULL, topic_id INTEGER REFERENCES topics(id), author_id INTEGER REFERENCES users(id), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);',
    'CREATE TABLE IF NOT EXISTS messages (id SERIAL PRIMARY KEY, sender_id INTEGER REFERENCES users(id), receiver_id INTEGER REFERENCES users(id), content TEXT NOT NULL, sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);'
  ];

  for (const migration of migrations) {
    await dbService.query(migration);
  }
  console.log('Migrations completed successfully.');
};
