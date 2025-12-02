// frontend/src/screens/HomeScreen.jsx

import React, { useEffect, useState } from 'react';
import { Card, Button, Row, Col, Alert, Spinner } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { listRestaurants } from '../slices/restaurantSlice';
import Restaurant from '../components/Restaurant.jsx';

const HomeScreen = () => {
  // --- 1. CALL ALL HOOKS UNCONDITIONALLY AT THE TOP ---
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Local state for Geolocation
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const DEFAULT_RADIUS_KM = 10; // Default filter distance

  // Redux state
  const { userInfo } = useSelector((state) => state.user);
  const { restaurants, loading, error } = useSelector((state) => state.restaurant);

  // --- 2. EFFECT HOOKS ---

  // Main Effect: Handles authentication and location fetching
  useEffect(() => {
    // 1. Route Protection Check
    if (!userInfo) {
      navigate('/login');
      return; // Exit if not logged in
    }

    // Function to fetch and process location
    const fetchAndFilterRestaurants = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const location = {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
              radius: DEFAULT_RADIUS_KM,
            };
            setUserLocation(location);
            setLocationError(null);

            // Dispatch with location parameters for filtering
            dispatch(listRestaurants(location));
          },
          (err) => {
            console.error('Geolocation Error:', err);
            // Handle error, show all restaurants
            const msg = 'Location access denied or timed out. Showing all restaurants.';
            setLocationError(msg);
            
            // Dispatch without location (shows all)
            dispatch(listRestaurants());
          },
          { timeout: 10000 } // Set timeout for location request
        );
      } else {
        // Geolocation not supported
        const msg = 'Geolocation not supported by this browser. Showing all restaurants.';
        setLocationError(msg);
        dispatch(listRestaurants());
      }
    };

    // Run the location fetching logic
    fetchAndFilterRestaurants();

  }, [userInfo, navigate, dispatch]); // Dependencies: userInfo, navigate, dispatch

  // Ensure component doesn't render anything if redirection is about to happen
  if (!userInfo) {
    return null; 
  }

  // --- 3. MAIN RENDER ---
  return (
    <div>
      <h1>Restaurants Near You 🍽️</h1>
      <p className='lead'>Welcome back, **{userInfo.name.split(' ')[0]}**! Order now.</p>
      
      {/* Location Status Message */}
      {locationError && (
          <Alert variant='warning' className='mb-3'>
              <i className="fas fa-exclamation-triangle"></i> {locationError}
          </Alert>
      )}

      {/* Loading, Error, and Restaurant List */}
      {loading ? (
        <Spinner animation="border" role="status" className="d-block mx-auto" />
      ) : error ? (
        <Alert variant='danger'>{error}</Alert>
      ) : (
        <Row>
          {restaurants.length === 0 && (
              <Col>
                 <Alert variant='info'>No restaurants found within **{DEFAULT_RADIUS_KM} km** of your location.</Alert>
              </Col>
          )}
          {restaurants.map((restaurant) => (
            <Col key={restaurant._id} sm={12} md={6} lg={4} xl={3} className='mb-4'>
              <Card className='h-100'>
                {/* 🚨 You can add restaurant.image here if you have one */}
                <Card.Body>
                  <Card.Title as='h5'>{restaurant.name}</Card.Title>
                  <Card.Text as='div'>
                    <small>Cuisine: {restaurant.cuisine}</small><br/>
                    <small className='text-muted'>
                       {/* Display distance if we have the user's location */}
                       {userLocation && restaurant.latitude && (
                           `~${getDistance(
                               userLocation.lat,
                               userLocation.lng,
                               restaurant.latitude,
                               restaurant.longitude
                           ).toFixed(1)} km away`
                       )}
                    </small><br/>
                    <strong>Rating: {restaurant.rating} ⭐</strong>
                  </Card.Text>
                  <Button 
                    variant='primary' 
                    className='mt-2' 
                    as={Link}
                    to={`/restaurant/${restaurant._id}`}
                  >
                    View Menu
                  </Button>
                </Card.Body>
              </Card>
              <Restaurant restaurant={restaurant} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default HomeScreen;