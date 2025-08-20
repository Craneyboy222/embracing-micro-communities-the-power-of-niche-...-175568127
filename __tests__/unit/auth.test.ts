import { authenticateUser, registerUser } from '../services/authService';
import { hashPassword } from '../utils/passwordUtils';

describe('Authentication Unit Tests', () => {
  it('should hash password correctly', () => {
    const password = 'securePassword123';
    const hashed = hashPassword(password);
    expect(hashed).not.toEqual(password);
    expect(hashed.length).toBeGreaterThan(password.length);
  });

  it('should register a new user successfully', async () => {
    const newUser = { username: 'testUser', email: 'test@example.com', password: 'password123' };
    const result = await registerUser(newUser);
    expect(result).toHaveProperty('id');
    expect(result.username).toEqual(newUser.username);
  });

  it('should authenticate user with correct credentials', async () => {
    const credentials = { email: 'test@example.com', password: 'password123' };
    const result = await authenticateUser(credentials);
    expect(result).toHaveProperty('token');
  });

  it('should not authenticate user with incorrect password', async () => {
    const credentials = { email: 'test@example.com', password: 'wrongPassword' };
    await expect(authenticateUser(credentials)).rejects.toThrow('Invalid credentials');
  });
});