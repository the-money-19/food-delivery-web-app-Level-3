// backend/models/Restaurant.js

import mongoose from 'mongoose';

// Define the schema for individual Food Items (sub-document)
const foodItemSchema = mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    category: { type: String, required: true }, // e.g., 'Appetizer', 'Main Course', 'Dessert'
    isAvailable: { type: Boolean, default: true },
});

// Define the schema for the Restaurant
const reviewSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    rating: { type: Number, required: true, default: 0 },
    comment: { type: String, required: true },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);
const restaurantSchema = mongoose.Schema(
    {
        name: { type: String, required: true },
        address: { type: String, required: true },
        cuisine: { type: String, required: true }, // e.g., 'Italian', 'Indian', 'Mexican'
        rating: { type: Number, required: true, default: 0 },
        // Reference to the user who owns this restaurant (optional but good practice)
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        // Embedded menu items
        menu: [foodItemSchema],
       reviews: [reviewSchema],
       ating: {
      type: Number,
      required: true,
      default: 0,
    },
    numReviews: {
      type: Number,
      required: true,
      default: 0,
    },
  },
    {
        timestamps: true,
    }
);

const Restaurant = mongoose.model('Restaurant', restaurantSchema);

export default Restaurant;