import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Outlet } from 'react-router-dom';
import { CrudModals } from '../components/common/CrudModals';
import '../styles/Layout.css';

export const Layout = () => {
    return (
        <div className="layout-container">
            <Sidebar />
            <div className="main-content">
                <Header />
                <main className="content-area fade-in">
                    <Outlet />
                </main>
            </div>
            <CrudModals />
        </div>
    );
};
