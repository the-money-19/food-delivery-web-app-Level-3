import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Row, Col, Image, ListGroup, Card, Button, Form, Alert, Spinner } from 'react-bootstrap';

// 🚨 Ensure these imports reflect the correct, current names (getRestaurantDetails, createRestaurantReview)
import { getRestaurantDetails, createRestaurantReview, resetReviewSuccess } from '../slices/restaurantSlice';
import { addToCart } from '../slices/cartSlice'; // Assuming you have a cartSlice

// Simple Rating Component (Placeholder—use a separate file for production)
const Rating = ({ value, text }) => {
    return (
        <div className='rating'>
            <span style={{ color: value > 0 ? '#f8e825' : '#ccc' }}>
                <i className={value >= 1 ? 'fas fa-star' : value >= 0.5 ? 'fas fa-star-half-alt' : 'far fa-star'}></i>
                <i className={value >= 2 ? 'fas fa-star' : value >= 1.5 ? 'fas fa-star-half-alt' : 'far fa-star'}></i>
                <i className={value >= 3 ? 'fas fa-star' : value >= 2.5 ? 'fas fa-star-half-alt' : 'far fa-star'}></i>
                <i className={value >= 4 ? 'fas fa-star' : value >= 3.5 ? 'fas fa-star-half-alt' : 'far fa-star'}></i>
                <i className={value >= 5 ? 'fas fa-star' : value >= 4.5 ? 'fas fa-star-half-alt' : 'far fa-star'}></i>
            </span>
            {text && <span className='ms-2'>{text}</span>}
        </div>
    );
};


