import { seedDatabase } from '../utils/seeding';

const seedSQL = `
  INSERT INTO users (username, email, password_hash, profile_data) VALUES
  ('john_doe', 'john@example.com', 'hashed_password', '{}'),
  ('jane_smith', 'jane@example.com', 'hashed_password', '{}');

  INSERT INTO communities (name, description, creator_id) VALUES
  ('Tech Enthusiasts', 'A community for tech lovers', 1),
  ('Book Club', 'A community for book readers', 2);

  INSERT INTO topics (title, community_id) VALUES
  ('Latest Gadgets', 1),
  ('Fiction Books', 2);

  INSERT INTO posts (content, topic_id, author_id) VALUES
  ('Check out this new phone!', 1, 1),
  ('Have you read this book?', 2, 2);

  INSERT INTO messages (sender_id, receiver_id, content) VALUES
  (1, 2, 'Hello Jane!'),
  (2, 1, 'Hi John!');
`;

export const runSeeding = async (): Promise<void> => {
  try {
    await seedDatabase(seedSQL);
    console.log('Seeding completed');
  } catch (err) {
    console.error('Seeding error', err);
  }
};

// Example usage
// runSeeding();