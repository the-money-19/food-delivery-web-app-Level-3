// backend/middleware/authMiddleware.js

import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/User.js';

// Middleware function to protect routes
const protect = asyncHandler(async (req, res, next) => {
    let token;

    // Check for the 'Bearer' token in the Authorization header
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // Get token from header (split "Bearer token" and take the token part)
            token = req.headers.authorization.split(' ')[1];

            // Verify token and get the decoded payload (the user ID)
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Find the user by ID and attach the user object to the request (excluding the password)
            req.user = await User.findById(decoded.id).select('-password');

            next(); // Move to the next middleware/controller
        } catch (error) {
            console.error(error);
            res.status(401); // Unauthorized
            throw new Error('Not authorized, token failed');
        }
    }

    if (!token) {
        res.status(401); // Unauthorized
        throw new Error('Not authorized, no token');
    }
});

export { protect };