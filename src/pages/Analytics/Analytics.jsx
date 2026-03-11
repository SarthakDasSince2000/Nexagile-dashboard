import React, { useState } from 'react';
import { PieChart, Download, BarChart2, Activity, TrendingUp, TrendingDown, Target, Zap, Clock, Maximize2 } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { ExpandMatrixModal } from './components/ExpandMatrixModal';
import { ScrapDetailsModal } from './components/ScrapDetailsModal';
import { SearchFilter, FilterButton } from '../../components';
import { fpyData, fpyDataQuarter, fpyDataYear, rcaInitialData, tabs } from '../../models/analyticsData';

export const Analytics = () => {
    const [activeTab, setActiveTab] = useState('executive');
    const [isExpandModalOpen, setIsExpandModalOpen] = useState(false);
    const [isScrapModalOpen, setIsScrapModalOpen] = useState(false);
    const [timeFilter, setTimeFilter] = useState('last30days');

    const [rcaList, setRcaList] = useState(rcaInitialData);
    const [rcaSearchText, setRcaSearchText] = useState('');
    const [rcaFilterOpen, setRcaFilterOpen] = useState(false);

    return (
        <div className="dashboard-container fade-in">
            <header className="page-header">
                <div>
                    <h1 className="page-title text-gradient">Data & Execution Analytics</h1>
                    <p className="page-subtitle">Cross-functional performance, OEE, and executive summaries</p>
                </div>
                <div className="header-actions">
                    <button className="btn-primary glass-panel" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>
                        <Download size={18} /> Export PDF Report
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

            {activeTab === 'executive' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: 'minmax(300px, 1fr) 2fr' }}>
                    <div className="kpi-grid" style={{ gridTemplateColumns: '1fr', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-success)' }}>
                            <Target size={24} color="var(--accent-success)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Programs on Schedule</span>
                            <h3 className="kpi-value">85% <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Target: 90%</span></h3>
                        </div>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-info)' }}>
                            <Activity size={24} color="var(--accent-info)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Global Productivity (OEE)</span>
                            <h3 className="kpi-value">72% <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Target: 75%</span></h3>
                        </div>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-warning)' }}>
                            <TrendingDown size={24} color="var(--accent-warning)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Cost of Poor Quality (COPQ)</span>
                            <h3 className="kpi-value">1.4% <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Target: &lt;2%</span></h3>
                        </div>
                    </div>
                    <div className="chart-card glass-panel slide-up delay-1">
                        <div className="card-header" style={{ marginBottom: '1rem' }}>
                            <h3>Executive Program Health Matrix</h3>
                            <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={() => setIsExpandModalOpen(true)}><Maximize2 size={14} style={{ marginRight: '0.3rem', display: 'inline' }} /> Expand</button>
                        </div>
                        <div className="card-body">
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                        <th style={{ padding: '1rem' }}>Program Group</th>
                                        <th style={{ padding: '1rem' }}>Schedule</th>
                                        <th style={{ padding: '1rem' }}>Budget</th>
                                        <th style={{ padding: '1rem' }}>Quality</th>
                                        <th style={{ padding: '1rem' }}>Supply Chain</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: '500' }}>Alpha Medical</td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> On Track</td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator warning"></span> At Risk</td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Excellent</td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Stable</td>
                                    </tr>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: '500' }}>Defense Aviation</td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator warning"></span> +2 Weeks</td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Under</td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Excellent</td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator warning"></span> Constraints</td>
                                    </tr>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: '500' }}>Consumer Tech Gen 4</td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator danger"></span> Gate Delayed</td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Target</td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator danger"></span> FPY Low</td>
                                        <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Stable</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'oee' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--text-primary)' }}>
                            <Activity size={24} color="var(--text-primary)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Composite OEE</span>
                            <h3 className="kpi-value">76.4%</h3>
                        </div>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-info)' }}>
                            <Clock size={24} color="var(--accent-info)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Availability Factor</span>
                            <h3 className="kpi-value">88.2%</h3>
                        </div>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-success)' }}>
                            <Zap size={24} color="var(--accent-success)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Performance Factor</span>
                            <h3 className="kpi-value">91.0%</h3>
                        </div>
                        <div className="kpi-card glass-panel" style={{ borderLeft: '4px solid var(--accent-warning)' }}>
                            <Target size={24} color="var(--accent-warning)" />
                            <span className="kpi-title" style={{ marginTop: '0.5rem' }}>Quality Factor</span>
                            <h3 className="kpi-value">95.1%</h3>
                        </div>
                    </div>

                    <div className="chart-card glass-panel slide-up delay-1">
                        <div className="card-header">
                            <h3>Six Big Losses Analysis (Machine Level)</h3>
                        </div>
                        <div className="card-body" style={{ padding: '2rem 1rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span>Equipment Failures / Breakdowns</span>
                                        <span className="text-danger">4.2% Time Loss</span>
                                    </div>
                                    <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                                        <div style={{ width: '42%', height: '100%', background: 'var(--accent-danger)', borderRadius: '4px' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span>Setup & Adjustments</span>
                                        <span className="text-warning">3.8% Time Loss</span>
                                    </div>
                                    <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                                        <div style={{ width: '38%', height: '100%', background: 'var(--accent-warning)', borderRadius: '4px' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span>Micro-stops & Idling</span>
                                        <span className="text-info">2.1% Time Loss</span>
                                    </div>
                                    <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                                        <div style={{ width: '21%', height: '100%', background: 'var(--accent-info)', borderRadius: '4px' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'yield' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: 'minmax(300px, 1fr) 2fr' }}>
                    <div className="chart-card glass-panel slide-up">
                        <div className="card-header">
                            <h3>First Pass Yield (FPY) Trend</h3>
                            <select
                                className="glass-panel"
                                style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', color: 'var(--text-primary)', background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', outline: 'none' }}
                                value={timeFilter}
                                onChange={(e) => setTimeFilter(e.target.value)}
                            >
                                <option value="last30days">Last 30 Days</option>
                                <option value="thisQuarter">This Quarter</option>
                                <option value="thisYear">This Year</option>
                            </select>
                        </div>
                        <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px', padding: '1rem' }}>
                            <div style={{ width: '100%', height: '100%' }}>
                                <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                                    <h3 style={{ fontSize: '2.5rem', fontWeight: '500', margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>
                                        {timeFilter === 'last30days' ? '96.8%' : timeFilter === 'thisQuarter' ? '95.2%' : '94.6%'}
                                    </h3>
                                    <p style={{ color: 'var(--text-secondary)' }}>
                                        {timeFilter === 'last30days' ? 'Rolling 30-Day Average' : timeFilter === 'thisQuarter' ? 'Rolling Quarter Average' : 'Rolling Yearly Average'}
                                    </p>
                                    <p style={{ color: 'var(--accent-success)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                                        {timeFilter === 'last30days' ? '+1.2%' : timeFilter === 'thisQuarter' ? '+2.1%' : '+0.5%'} vs previous period
                                    </p>
                                </div>
                                <div style={{ height: '220px' }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={timeFilter === 'last30days' ? fpyData : timeFilter === 'thisQuarter' ? fpyDataQuarter : fpyDataYear} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-glass)" vertical={false} />
                                            <XAxis dataKey="day" stroke="var(--text-secondary)" fontSize={12} tickLine={false} />
                                            <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} domain={['dataMin - 1', 'dataMax + 1']} />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-glass)', borderRadius: '8px' }}
                                                itemStyle={{ color: 'var(--text-primary)' }}
                                            />
                                            <Line type="monotone" dataKey="fpy" stroke="var(--accent-success)" strokeWidth={3} dot={{ r: 4, fill: 'var(--bg-primary)', strokeWidth: 2 }} activeDot={{ r: 6 }} name="FPY %" />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="chart-card glass-panel slide-up delay-1">
                        <div className="card-header">
                            <h3>Scrap Pareto (Top Reason Codes)</h3>
                            <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={() => setIsScrapModalOpen(true)}>View Details</button>
                        </div>
                        <div className="card-body" style={{ padding: '2rem 1rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span>Visual Defects (Scratches/Dents) - S01</span>
                                        <span>42% of Total Scrap ($12k impact)</span>
                                    </div>
                                    <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }}>
                                        <div style={{ width: '42%', height: '100%', background: 'var(--accent-danger)', borderRadius: '6px' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span>Component Misalignment - S04</span>
                                        <span>28% of Total Scrap ($8k impact)</span>
                                    </div>
                                    <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }}>
                                        <div style={{ width: '28%', height: '100%', background: 'var(--accent-warning)', borderRadius: '6px' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span>Solder Bridging (SMT) - S02</span>
                                        <span>15% of Total Scrap ($4.2k impact)</span>
                                    </div>
                                    <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }}>
                                        <div style={{ width: '15%', height: '100%', background: 'var(--accent-info)', borderRadius: '6px' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'rca' && (
                <div className="chart-card glass-panel slide-up" style={{ height: 'auto' }}>
                    <div className="card-header">
                        <h3>8D Root Cause Analysis Summaries</h3>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <SearchFilter
                                placeholder="Search descriptions..."
                                value={rcaSearchText}
                                onChange={(e) => setRcaSearchText(e.target.value)}
                                style={{ width: '200px' }}
                            />
                            <FilterButton
                                label="Filter Open"
                                isActive={rcaFilterOpen}
                                onClick={() => setRcaFilterOpen(!rcaFilterOpen)}
                            />
                            <button className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>New 8D Report</button>
                        </div>
                    </div>
                    <div className="card-body" style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                    <th style={{ padding: '1rem' }}>8D ID</th>
                                    <th style={{ padding: '1rem' }}>Problem Description</th>
                                    <th style={{ padding: '1rem' }}>Current Stage</th>
                                    <th style={{ padding: '1rem' }}>Root Cause Identified</th>
                                    <th style={{ padding: '1rem' }}>Owner</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rcaList
                                    .filter(rca => !rcaFilterOpen || rca.isOpen)
                                    .filter(rca => rca.desc.toLowerCase().includes(rcaSearchText.toLowerCase()) || rca.id.toLowerCase().includes(rcaSearchText.toLowerCase()))
                                    .map((rca, idx) => (
                                        <tr key={idx} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                            <td style={{ padding: '1rem', fontWeight: '500' }}>{rca.id}</td>
                                            <td style={{ padding: '1rem' }}>{rca.desc}</td>
                                            <td style={{ padding: '1rem' }}><span className={`text-${rca.statusClass}`}>{rca.stage}</span></td>
                                            <td style={{ padding: '1rem' }}>{rca.cause}</td>
                                            <td style={{ padding: '1rem' }}>{rca.owner}</td>
                                        </tr>
                                    ))}
                                {rcaList.filter(rca => !rcaFilterOpen || rca.isOpen).filter(rca => rca.desc.toLowerCase().includes(rcaSearchText.toLowerCase()) || rca.id.toLowerCase().includes(rcaSearchText.toLowerCase())).length === 0 && (
                                    <tr>
                                        <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No matching reports found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'vsm' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h3>Value Stream Mapping Flow Analytics</h3>
                    </div>
                    <div className="card-body">
                        <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ textAlign: 'center', flex: 1 }}>
                                    <h4 style={{ margin: '0 0 0.5rem 0' }}>Process Time (VA)</h4>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '500', color: 'var(--accent-success)' }}>42 mins</div>
                                </div>
                                <div style={{ color: 'var(--text-tertiary)' }}>vs</div>
                                <div style={{ textAlign: 'center', flex: 1 }}>
                                    <h4 style={{ margin: '0 0 0.5rem 0' }}>Wait Time (NVA)</h4>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '500', color: 'var(--accent-danger)' }}>115 mins</div>
                                </div>
                                <div style={{ color: 'var(--text-tertiary)' }}>=</div>
                                <div style={{ textAlign: 'center', flex: 1 }}>
                                    <h4 style={{ margin: '0 0 0.5rem 0' }}>Total Lead Time</h4>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '500' }}>157 mins</div>
                                </div>
                            </div>

                            <div>
                                <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Workflow Bottlenecks</h4>
                                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    <div style={{ flex: 1, background: 'var(--accent-info)', padding: '0.5rem', borderRadius: '4px', textAlign: 'center', fontSize: '0.85rem' }}>SMT (15m)</div>
                                    <div style={{ flex: 0.5, background: 'rgba(239,68,68,0.3)', padding: '0.5rem', borderRadius: '4px', textAlign: 'center', fontSize: '0.85rem', color: 'var(--accent-danger)', border: '1px dashed var(--accent-danger)' }}>Wait (45m)</div>
                                    <div style={{ flex: 1.5, background: 'var(--accent-info)', padding: '0.5rem', borderRadius: '4px', textAlign: 'center', fontSize: '0.85rem' }}>Assy (20m)</div>
                                    <div style={{ flex: 1, background: 'rgba(239,68,68,0.3)', padding: '0.5rem', borderRadius: '4px', textAlign: 'center', fontSize: '0.85rem', color: 'var(--accent-danger)', border: '1px dashed var(--accent-danger)' }}>Wait (60m)</div>
                                    <div style={{ flex: 0.8, background: 'var(--accent-info)', padding: '0.5rem', borderRadius: '4px', textAlign: 'center', fontSize: '0.85rem' }}>Test (7m)</div>
                                </div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', textAlign: 'center' }}>Wait time between Assembly and Test is the primary constraint. Recommended Kanban buffer resizing.</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            <ExpandMatrixModal isOpen={isExpandModalOpen} onClose={() => setIsExpandModalOpen(false)} />
            <ScrapDetailsModal isOpen={isScrapModalOpen} onClose={() => setIsScrapModalOpen(false)} />
        </div>
    );
};
