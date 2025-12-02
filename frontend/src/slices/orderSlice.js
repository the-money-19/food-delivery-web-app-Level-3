// frontend/src/slices/orderSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
    order: null,
    success: false,
    loading: false,
    error: null,
};

// Async Thunk for placing the order
export const createOrder = createAsyncThunk(
    'order/createOrder',
    async (order, { rejectWithValue, getState }) => {
        try {
            const { user: { userInfo } } = getState();

            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo.token}`, // Pass the JWT token
                },
            };

            const { data } = await axios.post('/api/orders', order, config);
            return data;
        } catch (error) {
            return rejectWithValue(
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message
            );
        }
    }
);

export const getOrderDetails = createAsyncThunk(
  'order/getOrderDetails',
  async (id, { rejectWithValue, getState }) => {
    try {
      const { user: { userInfo } } = getState();

      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`, // Pass the JWT token
        },
      };

      const { data } = await axios.get(`/api/orders/${id}`, config);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message
      );
    }
  }
);
export const listMyOrders = createAsyncThunk(
  'order/listMyOrders',
  async (_, { rejectWithValue, getState }) => {
    try {
      const { user: { userInfo } } = getState();

      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const { data } = await axios.get('/api/orders/myorders', config);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message
      );
    }
  }
);

const orderSlice = createSlice({
    name: 'order',
    initialState: {
        // ... existing properties (order, success, loading, etc.) ...
        // State for fetching specific order details:
        myOrders: [],
        orderDetails: null,
        orderDetailsLoading: false,
        orderDetailsError: null,
    },
    reducers: {
        resetOrderState: (state) => initialState, // Action to reset state after success/error
    },
    extraReducers: (builder) => {
    builder
      // Cases for creating an order
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.order = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Cases for fetching single order details
      .addCase(getOrderDetails.pending, (state) => {
        state.orderDetailsLoading = true;
      })
      .addCase(getOrderDetails.fulfilled, (state, action) => {
        state.orderDetailsLoading = false;
        state.orderDetails = action.payload;
      })
      .addCase(getOrderDetails.rejected, (state, action) => {
        state.orderDetailsLoading = false;
        state.orderDetailsError = action.payload;
      })
  .addCase(listMyOrders.pending, (state) => {
                state.myOrdersLoading = true;
            })
            .addCase(listMyOrders.fulfilled, (state, action) => {
                state.myOrdersLoading = false;
                state.myOrders = action.payload;
            })
            .addCase(listMyOrders.rejected, (state, action) => {
                state.myOrdersLoading = false;
                state.myOrdersError = action.payload;
            });
    },
});

export const { resetOrderState } = orderSlice.actions;

export default orderSlice.reducer;