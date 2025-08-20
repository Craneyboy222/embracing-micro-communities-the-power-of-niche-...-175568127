import { Pool } from 'pg';

const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const queryDB = async (text: string, params?: any[]) => {
  const start = Date.now();
  const result = await pool.query(text, params);
  const duration = Date.now() - start;
  console.log('Executed query', { text, duration, rows: result.rowCount });
  return result;
};

export const optimizeDbIndexes = () => {
  return pool.query(`
    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    CREATE INDEX IF NOT EXISTS idx_communities_name ON communities(name);
    CREATE INDEX IF NOT EXISTS idx_topics_title ON topics(title);
    CREATE INDEX IF NOT EXISTS idx_posts_topic_id ON posts(topic_id);
    CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON messages(sender_id);
  `);
};

optimizeDbIndexes();