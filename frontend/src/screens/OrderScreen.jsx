// frontend/src/screens/OrderScreen.jsx

import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Row, Col, ListGroup, Image, Card, Alert, Spinner } from 'react-bootstrap';
import { getOrderDetails } from '../slices/orderSlice'; // <-- IMPORT THUNK

const OrderScreen = () => {
    // Get the order ID from the URL parameter
    const { id: orderId } = useParams();
    const dispatch = useDispatch();

    // Get order state
    const { orderDetails: order, orderDetailsLoading: loading, orderDetailsError: error } = useSelector(
        (state) => state.order
    );

    useEffect(() => {
        // Fetch order details when component loads or ID changes
        if (!order || order._id !== orderId) {
            dispatch(getOrderDetails(orderId));
        }
    }, [dispatch, orderId, order]);
    
    // --- Loading/Error Handlers ---
    if (loading) {
        return <Spinner animation="border" className="d-block mx-auto" />;
    }

    if (error) {
        return <Alert variant='danger'>{error}</Alert>;
    }
    
    // Safety Check: If data hasn't arrived or is invalid
    if (!order) {
        return <Alert variant='info'>Order not found.</Alert>;
    }

    return (
        <Row>
            <h1>Order ID: {order._id}</h1>
            <Col md={8}>
                <ListGroup variant='flush'>
                    {/* 1. Shipping Address */}
                    <ListGroup.Item>
                        <h2>Shipping</h2>
                        <p>
                            <strong>Name: </strong> {order.user.name}
                        </p>
                        <p>
                            <strong>Email: </strong>{' '}
                            <a href={`mailto:${order.user.email}`}>{order.user.email}</a>
                        </p>
                        <p>
                            <strong>Address: </strong>
                            {order.shippingAddress.address}, {order.shippingAddress.city},{' '}
                            {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                        </p>
                        {order.isDelivered ? (
                            <Alert variant='success'>Delivered on {order.deliveredAt}</Alert>
                        ) : (
                            <Alert variant='warning'>Not Delivered</Alert>
                        )}
                    </ListGroup.Item>

                    {/* 2. Payment Method */}
                    <ListGroup.Item>
                        <h2>Payment Method</h2>
                        <p>
                            <strong>Method: </strong>
                            {order.paymentMethod}
                        </p>
                        {order.isPaid ? (
                            <Alert variant='success'>Paid on {order.paidAt}</Alert>
                        ) : (
                            <Alert variant='warning'>Not Paid</Alert>
                        )}
                    </ListGroup.Item>

                    {/* 3. Order Items */}
                    <ListGroup.Item>
                        <h2>Order Items</h2>
                        <ListGroup variant='flush'>
                            {order.orderItems.map((item, index) => (
                                <ListGroup.Item key={index}>
                                    <Row>
                                        <Col md={1}>
                                            <Image src='https://placehold.co/50' alt={item.name} fluid rounded />
                                        </Col>
                                        <Col>
                                            <Link to={`/restaurant/${item.foodItem}`}>{item.name}</Link>
                                        </Col>
                                        <Col md={4} className='text-end'>
                                            1 x ${item.price} = ${(1 * item.price).toFixed(2)}
                                        </Col>
                                    </Row>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </ListGroup.Item>
                </ListGroup>
            </Col>

            {/* 4. Order Summary Card */}
            <Col md={4}>
                <Card>
                    <ListGroup variant='flush'>
                        <ListGroup.Item>
                            <h2>Order Summary</h2>
                        </ListGroup.Item>
                        <ListGroup.Item>
                            <Row>
                                <Col>Items:</Col>
                                <Col>${order.itemsPrice}</Col>
                            </Row>
                        </ListGroup.Item>
                        <ListGroup.Item>
                            <Row>
                                <Col>Shipping:</Col>
                                <Col>${order.shippingPrice}</Col>
                            </Row>
                        </ListGroup.Item>
                        <ListGroup.Item>
                            <Row>
                                <Col>Tax (15%):</Col>
                                <Col>${order.taxPrice}</Col>
                            </Row>
                        </ListGroup.Item>
                        <ListGroup.Item>
                            <Row>
                                <Col>
                                    <strong>Total:</strong>
                                </Col>
                                <Col>
                                    <strong>${order.totalPrice}</strong>
                                </Col>
                            </Row>
                        </ListGroup.Item>

                        {/* TODO: Add Payment integration here */}
                        <ListGroup.Item className='text-center'>
                            <p className='text-muted'>Payment integration coming soon.</p>
                        </ListGroup.Item>
                    </ListGroup>
                </Card>
            </Col>
        </Row>
    );
};

export default OrderScreen;