const request = require('supertest');
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const app = require('../src/server');
const User = require('../src/models/User');

beforeAll(async () => {
  process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/taskmanager_test';
  await connectDB();
});

afterAll(async () => {
  await User.deleteMany({});
  await mongoose.connection.close();
});

describe('Auth API', () => {
  const testUser = { name: 'Test User', email: 'test@example.com', password: 'password123' };

  it('POST /api/auth/signup - should create a new user', async () => {
    const res = await request(app).post('/api/auth/signup').send(testUser);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.email).toBe(testUser.email);
  });

  it('POST /api/auth/signup - should reject duplicate email', async () => {
    const res = await request(app).post('/api/auth/signup').send(testUser);
    expect(res.status).toBe(400);
  });

  it('POST /api/auth/login - should login with valid credentials', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: testUser.email, password: testUser.password });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  it('POST /api/auth/login - should reject wrong password', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: testUser.email, password: 'wrong' });
    expect(res.status).toBe(401);
    expect(res.body.message).toBe('Incorrect password. Please try again.');
  });

  it('POST /api/auth/login - should reject non-existent user', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'nobody@example.com', password: 'password123' });
    expect(res.status).toBe(404);
    expect(res.body.message).toBe('No account found with this email. Please sign up first.');
  });

  it('GET /api/auth/me - should return user with valid token', async () => {
    const loginRes = await request(app).post('/api/auth/login').send({ email: testUser.email, password: testUser.password });
    const res = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${loginRes.body.token}`);
    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe(testUser.email);
  });
});
