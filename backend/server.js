// backend/server.js (Updated)

import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import restaurantRoutes from './routes/restaurantRoutes.js'; // Import user routes
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import orderRoutes from './routes/orderRoutes.js'; // We'll create this next

dotenv.config();
connectDB();

const app = express();
app.use(express.json()); // Body parser

app.use((req, res, next) => {
    console.log(`---> ${req.method} request to: ${req.originalUrl}`);
    next();
});

// Basic Route
app.get('/', (req, res) => {
    res.send('Food Delivery API is running...');
});

// User Routes
app.use('/api/users', userRoutes);

app.use('/api/restaurants', restaurantRoutes);
app.use('/api/orders', orderRoutes);

// Custom Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
);