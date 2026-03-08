import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '../layouts/Layout';
import { Dashboard } from '../pages/Dashboard/Dashboard';
import { Login } from '../pages/Auth/Login';
import { Register } from '../pages/Auth/Register';
import { ProtectedRoute } from './ProtectedRoute';
import { useAuth } from '../hooks/useAuth';
import { ProgramTracking } from '../pages/ProgramTracking/ProgramTracking';
import { Quality } from '../pages/Quality/Quality';
import { AfterSales } from '../pages/AfterSales/AfterSales';
import { Production } from '../pages/Production/Production';
import { SupplyChain } from '../pages/SupplyChain/SupplyChain';
import { Analytics } from '../pages/Analytics/Analytics';
import { Sustainability } from '../pages/Sustainability/Sustainability';
import { Settings } from '../pages/Settings/Settings';

export function AppRoutes() {
    const { user } = useAuth();

    return (
        <Routes>
            <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
            <Route path="/register" element={user ? <Navigate to="/" replace /> : <Register />} />

            <Route element={<ProtectedRoute allowedRoles={['admin', 'user']} />}>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="program-tracking" element={<ProgramTracking />} />
                    <Route path="quality" element={<Quality />} />
                    <Route path="after-sales" element={<AfterSales />} />
                    <Route path="settings" element={<Settings />} />

                    {/* Admin-only Routes */}
                    <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                        <Route path="production" element={<Production />} />
                        <Route path="supply-chain" element={<SupplyChain />} />
                        <Route path="sustainability" element={<Sustainability />} />
                        <Route path="analytics" element={<Analytics />} />
                    </Route>
                </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
