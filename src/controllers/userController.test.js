const request = require('supertest');
const app = require('../app');

jest.setTimeout(20000); // Increase Jest timeout to 20 seconds for slow DB operations

beforeAll(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

describe('User Controller', () => {
    it('should register a new user', async () => {
        const res = await request(app)
            .post('/users/register')
            .send({
                name: 'Test User',
                email: `test${Date.now()}@example.com`,
                password: 'password123',
                preferences: ['food', 'travel']
            });
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('user');
        expect(res.body.user).toHaveProperty('email');
    });

    it('should not register with invalid email', async () => {
        const res = await request(app)
            .post('/users/register')
            .send({
                name: 'Test User',
                email: 'invalidemail',
                password: 'password123'
            });
        expect(res.statusCode).toBe(400);
    });

    it('should login with correct credentials', async () => {
        // Register first
        const email = `login${Date.now()}@example.com`;
        await request(app)
            .post('/users/register')
            .send({ name: 'Login User', email, password: 'password123' });
        // Login
        const res = await request(app)
            .post('/users/login')
            .send({ email, password: 'password123' });
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('token');
    });

    it('should not login with wrong password', async () => {
        const email = `wrongpass${Date.now()}@example.com`;
        await request(app)
            .post('/users/register')
            .send({ name: 'Wrong Pass', email, password: 'password123' });
        const res = await request(app)
            .post('/users/login')
            .send({ email, password: 'wrongpassword' });
        expect(res.statusCode).toBe(401);
    });
});
