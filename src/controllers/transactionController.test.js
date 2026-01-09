const request = require('supertest');
const app = require('../app');
let token;
let transactionId;

jest.setTimeout(20000); // Increase Jest timeout to 20 seconds for slow DB operations

beforeAll(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

beforeAll(async () => {
    // Register and login a user to get a token
    const email = `txnuser${Date.now()}@example.com`;
    await request(app)
        .post('/users/register')
        .send({ name: 'Txn User', email, password: 'password123' });
    const res = await request(app)
        .post('/users/login')
        .send({ email, password: 'password123' });
    token = res.body.token;
});

describe('Transaction Controller', () => {
    it('should create a transaction', async () => {
        const res = await request(app)
            .post('/transactions')
            .set('Authorization', `Bearer ${token}`)
            .send({
                user: 'mockuserid', // Replace with a valid user id if needed
                type: 'income',
                category: 'salary',
                amount: 1000,
                date: '2026-01-09'
            });
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('transaction');
        transactionId = res.body.transaction._id;
    });

    it('should fetch all transactions', async () => {
        const res = await request(app)
            .get('/transactions')
            .set('Authorization', `Bearer ${token}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('transactions');
    });

    it('should fetch a single transaction by id', async () => {
        const res = await request(app)
            .get(`/transactions/${transactionId}`)
            .set('Authorization', `Bearer ${token}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('transaction');
    });

    it('should update a transaction', async () => {
        const res = await request(app)
            .patch(`/transactions/${transactionId}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ amount: 2000 });
        expect(res.statusCode).toBe(200);
        expect(res.body.transaction.amount).toBe(2000);
    });

    it('should delete a transaction', async () => {
        const res = await request(app)
            .delete(`/transactions/${transactionId}`)
            .set('Authorization', `Bearer ${token}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('transaction');
    });

    it('should get transaction summary', async () => {
        const res = await request(app)
            .get('/transactions/summary')
            .set('Authorization', `Bearer ${token}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('income');
        expect(res.body).toHaveProperty('expense');
    });

    it('should get analytics report', async () => {
        const res = await request(app)
            .get('/transactions/analytics')
            .set('Authorization', `Bearer ${token}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('totalIncome');
        expect(res.body).toHaveProperty('monthlyTrends');
    });
});
