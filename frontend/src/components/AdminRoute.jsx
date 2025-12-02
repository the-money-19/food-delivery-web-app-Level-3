// frontend/src/components/AdminRoute.jsx

import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const AdminRoute = () => {
    // Check if the user is logged in AND is an admin
    const { userInfo } = useSelector((state) => state.user);
    
    // If Admin, render <Outlet />, otherwise redirect to the home page
    return userInfo && userInfo.isAdmin ? <Outlet /> : <Navigate to='/' replace />;
};

export default AdminRoute;