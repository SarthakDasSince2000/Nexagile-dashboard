import React from 'react';
import { FileText, X } from 'lucide-react';

export const ScrapDetailsModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-panel slide-up" style={{ width: '800px', maxWidth: '90%', padding: '1.5rem', background: 'var(--bg-secondary)', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>
                    <h3 style={{ textTransform: 'capitalize', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FileText size={18} className="text-info" /> Detailed Scrap Report
                    </h3>
                    <button onClick={onClose} style={{ color: 'var(--text-tertiary)' }}><X size={18} /></button>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                            <th style={{ padding: '1rem' }}>Code</th>
                            <th style={{ padding: '1rem' }}>Description</th>
                            <th style={{ padding: '1rem' }}>Occurrences</th>
                            <th style={{ padding: '1rem' }}>Est. Cost Impact</th>
                            <th style={{ padding: '1rem' }}>Action Required</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>S01</td>
                            <td style={{ padding: '1rem' }}>Visual Defects (Scratches/Dents)</td>
                            <td style={{ padding: '1rem' }}>142</td>
                            <td style={{ padding: '1rem' }}>$12,000</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator danger"></span> Tooling inspection needed</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>S04</td>
                            <td style={{ padding: '1rem' }}>Component Misalignment</td>
                            <td style={{ padding: '1rem' }}>95</td>
                            <td style={{ padding: '1rem' }}>$8,000</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator warning"></span> Review placement machine calibration</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>S02</td>
                            <td style={{ padding: '1rem' }}>Solder Bridging (SMT)</td>
                            <td style={{ padding: '1rem' }}>51</td>
                            <td style={{ padding: '1rem' }}>$4,200</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator info"></span> Adjust paste profile</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>S07</td>
                            <td style={{ padding: '1rem' }}>Incorrect Part Fitted</td>
                            <td style={{ padding: '1rem' }}>19</td>
                            <td style={{ padding: '1rem' }}>$1,500</td>
                            <td style={{ padding: '1rem' }}><span className="status-indicator success"></span> Operator retraining scheduled</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};
