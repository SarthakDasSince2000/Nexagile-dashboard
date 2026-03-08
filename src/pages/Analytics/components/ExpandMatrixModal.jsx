import React from 'react';
import { Maximize2, X } from 'lucide-react';

export const ExpandMatrixModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-panel slide-up" style={{ width: '800px', maxWidth: '90%', padding: '1.5rem', background: 'var(--bg-secondary)', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>
                    <h3 style={{ textTransform: 'capitalize', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Maximize2 size={18} className="text-info" /> Expanded Program Health Matrix
                    </h3>
                    <button onClick={onClose} style={{ color: 'var(--text-tertiary)' }}><X size={18} /></button>
                </div>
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
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>Alpha Medical</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> On Track</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator warning"></span> At Risk</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Excellent</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Stable</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>Defense Aviation</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator warning"></span> +2 Weeks</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Under</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Excellent</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator warning"></span> Constraints</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>Consumer Tech Gen 4</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator danger"></span> Gate Delayed</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Target</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator danger"></span> FPY Low</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Stable</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>Enterprise Servers X</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> On Track</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Target</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Excellent</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Stable</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>Automotive EV Component</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator danger"></span> Blocked</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator danger"></span> Over Budget</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator warning"></span> Defect Spike</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator danger"></span> Missing Parts</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};
