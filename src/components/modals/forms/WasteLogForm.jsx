import React from 'react';

export const WasteLogForm = ({ formData, handleChange }) => (
    <>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Waste Type</label>
            <input type="text" name="type" placeholder="e.g. Solvent Blend" value={formData.type || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Quantity</label>
            <input type="text" name="quantity" placeholder="e.g. 450 Liters" value={formData.quantity || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Disposal Method</label>
            <input type="text" name="method" placeholder="e.g. Recycling" value={formData.method || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Vendor</label>
            <input type="text" name="vendor" placeholder="e.g. EnviroSafe LLC" value={formData.vendor || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Date</label>
            <input type="date" name="date" value={formData.date || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Status Indicator</label>
            <select name="statusClass" value={formData.statusClass || 'info'} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'var(--bg-tertiary)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }}>
                <option value="success">Success (Eco-friendly)</option>
                <option value="info">Info (Standard)</option>
                <option value="warning">Warning (Hazardous)</option>
            </select>
        </div>
    </>
);
