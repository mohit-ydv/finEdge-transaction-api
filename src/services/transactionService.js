const fs = require('fs/promises');
const path = require('path');

// Service for transaction summary calculations
function calculateSummary(transactions) {
    let income = 0;
    let expense = 0;
    transactions.forEach(txn => {
        if (txn.type === 'income') {
            income += txn.amount;
        } else if (txn.type === 'expense') {
            expense += txn.amount;
        }
    });
    return {
        income,
        expense,
        balance: income - expense
    };
}

const TRANSACTION_FILE = path.join(__dirname, '../data/transactions.json');

async function saveTransactionToFile(transaction) {
    try {
        let transactions = [];
        try {
            const data = await fs.readFile(TRANSACTION_FILE, 'utf-8');
            transactions = JSON.parse(data);
        } catch (err) {
            // If file doesn't exist or is empty, start with empty array
            if (err.code !== 'ENOENT') throw err;
        }
        transactions.push(transaction);
        await fs.writeFile(TRANSACTION_FILE, JSON.stringify(transactions, null, 2));
    } catch (err) {
        throw new Error('Failed to save transaction to file: ' + err.message);
    }
}

module.exports = {
    calculateSummary,
    saveTransactionToFile
};
