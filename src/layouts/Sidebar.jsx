import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  Activity,
  ShieldCheck,
  PackageSearch,
  Wrench,
  BarChart4,
  Settings,
  Leaf,
  Cpu
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/Layout.css';

const navItems = [
  { path: '/', label: 'Overview', icon: LayoutDashboard, roles: ['admin', 'user'] },
  { path: '/program-tracking', label: 'Program Tracking', icon: Map, roles: ['admin', 'user'] },
  { path: '/production', label: 'Production Visibility', icon: Activity, roles: ['admin'] },
  { path: '/quality', label: 'Quality Management', icon: ShieldCheck, roles: ['admin', 'user'] },
  { path: '/supply-chain', label: 'Supply Chain', icon: PackageSearch, roles: ['admin'] },
  { path: '/after-sales', label: 'After-Sales Service', icon: Wrench, roles: ['admin', 'user'] },
  { path: '/sustainability', label: 'Sustainability', icon: Leaf, roles: ['admin'] },
  { path: '/analytics', label: 'Analytics & Reports', icon: BarChart4, roles: ['admin'] },
];

export const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside className="sidebar glass-panel">
      <Link to="/" className="sidebar-brand" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Cpu size={28} className="text-gradient" />
        <h2 className="text-gradient" style={{ margin: 0 }}>FactoryIQ</h2>
      </Link>

      <nav className="sidebar-nav">
        {navItems
          .filter(item => item.roles.includes(user?.role))
          .map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={20} className="nav-icon" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
      </nav>

      <div className="sidebar-footer">
        <NavLink to="/settings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Settings size={20} className="nav-icon" />
          <span>Settings</span>
        </NavLink>
      </div>
    </aside>
  );
};
