// backend/controllers/orderController.js

import asyncHandler from 'express-async-handler';
import Order from '../models/Order.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private (Requires authentication)
const addOrderItems = asyncHandler(async (req, res) => {
    const {
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
        res.status(400);
        throw new Error('No order items');
    } else {
        const order = new Order({
            // The user ID is added from the `protect` middleware via req.user._id
            user: req.user._id,
            orderItems: orderItems.map(item => ({
                ...item,
                // Since we didn't track the foodItem ID in the cart, we'll use the item's _id as the foodItem reference temporarily.
                foodItem: item._id,
                // We assume Qty is 1 for now
                qty: 1,
            })),
            shippingAddress,
            paymentMethod,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    }
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private (Only accessible by the order creator or an admin)
const getOrderById = asyncHandler(async (req, res) => {
    // Find the order by ID and populate the user field (excluding the password)
    const order = await Order.findById(req.params.id).populate(
        'user',
        'name email'
    );

    if (order) {
        // Ensure the logged-in user is the one who placed the order (security check)
        if (order.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
             res.status(401); // Unauthorized
             throw new Error('Not authorized to view this order');
        }
        res.json(order);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
    // Find all orders where the 'user' field matches the logged-in user's ID
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
});
export { addOrderItems, getOrderById, getMyOrders };