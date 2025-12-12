
jest.mock('../models/Product', () => {
  return {
    find: jest.fn().mockResolvedValue([]),
    findById: jest.fn().mockResolvedValue(null)
  };
});

const request = require('supertest');
const app = require('../server');

describe('Products API - GET endpoints', () => {
  it('GET /products should return 200 and JSON array', async () => {
    const res = await request(app).get('/products');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
