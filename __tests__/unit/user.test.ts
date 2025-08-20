import { getUserById, updateUser } from '../services/userService';

describe('User Unit Tests', () => {
  it('should retrieve user by ID', async () => {
    const userId = 1;
    const user = await getUserById(userId);
    expect(user).toHaveProperty('id', userId);
    expect(user).toHaveProperty('username');
  });

  it('should update user information successfully', async () => {
    const userId = 1;
    const updates = { username: 'updatedUser' };
    const updatedUser = await updateUser(userId, updates);
    expect(updatedUser.username).toEqual('updatedUser');
  });

  it('should throw error for non-existent user ID', async () => {
    const userId = 999;
    await expect(getUserById(userId)).rejects.toThrow('User not found');
  });
});