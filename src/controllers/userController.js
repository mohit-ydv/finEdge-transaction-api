const bcrypt = require('bcrypt');
const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

exports.registerUser = async (req, res, next) => {
    try {
        const { name, email, password, preferences } = req.body;
        if (!name || typeof name !== 'string' || name.length < 4) {
            return res.status(400).json({ message: 'Name must be at least 4 characters.' });
        }
        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!email || !emailRegex.test(email)) {
            return res.status(400).json({ message: 'Invalid email format.' });
        }
        if (!password || typeof password !== 'string' || password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters.' });
        }
        if (preferences && (!Array.isArray(preferences) || !preferences.every(p => typeof p === 'string'))) {
            return res.status(400).json({ message: 'Preferences must be an array of strings.' });
        }
        const passwordHash = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            email,
            password: passwordHash,
            preferences
        });
        const savedUser = await newUser.save();
        const userResponse = savedUser.toObject();
        delete userResponse.password;
        const jwt_token = await jwt.sign({ _id: savedUser._id }, process.env.JWT_SECRET, {
            expiresIn: '1h'
        });
        res.status(201).json({
            message: 'User registered',
            user: userResponse,
            token: jwt_token
        });
    } catch (err) {
        next(err);
    }
};

exports.loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required.' });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }
        const token = jwt.sign({ _id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
        const userResponse = user.toObject();
        delete userResponse.password;
        res.status(200).json({ message: 'Login successful', user: userResponse, token });
    } catch (err) {
        next(err);
    }
};
