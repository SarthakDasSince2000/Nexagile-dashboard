import React, { useState } from 'react';
import { Activity, Server, AlertTriangle, BarChart2, CheckCircle, Package, Truck, Layers, Filter, Edit, Trash2, ShoppingCart, Plus } from 'lucide-react';
import { useCrud } from '../../context/CrudContext';
import { SearchFilter } from '../../components/common/SearchFilter';

export const Production = () => {
    const { openModal, addToCart } = useCrud();
    const [activeTab, setActiveTab] = useState('realtime');
    const [lineSearch, setLineSearch] = useState('');
    const [customerFilter, setCustomerFilter] = useState('All Customers');

    const [capacities, setCapacities] = useState([
        { id: '1', line: 'Austin - Line 1', load: '85%', statusText: 'Optimal', statusClass: 'success', constraints: 'None', changeovers: 'Next: 48 hrs' },
        { id: '2', line: 'Shenzhen - SMT', load: '105%', statusText: 'Overloaded', statusClass: 'danger', constraints: 'Transfer to Line 2 Pending', changeovers: 'Next: 12 hrs' },
        { id: '3', line: 'Guadalajara - Pkg', load: '0%', statusText: 'Down', statusClass: 'danger', constraints: 'Equipment Maintenance', changeovers: 'Delayed' },
    ]);

    const tabs = [
        { id: 'realtime', label: 'Real-time Dashboards' },
        { id: 'quality-inline', label: 'Quality-in-line Visibility' },
        { id: 'capacity', label: 'Capacity View' },
        { id: 'summaries', label: 'Customer-facing Summaries' },
    ];

    return (
        <div className="dashboard-container fade-in">
            <header className="page-header">
                <div>
                    <h1 className="page-title text-gradient">Production Visibility</h1>
                    <p className="page-subtitle">Multi-site manufacturing operations</p>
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

            {activeTab === 'realtime' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                    <div className="chart-card glass-panel slide-up delay-1" style={{ height: 'auto', gridColumn: 'span 2' }}>
                        <div className="card-header">
                            <h3>Assembly Line Operations</h3>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <span className="status-indicator success"></span> Running
                                <span className="status-indicator warning" style={{ marginLeft: '1rem' }}></span> Warning
                                <span className="status-indicator error" style={{ marginLeft: '1rem' }}></span> Down
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="status-list">
                                <div className="status-item" style={{ background: 'rgba(16, 185, 129, 0.1)' }}>
                                    <div className="status-indicator success"></div>
                                    <div className="status-info">
                                        <h4>Line 1 - Primary Assembly (Austin)</h4>
                                        <p>OEE: 92% | Yield: 99.1% | Run Rate: Nominal</p>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', marginTop: '0.5rem' }}>WIP: 450 units | Output vs Plan: +12 units</div>
                                    </div>
                                    <Server size={20} color="var(--accent-success)" />
                                </div>
                                <div className="status-item" style={{ background: 'rgba(245, 158, 11, 0.1)' }}>
                                    <div className="status-indicator warning"></div>
                                    <div className="status-info">
                                        <h4>Line 2 - SMT Board Fabrication (Shenzhen)</h4>
                                        <p>OEE: 78% | Yield: 94.5% | Alert: Awaiting Solder Refill</p>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', marginTop: '0.5rem' }}>WIP: 1,200 boards | Output vs Plan: -85 boards</div>
                                    </div>
                                    <AlertTriangle size={20} color="var(--accent-warning)" />
                                </div>
                                <div className="status-item" style={{ background: 'rgba(239, 68, 68, 0.1)' }}>
                                    <div className="status-indicator error"></div>
                                    <div className="status-info">
                                        <h4>Line 3 - Packaging (Guadalajara)</h4>
                                        <p>OEE: 0% | Yield: N/A | DOWN: Maintenance</p>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', marginTop: '0.5rem' }}>Shift Performance: 45% (Interrupted)</div>
                                    </div>
                                    <Activity size={20} color="var(--accent-danger)" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="kpi-grid" style={{ display: 'flex', flexDirection: 'column' }}>
                        <div className="kpi-card glass-panel" style={{ flex: 1 }}>
                            <span className="kpi-title">Global OEE Average</span>
                            <h3 className="kpi-value">84.2%</h3>
                            <div className="kpi-trend positive" style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}>Target: 85%</div>
                        </div>
                        <div className="kpi-card glass-panel" style={{ flex: 1 }}>
                            <span className="kpi-title">Current Shift Output</span>
                            <h3 className="kpi-value text-gradient">14,392 <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>Units</span></h3>
                            <div className="kpi-trend positive" style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}>Plan: 14,000</div>
                        </div>
                        <div className="kpi-card glass-panel" style={{ flex: 1 }}>
                            <span className="kpi-title">Overall Yield / Rework</span>
                            <h3 className="kpi-value">98.5% <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>/ 1.2%</span></h3>
                            <div className="kpi-trend neutral" style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}>Stable</div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'quality-inline' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: '1fr 1fr' }}>
                    <div className="chart-card glass-panel slide-up">
                        <div className="card-header">
                            <h3>Inspection Results (AOI / X-ray)</h3>
                        </div>
                        <div className="card-body" style={{ marginTop: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>
                                <span>SMT Line A - AOI</span>
                                <span className="text-success">99.8% Pass</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>
                                <span>SMT Line B - X-ray</span>
                                <span className="text-warning">92.4% Pass</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>
                                <span>Final Assembly - Visual</span>
                                <span className="text-success">98.1% Pass</span>
                            </div>
                        </div>
                    </div>
                    <div className="chart-card glass-panel slide-up delay-1">
                        <div className="card-header">
                            <h3>Defect Pareto (Top Modes)</h3>
                        </div>
                        <div className="card-body" style={{ marginTop: '1rem' }}>
                            <div style={{ marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                                    <span>Solder Bridging (Station 4)</span>
                                    <span>45%</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'var(--bg-secondary)', borderRadius: '4px' }}>
                                    <div style={{ width: '45%', height: '100%', background: 'var(--accent-danger)', borderRadius: '4px' }}></div>
                                </div>
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                                    <span>Missing Component (Station 2)</span>
                                    <span>25%</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'var(--bg-secondary)', borderRadius: '4px' }}>
                                    <div style={{ width: '25%', height: '100%', background: 'var(--accent-warning)', borderRadius: '4px' }}></div>
                                </div>
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                                    <span>Scratch/Cosmetic (Visual)</span>
                                    <span>15%</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'var(--bg-secondary)', borderRadius: '4px' }}>
                                    <div style={{ width: '15%', height: '100%', background: 'var(--accent-info)', borderRadius: '4px' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'capacity' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h3>Site & Line Capacity Constraints</h3>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <SearchFilter
                                placeholder="Filter facilities/lines..."
                                value={lineSearch}
                                onChange={(e) => setLineSearch(e.target.value)}
                                style={{ width: '250px' }}
                            />
                            <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => {
                                const newCap = { id: Date.now().toString(), line: '', load: '0%', statusText: 'Pending', statusClass: 'warning', constraints: 'Not Assigned', changeovers: 'TBD' };
                                openModal('insert', 'Facility Line', newCap, (formData) => {
                                    setCapacities([{ ...newCap, ...formData }, ...capacities]);
                                });
                            }}><Plus size={16} /> New Facility Line</button>
                        </div>
                    </div>
                    <div className="card-body" style={{ marginTop: '1rem' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                    <th style={{ padding: '1rem' }}>Facility / Line</th>
                                    <th style={{ padding: '1rem' }}>Current Load</th>
                                    <th style={{ padding: '1rem' }}>Status</th>
                                    <th style={{ padding: '1rem' }}>Constraints</th>
                                    <th style={{ padding: '1rem' }}>Changeovers</th>
                                    <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {capacities.filter(c => c.line.toLowerCase().includes(lineSearch.toLowerCase()) || c.constraints.toLowerCase().includes(lineSearch.toLowerCase())).map((item, idx) => (
                                    <tr key={item.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.line}</td>
                                        <td style={{ padding: '1rem' }}>{item.load}</td>
                                        <td style={{ padding: '1rem' }}><span className={`text-${item.statusClass}`}>{item.statusText}</span></td>
                                        <td style={{ padding: '1rem' }}>{item.constraints}</td>
                                        <td style={{ padding: '1rem' }}>{item.changeovers}</td>
                                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', alignItems: 'center' }}>
                                                <button onClick={() => addToCart({ name: item.line, source: 'Capacity Planner' })} title="Add to Operations Cart" style={{ color: 'var(--text-tertiary)' }}><ShoppingCart size={16} /></button>
                                                <button onClick={() => openModal('update', 'Facility Line', item, (formData) => {
                                                    setCapacities(capacities.map(c => c.id === item.id ? { ...c, ...formData } : c));
                                                })} title="Edit Configuration" style={{ color: 'var(--accent-info)' }}><Edit size={16} /></button>
                                                <button onClick={() => {
                                                    openModal('delete', 'Facility Line', item, () => {
                                                        setCapacities(capacities.filter(c => c.id !== item.id));
                                                    });
                                                }} title="Delete Line" style={{ color: 'var(--accent-danger)' }}><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {capacities.filter(c => c.line.toLowerCase().includes(lineSearch.toLowerCase()) || c.constraints.toLowerCase().includes(lineSearch.toLowerCase())).length === 0 && (
                                    <tr>
                                        <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No facilities found matching "{lineSearch}"</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'summaries' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h3>Customer-facing Summaries: <span className="text-info">{customerFilter}</span></h3>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <select
                                value={customerFilter}
                                onChange={(e) => setCustomerFilter(e.target.value)}
                                style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-glass)', borderRadius: '4px', outline: 'none' }}
                            >
                                <option value="All Customers">All Customers</option>
                                <option value="Alpha Medical">Alpha Medical</option>
                                <option value="Defense Aviation">Defense Aviation</option>
                                <option value="Consumer Tech X">Consumer Tech X</option>
                            </select>
                            <button className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>Generate PDF Report</button>
                        </div>
                    </div>
                    <div className="card-body" style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                        <div style={{ flex: '1 1 300px', padding: '1.5rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}><Package size={18} color="var(--accent-info)" /> Order Completion</h4>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0 0 0.5rem 0' }}>74%</p>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Projected delivery on time for Q3.</p>
                        </div>
                        <div style={{ flex: '1 1 300px', padding: '1.5rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}><Layers size={18} color="var(--accent-success)" /> Yield Quality</h4>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0 0 0.5rem 0' }}>99.2%</p>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Exceeds contract SLA target (98%).</p>
                        </div>
                        <div style={{ flex: '1 1 300px', padding: '1.5rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}><Truck size={18} color="var(--accent-warning)" /> Shipping Status</h4>
                            <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '0 0 0.5rem 0' }}>2 Batches En Route</p>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Next update available in 4 hours.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
