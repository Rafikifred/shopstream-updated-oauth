
jest.mock('../models/User', () => {
  return {
    find: jest.fn().mockResolvedValue([]),
    findById: jest.fn().mockResolvedValue(null)
  };
});

const request = require('supertest');
const app = require('../server');

describe('Users API - GET endpoints', () => {
  it('GET /users should return 200 and JSON array', async () => {
    const res = await request(app).get('/users');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
