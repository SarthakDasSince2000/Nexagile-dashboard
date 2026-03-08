import React, { useState } from 'react';
import { Leaf, Shield, Battery, FileText, Activity, AlertTriangle, Download, Zap, Database, ShoppingCart, Edit, Trash2, Plus } from 'lucide-react';
import { useCrud } from '../../context/CrudContext';
import { ViewCertModal } from './components/ViewCertModal';

export const Sustainability = () => {
    const { openModal, addToCart } = useCrud();
    const [activeTab, setActiveTab] = useState('certifications');
    const [viewCertData, setViewCertData] = useState(null);

    const [certList, setCertList] = useState([
        { id: 'CERT-1', standard: 'ISO 14001:2015', scope: 'Environmental Mgt (Austin)', validUntil: '2027-10-12', statusText: 'Valid', statusClass: 'success' },
        { id: 'CERT-2', standard: 'ANSI/ESD S20.20-2021', scope: 'SMT & Assembly (Shenzhen)', validUntil: '2026-03-30', statusText: 'Renewal Ongoing', statusClass: 'warning' },
        { id: 'CERT-3', standard: 'TISAX Level 3', scope: 'Data Security (Global)', validUntil: '2026-12-15', statusText: 'Valid', statusClass: 'success' }
    ]);

    const [wasteList, setWasteList] = useState([
        { id: 'WM-91002', type: 'Solvent Blend (Isopropanol)', quantity: '450 Liters', method: 'Recycling / Distillation', date: '2026-03-01', vendor: 'EnviroSafe LLC', statusClass: 'info' },
        { id: 'WM-91001', type: 'Solder Paste Refuse (Lead-free)', quantity: '45 Kg', method: 'Metal Recovery', date: '2026-02-15', vendor: 'EcoMetals Inc', statusClass: 'success' },
        { id: 'WM-90988', type: 'Mixed Electronic Scrap (WEEE)', quantity: '2.1 Tons', method: 'Recycling', date: '2026-01-20', vendor: 'E-Cycle Global', statusClass: 'info' }
    ]);

    const tabs = [
        { id: 'certifications', label: 'Certifications & Audits' },
        { id: 'compliance', label: 'RoHS & REACH Compliance' },
        { id: 'energy', label: 'Energy & Emissions' },
        { id: 'waste', label: 'Hazardous Waste Logs' },
    ];

    return (
        <div className="dashboard-container fade-in">
            <header className="page-header">
                <div>
                    <h1 className="page-title text-gradient">Sustainability & Compliance</h1>
                    <p className="page-subtitle">ESG metrics, certifications, and environmental tracking</p>
                </div>
                <div className="header-actions">
                    <button className="btn-primary glass-panel" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>
                        <Download size={18} /> Export ESG Report
                    </button>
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

            {activeTab === 'certifications' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: 'minmax(300px, 1fr) 2fr' }}>
                    <div className="kpi-grid" style={{ gridTemplateColumns: '1fr', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-success)' }}>
                            <Shield size={24} color="var(--accent-success)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Active Certifications</span>
                            <h3 className="kpi-value">12</h3>
                        </div>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-warning)' }}>
                            <AlertTriangle size={24} color="var(--accent-warning)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Expiring &lt; 90 Days</span>
                            <h3 className="kpi-value">2</h3>
                        </div>
                    </div>
                    <div className="chart-card glass-panel slide-up delay-1">
                        <div className="card-header">
                            <h3>Certification Library & Expiry Tracking</h3>
                            <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => {
                                const newCert = { id: `CERT-${Date.now()}`, standard: '', scope: '', validUntil: '', statusText: 'Pending Assessment', statusClass: 'warning' };
                                openModal('insert', 'Certification', newCert, (formData) => {
                                    setCertList([{ ...newCert, ...formData }, ...certList]);
                                });
                            }}><Plus size={16} /> New Certification</button>
                        </div>
                        <div className="card-body" style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                        <th style={{ padding: '1rem' }}>Standard / Certification</th>
                                        <th style={{ padding: '1rem' }}>Scope & Facility</th>
                                        <th style={{ padding: '1rem' }}>Valid Until</th>
                                        <th style={{ padding: '1rem' }}>Status</th>
                                        <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {certList.map((item, idx) => (
                                        <tr key={idx} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.standard}</td>
                                            <td style={{ padding: '1rem' }}>{item.scope}</td>
                                            <td style={{ padding: '1rem' }}>{item.validUntil}</td>
                                            <td style={{ padding: '1rem' }}><span className={`text-${item.statusClass}`}>{item.statusText}</span></td>
                                            <td style={{ padding: '1rem', textAlign: 'right' }}>
                                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', alignItems: 'center' }}>
                                                    <button className="btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', marginRight: '0.2rem' }} onClick={() => setViewCertData(item)}>View</button>
                                                    <button onClick={() => addToCart({ name: item.standard, source: 'Sustainability Certs' })} title="Add to Operations Cart" style={{ color: 'var(--text-tertiary)' }}><ShoppingCart size={16} /></button>
                                                    <button onClick={() => openModal('update', 'Certification', item, (formData) => {
                                                        setCertList(certList.map(c => c.id === item.id ? { ...c, ...formData } : c));
                                                    })} title="Edit Cert" style={{ color: 'var(--accent-info)' }}><Edit size={16} /></button>
                                                    <button onClick={() => {
                                                        openModal('delete', 'Certification', item, () => {
                                                            setCertList(certList.filter(c => c.id !== item.id));
                                                        });
                                                    }} title="Delete Cert" style={{ color: 'var(--accent-danger)' }}><Trash2 size={16} /></button>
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

            {activeTab === 'compliance' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h3>RoHS & REACH Compliance Matrices</h3>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>Upload Declarations</button>
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                            <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <FileText size={32} color="var(--accent-info)" />
                                    <div>
                                        <h4 style={{ margin: 0 }}>Project Alpha Chassis</h4>
                                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>BOM Rev: 4.2</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                    <span>Material Declarations Submitted</span>
                                    <span>98%</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', marginBottom: '1rem' }}>
                                    <div style={{ width: '98%', height: '100%', background: 'var(--accent-success)', borderRadius: '4px' }}></div>
                                </div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-warning)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <AlertTriangle size={14} /> 2 components awaiting supplier MDCs
                                </p>
                            </div>

                            <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <FileText size={32} color="var(--accent-success)" />
                                    <div>
                                        <h4 style={{ margin: 0 }}>Lithium Battery Pack V2</h4>
                                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>BOM Rev: 2.0</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                    <span>Material Declarations Submitted</span>
                                    <span>100%</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', marginBottom: '1rem' }}>
                                    <div style={{ width: '100%', height: '100%', background: 'var(--accent-success)', borderRadius: '4px' }}></div>
                                </div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-success)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    Fully Complaint (SVHC &lt; 0.1%)
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'energy' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--text-primary)' }}>
                            <Zap size={24} color="var(--text-primary)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Total Energy Consumption (YTD)</span>
                            <h3 className="kpi-value">4.2 GWh</h3>
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-success)' }}>-5% vs Previous Year</span>
                        </div>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-info)' }}>
                            <Leaf size={24} color="var(--accent-info)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Renewable Energy Mix</span>
                            <h3 className="kpi-value">38.5%</h3>
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-success)' }}>+2.1% points</span>
                        </div>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-warning)' }}>
                            <Activity size={24} color="var(--accent-warning)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Carbon Intensity (Scope 1+2)</span>
                            <h3 className="kpi-value">0.42 tCO2e</h3>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>per $10k Revenue</span>
                        </div>
                    </div>
                    <div className="chart-card glass-panel slide-up delay-1">
                        <div className="card-header">
                            <h3>Factory Level Emission Trending</h3>
                        </div>
                        <div className="card-body" style={{ padding: '2rem 1rem' }}>
                            <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', gap: '1rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border-glass)', position: 'relative' }}>
                                {/* Placeholder for Bar Chart */}
                                <div style={{ flex: 1, backgroundColor: 'rgba(59, 130, 246, 0.2)', height: '60%', borderRadius: '4px 4px 0 0', position: 'relative' }}><span style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Jan</span></div>
                                <div style={{ flex: 1, backgroundColor: 'rgba(59, 130, 246, 0.4)', height: '70%', borderRadius: '4px 4px 0 0', position: 'relative' }}><span style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Feb</span></div>
                                <div style={{ flex: 1, backgroundColor: 'rgba(59, 130, 246, 0.6)', height: '65%', borderRadius: '4px 4px 0 0', position: 'relative' }}><span style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Mar</span></div>
                                <div style={{ flex: 1, backgroundColor: 'rgba(59, 130, 246, 0.8)', height: '80%', borderRadius: '4px 4px 0 0', position: 'relative' }}><span style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Apr</span></div>
                                <div style={{ flex: 1, backgroundColor: 'rgba(59, 130, 246, 1)', height: '55%', borderRadius: '4px 4px 0 0', position: 'relative' }}><span style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>May</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'waste' && (
                <div className="chart-card glass-panel slide-up" style={{ height: 'auto' }}>
                    <div className="card-header">
                        <h3>Chemical & Hazardous Waste Logs</h3>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }} onClick={() => {
                                const newWaste = { id: `WM-${Math.floor(Math.random() * 90000) + 10000}`, type: '', quantity: '', method: 'Pending', date: new Date().toISOString().split('T')[0], vendor: '', statusClass: 'warning' };
                                openModal('insert', 'Waste Log', newWaste, (formData) => {
                                    setWasteList([{ ...newWaste, ...formData }, ...wasteList]);
                                });
                            }}><Plus size={16} /> Log Disposal Manifest</button>
                        </div>
                    </div>
                    <div className="card-body" style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                    <th style={{ padding: '1rem' }}>Manifest ID</th>
                                    <th style={{ padding: '1rem' }}>Waste Type</th>
                                    <th style={{ padding: '1rem' }}>Quantity</th>
                                    <th style={{ padding: '1rem' }}>Disposal Method</th>
                                    <th style={{ padding: '1rem' }}>Date</th>
                                    <th style={{ padding: '1rem' }}>Vendor</th>
                                    <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {wasteList.map((item, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.id}</td>
                                        <td style={{ padding: '1rem' }}>{item.type}</td>
                                        <td style={{ padding: '1rem' }}>{item.quantity}</td>
                                        <td style={{ padding: '1rem' }}><span className={`text-${item.statusClass}`}>{item.method}</span></td>
                                        <td style={{ padding: '1rem' }}>{item.date}</td>
                                        <td style={{ padding: '1rem' }}>{item.vendor}</td>
                                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', alignItems: 'center' }}>
                                                <button onClick={() => addToCart({ name: item.id, source: 'Waste Logs' })} title="Add to Operations Cart" style={{ color: 'var(--text-tertiary)' }}><ShoppingCart size={16} /></button>
                                                <button onClick={() => openModal('update', 'Waste Log', item, (formData) => {
                                                    setWasteList(wasteList.map(w => w.id === item.id ? { ...w, ...formData } : w));
                                                })} title="Edit Log" style={{ color: 'var(--accent-info)' }}><Edit size={16} /></button>
                                                <button onClick={() => {
                                                    openModal('delete', 'Waste Log', item, () => {
                                                        setWasteList(wasteList.filter(w => w.id !== item.id));
                                                    });
                                                }} title="Delete Log" style={{ color: 'var(--accent-danger)' }}><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <ViewCertModal certData={viewCertData} onClose={() => setViewCertData(null)} />
        </div>
    );
};
