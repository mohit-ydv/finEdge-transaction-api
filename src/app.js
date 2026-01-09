require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const userRouter = require('./routes/userRoutes');
const transactionRouter = require('./routes/transactionRoutes');
const logger = require('./middleware/logger');
const rateLimit = require('express-rate-limit');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Rate limiter middleware
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
    message: { message: 'Too many requests, please try again later.' }
});
app.use(limiter);

app.use(logger);

// Health check route
app.get('/health', (req, res, next) => {
    const dbState = mongoose.connection.readyState;
    if (dbState === 1) { // 1 = connected
        res.status(200).json({ message: 'Server is running', db: 'connected' });
    } else {
        const err = new Error('Server is running, but DB is not connected');
        err.status = 500;
        next(err);
    }
});

app.use('/users', userRouter);
app.use('/transactions', transactionRouter);

// 404 handler for unknown routes
app.use((req, res, next) => {
    res.status(404).json({ message: 'Route not found' });
});

// Global error handler middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        message: err.message || 'Internal Server Error'
    });
});

module.exports = app;

