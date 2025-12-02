// frontend/src/screens/LoginScreen.jsx

import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
//import { Link } from 'react-router-dom';
import { Link, useNavigate } from 'react-router-dom';
import FormContainer from '../components/FormContainer';
import axios from 'axios';
import { useDispatch } from 'react-redux'; // <-- IMPORT useDispatch
import { setUserInfo } from '../slices/userSlice';

const LoginScreen = () => {
  // State for form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null); 
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const submitHandler = async (e) => {
    e.preventDefault();
    setMessage(null); // Clear previous messages

    try {
      // API Call to the back-end /api/users/login
      const { data } = await axios.post('/api/users/login', { email, password });

      dispatch(setUserInfo(data));

      // Successful login
      console.log('Login Successful:', data);
      navigate('/');
      setMessage('Login successful! Welcome.');

      // We need to implement state management (like Redux or Context) 
      // here later to save the user's token and details.
      
      // For now, we'll log the token:
      console.log('JWT Token Received:', data.token);

    } catch (error) {
      // Handle server-side errors (like Invalid email or password)
      const errorMessage =
        error.response && error.response.data.message
          ? error.response.data.message // Message thrown from Express controller
          : error.message;
      setMessage(errorMessage || 'Login failed.');
    }
  };

  return (
    <FormContainer>
      <h1>Sign In</h1>
      
      {/* Display messages (Success/Error) */}
      {message && <div style={{ color: message.includes('successful') ? 'green' : 'red', marginBottom: '15px' }}>{message}</div>}

      <Form onSubmit={submitHandler}>
        {/* Email Field */}
        <Form.Group controlId='email' className='mb-3'>
          <Form.Label>Email Address</Form.Label>
          <Form.Control
            type='email'
            placeholder='Enter email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          ></Form.Control>
        </Form.Group>

        {/* Password Field */}
        <Form.Group controlId='password' className='mb-3'>
          <Form.Label>Password</Form.Label>
          <Form.Control
            type='password'
            placeholder='Enter password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Button type='submit' variant='primary' className='mt-3'>
          Sign In
        </Button>
      </Form>

      <Row className='py-3'>
        <Col>
          New Customer? <Link to='/register'>Register</Link>
        </Col>
      </Row>
    </FormContainer>
  );
};

export default LoginScreen;