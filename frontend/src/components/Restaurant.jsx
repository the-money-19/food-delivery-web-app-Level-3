// frontend/src/components/Restaurant.jsx

import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Rating from './Rating.jsx'; // Assuming Rating is in the same folder

const Restaurant = ({ restaurant }) => {
  return (
    // Apply custom styling class for hover effect
    <Card className='my-3 p-3 rounded restaurant-card' style={{ height: '95%' }}>
      
      <Link to={`/restaurant/${restaurant._id}`}>
        <Card.Img 
          src={restaurant.image} 
          variant='top' 
          style={{ height: '180px', objectFit: 'cover' }} 
        />
      </Link>

      <Card.Body>
        <Link to={`/restaurant/${restaurant._id}`}>
          <Card.Title as='div' className='restaurant-title'>
            {/* 🚨 BOLD Title for emphasis */}
            <strong>{restaurant.name}</strong>
          </Card.Title>
        </Link>
        
        {/* Add Restaurant Info like cuisine and price range */}
        <Card.Text as='div' className='text-muted'>
          {restaurant.cuisine} | {restaurant.priceRange}
        </Card.Text>

        <Card.Text as='div'>
          <Rating value={restaurant.rating} text={`${restaurant.numReviews} reviews`} />
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Restaurant;