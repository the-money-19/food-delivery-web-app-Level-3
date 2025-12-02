import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Form, Button, Row, Col, Alert, Spinner } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { 
    getRestaurantDetails, 
    updateRestaurant, 
    resetUpdateStatus 
} from '../slices/restaurantSlice'; // Assumes you've added the update thunk

const RestaurantEditScreen = () => {
    // Get the restaurant ID from the URL
    const { id: restaurantId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // 1. Local Form State
    const [name, setName] = useState('');
    const [cuisine, setCuisine] = useState('');
    const [description, setDescription] = useState('');
    const [address, setAddress] = useState('');
    const [priceRange, setPriceRange] = useState('');
    const [image, setImage] = useState('');
    const [isTopRated, setIsTopRated] = useState(false);
    
    // We'll skip image upload logic for now and just handle the URL input

    // 2. Redux State
    const { 
        loading: loadingDetails, 
        error: errorDetails, 
        restaurant 
    } = useSelector((state) => state.restaurant);

    const { 
        loading: loadingUpdate, 
        error: errorUpdate, 
        success: successUpdate 
    } = useSelector((state) => state.restaurant);


    // 3. Effect to Fetch Data and Populate Form
    useEffect(() => {
        if (successUpdate) {
            // If update was successful, clear status and redirect to list
            dispatch(resetUpdateStatus()); 
            navigate('/admin/restaurantlist');
        } else {
            // If the restaurant object is not loaded or the wrong ID is loaded, fetch details
            if (!restaurant || restaurant._id !== restaurantId) {
                dispatch(getRestaurantDetails(restaurantId));
            } else {
                // Populate the form fields with fetched data
                setName(restaurant.name);
                setCuisine(restaurant.cuisine);
                setDescription(restaurant.description);
                setAddress(restaurant.address);
                setPriceRange(restaurant.priceRange);
                setImage(restaurant.image);
                setIsTopRated(restaurant.isTopRated);
            }
        }
    }, [dispatch, navigate, restaurant, restaurantId, successUpdate]);


    // 4. Submission Handler
    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(updateRestaurant({
            _id: restaurantId,
            name,
            cuisine,
            description,
            address,
            priceRange,
            image,
            isTopRated,
        }));
    };

    return (
        <>
            <Link to='/admin/restaurantlist' className='btn btn-light my-3'>
                Go Back
            </Link>

            <Row className='justify-content-md-center'>
                <Col md={8}>
                    <h1>Edit Restaurant: {restaurantId}</h1>

                    {loadingUpdate && <Spinner animation='border' />}
                    {errorUpdate && <Alert variant='danger'>{errorUpdate}</Alert>}

                    {loadingDetails ? (
                        <Spinner animation='border' />
                    ) : errorDetails ? (
                        <Alert variant='danger'>{errorDetails}</Alert>
                    ) : (
                        <Form onSubmit={submitHandler}>

                            {/* Name Field */}
                            <Form.Group controlId='name' className='my-3'>
                                <Form.Label>Name</Form.Label>
                                <Form.Control
                                    type='text'
                                    placeholder='Enter name'
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                ></Form.Control>
                            </Form.Group>

                            {/* Cuisine Field */}
                            <Form.Group controlId='cuisine' className='my-3'>
                                <Form.Label>Cuisine Type</Form.Label>
                                <Form.Control
                                    type='text'
                                    placeholder='e.g., Italian, Mexican, Local'
                                    value={cuisine}
                                    onChange={(e) => setCuisine(e.target.value)}
                                    required
                                ></Form.Control>
                            </Form.Group>

                            {/* Description Field */}
                            <Form.Group controlId='description' className='my-3'>
                                <Form.Label>Description</Form.Label>
                                <Form.Control
                                    as='textarea'
                                    rows={3}
                                    placeholder='Enter description'
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                ></Form.Control>
                            </Form.Group>
                            
                            {/* Address Field */}
                            <Form.Group controlId='address' className='my-3'>
                                <Form.Label>Address</Form.Label>
                                <Form.Control
                                    type='text'
                                    placeholder='Enter address'
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                ></Form.Control>
                            </Form.Group>
                            
                            {/* Price Range Field */}
                            <Form.Group controlId='priceRange' className='my-3'>
                                <Form.Label>Price Range ($, $$, $$$)</Form.Label>
                                <Form.Control
                                    type='text'
                                    placeholder='$, $$, or $$$'
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(e.target.value)}
                                ></Form.Control>
                            </Form.Group>

                            {/* Image URL Field */}
                            <Form.Group controlId='image' className='my-3'>
                                <Form.Label>Image URL</Form.Label>
                                <Form.Control
                                    type='text'
                                    placeholder='Enter image URL'
                                    value={image}
                                    onChange={(e) => setImage(e.target.value)}
                                ></Form.Control>
                            </Form.Group>

                            {/* Is Top Rated Checkbox */}
                            <Form.Group controlId='isTopRated' className='my-3'>
                                <Form.Check
                                    type='checkbox'
                                    label='Is Top Rated'
                                    checked={isTopRated}
                                    onChange={(e) => setIsTopRated(e.target.checked)}
                                ></Form.Check>
                            </Form.Group>

                            <Button 
                                type='submit' 
                                variant='primary' 
                                className='my-3' 
                                disabled={loadingUpdate}
                            >
                                Update
                            </Button>
                        </Form>
                    )}
                </Col>
            </Row>
        </>
    );
};

export default RestaurantEditScreen;