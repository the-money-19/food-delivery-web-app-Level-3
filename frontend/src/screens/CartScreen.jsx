// frontend/src/screens/CartScreen.jsx

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, ListGroup, Image, Form, Button, Card } from 'react-bootstrap';
import { addToCart, removeFromCart } from '../slices/cartSlice';

const CartScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get cart state from Redux
  const { cartItems = [] } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.user);

  // Function to remove an item from the cart
  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  // Function to handle checkout (currently redirects to login if not authenticated)
  const checkoutHandler = () => {
    if (userInfo) {
      // If the user is already logged in, send them directly to the shipping page
      navigate('/shipping');
    } else {
      // If they are not logged in, send them to login with a redirect query
      navigate('/login?redirect=/shipping');
    }
  };
  // Calculate Subtotal (Total quantity) and Item Prices
  const totalItems = cartItems.reduce((acc, item) => acc + 1, 0);
  const subtotalPrice = cartItems.reduce((acc, item) => acc + item.price, 0).toFixed(2);
  
  // NOTE: In a real app, you would track item quantity, but here we assume Qty=1 per item for simplicity.
  
  return (
    <Row>
      <Col md={8}>
        <h1 className='mb-4'>Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <div className="alert alert-info">
            Your cart is empty. <Link to='/'>Go Back to Restaurants</Link>
          </div>
        ) : (
          <ListGroup variant='flush'>
            {cartItems.map((item) => (
              <ListGroup.Item key={item._id}>
                <Row className='align-items-center'>
                  {/* Image Placeholder */}
                  <Col md={2}>
                    <Image src={`https://placehold.co/50?text=${item.name.slice(0, 1)}`} alt={item.name} fluid rounded />
                  </Col>
                  
                  {/* Item Name and Price */}
                  <Col md={5}>
                    <Link to={`/restaurant/${item.restaurantId}`}>{item.name}</Link>
                    <div className='fw-bold'>${item.price.toFixed(2)}</div>
                  </Col>
                  
                  {/* Quantity (Simple implementation) */}
                  <Col md={2}>
                    {/* For simplicity, we just display Qty 1 per item */}
                    <Form.Control as='select' value={1} disabled> 
                      <option value={1}>1</option>
                    </Form.Control>
                  </Col>
                  
                  {/* Remove Button */}
                  <Col md={2}>
                    <Button
                      type='button'
                      variant='light'
                      onClick={() => removeFromCartHandler(item._id)}
                    >
                      <i className='fas fa-trash'></i>
                    </Button>
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Col>
      
      {/* --- Cart Summary (Right Column) --- */}
      <Col md={4}>
        <Card>
          <ListGroup variant='flush'>
            <ListGroup.Item>
              <h2>
                Subtotal ({totalItems}) item{totalItems !== 1 && 's'}
              </h2>
              ${subtotalPrice}
            </ListGroup.Item>
            
            <ListGroup.Item>
              <Button
                type='button'
                className='btn-block'
                disabled={cartItems.length === 0}
                onClick={checkoutHandler}
              >
                Proceed To Checkout
              </Button>
            </ListGroup.Item>
          </ListGroup>
        </Card>
      </Col>
    </Row>
  );
};

export default CartScreen;