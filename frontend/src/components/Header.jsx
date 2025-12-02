// frontend/src/components/Header.jsx

import React from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap'; 
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/userSlice';


const Header = () => {
    // Get user info from Redux store
    const { userInfo } = useSelector((state) => state.user);
    const dispatch = useDispatch();

    const logoutHandler = () => {
        dispatch(logout()); // Calls the Redux action to clear state and local storage
    };

    return (
        <header>
            <Navbar bg='white' variant='light' expand='lg' collapseOnSelect className='shadow-sm'>
                <Container>
                    <LinkContainer to='/'>
                        <Navbar.Brand>FastFood Delivery 🚀</Navbar.Brand>
                    </LinkContainer>
                    <Navbar.Toggle aria-controls='basic-navbar-nav' />
                    <Navbar.Collapse id='basic-navbar-nav'>
                        <Nav className='ms-auto'>
                            {/* Cart link */}
                            <LinkContainer to='/cart'>
                                <Nav.Link>
                                    <i className='fas fa-shopping-cart'></i> Cart
                                </Nav.Link>
                            </LinkContainer>

                            {userInfo ? (
                                // --- If Logged In: Show BOTH User and Admin Dropdowns (if admin) ---
                                <>
                                    {/* 1. User/Profile Dropdown */}
                                    <NavDropdown title={userInfo.name} id='username'>
                                        <LinkContainer to='/profile'>
                                            <NavDropdown.Item>Profile</NavDropdown.Item>
                                        </LinkContainer>
                                        <NavDropdown.Item onClick={logoutHandler}>
                                            Logout
                                        </NavDropdown.Item>
                                    </NavDropdown>
                                    
                                    {/* 🚨 CORRECTED: 2. Admin Dropdown (Only show if isAdmin is true) */}
                                    {userInfo.isAdmin && (
                                        <NavDropdown title='Admin' id='adminmenu'>
                                            <LinkContainer to='/admin/restaurantlist'>
                                                <NavDropdown.Item>Restaurants</NavDropdown.Item>
                                            </LinkContainer>
                                            {/* Other admin links go here */}
                                        </NavDropdown>
                                    )}
                                </>
                            ) : (
                                // --- If Logged Out: Show Sign In Link ---
                                <LinkContainer to='/login'>
                                    <Nav.Link>
                                        <i className='fas fa-user'></i> Sign In
                                    </Nav.Link>
                                </LinkContainer>
                            )}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </header>
    );
};

export default Header;