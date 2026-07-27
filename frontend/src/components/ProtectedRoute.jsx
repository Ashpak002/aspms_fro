import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ allowedRoles }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <div className="loading-container">Loading...</div>;
    }

    if (!user) {
        // Not logged in, redirect to login page
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles) {
        // Check if user has any of the allowed roles
        const hasRequiredRole = user.roles?.some(role => allowedRoles.includes(role));
        if (!hasRequiredRole) {
            // Logged in but doesn't have the right role, redirect to unauthorized
            return <Navigate to="/unauthorized" replace />;
        }
    }

    // Authorized, render child components
    return <Outlet />;
};

export default ProtectedRoute;
