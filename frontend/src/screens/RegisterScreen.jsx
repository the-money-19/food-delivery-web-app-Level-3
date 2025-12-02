// frontend/src/screens/RegisterScreen.jsx

import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import FormContainer from '../components/FormContainer';
import axios from 'axios';

const RegisterScreen = () => {
  // 1. State for form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState(null); // To display success or error messages

  const submitHandler = async (e) => {
    e.preventDefault();
    setMessage(null); // Clear previous messages

    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }

    try {
      // 2. API Call to the back-end /api/users (The proxy handles the http://localhost:5000 part)
      //const { data } = await axios.post('/api/users', { name, email, password });
      const { data } = await axios.post('/api/users/register', { name, email, password });

      // Assuming successful registration
      console.log('Registration Successful:', data);
      setMessage('Registration successful! Please log in.');
      
      // Optionally clear form
      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');

      // TODO: In a real app, you would dispatch a login action here
    } catch (error) {
      const errorMessage =
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message;
      setMessage(errorMessage);
    }
  };

  return (
    <FormContainer>
      <h1>Sign Up</h1>
      
      {/* Display messages (Success/Error) */}
      {message && <div style={{ color: message.includes('successful') ? 'green' : 'red', marginBottom: '15px' }}>{message}</div>}

      <Form onSubmit={submitHandler}>
        {/* Name Field */}
        <Form.Group controlId='name' className='mb-3'>
          <Form.Label>Name</Form.Label>
          <Form.Control
            type='name'
            placeholder='Enter name'
            value={name}
            onChange={(e) => setName(e.target.value)}
          ></Form.Control>
        </Form.Group>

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

        {/* Confirm Password Field */}
        <Form.Group controlId='confirmPassword'>
          <Form.Label>Confirm Password</Form.Label>
          <Form.Control
            type='password'
            placeholder='Confirm password'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Button type='submit' variant='primary' className='mt-3'>
          Register
        </Button>
      </Form>
    </FormContainer>
  );
};

export default RegisterScreen;