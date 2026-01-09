const express = require('express');
const validateTransaction = require('../middleware/validator');
const auth = require('../middleware/auth');
const {
    createTransaction,
    getAllTransactions,
    getTransactionSummary,
    getTransactionById,
    updateTransaction,
    deleteTransaction,
    getAnalyticsReport
} = require('../controllers/transactionController');

const transactionRouter = express.Router();

// Protect all transaction routes with auth middleware
transactionRouter.use(auth);

transactionRouter.post('/', validateTransaction, createTransaction);
transactionRouter.get('/', getAllTransactions);
transactionRouter.get('/summary', getTransactionSummary);
transactionRouter.get('/:id', getTransactionById);
transactionRouter.patch('/:id', updateTransaction);
transactionRouter.delete('/:id', deleteTransaction);
transactionRouter.get('/analytics', getAnalyticsReport);

module.exports = transactionRouter;