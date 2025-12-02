// frontend/src/components/PrivateRoute.jsx

import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = () => {
    // Check if the user is logged in
    const { userInfo } = useSelector((state) => state.user);
    
    // If logged in, render the child route content (<Outlet />), otherwise navigate to /login
    return userInfo ? <Outlet /> : <Navigate to='/login' replace />;
};

export default PrivateRoute;