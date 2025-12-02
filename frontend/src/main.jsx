import React from 'react';
import ReactDOM from 'react-dom/client';
import { 
  createBrowserRouter, 
  createRoutesFromElements, 
  Route, 
  RouterProvider 
} from 'react-router-dom'; // 🚨 NEW: Import all necessary router components
import { Provider } from 'react-redux';
import store from './store';

import App from './App.jsx';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';

// --- Screen Imports ---
// 🚨 FIX: Correct the path based on your file structure (assuming it's in 'screens')
import RestaurantListScreen from './screens/RestaurantListScreen.jsx'; 
import RestaurantEditScreen from './screens/RestaurantEditScreen.jsx';
import HomeScreen from './screens/HomeScreen.jsx';
import RestaurantScreen from './screens/RestaurantScreen.jsx';
import LoginScreen from './screens/LoginScreen.jsx';
import RegisterScreen from './screens/RegisterScreen.jsx';
import ProfileScreen from './screens/ProfileScreen.jsx';
import CartScreen from './screens/CartScreen.jsx';

// --- Middleware/Wrapper Imports (Assuming you have these) ---
import PrivateRoute from './components/PrivateRoute.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import ShippingScreen from './screens/ShippingScreen.jsx';
import PaymentScreen from './screens/PaymentScreen.jsx'; // 🚨 NEW IMPORT
import PlaceOrderScreen from './screens/PlaceOrderScreen.jsx'; // 🚨 NEW IMPORT
import OrderScreen from './screens/OrderScreen.jsx';

// --- 1. Define the Router and Routes ---
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      {/* Public Routes */}
      <Route index={true} path="/" element={<HomeScreen />} />
      <Route path="/restaurant/:id" element={<RestaurantScreen />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/register" element={<RegisterScreen />} />
      <Route path="/cart" element={<CartScreen />} />
      
      {/* Private/Protected User Routes */}
      <Route path="" element={<PrivateRoute />}>
        <Route path="/profile" element={<ProfileScreen />} />
      </Route>
      <Route path="/shipping" element={<ShippingScreen />} /> 
      {/* 🚨 NEW ROUTE: Payment Screen */}
    <Route path="/payment" element={<PaymentScreen />} />
    
    {/* 🚨 NEW ROUTE: Place Order Screen */}
    <Route path="/placeorder" element={<PlaceOrderScreen />} />
    
    {/* Order Details Screen (for viewing a past order) */}
    <Route path="/order/:id" element={<OrderScreen />} />
  
    
    
    
    
      {/* 🚨 ADMIN ROUTES */}
      <Route path="" element={<AdminRoute />}> 
        <Route path="/admin/restaurantlist" element={<RestaurantListScreen />} /> 
        {/* TODO: Add restaurant edit screen */}
        <Route path="/admin/restaurant/:id/edit" element={<RestaurantEditScreen />} />
      </Route>
    </Route>
  )
);


// --- 2. Render the Application ---
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      {/* 🚨 CRITICAL FIX: Render the RouterProvider */}
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
);