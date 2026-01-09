const Transaction = require('../models/transactionModel');
const { calculateSummary, saveTransactionToFile } = require('../services/transactionService');
const moment = require('moment');
const { getAnalyticsReportUtil } = require('../utils/analytics');

exports.createTransaction = async (req, res, next) => {
    try {
        const { user, type, category, amount, date } = req.body;
        const transaction = new Transaction({ user, type, category, amount, date });
        const saved = await transaction.save();
        // Persist to file as well
        await saveTransactionToFile(saved.toObject());
        res.status(201).json({ message: 'Transaction added', transaction: saved });
    } catch (err) {
        next(err);
    }
};

exports.getAllTransactions = async (req, res, next) => {
    try {
        const transactions = await Transaction.find();
        res.status(200).json({ transactions });
    } catch (err) {
        next(err);
    }
};

exports.getTransactionSummary = async (req, res, next) => {
    try {
        const transactions = await Transaction.find();
        const summary = calculateSummary(transactions);
        res.status(200).json(summary);
    } catch (err) {
        next(err);
    }
};

exports.getTransactionById = async (req, res, next) => {
    try {
        const transaction = await Transaction.findById(req.params.id);
        if (!transaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }
        res.status(200).json({ transaction });
    } catch (err) {
        next(err);
    }
};

exports.updateTransaction = async (req, res, next) => {
    try {
        const { type, category, amount, date } = req.body;
        const updateFields = {};
        if (type) {
            if (!['income', 'expense'].includes(type)) {
                return res.status(400).json({ message: 'Type must be income or expense.' });
            }
            updateFields.type = type;
        }
        if (category) updateFields.category = category;
        if (amount) updateFields.amount = amount;
        if (date) updateFields.date = date;

        const updatedTransaction = await Transaction.findByIdAndUpdate(
            req.params.id,
            { $set: updateFields },
            { new: true, runValidators: true }
        );
        if (!updatedTransaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }
        res.status(200).json({ message: 'Transaction updated', transaction: updatedTransaction });
    } catch (err) {
        next(err);
    }
};

exports.deleteTransaction = async (req, res, next) => {
    try {
        const deletedTransaction = await Transaction.findByIdAndDelete(req.params.id);
        if (!deletedTransaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }
        res.status(200).json({ message: 'Transaction deleted', transaction: deletedTransaction });
    } catch (err) {
        next(err);
    }
};

exports.getAnalyticsReport = async (req, res, next) => {
    try {
        const result = await getAnalyticsReportUtil(req.query);
        res.json(result);
    } catch (err) {
        next(err);
    }
};
