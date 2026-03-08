import React from 'react';
import { Shield, X } from 'lucide-react';

export const ViewCertModal = ({ certData, onClose }) => {
    if (!certData) return null;

    return (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-panel slide-up" style={{ width: '500px', maxWidth: '90%', padding: '2rem', background: 'var(--bg-secondary)', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>
                    <h3 style={{ textTransform: 'capitalize', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Shield size={20} className="text-success" /> Certification Details
                    </h3>
                    <button onClick={onClose} style={{ color: 'var(--text-tertiary)' }}><X size={18} /></button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
                        <strong style={{ color: 'var(--text-secondary)' }}>Certification ID</strong>
                        <span>{certData.id}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
                        <strong style={{ color: 'var(--text-secondary)' }}>Standard</strong>
                        <span>{certData.standard}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
                        <strong style={{ color: 'var(--text-secondary)' }}>Scope & Facility</strong>
                        <span>{certData.scope}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
                        <strong style={{ color: 'var(--text-secondary)' }}>Valid Until</strong>
                        <span>{certData.validUntil}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem' }}>
                        <strong style={{ color: 'var(--text-secondary)' }}>Current Status</strong>
                        <span className={`text-${certData.statusClass}`} style={{ fontWeight: 'bold' }}>{certData.statusText}</span>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
                    <button className="btn-primary" style={{ padding: '0.6rem 1.2rem' }} onClick={onClose}>Close</button>
                </div>
            </div>
        </div>
    );
};
