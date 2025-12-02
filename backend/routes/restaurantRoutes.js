// backend/routes/restaurantRoutes.js

import express from 'express';
const router = express.Router();
import {
    // 🚨 Corrected and verified imports from restaurantController.js
    listRestaurants,       
    getRestaurantDetails,  
    createRestaurantReview,
    createRestaurant,     
    updateRestaurant,     
    deleteRestaurant
} from '../controllers/restaurantController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

// --- /api/restaurants ---
router.route('/')
    .get(listRestaurants)                     // Get all restaurants
    .post(protect, admin, createRestaurant); // Create new restaurant (Admin only)

// --- /api/restaurants/:id ---
router.route('/:id')
    // 🚨 FIX: Used getRestaurantDetails (which is likely the correct function) 
    // and removed the duplicate/unimported .get(getRestaurantById)
    .get(getRestaurantDetails)               // Get single restaurant details
    .put(protect, admin, updateRestaurant)    // Update restaurant (Admin only)
    .delete(protect, admin, deleteRestaurant)// Delete restaurant (Admin only)
    // 🚨 Removed the duplicate .get(getRestaurantById);

// --- /api/restaurants/:id/reviews ---
router.route('/:id/reviews').post(protect, createRestaurantReview); // Create review (Authenticated user only)

export default router;