import React from 'react';
import { Filter } from 'lucide-react';

export const FilterButton = ({ label, isActive, onClick, style }) => {
    return (
        <button
            className={isActive ? "btn-primary" : "btn-secondary"}
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.3rem', ...style }}
            onClick={onClick}
        >
            <Filter size={14} /> {label || "Filter"}
        </button>
    );
};
