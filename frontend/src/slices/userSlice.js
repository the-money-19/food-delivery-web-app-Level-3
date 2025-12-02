// frontend/src/slices/userSlice.js

import { createSlice } from '@reduxjs/toolkit';

// Check local storage for existing user info
const userInfoFromStorage = localStorage.getItem('userInfo')
  ? JSON.parse(localStorage.getItem('userInfo'))
  : null;

const initialState = {
  userInfo: userInfoFromStorage,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Reducer to handle successful login
    setUserInfo: (state, action) => {
      state.userInfo = action.payload; // Payload is the user object + token
      // Store user info in Local Storage for persistence
      localStorage.setItem('userInfo', JSON.stringify(action.payload));
    },
    // Reducer to handle logout
    logout: (state) => {
      state.userInfo = null;
      // Clear user info from Local Storage
      localStorage.removeItem('userInfo');
    },
  },
});

export const { setUserInfo, logout } = userSlice.actions;

export default userSlice.reducer;