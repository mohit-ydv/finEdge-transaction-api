const Transaction = require('../models/transactionModel');
const moment = require('moment');
const cache = require('./cache');

async function getAnalyticsReportUtil(query) {
    const cacheKey = JSON.stringify(query);
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    const { category, startDate, endDate } = query;
    let filter = {};
    if (category) filter.category = category;
    if (startDate || endDate) {
        filter.date = {};
        if (startDate) filter.date.$gte = new Date(startDate);
        if (endDate) filter.date.$lte = new Date(endDate);
    }
    const transactions = await Transaction.find(filter);
    let income = 0, expense = 0;
    transactions.forEach(txn => {
        if (txn.type === 'income') income += txn.amount;
        else if (txn.type === 'expense') expense += txn.amount;
    });
    // Monthly trends
    const monthly = {};
    transactions.forEach(txn => {
        const month = moment(txn.date).format('YYYY-MM');
        if (!monthly[month]) monthly[month] = { income: 0, expense: 0 };
        if (txn.type === 'income') monthly[month].income += txn.amount;
        else if (txn.type === 'expense') monthly[month].expense += txn.amount;
    });
    const result = {
        totalIncome: income,
        totalExpense: expense,
        balance: income - expense,
        monthlyTrends: monthly
    };
    cache.set(cacheKey, result, 60); // cache for 60 seconds
    return result;
}

module.exports = {
    getAnalyticsReportUtil
};
