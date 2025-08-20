import request from 'supertest';
import app from '../app';
import { setupTestDB } from '../test-utils/setup';

setupTestDB();

describe('User Integration Tests', () => {
  it('should retrieve and update user by ID', async () => {
    const newUser = { username: 'integrationUser2', email: 'intuser2@example.com', password: 'password123' };
    const createResponse = await request(app).post('/api/users').send(newUser);
    const userId = createResponse.body.id;

    const getResponse = await request(app).get(`/api/users/${userId}`);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body).toHaveProperty('id', userId);

    const updates = { username: 'updatedIntegrationUser' };
    const updateResponse = await request(app).put(`/api/users/${userId}`).send(updates);
    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.username).toEqual('updatedIntegrationUser');
  });
});