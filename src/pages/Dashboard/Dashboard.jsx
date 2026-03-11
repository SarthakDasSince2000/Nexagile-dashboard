import React from 'react';
import {
    TrendingUp,
    AlertTriangle,
    CheckCircle2,
    Clock,
    BarChart,
    LineChart
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart as ReBarChart, Bar, Legend } from 'recharts';
import '../../styles/Dashboard.css';

const globalMetricsData = [
    { name: 'Mon', yield: 92, capacity: 80, disruptions: 2 },
    { name: 'Tue', yield: 95, capacity: 85, disruptions: 1 },
    { name: 'Wed', yield: 98, capacity: 88, disruptions: 0 },
    { name: 'Thu', yield: 94, capacity: 82, disruptions: 3 },
    { name: 'Fri', yield: 99, capacity: 90, disruptions: 0 },
    { name: 'Sat', yield: 97, capacity: 75, disruptions: 1 },
    { name: 'Sun', yield: 98, capacity: 70, disruptions: 0 },
];

const KpiCard = ({ title, value, status, trend, detail }) => {
    return (
        <div className="kpi-card glass-panel slide-up">
            <div className="kpi-header">
                <span className="kpi-title">{title}</span>
                {status === 'success' && <CheckCircle2 className="status-icon success" size={18} />}
                {status === 'warning' && <AlertTriangle className="status-icon warning" size={18} />}
                {status === 'error' && <AlertTriangle className="status-icon error" size={18} />}
            </div>
            <div className="kpi-body">
                <h3 className="kpi-value">{value}</h3>
                <div className={`kpi-trend ${trend >= 0 ? 'positive' : 'negative'}`}>
                    <TrendingUp size={14} className={trend < 0 ? 'rotate-down' : ''} />
                    <span>{Math.abs(trend)}%</span>
                </div>
            </div>
            {detail && (
                <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginTop: '0.8rem', paddingTop: '0.8rem', borderTop: '1px solid var(--border-glass)' }}>
                    {detail}
                </div>
            )}
        </div>
    );
};

export const Dashboard = () => {
    const { user } = useAuth();
    const isAdmin = user?.role === 'admin';

    return (
        <div className="dashboard-container fade-in">
            <header className="page-header">
                <div>
                    <h1 className="page-title text-gradient">
                        {isAdmin ? 'Executive Dashboard' : 'Customer Overview'}
                    </h1>
                    <p className="page-subtitle">
                        {isAdmin ? 'Portfolio Health & Analytics Overview' : 'Project Status & Quality Reports'}
                    </p>
                </div>
                <div className="header-actions">
                    <button className="btn-primary glass-panel" onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>Generate Report</button>
                </div>
            </header>

            <div className="kpi-grid">
                <KpiCard title="On-Time Delivery" value="94.2%" status="success" trend={2.4} detail="vs 91.8% last month" />
                <KpiCard title="Quality Yield" value="98.5%" status="success" trend={0.8} detail="Top tier performance" />
                {isAdmin && (
                    <>
                        <KpiCard title="Supply Disruptions" value="3 Active" status="warning" trend={-1.5} detail="2 unresolved since yesterday" />
                        <KpiCard title="Capacity Utilization" value="82%" status="warning" trend={5.2} detail="Approaching 85% threshold" />
                    </>
                )}
            </div>

            <div className="dashboard-content" style={{ gridTemplateColumns: isAdmin ? '1fr 1fr' : '1fr' }}>
                <div className="chart-card glass-panel slide-up delay-1">
                    <div className="card-header">
                        <h3>Program Delivery Risk & Status</h3>
                        <button className="icon-btn" onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}><BarChart size={18} /></button>
                    </div>
                    <div className="card-body">
                        <div className="status-list">
                            <div className="status-item">
                                <div className="status-indicator error"></div>
                                <div className="status-info">
                                    <h4>Project Alpha (NPI Phase)</h4>
                                    <p>Critical path delayed by material shortage</p>
                                </div>
                                <span className="time"><Clock size={12} /> 2h ago</span>
                            </div>
                            <div className="status-item">
                                <div className="status-indicator warning"></div>
                                <div className="status-info">
                                    <h4>Project Beta (Production)</h4>
                                    <p>Yield variance detected on Line 4</p>
                                </div>
                                <span className="time"><Clock size={12} /> 5h ago</span>
                            </div>
                            <div className="status-item">
                                <div className="status-indicator success"></div>
                                <div className="status-info">
                                    <h4>Project Gamma (R&D)</h4>
                                    <p>Design gate approved - moving to prototyping</p>
                                </div>
                                <span className="time"><Clock size={12} /> 1d ago</span>
                            </div>
                        </div>
                    </div>
                </div>

                {isAdmin && (
                    <div className="chart-card glass-panel slide-up delay-2">
                        <div className="card-header">
                            <h3>Global Metrics (Real-Time)</h3>
                            <button className="icon-btn" onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}><LineChart size={18} /></button>
                        </div>
                        <div className="card-body" style={{ height: '300px', padding: '1rem 0' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <ReBarChart data={globalMetricsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-glass)" />
                                    <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} />
                                    <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-glass)', borderRadius: '8px' }}
                                        itemStyle={{ color: 'var(--text-primary)' }}
                                    />
                                    <Legend />
                                    <Bar dataKey="yield" fill="var(--accent-success)" name="Yield %" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="capacity" fill="var(--accent-primary)" name="Capacity %" radius={[4, 4, 0, 0]} />
                                </ReBarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
