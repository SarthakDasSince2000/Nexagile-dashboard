import React from 'react';
import { X, ShoppingCart, MinusCircle, Zap } from 'lucide-react';
import { useCrud } from '../../context/CrudContext';

export const CartModal = () => {
    const { cart, removeFromCart, clearCart, isCartOpen, toggleCart } = useCrud();

    if (!isCartOpen) return null;

    return (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-panel slide-up" style={{ width: '600px', maxWidth: '90%', padding: '2rem', background: 'var(--bg-secondary)', position: 'relative', display: 'flex', flexDirection: 'column', maxHeight: '80vh' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-glass)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <ShoppingCart size={24} className="text-info" /> Operations Cart Review
                        {cart.length > 0 && <span style={{ background: 'var(--accent-primary)', color: 'rgba(255, 255, 255, 0.85)', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontSize: '0.8rem', marginLeft: '0.5rem' }}>{cart.length} Items</span>}
                    </h2>
                    <button onClick={toggleCart} style={{ color: 'var(--text-tertiary)' }}><X size={20} /></button>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem' }}>
                    {cart.length === 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)', padding: '3rem 0' }}>
                            <ShoppingCart size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                            <p>Your operations cart is currently empty.</p>
                            <p style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '0.5rem' }}>Select items from tables to add them to your batch process.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {cart.map((item, idx) => (
                                <div key={idx} className="glass-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', background: 'rgba(255,255,255,0.02)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <span style={{ fontWeight: '400', fontSize: '1.1rem', color: 'var(--text-primary)' }}>{item.name || `Operation #${idx + 1}`}</span>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>Source Module: <span style={{ color: 'var(--accent-info)' }}>{item.source}</span></div>
                                        </div>
                                        <button onClick={() => removeFromCart(idx)} style={{ color: 'var(--accent-danger)', padding: '0.4rem', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: 'var(--radius-sm)', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                            <MinusCircle size={14} /> Remove
                                        </button>
                                    </div>
                                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                        <div style={{ flex: 1 }}>
                                            <label style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', display: 'block', marginBottom: '0.3rem' }}>Action Priority</label>
                                            <select style={{ width: '100%', padding: '0.4rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'var(--bg-tertiary)', color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.85rem' }}>
                                                <option value="routine">Routine</option>
                                                <option value="high">High Priority</option>
                                                <option value="urgent">Urgent</option>
                                            </select>
                                        </div>
                                        <div style={{ flex: 2 }}>
                                            <label style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', display: 'block', marginBottom: '0.3rem' }}>Execution Notes</label>
                                            <input type="text" placeholder="Add custom instructions..." style={{ width: '100%', padding: '0.4rem', borderRadius: '4px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.85rem' }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {cart.length > 0 && (
                    <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <button className="btn-secondary" style={{ padding: '0.6rem 1.2rem', color: 'var(--accent-warning)', border: '1px solid var(--accent-warning)', background: 'rgba(245, 158, 11, 0.1)' }} onClick={() => {
                            if (window.confirm('Are you sure you want to clear your entire cart?')) {
                                clearCart();
                            }
                        }}>Clear All</button>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn-secondary" style={{ padding: '0.6rem 1.2rem' }} onClick={toggleCart}>Cancel</button>
                            <button className="btn-primary" style={{ padding: '0.6rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500' }} onClick={() => {
                                alert(`Successfully committed a batch of ${cart.length} operation(s) to the execution queue!`);
                                clearCart();
                                toggleCart();
                            }}><Zap size={16} /> Execute Batch</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
