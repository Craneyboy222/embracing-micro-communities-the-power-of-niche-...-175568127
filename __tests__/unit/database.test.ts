import { Pool } from 'pg';
import { createUser, getUserById, updateUser, deleteUser, createCommunity, getCommunityById } from '../src/database';

const pool = new Pool({
  user: 'testuser',
  host: 'localhost',
  database: 'testdb',
  password: 'testpassword',
  port: 5432,
});

describe('Database Unit Tests', () => {
  afterEach(async () => {
    await pool.query('DELETE FROM users');
    await pool.query('DELETE FROM communities');
  });

  test('Create and retrieve user', async () => {
    const user = await createUser(pool, 'testuser', 'test@example.com', 'hashedpassword');
    const retrievedUser = await getUserById(pool, user.id);
    expect(retrievedUser.username).toBe('testuser');
  });

  test('Update user', async () => {
    const user = await createUser(pool, 'testuser', 'test@example.com', 'hashedpassword');
    await updateUser(pool, user.id, { email: 'new@example.com' });
    const updatedUser = await getUserById(pool, user.id);
    expect(updatedUser.email).toBe('new@example.com');
  });

  test('Delete user', async () => {
    const user = await createUser(pool, 'testuser', 'test@example.com', 'hashedpassword');
    await deleteUser(pool, user.id);
    const deletedUser = await getUserById(pool, user.id);
    expect(deletedUser).toBeNull();
  });

  test('Create and retrieve community', async () => {
    const user = await createUser(pool, 'communitycreator', 'creator@example.com', 'hashedpassword');
    const community = await createCommunity(pool, 'Test Community', 'This is a test community', user.id);
    const retrievedCommunity = await getCommunityById(pool, community.id);
    expect(retrievedCommunity.name).toBe('Test Community');
  });
});