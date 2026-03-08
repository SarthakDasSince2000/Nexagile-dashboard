import React, { useState } from 'react';
import { Settings, Wrench, Box, AlertCircle, FilePlus, PlayCircle, ShieldIcon, ShoppingCart, Archive, TrendingUp, Edit, Trash2, Plus } from 'lucide-react';
import { useCrud } from '../../context/CrudContext';
import { rmaInitialData, tabs } from '../../models/afterSalesData';

export const AfterSales = () => {
    const { openModal, addToCart, cart, toggleCart } = useCrud();
    const [activeTab, setActiveTab] = useState('rma-intake');

    const cartTotal = cart.reduce((sum, item) => sum + (item.price || 0), 0);
    const [serialNumber, setSerialNumber] = useState('');
    const [coverageStatus, setCoverageStatus] = useState(null);

    const handleCheckCoverage = (sn) => {
        setSerialNumber(sn);
        if (sn.length > 3) {
            setCoverageStatus({
                status: sn.includes('A') ? 'Active' : 'Expired',
                validUntil: sn.includes('A') ? '2026-12-31' : '2023-01-15'
            });
        } else {
            setCoverageStatus(null);
        }
    };

    const [rmaList, setRmaList] = useState(rmaInitialData);

    return (
        <div className="dashboard-container fade-in">
            <header className="page-header">
                <div>
                    <h1 className="page-title text-gradient">After-Sales Service</h1>
                    <p className="page-subtitle">RMA Tracking, Repairs, Warranties & Spares</p>
                </div>
            </header>

            <div className="tabs-container glass-panel" style={{ marginBottom: '1.5rem', padding: '0.5rem', display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            padding: '0.75rem 1.5rem',
                            border: 'none',
                            borderRadius: 'var(--radius-md)',
                            background: activeTab === tab.id ? 'var(--primary-glow)' : 'transparent',
                            color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                            cursor: 'pointer',
                            fontWeight: activeTab === tab.id ? '600' : '400',
                            transition: 'all 0.3s ease',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {activeTab === 'rma-intake' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="chart-card glass-panel slide-up">
                        <div className="card-header" style={{ marginBottom: '1rem' }}>
                            <h3>Self-Service RMA Portal</h3>
                            <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={() => {
                                const newRma = { id: `RMA-20${Math.floor(Math.random() * 900) + 100}`, product: '', reason: '', tracking: 'Pending Arrival', trackingStatus: 'warning', routing: 'Triage Queue' };
                                openModal('insert', 'RMA Request', newRma, (formData) => {
                                    setRmaList([{ ...newRma, ...formData }, ...rmaList]);
                                });
                            }}><FilePlus size={14} style={{ marginRight: '0.3rem', display: 'inline' }} /> Submit New Request</button>
                        </div>
                        <div className="card-body">
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                        <th style={{ padding: '1rem' }}>RMA #</th>
                                        <th style={{ padding: '1rem' }}>Product / Serial</th>
                                        <th style={{ padding: '1rem' }}>Reason Code</th>
                                        <th style={{ padding: '1rem' }}>Inbound Tracking</th>
                                        <th style={{ padding: '1rem' }}>Triage Routing</th>
                                        <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rmaList.map((item, idx) => (
                                        <tr key={idx} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.id}</td>
                                            <td style={{ padding: '1rem' }}>{item.product}</td>
                                            <td style={{ padding: '1rem' }}>{item.reason}</td>
                                            <td style={{ padding: '1rem' }}><span className={`text-${item.trackingStatus}`}>{item.tracking}</span></td>
                                            <td style={{ padding: '1rem' }}>{item.routing}</td>
                                            <td style={{ padding: '1rem', textAlign: 'right' }}>
                                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', alignItems: 'center' }}>
                                                    <button className="btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', marginRight: '0.2rem' }} onClick={() => window.handleAction('Print Label')}>Print Label</button>
                                                    <button onClick={() => addToCart({ name: item.id, source: 'RMA Intake' })} title="Add to Operations Cart" style={{ color: 'var(--text-tertiary)' }}><ShoppingCart size={16} /></button>
                                                    <button onClick={() => openModal('update', 'RMA Request', item, (formData) => {
                                                        setRmaList(rmaList.map(r => r.id === item.id ? { ...r, ...formData } : r));
                                                    })} title="Edit Request" style={{ color: 'var(--accent-info)' }}><Edit size={16} /></button>
                                                    <button onClick={() => {
                                                        openModal('delete', 'RMA Request', item, () => {
                                                            setRmaList(rmaList.filter(r => r.id !== item.id));
                                                        });
                                                    }} title="Delete Request" style={{ color: 'var(--accent-danger)' }}><Trash2 size={16} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'repair' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h3>Repair Visibility Matrix</h3>
                    </div>
                    <div className="card-body" style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                    <th style={{ padding: '1rem' }}>Repair ID</th>
                                    <th style={{ padding: '1rem' }}>Workflow Stage</th>
                                    <th style={{ padding: '1rem' }}>Diagnostics / Actions</th>
                                    <th style={{ padding: '1rem' }}>Final Test Result</th>
                                    <th style={{ padding: '1rem' }}>Outbound Tracking</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>REP-114A</td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Wrench size={16} color="var(--accent-warning)" /> <span className="text-warning">Awaiting Parts</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>Found blown capacitor on mainboard. Ordered C-441.</td>
                                    <td style={{ padding: '1rem' }}>-</td>
                                    <td style={{ padding: '1rem' }}>-</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>REP-112B</td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <PlayCircle size={16} color="var(--accent-info)" /> <span className="text-info">Final Testing</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>Replaced housing seal. Passed leak test.</td>
                                    <td style={{ padding: '1rem' }}><span className="text-success">Pass (100%)</span></td>
                                    <td style={{ padding: '1rem' }}>Pending Dispatch</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>REP-109C</td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Settings size={16} color="var(--accent-success)" /> <span className="text-success">Completed</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>Firmware flash to v2.4.</td>
                                    <td style={{ padding: '1rem' }}><span className="text-success">Pass (100%)</span></td>
                                    <td style={{ padding: '1rem' }}>Shipped (FedEx 441...)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'warranty' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: '1fr 1fr' }}>
                    <div className="chart-card glass-panel slide-up">
                        <div className="card-header">
                            <h3>Warranty Claim Approvals & Checks</h3>
                        </div>
                        <div className="card-body" style={{ marginTop: '1rem' }}>
                            <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <h4 style={{ margin: 0 }}>Claim #WC-9901</h4>
                                    <span style={{ fontSize: '0.8rem', background: 'rgba(245,158,11,0.1)', color: 'var(--accent-warning)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Pending Approval</span>
                                </div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>SN: 1044A-B. Screen flickering within 90 days of purchase.</p>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button className="btn-primary" style={{ flex: 1, padding: '0.4rem', fontSize: '0.85rem' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>Approve</button>
                                    <button className="btn-secondary" style={{ flex: 1, padding: '0.4rem', fontSize: '0.85rem' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>Reject</button>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem', border: '1px dashed var(--border-glass)', borderRadius: 'var(--radius-md)' }}>
                                <ShieldIcon size={24} color="var(--accent-info)" />
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ margin: '0 0 0.3rem 0' }}>Coverage Check</h4>
                                    <input
                                        type="text"
                                        placeholder="Enter Serial Number..."
                                        value={serialNumber}
                                        onChange={(e) => handleCheckCoverage(e.target.value)}
                                        style={{ width: '100%', padding: '0.4rem', background: 'var(--bg-secondary)', border: 'none', color: 'var(--text-primary)', borderRadius: '4px' }}
                                    />
                                    {coverageStatus && (
                                        <div style={{ marginTop: '0.5rem', padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', fontSize: '0.85rem' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                                                <span>Status:</span>
                                                <span className={coverageStatus.status === 'Active' ? 'text-success' : 'text-danger'}>{coverageStatus.status}</span>
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <span>Valid Until:</span>
                                                <span>{coverageStatus.validUntil}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="chart-card glass-panel slide-up delay-1">
                        <div className="card-header">
                            <h3>Failure Trend Analytics</h3>
                        </div>
                        <div className="card-body" style={{ padding: '2rem 1rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span>Power Supply Failures</span>
                                        <span>35% of total claims</span>
                                    </div>
                                    <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                                        <div style={{ width: '35%', height: '100%', background: 'var(--accent-danger)', borderRadius: '4px' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span>LCD Burn-in / Dead Pixels</span>
                                        <span>20% of total claims</span>
                                    </div>
                                    <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                                        <div style={{ width: '20%', height: '100%', background: 'var(--accent-warning)', borderRadius: '4px' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span>Mechanical Chassis Damage</span>
                                        <span>12% of total claims</span>
                                    </div>
                                    <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                                        <div style={{ width: '12%', height: '100%', background: 'var(--accent-info)', borderRadius: '4px' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'spares' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h3>Spare Parts Catalog & Ordering</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Cart: ${cartTotal.toFixed(2)}</span>
                            <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={toggleCart}><ShoppingCart size={14} style={{ marginRight: '0.3rem', display: 'inline' }} /> Checkout</button>
                        </div>
                    </div>
                    <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
                        <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                            <Box size={40} color="var(--text-tertiary)" style={{ margin: '0 auto 1rem' }} />
                            <h4>Replacement Fan Array</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Part: FAN-092 (CR: FAN-090)</p>
                            <p style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '1rem' }}>$45.00 <span style={{ fontSize: '0.8rem', color: 'var(--accent-success)' }}>In Stock (500+)</span></p>
                            <button className="btn-secondary" style={{ width: '100%' }} onClick={() => addToCart({ id: 'FAN-092', name: 'Replacement Fan Array', price: 45.00, source: 'Spares Catalog' })}>Add to Cart</button>
                        </div>
                        <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                            <Box size={40} color="var(--text-tertiary)" style={{ margin: '0 auto 1rem' }} />
                            <h4>O-Ring Seal Kit</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Part: ORK-V3</p>
                            <p style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '1rem' }}>$12.50 <span style={{ fontSize: '0.8rem', color: 'var(--accent-success)' }}>In Stock (120)</span></p>
                            <button className="btn-secondary" style={{ width: '100%' }} onClick={() => addToCart({ id: 'ORK-V3', name: 'O-Ring Seal Kit', price: 12.50, source: 'Spares Catalog' })}>Add to Cart</button>
                        </div>
                        <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                            <Box size={40} color="var(--text-tertiary)" style={{ margin: '0 auto 1rem' }} />
                            <h4>Logic Board (Rev B)</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Part: LB-RVB</p>
                            <p style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '1rem' }}>$250.00 <span style={{ fontSize: '0.8rem', color: 'var(--accent-warning)' }}>Backordered (2 wks)</span></p>
                            <button className="btn-secondary" style={{ width: '100%' }} onClick={() => addToCart({ id: 'LB-RVB', name: 'Logic Board (Rev B)', price: 250.00, source: 'Spares Catalog' })}>Pre-order</button>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'eol' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: 'minmax(300px, 1fr) 2fr' }}>
                    <div className="chart-card glass-panel slide-up">
                        <div className="card-header">
                            <h3>EOL Notices & LTB</h3>
                        </div>
                        <div className="card-body" style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ padding: '1rem', borderLeft: '4px solid var(--accent-danger)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md) 4px 4px var(--radius-md)' }}>
                                <h4 style={{ margin: '0 0 0.5rem 0' }}>Notice: EOL-2026-03</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0 0 0.5rem 0' }}>Alpha Chassis Assembly Gen 1 is reaching End of Life.</p>
                                <span style={{ fontSize: '0.8rem', color: 'var(--accent-warning)' }}>Last Time Buy (LTB): Expired</span>
                            </div>
                            <div style={{ padding: '1rem', borderLeft: '4px solid var(--accent-warning)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md) 4px 4px var(--radius-md)' }}>
                                <h4 style={{ margin: '0 0 0.5rem 0' }}>Notice: EOL-2026-04</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0 0 0.5rem 0' }}>Sensor Array V1 phase-out initiated.</p>
                                <span style={{ fontSize: '0.8rem', color: 'var(--accent-warning)' }}>Last Time Buy (LTB): 30 days remaining</span>
                            </div>
                        </div>
                    </div>
                    <div className="chart-card glass-panel slide-up delay-1">
                        <div className="card-header">
                            <h3>Long-Term Storage & Redesign Migration Visibility</h3>
                        </div>
                        <div className="card-body" style={{ marginTop: '1rem' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                        <th style={{ padding: '1rem' }}>Legacy Platform</th>
                                        <th style={{ padding: '1rem' }}>Consignment Storage</th>
                                        <th style={{ padding: '1rem' }}>Storage Location</th>
                                        <th style={{ padding: '1rem' }}>Migration Coordination</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>Alpha Gen 1</td>
                                        <td style={{ padding: '1rem' }}>5,000 units secure</td>
                                        <td style={{ padding: '1rem' }}>Vault B - Austin</td>
                                        <td style={{ padding: '1rem' }}><span className="text-success">Gen 2 Redesign Complete</span></td>
                                    </tr>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>Sensor V1</td>
                                        <td style={{ padding: '1rem' }}>Pending LTB Order</td>
                                        <td style={{ padding: '1rem' }}>TBD</td>
                                        <td style={{ padding: '1rem' }}><span className="text-warning">Coordination Call Scheduled</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
