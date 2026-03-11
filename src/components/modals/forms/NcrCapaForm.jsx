import React from 'react';

export const NcrCapaForm = ({ formData, handleChange }) => (
    <>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Issue Description</label>
            <input type="text" name="desc" placeholder="Brief description of the issue..." value={formData.desc || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Workflow Stage</label>
            <select name="stage" value={formData.stage || 'New'} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'var(--bg-tertiary)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }}>
                <option value="New">New</option>
                <option value="Containment (D3)">Containment (D3)</option>
                <option value="RCA (5-Why)">RCA (5-Why)</option>
                <option value="Verification (D6)">Verification (D6)</option>
                <option value="Completed">Completed</option>
            </select>
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Stage Indicator Target</label>
            <select name="stageClass" value={formData.stageClass || 'secondary'} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'var(--bg-tertiary)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }}>
                <option value="secondary">Neutral</option>
                <option value="info">Info</option>
                <option value="success">Success</option>
                <option value="warning">Warning</option>
                <option value="danger">Danger</option>
            </select>
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Assigned To</label>
            <input type="text" name="assignedTo" placeholder="Assignee Name..." value={formData.assignedTo || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>SLA Target</label>
            <input type="text" name="sla" placeholder="e.g. Due Tomorrow, Complete, On Track" value={formData.sla || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>SLA Class Indicator</label>
            <select name="slaClass" value={formData.slaClass || 'secondary'} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'var(--bg-tertiary)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }}>
                <option value="secondary">Neutral</option>
                <option value="info">Info</option>
                <option value="success">Success</option>
                <option value="warning">Warning</option>
                <option value="danger">Danger</option>
            </select>
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Effectiveness</label>
            <input type="text" name="effectiveness" placeholder="e.g. -, 100% Verified" value={formData.effectiveness || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
    </>
);
