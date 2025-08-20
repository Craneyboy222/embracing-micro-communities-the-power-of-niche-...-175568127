import { Pool } from 'pg';
import { User } from '../models/User';

class UserRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<User | null> {
    try {
      const result = await this.pool.query('SELECT * FROM users WHERE id = $1', [id]);
      if (result.rows.length) {
        return result.rows[0];
      }
      return null;
    } catch (error) {
      console.error('Error finding user by id:', error);
      throw new Error('Database error');
    }
  }

  async create(user: Partial<User>): Promise<User> {
    const { username, email, password_hash, profile_data } = user;
    try {
      const result = await this.pool.query(
        'INSERT INTO users (username, email, password_hash, profile_data) VALUES ($1, $2, $3, $4) RETURNING *',
        [username, email, password_hash, profile_data]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Database error');
    }
  }

  async update(id: number, user: Partial<User>): Promise<User | null> {
    const { username, email, password_hash, profile_data } = user;
    try {
      const result = await this.pool.query(
        'UPDATE users SET username = $1, email = $2, password_hash = $3, profile_data = $4 WHERE id = $5 RETURNING *',
        [username, email, password_hash, profile_data, id]
      );
      if (result.rows.length) {
        return result.rows[0];
      }
      return null;
    } catch (error) {
      console.error('Error updating user:', error);
      throw new Error('Database error');
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM users WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting user:', error);
      throw new Error('Database error');
    }
  }
}

export default UserRepository;