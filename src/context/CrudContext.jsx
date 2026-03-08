import React, { createContext, useContext, useState, useRef } from 'react';
import { X, CheckCircle } from 'lucide-react';

const CrudContext = createContext();

export const CrudProvider = ({ children }) => {
    const [modalState, setModalState] = useState({ isOpen: false, type: null, title: '', data: null, onConfirm: null });
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const openModal = (type, title, data = null, onConfirm = null) => {
        setModalState({ isOpen: true, type, title, data, onConfirm });
    };

    const closeModal = () => {
        setModalState({ isOpen: false, type: null, title: '', data: null, onConfirm: null });
    };

    const confirmAction = (formData) => {
        if (modalState.onConfirm) {
            modalState.onConfirm(formData);
        } else {
            alert(`Successfully computed ${modalState.type.toUpperCase()} operation on ${modalState.title}!\n\nPayload: ${JSON.stringify(formData)}`);
        }
        closeModal();
    };

    const [toastMessage, setToastMessage] = useState(null);
    const toastTimerRef = useRef(null);

    const showToast = (message) => {
        setToastMessage(message);
        if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        toastTimerRef.current = setTimeout(() => {
            setToastMessage(null);
        }, 1500);
    };

    const addToCart = (item) => {
        setCart(prev => [...prev, item]);
        showToast(`Added ${item.name || 'Item'} to Cart!`);
    };

    const removeFromCart = (index) => {
        setCart(prev => prev.filter((_, i) => i !== index));
    };

    const clearCart = () => {
        setCart([]);
    };

    const toggleCart = () => setIsCartOpen(!isCartOpen);

    return (
        <CrudContext.Provider value={{ modalState, openModal, closeModal, confirmAction, cart, addToCart, removeFromCart, clearCart, isCartOpen, toggleCart }}>
            {children}
            {toastMessage && (
                <div className="glass-panel slide-up" style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    padding: '1rem 1.5rem',
                    background: 'var(--bg-secondary)',
                    borderLeft: '4px solid var(--accent-success)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    zIndex: 9999,
                    boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                    borderRadius: 'var(--radius-md)'
                }}>
                    <CheckCircle size={20} className="text-success" />
                    <span style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{toastMessage}</span>
                    <button
                        onClick={() => setToastMessage(null)}
                        style={{ color: 'var(--text-tertiary)', marginLeft: '1rem', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                    >
                        <X size={16} />
                    </button>
                </div>
            )}
        </CrudContext.Provider>
    );
};

export const useCrud = () => useContext(CrudContext);
