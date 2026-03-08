import React from 'react';
import { Award, X, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export const SupplierScorecardModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-panel slide-up" style={{ width: '850px', maxWidth: '90%', padding: '1.5rem', background: 'var(--bg-secondary)', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>
                    <h3 style={{ textTransform: 'capitalize', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Award size={18} className="text-info" /> Global Supplier Scorecards
                    </h3>
                    <button onClick={onClose} style={{ color: 'var(--text-tertiary)' }}><X size={18} /></button>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                            <th style={{ padding: '1rem' }}>Supplier Name</th>
                            <th style={{ padding: '1rem' }}>Commodity</th>
                            <th style={{ padding: '1rem' }}>On-Time Delivery (OTD)</th>
                            <th style={{ padding: '1rem' }}>Defect Rate (DPPM)</th>
                            <th style={{ padding: '1rem' }}>Cost Variance</th>
                            <th style={{ padding: '1rem' }}>Overall Score</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>Global MicroCorp</td>
                            <td style={{ padding: '1rem' }}>Semiconductors</td>
                            <td style={{ padding: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    88% <TrendingDown size={14} className="text-danger" />
                                </div>
                            </td>
                            <td style={{ padding: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    120 <TrendingUp size={14} className="text-warning" />
                                </div>
                            </td>
                            <td style={{ padding: '1rem', color: 'var(--accent-success)' }}>-2.5%</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator warning" style={{ marginRight: '0.5rem' }}></span> B- (Needs Improvement)</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>AluCast Inc.</td>
                            <td style={{ padding: '1rem' }}>Machined Casings</td>
                            <td style={{ padding: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    98% <TrendingUp size={14} className="text-success" />
                                </div>
                            </td>
                            <td style={{ padding: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    15 <TrendingDown size={14} className="text-success" />
                                </div>
                            </td>
                            <td style={{ padding: '1rem', color: 'var(--accent-info)' }}>+0.5%</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success" style={{ marginRight: '0.5rem' }}></span> A (Preferred)</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>Flex PCB Ltd</td>
                            <td style={{ padding: '1rem' }}>Printed Circuits</td>
                            <td style={{ padding: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    94% <Minus size={14} className="text-secondary" />
                                </div>
                            </td>
                            <td style={{ padding: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    45 <Minus size={14} className="text-secondary" />
                                </div>
                            </td>
                            <td style={{ padding: '1rem', color: 'var(--accent-success)' }}>0.0%</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success" style={{ marginRight: '0.5rem' }}></span> A- (Approved)</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>PackMaster Systems</td>
                            <td style={{ padding: '1rem' }}>Packaging Materials</td>
                            <td style={{ padding: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    76% <TrendingDown size={14} className="text-danger" />
                                </div>
                            </td>
                            <td style={{ padding: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    900 <TrendingUp size={14} className="text-danger" />
                                </div>
                            </td>
                            <td style={{ padding: '1rem', color: 'var(--accent-danger)' }}>+5.2%</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator danger" style={{ marginRight: '0.5rem' }}></span> C (Probation)</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};
