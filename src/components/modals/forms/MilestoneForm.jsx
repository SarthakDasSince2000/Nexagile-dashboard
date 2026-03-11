import React from 'react';

export const MilestoneForm = ({ formData, handleChange }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Milestone Name</label>
                <input
                    name="name"
                    value={formData.name || ''}
                    onChange={handleChange}
                    placeholder="e.g. Concept Design Approval"
                    style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-glass)', padding: '0.5rem', borderRadius: '4px', color: 'var(--text-primary)' }}
                />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Target Date</label>
                <input
                    type="date"
                    name="date"
                    value={formData.date || ''}
                    onChange={handleChange}
                    style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-glass)', padding: '0.5rem', borderRadius: '4px', color: 'var(--text-primary)' }}
                />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Type</label>
                <select
                    name="type"
                    value={formData.type || 'Milestone'}
                    onChange={handleChange}
                    style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-glass)', padding: '0.5rem', borderRadius: '4px', color: 'var(--text-primary)' }}
                >
                    <option value="Milestone">Milestone</option>
                    <option value="Gate">Gate</option>
                    <option value="Deliverable">Deliverable</option>
                </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Status</label>
                <select
                    name="status"
                    value={formData.status || 'Pending'}
                    onChange={handleChange}
                    style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-glass)', padding: '0.5rem', borderRadius: '4px', color: 'var(--text-primary)' }}
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Delayed">Delayed</option>
                </select>
            </div>
        </div>
    );
};
