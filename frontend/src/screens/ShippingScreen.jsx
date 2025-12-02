// frontend/src/screens/ShippingScreen.jsx

import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import FormContainer from '../components/FormContainer';
import { saveShippingAddress } from '../slices/cartSlice'; // We will create this action next

const ShippingScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get shipping address from Redux cart state to pre-fill the form
  const { shippingAddress } = useSelector((state) => state.cart);

  // Initialize state using existing address or empty strings
  const [address, setAddress] = useState(shippingAddress?.address || '');
  const [city, setCity] = useState(shippingAddress?.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
  const [country, setCountry] = useState(shippingAddress?.country || '');

  const submitHandler = (e) => {
    e.preventDefault();
    
    // Dispatch the action to save the address to Redux and Local Storage
    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    
    // Move to the next step: Payment
    navigate('/payment'); 
  };

  // Protection: Ensure Cart is not empty before proceeding to shipping (optional)
  // const { cartItems } = useSelector((state) => state.cart);
  // if (cartItems.length === 0) {
  //   navigate('/cart');
  // }

  return (
    <FormContainer>
      <h1>Shipping</h1>
      
      <Form onSubmit={submitHandler}>
        <Form.Group controlId='address' className='my-2'>
          <Form.Label>Address</Form.Label>
          <Form.Control
            type='text'
            placeholder='Enter address'
            value={address}
            required
            onChange={(e) => setAddress(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Form.Group controlId='city' className='my-2'>
          <Form.Label>City</Form.Label>
          <Form.Control
            type='text'
            placeholder='Enter city'
            value={city}
            required
            onChange={(e) => setCity(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Form.Group controlId='postalCode' className='my-2'>
          <Form.Label>Postal Code</Form.Label>
          <Form.Control
            type='text'
            placeholder='Enter postal code'
            value={postalCode}
            required
            onChange={(e) => setPostalCode(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Form.Group controlId='country' className='my-2'>
          <Form.Label>Country</Form.Label>
          <Form.Control
            type='text'
            placeholder='Enter country'
            value={country}
            required
            onChange={(e) => setCountry(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Button type='submit' variant='primary' className='my-3'>
          Continue to Payment
        </Button>
      </Form>
    </FormContainer>
  );
};

export default ShippingScreen;