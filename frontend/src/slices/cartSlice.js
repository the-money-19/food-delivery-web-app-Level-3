// frontend/src/slices/cartSlice.js

import { createSlice } from '@reduxjs/toolkit';

// Get cart items from localStorage if they exist
const cartItemsFromStorage = localStorage.getItem('cartItems')
  ? JSON.parse(localStorage.getItem('cartItems'))
  : [];

const initialState = {
  //cartItems: cartItemsFromStorage,
  cartItems: Array.isArray(cartItemsFromStorage) ? cartItemsFromStorage : [],
  // Future state for shipping and payment
  shippingAddress: localStorage.getItem('shippingAddress')
    ? JSON.parse(localStorage.getItem('shippingAddress'))
    : {},
  paymentMethod: localStorage.getItem('paymentMethod') 
    ? localStorage.getItem('paymentMethod') 
    : 'PayPal', 
};
const addDecimals = (num) => {
    return (Math.round(num * 100) / 100).toFixed(2);
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: { 
        // ... existing properties ...
        itemsPrice: 0,
        shippingPrice: 0,
        taxPrice: 0,
        totalPrice: 0,
        // ...
    },
  reducers: {
    // Action to add an item to the cart
    addToCart: (state, action) => {
      const item = action.payload;

      if (!Array.isArray(state.cartItems)) {
          state.cartItems = [];
      }

      // Check if the item already exists in the cart
      const existItem = state.cartItems.find((x) => x._id === item._id);

      if (existItem) {
        // If it exists, update the quantity (for simplicity, we just keep the original item)
        // For a real app, you might increment quantity here.
        state.cartItems = state.cartItems.map((x) =>
          x._id === existItem._id ? item : x
        );
      } else {
        // If it's a new item, add it to the array
        state.cartItems = [...state.cartItems, item];
      }
      
      // Save the updated cart to localStorage
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
      cartSlice.caseReducers.updateCartPrices(state);
    },

    // Action to remove an item from the cart
    removeFromCart: (state, action) => {
      // Filter out the item with the matching _id
      state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
      
      // Update localStorage
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
      cartSlice.caseReducers.updateCartPrices(state);
    },
    
    // Future action for clearing the cart after order placement
    clearCartItems: (state, action) => {
      state.cartItems = [];
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      localStorage.setItem('shippingAddress', JSON.stringify(action.payload));
    },
    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
      localStorage.setItem('paymentMethod', action.payload);
    },
    updateCartPrices: (state) => {
            // 1. Calculate items price (Subtotal)
            // Assuming Qty = 1 for simplicity right now
            state.itemsPrice = addDecimals(
                state.cartItems.reduce((acc, item) => acc + item.price, 0)
            );
            
            // 2. Calculate shipping price: If order is over $50, free shipping. Else, $10.
            state.shippingPrice = addDecimals(state.itemsPrice > 50 ? 0 : 10);
            
            // 3. Calculate tax price (e.g., 15% tax)
            state.taxPrice = addDecimals(
                Number(state.itemsPrice * 0.15)
            );
            
            // 4. Calculate total price
            state.totalPrice = (
                Number(state.itemsPrice) +
                Number(state.shippingPrice) +
                Number(state.taxPrice)
            ).toFixed(2);

            // Save prices to localStorage
            localStorage.setItem('cart', JSON.stringify(state));
        },
  },
});

export const { 
    addToCart, 
    removeFromCart, 
    clearCartItems, 
    saveShippingAddress,
    savePaymentMethod,
    updateCartPrices,
} = cartSlice.actions;

export default cartSlice.reducer;