import request from 'supertest';
import app from '../app';

describe('API Unit Tests', () => {
  it('should return 200 for GET /api/users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  it('should create a new user with POST /api/users', async () => {
    const newUser = { username: 'newUser', email: 'newuser@example.com', password: 'password123' };
    const response = await request(app).post('/api/users').send(newUser);
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});