import React from 'react';

export const FacilityLineForm = ({ formData, handleChange }) => (
    <>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Facility Line Name / Identifier</label>
            <input
                type="text"
                name="line"
                placeholder="Enter Facility Line name..."
                value={formData.line || ''}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }}
            />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Current Load</label>
            <input type="text" name="load" placeholder="e.g. 85%" value={formData.load || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Constraints</label>
            <input type="text" name="constraints" placeholder="e.g. Shortage of Parts" value={formData.constraints || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Changeovers</label>
            <input type="text" name="changeovers" placeholder="e.g. Next in 12 hours" value={formData.changeovers || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Status Text</label>
            <input type="text" name="statusText" placeholder="e.g. Optimal, Overloaded" value={formData.statusText || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Health Indicator</label>
            <select name="statusClass" value={formData.statusClass || 'info'} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'var(--bg-tertiary)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }}>
                <option value="success">Success (Optimal)</option>
                <option value="info">Info (Blue)</option>
                <option value="warning">Warning (Issues)</option>
                <option value="danger">Danger (Critical)</option>
            </select>
        </div>
    </>
);
