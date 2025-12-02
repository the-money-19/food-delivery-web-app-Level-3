// frontend/src/screens/admin/RestaurantListScreen.jsx

import React, { useEffect } from 'react';
import { LinkContainer } from 'react-router-bootstrap';
import { Table, Button, Row, Col, Alert, Spinner } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
    listRestaurants, 
    createRestaurant, 
    deleteRestaurant, 
} from '../slices/restaurantSlice'; // ✅ FIX: Correct path to slice (assuming standard structure)
// ❌ REMOVED: PrivateRoute import is not needed here, AdminRoute handles protection.

const RestaurantListScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Redux State for listing restaurants
    const { restaurants, loading, error } = useSelector((state) => state.restaurant);

    // Redux State for user info (for admin check)
    const { userInfo } = useSelector((state) => state.user);

    // Redux State for Admin actions (Create/Delete)
    // IMPORTANT: Assuming you have correctly set up the Admin state in restaurantSlice:
    const { 
        loading: loadingCreate, 
        error: errorCreate, 
        success: successCreate, 
        restaurant: createdRestaurant 
    } = useSelector((state) => state.restaurant); 

    const { 
        loading: loadingDelete, 
        error: errorDelete, 
        success: successDelete, 
    } = useSelector((state) => state.restaurant);


    // --- Effect for Loading and Redirection ---
    useEffect(() => {
        // 1. **REMOVED REDIRECTION LOGIC**: The AdminRoute component in main.jsx should handle 
        //    the redirection, ensuring this screen only renders for admins.
        
        // 2. Fetch list of restaurants
        // We fetch all restaurants here, ignoring geolocation params for the admin view
        dispatch(listRestaurants()); 

        // 3. Handle successful creation (redirect to edit page)
        if (successCreate && createdRestaurant) {
            // Note: Use 'replace' to prevent going back to the blank list screen after creation
            navigate(`/admin/restaurant/${createdRestaurant._id}/edit`, { replace: true });
        }

        // 4. Handle successful deletion (re-fetch list)
        if (successDelete) {
            dispatch(listRestaurants()); 
        }

    // Dependencies adjusted based on the simplified AdminRoute protection
    }, [dispatch, navigate, successCreate, successDelete, createdRestaurant]);


    // --- Handlers ---
    
    const deleteHandler = (id) => {
        if (window.confirm('Are you sure you want to delete this restaurant?')) {
            dispatch(deleteRestaurant(id));
        }
    };

    const createRestaurantHandler = () => {
        // Dispatch the thunk to create a placeholder restaurant on the backend
        dispatch(createRestaurant());
    };

    // --- Render ---
    return (
        <>
            <Row className='align-items-center'>
                <Col>
                    <h1>Restaurants (Admin) 🛠️</h1>
                </Col>
                <Col className='text-end'>
                    <Button className='my-3' onClick={createRestaurantHandler} disabled={loadingCreate}>
                        <i className='fas fa-plus'></i> Create Restaurant
                    </Button>
                </Col>
            </Row>

            {/* Display status messages */}
            {loadingDelete && <Spinner animation='border' size='sm' />}
            {errorDelete && <Alert variant='danger'>{errorDelete}</Alert>}

            {loadingCreate && <Spinner animation='border' size='sm' />}
            {errorCreate && <Alert variant='danger'>{errorCreate}</Alert>}

            {/* Main List Display */}
            {loading ? (
                <Spinner animation='border' />
            ) : error ? (
                <Alert variant='danger'>{error}</Alert>
            ) : (
                <Table striped bordered hover responsive className='table-sm'>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>NAME</th>
                            <th>CUISINE</th>
                            <th>RATING</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {restaurants.map((restaurant) => (
                            <tr key={restaurant._id}>
                                <td>{restaurant._id}</td>
                                <td>{restaurant.name}</td>
                                <td>{restaurant.cuisine}</td>
                                <td>{restaurant.rating.toFixed(1)} ({restaurant.numReviews})</td>
                                <td>
                                    <LinkContainer to={`/admin/restaurant/${restaurant._id}/edit`}>
                                        <Button variant='light' className='btn-sm mx-1'>
                                            <i className='fas fa-edit'></i>
                                        </Button>
                                    </LinkContainer>
                                    <Button
                                        variant='danger'
                                        className='btn-sm'
                                        onClick={() => deleteHandler(restaurant._id)}
                                    >
                                        <i className='fas fa-trash'></i>
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </>
    );
};

export default RestaurantListScreen;