import React, { useState } from 'react';
import { ShieldCheck, Calendar, FileText, AlertOctagon, TrendingUp, CheckSquare, Download, Upload, AlertCircle, Edit, Trash2, ShoppingCart, Plus } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { tabs, audits as initialAudits, spcData } from '../../models/qualityData';
import { useCrud } from '../../context/CrudContext';

export const Quality = () => {
    const { openModal, addToCart } = useCrud();
    const [activeTab, setActiveTab] = useState('certifications');
    const [auditList, setAuditList] = useState(initialAudits);
    const [ncrList, setNcrList] = useState([
        { id: 'NCR-801', desc: 'Housing Scratches (Batch #402)', stage: 'Containment (D3)', stageClass: 'warning', assignedTo: 'Q. Li', sla: 'Due Tomorrow', slaClass: 'warning', effectiveness: '-' },
        { id: 'CAPA-112', desc: 'SMT Solder Paste Voiding', stage: 'RCA (5-Why)', stageClass: 'info', assignedTo: 'M. Rivera', sla: 'On Track', slaClass: 'secondary', effectiveness: '-' },
        { id: 'CAPA-089', desc: 'Test Fixture Calibration Drift', stage: 'Verification (D6)', stageClass: 'success', assignedTo: 'S. Jenkins', sla: 'Complete', slaClass: 'secondary', effectiveness: '100% Verified' },
    ]);

    return (
        <div className="dashboard-container fade-in">
            <header className="page-header">
                <div>
                    <h1 className="page-title text-gradient">Quality Management & Compliance</h1>
                    <p className="page-subtitle">Standards, Corrective Actions, and Analytics</p>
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
                <div className="dashboard-content" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="chart-card glass-panel slide-up">
                        <div className="card-header">
                            <h3>Certification & Document Library</h3>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}><Download size={14} style={{ marginRight: '0.3rem' }} /> Download Audit-Ready Bundle</button>
                                <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>Upload Compliance Pack</button>
                            </div>
                        </div>
                        <div className="card-body" style={{ marginTop: '1rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                                <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', borderTop: '4px solid var(--accent-success)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                        <h4 style={{ margin: 0 }}>ISO 9001:2015</h4>
                                        <ShieldCheck size={20} color="var(--accent-success)" />
                                    </div>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Facility: Austin Assembly</p>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Expiry: Dec 15, 2028</p>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>v3.1</span>
                                        <span className="text-success" style={{ fontSize: '0.75rem', background: 'rgba(16,185,129,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Active</span>
                                    </div>
                                </div>
                                <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', borderTop: '4px solid var(--accent-warning)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                        <h4 style={{ margin: 0 }}>IATF 16949</h4>
                                        <ShieldCheck size={20} color="var(--accent-warning)" />
                                    </div>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Facility: Shenzhen SMT</p>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--accent-warning)', marginBottom: '1rem' }}>Expiry: Aug 20, 2026 (Renewal Task Due)</p>
                                    <button className="btn btn-secondary" style={{ width: '100%', fontSize: '0.8rem', padding: '0.4rem' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>View Renewal Tasks</button>
                                </div>
                                <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', borderTop: '4px solid var(--accent-info)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                        <h4 style={{ margin: 0 }}>AS9100D</h4>
                                        <ShieldCheck size={20} color="var(--accent-info)" />
                                    </div>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Facility: Global R&D</p>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Expiry: May 10, 2027</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'ncr-capa' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="chart-card glass-panel slide-up">
                        <div className="card-header" style={{ marginBottom: '1rem' }}>
                            <h3>NCR / CAPA Workflows</h3>
                            <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={() => {
                                const newIssue = { id: `NCR-${Math.floor(Math.random() * 900) + 100}`, desc: '', stage: 'New', stageClass: 'secondary', assignedTo: '', sla: 'Pending', slaClass: 'secondary', effectiveness: '-' };
                                openModal('insert', 'NCR/CAPA Issue', newIssue, (formData) => {
                                    setNcrList([{ ...newIssue, ...formData }, ...ncrList]);
                                });
                            }}>Log New Issue (8D)</button>
                        </div>
                        <div className="card-body">
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                        <th style={{ padding: '1rem' }}>ID</th>
                                        <th style={{ padding: '1rem' }}>Issue Description</th>
                                        <th style={{ padding: '1rem' }}>Stage</th>
                                        <th style={{ padding: '1rem' }}>Assigned To</th>
                                        <th style={{ padding: '1rem' }}>SLA Target</th>
                                        <th style={{ padding: '1rem' }}>Effectiveness</th>
                                        <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {ncrList.map((item, idx) => (
                                        <tr key={idx} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.id}</td>
                                            <td style={{ padding: '1rem' }}>{item.desc}</td>
                                            <td style={{ padding: '1rem' }}><span className={`status-indicator ${item.stageClass}`} style={{ display: 'inline-block', marginRight: '0.5rem' }}></span> {item.stage}</td>
                                            <td style={{ padding: '1rem' }}>{item.assignedTo}</td>
                                            <td style={{ padding: '1rem', color: item.slaClass !== 'secondary' ? `var(--accent-${item.slaClass})` : 'var(--text-secondary)' }}>{item.sla}</td>
                                            <td style={{ padding: '1rem', color: item.effectiveness === '100% Verified' ? 'var(--accent-success)' : 'inherit' }}>{item.effectiveness}</td>
                                            <td style={{ padding: '1rem', textAlign: 'right' }}>
                                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                                    <button onClick={() => openModal('update', 'NCR/CAPA Issue', item, (formData) => {
                                                        setNcrList(ncrList.map(n => n.id === item.id ? { ...n, ...formData } : n));
                                                    })} title="Edit Issue" style={{ color: 'var(--accent-info)' }}><Edit size={16} /></button>
                                                    <button onClick={() => {
                                                        openModal('delete', 'NCR/CAPA Issue', item, () => {
                                                            setNcrList(ncrList.filter(n => n.id !== item.id));
                                                        });
                                                    }} title="Delete Issue" style={{ color: 'var(--accent-danger)' }}><Trash2 size={16} /></button>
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

            {activeTab === 'spc-analytics' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: '1fr 1fr' }}>
                    <div className="kpi-grid" style={{ gridColumn: 'span 2', gridTemplateColumns: 'repeat(4, 1fr)' }}>
                        <div className="kpi-card glass-panel">
                            <span className="kpi-title">Global Cp</span>
                            <h3 className="kpi-value">1.45</h3>
                            <div className="kpi-trend positive" style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}>Capable</div>
                        </div>
                        <div className="kpi-card glass-panel">
                            <span className="kpi-title">Global Cpk</span>
                            <h3 className="kpi-value text-gradient">1.33</h3>
                            <div className="kpi-trend neutral" style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}>Acceptable</div>
                        </div>
                        <div className="kpi-card glass-panel">
                            <span className="kpi-title">Out-of-Control Alerts</span>
                            <h3 className="kpi-value text-danger">3</h3>
                            <div className="kpi-trend negative" style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}>Review Required</div>
                        </div>
                        <div className="kpi-card glass-panel">
                            <span className="kpi-title">First Pass Yield (FPY)</span>
                            <h3 className="kpi-value text-success">96.8%</h3>
                            <div className="kpi-trend positive" style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}>+0.4% this week</div>
                        </div>
                    </div>

                    <div className="chart-card glass-panel slide-up delay-1" style={{ gridColumn: 'span 2' }}>
                        <div className="card-header">
                            <h3>SPC Control Charts (Live)</h3>
                            <select style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)', color: 'var(--text-primary)', padding: '0.4rem', borderRadius: '4px' }}>
                                <option>Torque Parameter (Station 4)</option>
                                <option>Solder Volume (SMT Line 2)</option>
                                <option>Cure Temp (Oven B)</option>
                            </select>
                        </div>
                        <div className="card-body" style={{ height: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '1rem', padding: '1rem' }}>
                            <div style={{ width: '100%', height: '100%' }}>
                                <ResponsiveContainer width="100%" height="85%">
                                    <LineChart data={spcData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-glass)" />
                                        <XAxis dataKey="time" stroke="var(--text-secondary)" fontSize={12} tickLine={false} />
                                        <YAxis domain={['dataMin - 0.2', 'dataMax + 0.2']} stroke="var(--text-secondary)" fontSize={12} tickLine={false} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-glass)', borderRadius: '8px' }}
                                            itemStyle={{ color: 'var(--text-primary)' }}
                                        />
                                        <Legend />
                                        <Line type="monotone" dataKey="value" stroke="var(--accent-info)" strokeWidth={3} dot={{ r: 4 }} name="Actual Value" />
                                        <Line type="monotone" dataKey="ucl" stroke="var(--accent-danger)" strokeDasharray="5 5" strokeWidth={2} dot={false} name="UCL" />
                                        <Line type="monotone" dataKey="lcl" stroke="var(--accent-danger)" strokeDasharray="5 5" strokeWidth={2} dot={false} name="LCL" />
                                        <Line type="monotone" dataKey="target" stroke="var(--accent-success)" strokeDasharray="5 5" strokeWidth={2} dot={false} name="Target" />
                                    </LineChart>
                                </ResponsiveContainer>
                                <p style={{ fontSize: '0.85rem', color: 'var(--accent-info)', marginTop: '0.5rem', textAlign: 'center' }}>Process is currently IN CONTROL.</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'audits' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h3>Audit Management (Schedules & Findings)</h3>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => {
                                const newAudit = { id: `QA-99${Math.floor(Math.random() * 9) + 6}`, title: '', date: '2026-06-01', status: 'Scheduled', priority: 'Normal', type: 'Internal' };
                                openModal('insert', 'Audit', newAudit, (formData) => {
                                    setAuditList([{ ...newAudit, ...formData }, ...auditList]);
                                });
                            }}><Plus size={16} /> New Audit Plan</button>
                        </div>
                    </div>
                    <div className="card-body" style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                    <th style={{ padding: '1rem' }}>Record ID</th>
                                    <th style={{ padding: '1rem' }}>Title/Event</th>
                                    <th style={{ padding: '1rem' }}>Type</th>
                                    <th style={{ padding: '1rem' }}>Target Date</th>
                                    <th style={{ padding: '1rem' }}>Status</th>
                                    <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {auditList.map((item, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.id}</td>
                                        <td style={{ padding: '1rem' }}>{item.title}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>{item.type}</span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-tertiary)' }}>
                                                <Calendar size={14} /> {item.date}
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                background: item.status === 'In Progress' ? 'rgba(59, 130, 246, 0.2)' : item.status === 'Findings Open' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                                                color: item.status === 'In Progress' ? 'var(--accent-info)' : item.status === 'Findings Open' ? 'var(--accent-warning)' : 'var(--text-secondary)',
                                                padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem'
                                            }}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                                <button onClick={() => window.handleAction(`View Checklist for ${item.id}`)} title="View Checklist" style={{ color: 'var(--text-tertiary)' }}><FileText size={16} /></button>
                                                <button onClick={() => addToCart({ name: item.title, source: 'Quality Audits' })} title="Add to Operations Cart" style={{ color: 'var(--text-tertiary)' }}><ShoppingCart size={16} /></button>
                                                <button onClick={() => openModal('update', 'Audit', item, (formData) => {
                                                    setAuditList(auditList.map(a => a.id === item.id ? { ...a, ...formData } : a));
                                                })} title="Edit Audit" style={{ color: 'var(--accent-info)' }}><Edit size={16} /></button>
                                                <button onClick={() => {
                                                    openModal('delete', 'Audit', item, () => {
                                                        setAuditList(auditList.filter(a => a.id !== item.id));
                                                    });
                                                }} title="Delete Audit" style={{ color: 'var(--accent-danger)' }}><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};
