import request from 'supertest';
import app from '../app';
import { setupTestDB } from '../test-utils/setup';

setupTestDB();

describe('Authentication Integration Tests', () => {
  it('should register and authenticate user', async () => {
    const newUser = { username: 'integrationUser', email: 'intuser@example.com', password: 'password123' };
    const registerResponse = await request(app).post('/api/users').send(newUser);
    expect(registerResponse.status).toBe(201);

    const loginResponse = await request(app).post('/api/auth/login').send({ email: newUser.email, password: newUser.password });
    expect(loginResponse.status).toBe(200);
    expect(loginResponse.body).toHaveProperty('token');
  });
});