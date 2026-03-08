import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ allowedRoles = ['admin', 'user'] }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>Loading application...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.includes(user.role)) {
        // If user doesn't have required role, redirect to dashboard which might be safe.
        // Or we could have an unauthorized page block. Let's redirect to root.
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};
