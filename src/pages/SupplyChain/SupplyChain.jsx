import React, { useState } from 'react';
import { Truck, Package, PackageX, PackageSearch, MapPin, UploadCloud, DownloadCloud, AlertTriangle, TrendingDown, ClipboardList } from 'lucide-react';
import { SupplierScorecardModal } from './components/SupplierScorecardModal';
import { tabs } from '../../models/supplyChainData';

export const SupplyChain = () => {
    const [activeTab, setActiveTab] = useState('po-tracking');
    const [isScorecardModalOpen, setIsScorecardModalOpen] = useState(false);

    return (
        <div className="dashboard-container fade-in">
            <header className="page-header">
                <div>
                    <h1 className="page-title text-gradient">Supply Chain & Materials</h1>
                    <p className="page-subtitle">PO Tracking, Logistics, Inventory & Forecasts</p>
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

            {activeTab === 'po-tracking' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="chart-card glass-panel slide-up">
                        <div className="card-header" style={{ marginBottom: '1rem' }}>
                            <h3>Purchase Orders & Incoming Inspection</h3>
                            <button className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={() => setIsScorecardModalOpen(true)}>View Supplier Scorecards</button>
                        </div>
                        <div className="card-body" style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                        <th style={{ padding: '1rem' }}>PO Number</th>
                                        <th style={{ padding: '1rem' }}>Supplier</th>
                                        <th style={{ padding: '1rem' }}>Commodity</th>
                                        <th style={{ padding: '1rem' }}>Lead-Time Trend</th>
                                        <th style={{ padding: '1rem' }}>Status</th>
                                        <th style={{ padding: '1rem' }}>Incoming Inspection</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>PO-50123</td>
                                        <td style={{ padding: '1rem' }}>Global MicroCorp</td>
                                        <td style={{ padding: '1rem' }}>Semiconductors</td>
                                        <td style={{ padding: '1rem' }}><span style={{ color: 'var(--accent-warning)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><TrendingDown size={14} style={{ transform: 'rotate(180deg)' }} /> +2 weeks</span></td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator warning" style={{ display: 'inline-block', marginRight: '0.5rem' }}></span> In Transit</td>
                                        <td style={{ padding: '1rem' }}>Pending Dock Arrival</td>
                                    </tr>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>PO-50118</td>
                                        <td style={{ padding: '1rem' }}>AluCast Inc.</td>
                                        <td style={{ padding: '1rem' }}>Machined Casings</td>
                                        <td style={{ padding: '1rem' }}><span style={{ color: 'var(--accent-success)' }}>Stable (4 wks)</span></td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator success" style={{ display: 'inline-block', marginRight: '0.5rem' }}></span> Delivered</td>
                                        <td style={{ padding: '1rem' }}><span className="text-success">Passed (99% Yield)</span></td>
                                    </tr>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>PO-50144</td>
                                        <td style={{ padding: '1rem' }}>Flex PCB Ltd</td>
                                        <td style={{ padding: '1rem' }}>Printed Circuits</td>
                                        <td style={{ padding: '1rem' }}><span style={{ color: 'var(--accent-success)' }}>Stable (2 wks)</span></td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator info" style={{ display: 'inline-block', marginRight: '0.5rem' }}></span> Processing</td>
                                        <td style={{ padding: '1rem' }}>-</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'inventory' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: 'minmax(300px, 1fr) 2fr' }}>
                    <div className="kpi-grid" style={{ gridTemplateColumns: '1fr', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-success)' }}>
                            <Package size={24} color="var(--accent-success)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Global Stock Value</span>
                            <h3 className="kpi-value">$14.2M</h3>
                        </div>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-warning)' }}>
                            <PackageSearch size={24} color="var(--accent-warning)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Below Min Threshold</span>
                            <h3 className="kpi-value">12 Items</h3>
                        </div>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-info)' }}>
                            <ClipboardList size={24} color="var(--accent-info)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Allocated vs Available</span>
                            <h3 className="kpi-value">84% Allocated</h3>
                        </div>
                    </div>
                    <div className="chart-card glass-panel slide-up delay-1">
                        <div className="card-header" style={{ marginBottom: '1rem' }}>
                            <h3>Inventory & Bin Drill-down</h3>
                        </div>
                        <div className="card-body">
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                        <th style={{ padding: '1rem' }}>Item #</th>
                                        <th style={{ padding: '1rem' }}>Description</th>
                                        <th style={{ padding: '1rem' }}>Location / Bin</th>
                                        <th style={{ padding: '1rem' }}>QOH</th>
                                        <th style={{ padding: '1rem' }}>Consignment?</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>IC-20491-B</td>
                                        <td style={{ padding: '1rem' }}>MCU 32-bit Cortex</td>
                                        <td style={{ padding: '1rem' }}>Austin / A-04-12</td>
                                        <td style={{ padding: '1rem' }}>14,500 <span className="text-warning" style={{ fontSize: '0.8rem' }}>(Low)</span></td>
                                        <td style={{ padding: '1rem' }}>No</td>
                                    </tr>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>RES-499</td>
                                        <td style={{ padding: '1rem' }}>Resistor 10k SMD</td>
                                        <td style={{ padding: '1rem' }}>Shenzhen / C-10-01</td>
                                        <td style={{ padding: '1rem' }}>2,400,000</td>
                                        <td style={{ padding: '1rem' }}>Yes</td>
                                    </tr>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>BT-900</td>
                                        <td style={{ padding: '1rem' }}>Li-Ion Pack 4000mAh</td>
                                        <td style={{ padding: '1rem' }}>Guadalajara / H-02-05</td>
                                        <td style={{ padding: '1rem' }}>0 <span className="text-danger" style={{ fontSize: '0.8rem' }}>(Stockout)</span></td>
                                        <td style={{ padding: '1rem' }}>No</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'logistics' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h3>Logistics & Shipment Tracking</h3>
                    </div>
                    <div className="card-body">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <Truck size={32} color="var(--accent-info)" />
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ margin: '0 0 0.5rem 0' }}>Shipment SHP-9022 (FedEx Freight)</h4>
                                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Origin: Taipei | Dest: Austin</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                                        <div style={{ height: '4px', flex: 1, background: 'var(--border-glass)', borderRadius: '2px', overflow: 'hidden' }}>
                                            <div style={{ width: '60%', height: '100%', background: 'var(--accent-info)' }}></div>
                                        </div>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>Customs Cleared</span>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <h4 style={{ margin: '0 0 0.5rem 0' }}>ETA: Tomorrow, 10:00 AM</h4>
                                    <span style={{ fontSize: '0.8rem', background: 'rgba(59,130,246,0.1)', color: 'var(--accent-info)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>On Time</span>
                                </div>
                            </div>
                            <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1.5rem', borderLeft: '4px solid var(--accent-danger)' }}>
                                <Truck size={32} color="var(--accent-danger)" />
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ margin: '0 0 0.5rem 0' }}>Shipment SHP-9018 (Ocean Container)</h4>
                                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Origin: Shenzhen | Dest: Long Beach Port</p>
                                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.85rem', color: 'var(--accent-danger)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><AlertTriangle size={14} /> Exception: Customs Hold</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <h4 style={{ margin: '0 0 0.5rem 0' }}>ETA: Unknown</h4>
                                    <span style={{ fontSize: '0.8rem', background: 'rgba(239,68,68,0.1)', color: 'var(--accent-danger)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Delayed</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'obsolescence' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h3>Lifecycle Status & Obsolescence</h3>
                    </div>
                    <div className="card-body">
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                    <th style={{ padding: '1rem' }}>Part Number</th>
                                    <th style={{ padding: '1rem' }}>Description</th>
                                    <th style={{ padding: '1rem' }}>Lifecycle Status</th>
                                    <th style={{ padding: '1rem' }}>LTB Date (Last Time Buy)</th>
                                    <th style={{ padding: '1rem' }}>Alternates / Redesign</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>DSP-441-A</td>
                                    <td style={{ padding: '1rem' }}>Audio Processor</td>
                                    <td style={{ padding: '1rem' }}><span className="text-danger">EOL (End of Life)</span></td>
                                    <td style={{ padding: '1rem' }}>Passed (Dec 2024)</td>
                                    <td style={{ padding: '1rem' }}>Redesign Active (ECO-882)</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>CON-USB-C</td>
                                    <td style={{ padding: '1rem' }}>USB-C Receptacle</td>
                                    <td style={{ padding: '1rem' }}><span className="text-warning">NRND (Not Rec. for New Design)</span></td>
                                    <td style={{ padding: '1rem' }}>Expected Q4 2026</td>
                                    <td style={{ padding: '1rem' }}>Drop-in alternate verified</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>MEM-8GB-DDR4</td>
                                    <td style={{ padding: '1rem' }}>8GB DRAM Module</td>
                                    <td style={{ padding: '1rem' }}><span className="text-success">Active</span></td>
                                    <td style={{ padding: '1rem' }}>-</td>
                                    <td style={{ padding: '1rem' }}>-</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'forecast' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: 'minmax(300px, 1fr) 2fr' }}>
                    <div className="chart-card glass-panel slide-up">
                        <div className="card-header" style={{ marginBottom: '1rem' }}>
                            <h3>Customer Forecasts</h3>
                        </div>
                        <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ padding: '1rem', border: '1px dashed var(--border-glass)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                                <UploadCloud size={32} color="var(--text-tertiary)" style={{ margin: '0 auto 0.5rem' }} />
                                <h4>Upload Rolling Forecast</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Support CSV/Excel</p>
                                <button className="btn-secondary" style={{ width: '100%' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>Browse Files</button>
                            </div>
                            <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                <h4 style={{ margin: '0 0 0.5rem 0' }}>Latest Uploads</h4>
                                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Q3_Demand_RevC.csv (2 hrs ago)</p>
                            </div>
                        </div>
                    </div>
                    <div className="chart-card glass-panel slide-up delay-1">
                        <div className="card-header" style={{ marginBottom: '1rem' }}>
                            <h3>MRP Output & Capacity Commitments</h3>
                            <button className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}><DownloadCloud size={14} style={{ marginRight: '0.3rem', display: 'inline' }} /> Export Plan</button>
                        </div>
                        <div className="card-body">
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                        <th style={{ padding: '1rem' }}>Month</th>
                                        <th style={{ padding: '1rem' }}>Customer Demand</th>
                                        <th style={{ padding: '1rem' }}>MRP Suggested Build</th>
                                        <th style={{ padding: '1rem' }}>Capacity Commitment</th>
                                        <th style={{ padding: '1rem' }}>Variance</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>April 2026</td>
                                        <td style={{ padding: '1rem' }}>25,000</td>
                                        <td style={{ padding: '1rem' }}>26,500 <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>(Incl. Spares)</span></td>
                                        <td style={{ padding: '1rem' }}>28,000</td>
                                        <td style={{ padding: '1rem' }}><span className="text-success">+1,500</span></td>
                                    </tr>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>May 2026</td>
                                        <td style={{ padding: '1rem' }}>30,000</td>
                                        <td style={{ padding: '1rem' }}>32,000</td>
                                        <td style={{ padding: '1rem' }}>32,000</td>
                                        <td style={{ padding: '1rem' }}><span className="text-secondary">Matched</span></td>
                                    </tr>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>June 2026</td>
                                        <td style={{ padding: '1rem' }}>45,000</td>
                                        <td style={{ padding: '1rem' }}>48,000</td>
                                        <td style={{ padding: '1rem' }}>40,000</td>
                                        <td style={{ padding: '1rem' }}><span className="text-danger">-8,000 (Shortfall)</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
            <SupplierScorecardModal isOpen={isScorecardModalOpen} onClose={() => setIsScorecardModalOpen(false)} />
        </div>
    );
};
