// frontend/src/screens/PlaceOrderScreen.jsx

import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Button, Row, Col, ListGroup, Image, Card, Alert ,Spinner} from 'react-bootstrap';
import CheckoutSteps from '../components/CheckoutSteps';
import { createOrder, resetOrderState } from '../slices/orderSlice'; // <-- IMPORT THUNK & ACTION
import { clearCartItems } from '../slices/cartSlice';
// import { createOrder } from '../slices/orderSlice'; // Future API call

const PlaceOrderScreen = () => {
    const navigate = useNavigate();
    const cart = useSelector((state) => state.cart);
    const { userInfo } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const orderCreate = useSelector((state) => state.order);
    const { order, success, error, loading } = orderCreate;

    // Route Protection: If cart is empty or data is missing, redirect
    useEffect(() => {
        // 🚨 Ensure you check if the shippingAddress object exists or is empty
        if (!cart.shippingAddress || !cart.shippingAddress.address) {
            navigate('/shipping');
        } else if (!cart.paymentMethod) {
            navigate('/payment');
        }
    }, [navigate, cart.shippingAddress, cart.paymentMethod]);

    useEffect(() => {
        // If the order was successfully created, redirect to the order details page
        if (success && order) {
            // Clear the cart after successful order
            dispatch(clearCartItems());
            // Reset the order creation state to allow new orders
            dispatch(resetOrderState());

            // Navigate to the order details screen (which we'll build next)
            navigate(`/order/${order._id}`);
        }
        // ... existing protection checks ...
    }, [navigate, success, order, dispatch]);

    const placeOrderHandler = () => {
        // 🚨 Future step: API CALL to /api/orders
        const orderItemsToSend = cart.cartItems || [];
        if (orderItemsToSend.length === 0) {
        return alert("Cannot place an empty order.");
    }
        dispatch(createOrder({
            orderItems: cart.cartItems,
            shippingAddress: cart.shippingAddress,
            paymentMethod: cart.paymentMethod,
            itemsPrice: cart.itemsPrice,
            taxPrice: cart.taxPrice,
            shippingPrice: cart.shippingPrice,
            totalPrice: cart.totalPrice,
        }));
        console.log("Order Placed (Simulated)");
        alert("Order successfully submitted! (Simulated)");
        // After success, navigate('/order/:id')
    };

    return (
        <>
            <CheckoutSteps step1 step2 step3 step4 />
            <Row>
                <Col md={8}>
                    <ListGroup variant='flush'>
                        {/* 1. Shipping Address */}
                        <ListGroup.Item>
                            <h2>Shipping</h2>
                            <p>
                                <strong>Address: </strong>
                                {/* 🚨 FIX: Ensure cart.shippingAddress exists before accessing properties */}
                                {cart.shippingAddress && cart.shippingAddress.address}
                                {cart.shippingAddress && `, ${cart.shippingAddress.city},`}
                                {cart.shippingAddress && ` ${cart.shippingAddress.postalCode},`}
                                {cart.shippingAddress && ` ${cart.shippingAddress.country}`}

                                {/* A cleaner way to write this: */}
                                {/*
                {cart.shippingAddress ? (
                    `${cart.shippingAddress.address}, ${cart.shippingAddress.city}, ${cart.shippingAddress.postalCode}, ${cart.shippingAddress.country}`
                ) : (
                    'Shipping address missing'
                )}
                */}

                            </p>
                        </ListGroup.Item>

                        {/* 2. Payment Method */}
                        <ListGroup.Item>
                            <h2>Payment Method</h2>
                            <strong>Method: </strong>
                            {cart.paymentMethod}
                        </ListGroup.Item>

                        {/* 3. Order Items */}
                        <ListGroup.Item>
                            <h2>Order Items</h2>
                            {/* 🚨 FIX: Check if cart.cartItems exists BEFORE accessing .length */}
                            {!cart.cartItems || cart.cartItems.length === 0 ? (
                                <Alert variant='info'>Your cart is empty.</Alert>
                            ) : (
                                <ListGroup variant='flush'>
                                    {cart.cartItems.map((item, index) => (
                                        <ListGroup.Item key={index}>
                                            <Row>
                                                <Col md={1}>
                                                    <Image src='https://placehold.co/50' alt={item.name} fluid rounded />
                                                </Col>
                                                <Col>
                                                    <Link to={`/restaurant/${item.restaurantId}`}>{item.name}</Link>
                                                </Col>
                                                <Col md={4} className='text-end'>
                                                    1 x ${item.price} = ${(1 * item.price).toFixed(2)}
                                                </Col>
                                            </Row>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            )}
                        </ListGroup.Item>
                    </ListGroup>
                </Col>

                {/* 4. Order Summary Card */}
                <Col md={4}>
                    <Card>
                        {error && <ListGroup.Item><Alert variant='danger'>{error}</Alert></ListGroup.Item>}
              {loading && <ListGroup.Item><Spinner animation="border" /></ListGroup.Item>}
                        <ListGroup variant='flush'>
                            <ListGroup.Item>
                                <h2>Order Summary</h2>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Row>
                                    <Col>Items Price:</Col>
                                    <Col>${cart.itemsPrice}</Col>
                                </Row>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Row>
                                    <Col>Shipping:</Col>
                                    <Col>${cart.shippingPrice}</Col>
                                </Row>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Row>
                                    <Col>Tax (15%):</Col>
                                    <Col>${cart.taxPrice}</Col>
                                </Row>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Row>
                                    <Col>
                                        <strong>Total:</strong>
                                    </Col>
                                    <Col>
                                        <strong>${cart.totalPrice}</strong>
                                    </Col>
                                </Row>
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <Button
                                    type='button'
                                    className='btn-block'
                                    disabled={!cart.cartItems || cart.cartItems.length === 0 || loading}
                                    onClick={placeOrderHandler}
                                >
                                    Place Order
                                </Button>
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </>
    );
};

export default PlaceOrderScreen;