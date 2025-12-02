// backend/routes/userRoutes.js

import express from 'express';
const router = express.Router();
console.log('User Router loaded. Checking incoming request...');
import {
    authUser,
    registerUser,
} from '../controllers/userController.js';

// Route for registering a new user
//router.route('/').post(registerUser);
router.route('/register').post(registerUser);

// Route for logging in
router.post('/login', authUser);

export default router;
