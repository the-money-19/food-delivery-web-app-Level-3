// frontend/src/slices/restaurantSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// ------------------------------
// 1. ASYNC THUNKS (Defined using 'const')
// ------------------------------

// Async Thunk for fetching all restaurants
const listRestaurants = createAsyncThunk(
    'restaurant/listRestaurants', // Renamed for clarity
    async (_, thunkAPI) => {
        try {
            const { data } = await axios.get('/api/restaurants');
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    },
    async (params = {}, thunkAPI) => {
        try {
            const { data } = await axios.get('/api/restaurants', { params }); // Pass params to axios
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
);
// Async Thunk for fetching single restaurant details
const getRestaurantDetails = createAsyncThunk( // Renamed for clarity
    'restaurant/getRestaurantDetails',
    async (id, thunkAPI) => {
        try {
            const { data } = await axios.get(`/api/restaurants/${id}`);
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
);

// Async Thunk for submitting a review
const createRestaurantReview = createAsyncThunk(
    'restaurant/createRestaurantReview',
    async ({ restaurantId, review }, { rejectWithValue, getState }) => {
        try {
            const { user: { userInfo } } = getState();

            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            const { data } = await axios.post(`/api/restaurants/${restaurantId}/reviews`, review, config);
            return data; // Returns the message: { message: 'Review added' }
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
);
export const createRestaurant = createAsyncThunk(
    'restaurant/createRestaurant',
    async (_, { rejectWithValue, getState }) => {
        try {
            const { user: { userInfo } } = getState();
            const config = {
                headers: { Authorization: `Bearer ${userInfo.token}` },
            };
            // POST request with an empty body (backend uses placeholder data)
            const { data } = await axios.post(`/api/restaurants`, {}, config);
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

// Async Thunk for deleting a restaurant (Admin)
export const deleteRestaurant = createAsyncThunk(
    'restaurant/deleteRestaurant',
    async (restaurantId, { rejectWithValue, getState }) => {
        try {
            const { user: { userInfo } } = getState();
            const config = {
                headers: { Authorization: `Bearer ${userInfo.token}` },
            };
            await axios.delete(`/api/restaurants/${restaurantId}`, config);
            return { message: 'Restaurant deleted' };
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);
export const updateRestaurant = createAsyncThunk(
    'restaurant/updateRestaurant',
    async (restaurantData, { rejectWithValue, getState }) => {
        try {
            const { user: { userInfo } } = getState();
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo.token}`
                },
            };

            const { data } = await axios.put(
                `/api/restaurants/${restaurantData._id}`,
                restaurantData,
                config
            );
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);


// ------------------------------
// 2. SLICE DEFINITION
// ------------------------------

const restaurantSlice = createSlice({
    name: 'restaurant',
    initialState: {
        restaurants: [],
        loading: false,
        error: null,
        restaurantDetails: null,
        detailsLoading: false,
        detailsError: null,
        reviewSuccess: false,
        reviewLoading: false,
        reviewError: null,
        restaurant: null,
        loadingCreate: false,
        errorCreate: null,
        successCreate: false,

        // 🚨 NEW Admin State for Delete
        loadingDelete: false,
        errorDelete: null,
        successDelete: false,
        loadingUpdate: false,
        errorUpdate: null,
        successUpdate: false,
    },
    reducers: {
        // Reducer to reset review success state after a submission/redirect
        resetReviewSuccess: (state) => {
            state.reviewSuccess = false;
        }
    },
    resetUpdateStatus: (state) => {
        state.successUpdate = false;
        state.errorUpdate = null;
    },
    extraReducers: (builder) => {
        builder
            // Case for listRestaurants (formerly fetchRestaurants)
            .addCase(listRestaurants.pending, (state) => {
                state.loading = true;
            })
            .addCase(listRestaurants.fulfilled, (state, action) => {
                state.loading = false;
                state.restaurants = action.payload;
            })
            .addCase(listRestaurants.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Case for getRestaurantDetails (formerly fetchRestaurantDetails)
            .addCase(getRestaurantDetails.pending, (state) => {
                state.detailsLoading = true;
                state.detailsError = null;
                state.restaurantDetails = null;
            })
            .addCase(getRestaurantDetails.fulfilled, (state, action) => {
                state.detailsLoading = false;
                state.restaurantDetails = action.payload;
            })
            .addCase(getRestaurantDetails.rejected, (state, action) => {
                state.detailsLoading = false;
                state.detailsError = action.payload;
                state.restaurantDetails = null;
            })

            // Cases for creating a review
            .addCase(createRestaurantReview.pending, (state) => {
                state.reviewLoading = true;
                state.reviewSuccess = false;
                state.reviewError = null;
            })
            .addCase(createRestaurantReview.fulfilled, (state, action) => {
                state.reviewLoading = false;
                state.reviewSuccess = true;
            })
            .addCase(createRestaurantReview.rejected, (state, action) => {
                state.reviewLoading = false;
                state.reviewError = action.payload;
                state.reviewSuccess = false;
            })
            .addCase(createRestaurant.pending, (state) => {
                state.loadingCreate = true;
                state.errorCreate = null;
                state.successCreate = false;
            })
            .addCase(createRestaurant.fulfilled, (state, action) => {
                state.loadingCreate = false;
                state.successCreate = true;
                state.restaurant = action.payload; // Store the new restaurant object
            })
            .addCase(createRestaurant.rejected, (state, action) => {
                state.loadingCreate = false;
                state.errorCreate = action.payload;
            })

            // --- Delete Restaurant ---
            .addCase(deleteRestaurant.pending, (state) => {
                state.loadingDelete = true;
                state.errorDelete = null;
                state.successDelete = false;
            })
            .addCase(deleteRestaurant.fulfilled, (state, action) => {
                state.loadingDelete = false;
                state.successDelete = true;
            })
            .addCase(deleteRestaurant.rejected, (state, action) => {
                state.loadingDelete = false;
                state.errorDelete = action.payload;
            })
            .addCase(updateRestaurant.pending, (state) => {
                state.loadingUpdate = true;
                state.errorUpdate = null;
                state.successUpdate = false;
            })
            .addCase(updateRestaurant.fulfilled, (state, action) => {
                state.loadingUpdate = false;
                state.successUpdate = true;
                // Optionally update the single restaurant object if you stay on the page
                state.restaurant = action.payload;
            })
            .addCase(updateRestaurant.rejected, (state, action) => {
                state.loadingUpdate = false;
                state.errorUpdate = action.payload;
            });
    },
});

// ------------------------------
// 3. EXPORTS
// ------------------------------

// Export the reducer actions (e.g., for resetting state locally)
export const { resetUpdateStatus, resetReviewSuccess } = restaurantSlice.actions;

// Export the thunks (This is the ONLY place they are exported)
export { listRestaurants, getRestaurantDetails, createRestaurantReview };

// Export the default reducer
export default restaurantSlice.reducer;