const RestaurantScreen = () => {
    // --- 1. CALL ALL HOOKS UNCONDITIONALLY AT THE TOP ---
    const { id: restaurantId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Local State for Review Form
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    // Redux State
    const { 
        restaurantDetails: restaurant, 
        detailsLoading: loading, 
        detailsError: error,
        reviewSuccess, 
        reviewLoading, 
        reviewError 
    } = useSelector((state) => state.restaurant);
    
    // User Info (for checking if logged in)
    const { userInfo } = useSelector((state) => state.user);

    // --- 2. useEffect Hooks ---

    // Effect to fetch restaurant details
    useEffect(() => {
        if (restaurantId) {
            dispatch(getRestaurantDetails(restaurantId));
        }
    }, [dispatch, restaurantId]);

    // Effect to handle successful review submission
    useEffect(() => {
        if (reviewSuccess) {
            alert('Review Submitted Successfully!');
            setRating(0);
            setComment('');
            
            // Re-fetch details to show the newly added review immediately
            dispatch(getRestaurantDetails(restaurantId)); 
            
            // Reset the reviewSuccess flag to prevent the alert from showing again
            dispatch(resetReviewSuccess()); 
        }
    }, [dispatch, restaurantId, reviewSuccess]);


    // --- 3. Handlers ---

    const addToCartHandler = (foodItem) => {
        dispatch(addToCart({ ...foodItem, restaurantId: restaurant.id })); // Pass restaurant ID if your cart model requires it
        navigate('/cart');
    };

    const reviewSubmitHandler = (e) => {
        e.preventDefault();
        dispatch(createRestaurantReview({
            restaurantId,
            review: { rating: Number(rating), comment },
        }));
    };


    // --- 4. Conditional Rendering (Start of early returns) ---

    if (loading) {
        return <Spinner animation="border" className="d-block mx-auto" />;
    }

    if (error) {
        return <Alert variant='danger'>{error}</Alert>;
    }

    if (!restaurant) {
        return <Alert variant='info'>Restaurant details not found.</Alert>;
    }


    // --- 5. Main Render ---
    return (
        <>
            <Link className='btn btn-light my-3' to='/'>
                Go Back
            </Link>

            <Row>
                {/* --- Left Column: Restaurant Info & Menu --- */}
                <Col md={8}>
                    <ListGroup variant='flush'>
                        <ListGroup.Item>
                            <h3>{restaurant.name}</h3>
                            <Rating
                                value={restaurant.rating}
                                text={`${restaurant.numReviews} reviews`}
                            />
                        </ListGroup.Item>
                        
                        <ListGroup.Item>
                            <Row>
                                <Col>
                                    <Image src={restaurant.image} alt={restaurant.name} fluid />
                                </Col>
                                <Col>
                                    <p>Cuisine: {restaurant.cuisine}</p>
                                    <p>Address: {restaurant.address}</p>
                                </Col>
                            </Row>
                        </ListGroup.Item>

                        {/* Menu Items */}
                        <ListGroup.Item>
                            <h4>Menu</h4>
                            
                            {/* 🚨 FIX APPLIED HERE: Change restaurant.menuItems to restaurant.menu */}
                            {restaurant.menu && restaurant.menu.length > 0 ? (
                                <ListGroup variant='flush'>
                                    
                                    {/* 🚨 FIX APPLIED HERE: Change menuItems.map to menu.map */}
                                    {restaurant.menu.map((item) => ( 
                                        <ListGroup.Item key={item._id}>
                                            <Row>
                                                <Col md={6}>{item.name}</Col>
                                                <Col md={3}>${item.price}</Col>
                                                <Col md={3} className='text-end'>
                                                    <Button 
                                                        onClick={() => addToCartHandler(item)} 
                                                        className='btn-sm' 
                                                        variant='success'
                                                    >
                                                        Add to Cart
                                                    </Button>
                                                </Col>
                                            </Row>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            ) : (
                                <Alert variant='info'>No menu items available.</Alert>
                            )}
                        </ListGroup.Item>
                    </ListGroup>
                </Col>

                {/* --- Right Column: Reviews --- */}
                <Col md={4} className='mt-3 mt-md-0'>
                    <Card>
                        <ListGroup variant='flush'>
                            <ListGroup.Item>
                                <h2>Customer Reviews</h2>
                            </ListGroup.Item>

                            {/* Existing Reviews */}
                            <ListGroup.Item>
                                {restaurant.reviews.length === 0 && <Alert variant='info' className='mb-0'>No Reviews Yet</Alert>}
                                <ListGroup variant='flush'>
                                    {restaurant.reviews.map((review) => (
                                        <ListGroup.Item key={review._id}>
                                            <strong>{review.name}</strong>
                                            <Rating value={review.rating} />
                                            <p className='text-muted my-1'>
                                                {review.createdAt.substring(0, 10)}
                                            </p>
                                            <p>{review.comment}</p>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            </ListGroup.Item>

                            {/* Review Form */}
                            <ListGroup.Item>
                                <h4>Write a Review</h4>
                                {reviewError && <Alert variant='danger'>{reviewError}</Alert>}
                                {reviewLoading && <Spinner animation='border' size='sm' />}
                                
                                {userInfo ? (
                                    <Form onSubmit={reviewSubmitHandler}>
                                        <Form.Group controlId='rating' className='my-2'>
                                            <Form.Label>Rating</Form.Label>
                                            <Form.Control
                                                as='select'
                                                value={rating}
                                                onChange={(e) => setRating(e.target.value)}
                                                required
                                                disabled={reviewLoading}
                                            >
                                                <option value=''>Select...</option>
                                                <option value='1'>1 - Poor</option>
                                                <option value='2'>2 - Fair</option>
                                                <option value='3'>3 - Good</option>
                                                <option value='4'>4 - Very Good</option>
                                                <option value='5'>5 - Excellent</option>
                                            </Form.Control>
                                        </Form.Group>

                                        <Form.Group controlId='comment' className='my-2'>
                                            <Form.Label>Comment</Form.Label>
                                            <Form.Control
                                                as='textarea'
                                                row='3'
                                                value={comment}
                                                onChange={(e) => setComment(e.target.value)}
                                                required
                                                disabled={reviewLoading}
                                            ></Form.Control>
                                        </Form.Group>
                                        <Button
                                            disabled={reviewLoading || rating === 0}
                                            type='submit'
                                            variant='primary'
                                            className='mt-2'
                                        >
                                            Submit
                                        </Button>
                                    </Form>
                                ) : (
                                    <Alert variant='info'>
                                        Please <Link to='/login'>sign in</Link> to write a review.
                                    </Alert>
                                )}
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </>
    );
};

export default RestaurantScreen;