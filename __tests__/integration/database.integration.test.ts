import supertest from 'supertest';
import app from '../src/app';

describe('API Integration Tests', () => {
  test('Create and fetch user', async () => {
    const response = await supertest(app)
      .post('/api/users')
      .send({ username: 'integrationUser', email: 'integration@example.com', password: 'password123' });
    expect(response.status).toBe(201);

    const userId = response.body.id;
    const userResponse = await supertest(app).get(`/api/users/${userId}`);
    expect(userResponse.status).toBe(200);
    expect(userResponse.body.username).toBe('integrationUser');
  });

  test('Create and fetch community', async () => {
    const userResponse = await supertest(app)
      .post('/api/users')
      .send({ username: 'communityUser', email: 'communityuser@example.com', password: 'password123' });
    const userId = userResponse.body.id;

    const communityResponse = await supertest(app)
      .post('/api/communities')
      .send({ name: 'Integration Community', description: 'Integration community description', creatorId: userId });
    expect(communityResponse.status).toBe(201);

    const communityId = communityResponse.body.id;
    const fetchedCommunity = await supertest(app).get(`/api/communities/${communityId}`);
    expect(fetchedCommunity.status).toBe(200);
    expect(fetchedCommunity.body.name).toBe('Integration Community');
  });
});