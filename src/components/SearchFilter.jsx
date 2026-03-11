import React from 'react';
import { Search } from 'lucide-react';

export const SearchFilter = ({ placeholder, value, onChange, style }) => {
    return (
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', background: 'var(--bg-secondary)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', ...style }}>
            <Search size={16} color="var(--text-tertiary)" />
            <input
                type="text"
                placeholder={placeholder || "Search..."}
                value={value}
                onChange={onChange}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', width: '100%' }}
            />
        </div>
    );
};
