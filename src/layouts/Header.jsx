import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, User, LogOut, X, AlertTriangle, CheckCircle, Info, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCrud } from '../context/CrudContext';
import '../styles/Layout.css';

export const Header = () => {
    const { user, logout } = useAuth();
    const { cart, toggleCart } = useCrud();
    const [showNotifications, setShowNotifications] = useState(false);
    const notifRef = useRef(null);

    // Search states
    const [searchQuery, setSearchQuery] = useState('');
    const [showSearchDropdown, setShowSearchDropdown] = useState(false);
    const searchRef = useRef(null);

    // Comprehensive global search data covering all platforms
    const globalSearchResults = [
        // Program Tracking (Projects)
        { id: 'prj-1', title: 'Alpha Chassis Assembly (PRJ-1042)', type: 'Project', route: '/program-tracking' },
        { id: 'prj-2', title: 'Motor Controller V2 (PRJ-1043)', type: 'Project', route: '/program-tracking' },
        { id: 'prj-3', title: 'Battery Housing (PRJ-1045)', type: 'Project', route: '/program-tracking' },

        // Quality & Sustainability (Docs/Audits)
        { id: 'doc-1', title: 'ISO 9001:2015 Audit Report', type: 'Document', route: '/quality-mgmt' },
        { id: 'doc-2', title: 'ISO 14001:2015 Environmental', type: 'Document', route: '/sustainability' },
        { id: 'doc-3', title: 'IATF 16949 Certification', type: 'Document', route: '/quality-mgmt' },
        { id: 'doc-4', title: 'AS9100D Aerospace Standard', type: 'Document', route: '/quality-mgmt' },
        { id: 'doc-5', title: 'RoHS / REACH Compliance Pack', type: 'Document', route: '/sustainability' },

        // After-Sales & Analytics (Issues / RCA)
        { id: 'iss-1', title: 'RMA-20991 (Power Failure)', type: 'Issue', route: '/after-sales' },
        { id: 'iss-2', title: 'RMA-20988 (Noise/Vibration)', type: 'Issue', route: '/after-sales' },
        { id: 'iss-3', title: '8D-2026-042: High torque failures on Line 2 Assembly', type: 'RCA Report', route: '/analytics' },
        { id: 'iss-4', title: '8D-2026-041: Customer RMA spike (Display flicker)', type: 'RCA Report', route: '/analytics' },
        { id: 'iss-5', title: '8D-2026-039: Adhesive curing failures', type: 'RCA Report', route: '/analytics' },
        { id: 'iss-6', title: 'NCR-801: Housing Scratches', type: 'Issue', route: '/quality-mgmt' },
        { id: 'iss-7', title: 'CAPA-112: SMT Solder Paste Voiding', type: 'Issue', route: '/quality-mgmt' },

        // Production (Alerts & Facilities)
        { id: 'prod-1', title: 'Austin - Line 1 Capacity', type: 'Facility', route: '/production' },
        { id: 'prod-2', title: 'Shenzhen - SMT (Overloaded Alert)', type: 'Alert', route: '/production' },
        { id: 'prod-3', title: 'Guadalajara - Pkg (Down)', type: 'Alert', route: '/production' },

        // Supply Chain
        { id: 'sc-1', title: 'PO-50123: Global MicroCorp (Semiconductors)', type: 'Purchase Order', route: '/supply-chain' },
        { id: 'sc-2', title: 'PO-50118: AluCast Inc.', type: 'Purchase Order', route: '/supply-chain' },
        { id: 'sc-3', title: 'IC-20491-B: MCU 32-bit Cortex (Stock)', type: 'Inventory', route: '/supply-chain' },
        { id: 'sc-4', title: 'BT-900: Li-Ion Pack (Stockout)', type: 'Inventory', route: '/supply-chain' },
    ];

    const filteredResults = globalSearchResults.filter(res => res.title.toLowerCase().includes(searchQuery.toLowerCase()));

    useEffect(() => {
        function handleClickOutside(event) {
            if (notifRef.current && !notifRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [notifRef]);

    const [notifications, setNotifications] = useState([
        { id: 1, type: 'warning', title: 'Schedule Risk', text: 'Project Alpha is trending 2 weeks late.', time: '10m ago', unread: true },
        { id: 2, type: 'success', title: 'Audit Passed', text: 'ISO 9001 internal audit completed.', time: '1h ago', unread: true },
        { id: 3, type: 'info', title: 'System Update', text: 'Maintenance scheduled for tonight.', time: '3h ago', unread: true },
    ]);

    const unreadCount = notifications.filter(n => n.unread).length;

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, unread: false })));
    };

    const markAsRead = (id) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
    };

    const deleteNotification = (e, id) => {
        e.stopPropagation();
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const clearAll = () => {
        setNotifications([]);
    };

    return (
        <header className="header glass-panel">
            <div className="search-bar" ref={searchRef} style={{ position: 'relative' }}>
                <Search className="search-icon" size={20} />
                <input
                    type="text"
                    placeholder="Search global projects, docs, issues..."
                    className="search-input"
                    value={searchQuery}
                    autoComplete="off"
                    onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setShowSearchDropdown(e.target.value.length > 0);
                    }}
                    onFocus={() => {
                        if (searchQuery.length > 0) setShowSearchDropdown(true);
                    }}
                />

                {showSearchDropdown && (
                    <div className="glass-panel" style={{ position: 'absolute', top: '110%', left: 0, right: 0, background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', padding: '0.5rem', zIndex: 1000, maxHeight: '300px', overflowY: 'auto' }}>
                        {filteredResults.length > 0 ? (
                            filteredResults.map(res => (
                                <Link to={res.route} key={res.id} style={{ display: 'block', padding: '0.75rem', textDecoration: 'none', color: 'var(--text-primary)', borderBottom: '1px solid rgba(255,255,255,0.05)' }} onClick={() => setShowSearchDropdown(false)}>
                                    <div style={{ fontWeight: '500' }}>{res.title}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>{res.type}</div>
                                </Link>
                            ))
                        ) : (
                            <div style={{ padding: '1rem', color: 'var(--text-secondary)', textAlign: 'center' }}>No results found for "{searchQuery}"</div>
                        )}
                    </div>
                )}
            </div>

            <div className="header-actions">
                <button className="action-btn badge-container" onClick={toggleCart} title="Operations Cart">
                    <ShoppingCart size={20} />
                    {cart.length > 0 && <span className="badge">{cart.length}</span>}
                </button>

                <div className="notification-wrapper" ref={notifRef} style={{ position: 'relative' }}>
                    <button className="action-btn badge-container" onClick={() => setShowNotifications(!showNotifications)}>
                        <Bell size={20} />
                        {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
                    </button>

                    {showNotifications && (
                        <div className="notification-dropdown glass-panel fade-in">
                            <div className="dropdown-header">
                                <h3>Notifications</h3>
                                <button className="icon-btn" onClick={() => setShowNotifications(false)} style={{ padding: '0.2rem' }}>
                                    <X size={16} />
                                </button>
                            </div>
                            <div className="notification-list">
                                {notifications.length > 0 ? notifications.map(n => (
                                    <div key={n.id} className={`notification-item ${n.unread ? 'unread' : ''}`} onClick={() => markAsRead(n.id)} style={{ cursor: 'pointer', position: 'relative', paddingRight: '2rem' }}>
                                        <div className={`notif-icon ${n.type}`}>
                                            {n.type === 'warning' && <AlertTriangle size={16} />}
                                            {n.type === 'success' && <CheckCircle size={16} />}
                                            {n.type === 'info' && <Info size={16} />}
                                        </div>
                                        <div className="notif-content">
                                            <h4>{n.title}</h4>
                                            <p>{n.text}</p>
                                            <span className="notif-time">{n.time}</span>
                                        </div>
                                        <button className="icon-btn" onClick={(e) => deleteNotification(e, n.id)} style={{ position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)', padding: '0.2rem', opacity: 0.6 }}>
                                            <X size={14} />
                                        </button>
                                    </div>
                                )) : (
                                    <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                        No notifications to show.
                                    </div>
                                )}
                            </div>
                            <div className="dropdown-footer" style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem' }}>
                                <button className="btn-secondary" onClick={clearAll} disabled={notifications.length === 0} style={{ flex: 1, padding: '0.4rem', fontSize: '0.8rem', opacity: notifications.length === 0 ? 0.5 : 1 }}>
                                    Clear All
                                </button>
                                <button className="btn-primary" onClick={markAllAsRead} disabled={unreadCount === 0} style={{ flex: 1, padding: '0.4rem', fontSize: '0.8rem', opacity: unreadCount === 0 ? 0.5 : 1 }}>
                                    Mark all read
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <Link to="/settings" className="user-profile" style={{ textDecoration: 'none' }}>
                    <div className="avatar">
                        <User size={20} />
                    </div>
                    <div className="user-info">
                        <span className="user-name">{user?.name || 'User'}</span>
                        <span className="user-role" style={{ textTransform: 'capitalize' }}>
                            {user?.role === 'admin' ? 'Internal Admin' : 'Customer'}
                        </span>
                    </div>
                </Link>
                <button className="action-btn" onClick={logout} title="Logout" style={{ marginLeft: '0.5rem' }}>
                    <LogOut size={20} />
                </button>
            </div>
        </header>
    );
};
