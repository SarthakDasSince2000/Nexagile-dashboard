import React from 'react';

export const RmaRequestForm = ({ formData, handleChange }) => (
    <>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Product Description</label>
            <input type="text" name="product" placeholder="Product & SN" value={formData.product || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Reason for Request</label>
            <input type="text" name="reason" placeholder="Failure symptom..." value={formData.reason || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Tracking Info</label>
            <input type="text" name="tracking" placeholder="In Transit, Received, etc." value={formData.tracking || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Triage Routing / Location</label>
            <input type="text" name="routing" placeholder="Which lab or queue" value={formData.routing || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Tracking Status Indicator</label>
            <select name="trackingStatus" value={formData.trackingStatus || 'info'} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'var(--bg-tertiary)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }}>
                <option value="success">Success (Received)</option>
                <option value="info">Info (In Transit)</option>
                <option value="warning">Warning (Delayed/Pending)</option>
                <option value="danger">Danger (Lost)</option>
            </select>
        </div>
    </>
);
