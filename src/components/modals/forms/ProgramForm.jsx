import React from 'react';

export const ProgramForm = ({ formData, handleChange }) => (
    <>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Program Name / Identifier</label>
            <input
                type="text"
                name="name"
                placeholder="Enter Program name..."
                value={formData.name || ''}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }}
            />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Phase</label>
            <input type="text" name="phase" placeholder="e.g. R&D, NPI, Production" value={formData.phase || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Manager</label>
            <input type="text" name="manager" placeholder="Manager Name" value={formData.manager || ''} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Progress (%)</label>
            <input type="number" name="progress" min="0" max="100" value={formData.progress || 0} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }} />
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Health Color</label>
            <select name="health" value={formData.health || 'info'} onChange={handleChange} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'var(--bg-tertiary)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }}>
                <option value="success">Success (Green)</option>
                <option value="info">Info (Blue)</option>
                <option value="warning">Warning (Yellow)</option>
                <option value="error">Error (Red)</option>
            </select>
        </div>
        <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Status / State</label>
            <select
                name="status"
                value={formData.status || 'Active'}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'var(--bg-tertiary)', color: 'rgba(255, 255, 255, 0.85)', marginTop: '0.3rem' }}
            >
                <option value="Active">Active</option>
                <option value="On Track">On Track</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Delayed">Delayed</option>
                <option value="Critical">Critical</option>
                <option value="Completed">Completed</option>
                <option value="Findings Open">Findings Open</option>
                <option value="Error">Error / Blocked</option>
            </select>
        </div>
    </>
);
