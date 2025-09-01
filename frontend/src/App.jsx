import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminProducts from './pages/admin/AdminProducts';
import StoreHome from './pages/store/StoreHome';
import ProductDetail from './pages/store/ProductDetail';
// import CartPage from './pages/store/CartPage';
import { AuthProvider } from './store/AuthContext';
import PrivateRoute from './components/PrivateRoute';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<StoreHome />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        {/* <Route path="/cart" element={<CartPage />} /> */}
        
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/dashboard" element={<PrivateRoute><AdminDashboard/></PrivateRoute>} />
        <Route path="/admin/users" element={<PrivateRoute><AdminUsers/></PrivateRoute>} />
        <Route path="/admin/products" element={<PrivateRoute><AdminProducts/></PrivateRoute>} />
        
        <Route path="*" element={<div>Not Found</div>} />
      </Routes>
    </AuthProvider>
  );
}