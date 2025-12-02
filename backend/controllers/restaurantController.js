// backend/controllers/restaurantController.js

import asyncHandler from 'express-async-handler';
import Restaurant from '../models/Restaurant.js';
import { getDistance } from '../utils/geolocation.js';

// @desc    Fetch all restaurants, optionally filtered by location
// @route   GET /api/restaurants
// @access  Public
const listRestaurants = asyncHandler(async (req, res) => {
    // 1. Get location parameters from query string
    const { lat, lng, radius } = req.query; 

    let restaurants = await Restaurant.find({});

    if (lat && lng && radius) {
        const userLat = parseFloat(lat);
        const userLng = parseFloat(lng);
        const maxDistanceKm = parseFloat(radius);

        if (isNaN(userLat) || isNaN(userLng) || isNaN(maxDistanceKm)) {
             return res.status(400).json({ message: 'Invalid location or radius parameters.' });
        }

        // 2. Filter restaurants based on distance
        restaurants = restaurants.filter(restaurant => {
            // Check if the restaurant has valid coordinates
            if (restaurant.latitude === undefined || restaurant.longitude === undefined) {
                return false; 
            }
            
            // Calculate distance using the utility function
            const distance = getDistance(
                userLat,
                userLng,
                restaurant.latitude,
                restaurant.longitude
            );

            // Keep the restaurant if it's within the specified radius
            return distance <= maxDistanceKm;
        });
    }

    res.json(restaurants);
});


// @desc    Fetch single restaurant details and menu
// @route   GET /api/restaurants/:id
// @access  Public
const getRestaurantDetails = asyncHandler(async (req, res) => { // 🚨 RENAMED from getRestaurantById
    // Find restaurant by ID provided in the URL parameter
    const restaurant = await Restaurant.findById(req.params.id);

    if (restaurant) {
        res.json(restaurant);
    } else {
        res.status(404);
        throw new Error('Restaurant not found');
    }
});


// @desc    Create a new review for a restaurant
// @route   POST /api/restaurants/:id/reviews
// @access  Private
const createRestaurantReview = asyncHandler(async (req, res) => {
    const { rating, comment } = req.body;

    const restaurant = await Restaurant.findById(req.params.id);

    if (restaurant) {
        const alreadyReviewed = restaurant.reviews.find(
            (r) => r.user.toString() === req.user._id.toString()
        );

        if (alreadyReviewed) {
            res.status(400);
            throw new Error('Restaurant already reviewed');
        }

        const review = {
            name: req.user.name,
            rating: Number(rating),
            comment,
            user: req.user._id,
        };

        restaurant.reviews.push(review);
        restaurant.numReviews = restaurant.reviews.length;

        // Recalculate the average rating
        restaurant.rating =
            restaurant.reviews.reduce((acc, item) => item.rating + acc, 0) /
            restaurant.reviews.length;

        await restaurant.save();
        res.status(201).json({ message: 'Review added' });
    } else {
        res.status(404);
        throw new Error('Restaurant not found');
    }
});


// @desc    Create a new restaurant
// @route   POST /api/restaurants
// @access  Private/Admin
const createRestaurant = asyncHandler(async (req, res) => {
    
    // 🚨 MODIFIED: Adding explicit try/catch to force error visibility
    try {
        const restaurant = new Restaurant({
            name: 'Sample Name',
            owner: req.user._id, 
            image: '/images/sample.jpg',
            description: 'Sample description',
            cuisine: 'American',
            address: '123 Main St',
            rating: 0,
            numReviews: 0,
            priceRange: '$$',
            isTopRated: false,
            
            // 🛑 CHECK AGAIN: If you have any other required: true fields, 
            // ensure they are included here. For example:
            // category: 'Default Category', 
        });

        const createdRestaurant = await restaurant.save();
        res.status(201).json(createdRestaurant);

    } catch (error) {
        // --- THIS IS THE DEBUGGING BLOCK ---
        console.error('Mongoose Validation/Save Error:', error);
        
        // If it's a Mongoose validation error, format it
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            console.error('Validation Messages:', messages.join(', '));
            res.status(400).json({ message: messages.join(', ') });
            return;
        }
        
        // If it's another type of error, log and send generic 500
        res.status(500).json({ message: 'Server Error during Restaurant Creation' });
    }
});


// @desc    Update a restaurant
// @route   PUT /api/restaurants/:id
// @access  Private/Admin
const updateRestaurant = asyncHandler(async (req, res) => {
    const { 
        name, 
        cuisine, 
        address, 
        description, 
        image, 
        latitude, 
        longitude, 
        menu 
    } = req.body;

    const restaurant = await Restaurant.findById(req.params.id);

    if (restaurant) {
        // Update all fields
        restaurant.name = name || restaurant.name;
        restaurant.cuisine = cuisine || restaurant.cuisine;
        restaurant.address = address || restaurant.address;
        restaurant.description = description || restaurant.description;
        restaurant.image = image || restaurant.image;
        restaurant.latitude = latitude || restaurant.latitude;
        restaurant.longitude = longitude || restaurant.longitude;
        // Note: Menu update is complex, often done via separate routes, but 
        // passing a full menu array here is acceptable for small apps.
        restaurant.menu = menu || restaurant.menu; 
        
        const updatedRestaurant = await restaurant.save();
        res.json(updatedRestaurant);
    } else {
        res.status(404);
        throw new Error('Restaurant not found');
    }
});


// @desc    Delete a restaurant
// @route   DELETE /api/restaurants/:id
// @access  Private/Admin
const deleteRestaurant = asyncHandler(async (req, res) => {
    const restaurant = await Restaurant.findById(req.params.id);

    if (restaurant) {
        await Restaurant.deleteOne({ _id: restaurant._id });
        res.json({ message: 'Restaurant removed' });
    } else {
        res.status(404);
        throw new Error('Restaurant not found');
    }
});


export { 
    listRestaurants, 
    getRestaurantDetails, // 🚨 RENAMED
    createRestaurantReview, 
    createRestaurant, 
    updateRestaurant, 
    deleteRestaurant,
    
};