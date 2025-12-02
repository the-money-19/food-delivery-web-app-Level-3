// frontend/src/store.js (Updated)

import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import restaurantReducer from './slices/restaurantSlice'; // <-- IMPORT NEW REDUCER
import cartReducer from './slices/cartSlice';
import orderReducer from './slices/orderSlice';

const store = configureStore({
  reducer: {
    user: userReducer,
    restaurant: restaurantReducer,
    cart: cartReducer,
    order: orderReducer, // <-- ADD THE REDUCER
    // ...
  },
  // ...
});

export default store;