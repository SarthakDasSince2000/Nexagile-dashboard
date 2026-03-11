import React, { useState } from 'react';
import { useCrud } from '../../context/CrudContext';
import { X, Trash2, Edit, Plus } from 'lucide-react';

import { ProgramForm } from './forms/ProgramForm';
import { AuditForm } from './forms/AuditForm';
import { FacilityLineForm } from './forms/FacilityLineForm';
import { RmaRequestForm } from './forms/RmaRequestForm';
import { CertificationForm } from './forms/CertificationForm';
import { WasteLogForm } from './forms/WasteLogForm';
import { MilestoneForm } from './forms/MilestoneForm';
import { NcrCapaForm } from './forms/NcrCapaForm';

export const CrudModal = () => {
    const { modalState, closeModal, confirmAction } = useCrud();
    const [formData, setFormData] = useState(modalState.data || {});

    React.useEffect(() => {
        if (modalState.isOpen) {
            setFormData(modalState.data || {});
        }
    }, [modalState.isOpen, modalState.data]);

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? Number(value) : value
        }));
    };

    const handleConfirm = () => {
        confirmAction(formData);
    };

    if (!modalState.isOpen) return null;

    const renderFormFields = () => {
        switch (modalState.title) {
            case 'Program': return <ProgramForm formData={formData} handleChange={handleChange} />;
            case 'Audit': return <AuditForm formData={formData} handleChange={handleChange} />;
            case 'Facility Line': return <FacilityLineForm formData={formData} handleChange={handleChange} />;
            case 'RMA Request': return <RmaRequestForm formData={formData} handleChange={handleChange} />;
            case 'Certification': return <CertificationForm formData={formData} handleChange={handleChange} />;
            case 'Waste Log': return <WasteLogForm formData={formData} handleChange={handleChange} />;
            case 'Milestone': return <MilestoneForm formData={formData} handleChange={handleChange} />;
            case 'NCR/CAPA Issue': return <NcrCapaForm formData={formData} handleChange={handleChange} />;
            default: return null;
        }
    };

    return (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-panel slide-up" style={{ width: '400px', maxWidth: '90%', padding: '1.5rem', background: 'var(--bg-secondary)', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>
                    <h3 style={{ textTransform: 'capitalize', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {modalState.type === 'insert' && <Plus size={18} className="text-success" />}
                        {modalState.type === 'update' && <Edit size={18} className="text-info" />}
                        {modalState.type === 'delete' && <Trash2 size={18} className="text-danger" />}
                        {modalState.type} {modalState.title}
                    </h3>
                    <button onClick={closeModal} style={{ color: 'var(--text-tertiary)' }}><X size={18} /></button>
                </div>

                {modalState.type === 'delete' ? (
                    <div style={{ marginBottom: '1.5rem' }}>
                        <p>Are you sure you want to delete this {modalState.title.toLowerCase()} entry? This action cannot be undone.</p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', maxHeight: '50vh', overflowY: 'auto' }}>
                        {renderFormFields()}

                        <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                            <em>This simulates adding/updating entries in the underlying cloud database.</em>
                        </div>
                    </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                    <button className="btn-secondary" style={{ padding: '0.5rem 1rem' }} onClick={closeModal}>Cancel</button>
                    <button
                        className="btn-primary"
                        style={{ padding: '0.5rem 1rem', background: modalState.type === 'delete' ? 'var(--accent-danger)' : 'var(--accent-primary)', color: 'rgba(255, 255, 255, 0.85)' }}
                        onClick={handleConfirm}
                    >
                        {modalState.type === 'delete' ? 'Confirm Delete' : 'Save Changes'}
                    </button>
                </div>
            </div>
        </div>
    );
};
