// frontend/src/screens/PaymentScreen.jsx

import React, { useState, useEffect } from 'react';
import { Form, Button, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import FormContainer from '../components/FormContainer';
import CheckoutSteps from '../components/CheckoutSteps'; // We will create this component next
import { savePaymentMethod } from '../slices/cartSlice'; // We will create this action next

const PaymentScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get shipping address from cart state
  const { shippingAddress } = useSelector((state) => state.cart);

  // Protection: If shipping address is missing, redirect back to shipping
  useEffect(() => {
    if (!shippingAddress || Object.keys(shippingAddress).length === 0) {
      navigate('/shipping');
    }
  }, [navigate, shippingAddress]);

  // Get payment method from cart state to pre-select
  const { paymentMethod: storedPaymentMethod } = useSelector((state) => state.cart);
  
  // State for selected payment method
  const [paymentMethod, setPaymentMethod] = useState(storedPaymentMethod || 'PayPal');

  const submitHandler = (e) => {
    e.preventDefault();
    
    // Dispatch action to save the selected method to Redux/Local Storage
    dispatch(savePaymentMethod(paymentMethod));
    
    // Move to the next step: Place Order Summary
    navigate('/placeorder'); 
  };

  return (
    <FormContainer>
      <CheckoutSteps step1 step2 step3 /> {/* Will be created next */}
      
      <h1>Payment Method</h1>
      
      <Form onSubmit={submitHandler}>
        <Form.Group>
          <Form.Label as='legend'>Select Method</Form.Label>
          <Col>
            {/* PayPal or Credit Card */}
            <Form.Check
              type='radio'
              label='PayPal or Credit Card'
              id='PayPal'
              name='paymentMethod'
              value='PayPal'
              checked={paymentMethod === 'PayPal'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className='my-2'
            ></Form.Check>

            {/* Cash on Delivery (COD) */}
            <Form.Check
              type='radio'
              label='Cash On Delivery (COD)'
              id='COD'
              name='paymentMethod'
              value='COD'
              checked={paymentMethod === 'COD'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className='my-2'
            ></Form.Check>
          </Col>
        </Form.Group>

        <Button type='submit' variant='primary' className='my-3'>
          Continue
        </Button>
      </Form>
    </FormContainer>
  );
};

export default PaymentScreen;