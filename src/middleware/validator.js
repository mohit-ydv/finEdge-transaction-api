const validateTransaction = (req, res, next) => {
    const {user, type, category, amount} = req.body;
    if (!user || !type || !category || amount == null) {
        return res.status(400).json({ message: 'Missing required fields: user, type, category, amount' });
    }
    if (typeof amount !== 'number' || amount <= 0) {
        return res.status(400).json({ message: 'Amount must be a positive number.' });
    }
    next();
}

module.exports = validateTransaction;