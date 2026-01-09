const express = require('express');
const { registerUser, loginUser } = require('../controllers/userController');
// const userAuth = require('../middleware/auth');

const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);

module.exports = userRouter;