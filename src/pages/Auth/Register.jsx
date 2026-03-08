import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Shield, AlertCircle, Cpu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import '../../styles/Auth.css';

export const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user'); // Default to customer
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Small artificial delay for effect
            await new Promise(resolve => setTimeout(resolve, 800));
            const response = register(name, email, password, role);
            if (response.success) {
                navigate('/');
            } else {
                setError(response.message);
            }
        } catch (err) {
            setError('An unexpected error occurred during registration.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container fade-in">
            <div className="auth-card glass-panel slide-up">
                <div className="auth-header">
                    <div className="auth-logo" style={{ display: 'flex', justifyContent: 'center' }}>
                        <Cpu size={48} className="text-gradient" />
                    </div>
                    <h1 className="text-gradient">Create Account</h1>
                    <p>Register as a partner or employee</p>
                </div>

                {error && (
                    <div className="auth-error fade-in">
                        <AlertCircle size={16} style={{ display: 'inline', marginRight: '6px' }} />
                        {error}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <div className="input-icon-wrapper">
                            <User className="input-icon" size={18} />
                            <input
                                type="text"
                                className="auth-input"
                                placeholder="John Doe"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <div className="input-icon-wrapper">
                            <Mail className="input-icon" size={18} />
                            <input
                                type="email"
                                className="auth-input"
                                placeholder="Ex. you@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <div className="input-icon-wrapper">
                            <Lock className="input-icon" size={18} />
                            <input
                                type="password"
                                className="auth-input"
                                placeholder="Choose a strong password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Portal Role</label>
                        <div className="input-icon-wrapper">
                            <Shield className="input-icon" size={18} />
                            <select
                                className="auth-select"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="user">Customer / Partner View</option>
                                <option value="admin">Internal Admin View</option>
                            </select>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '4px' }}>
                            Select Admin to view all functional modules.
                        </span>
                    </div>

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? 'Registering...' : 'Create Account'}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>Already have an account? <Link to="/login" className="auth-link">Login here</Link></p>
                </div>
            </div>
        </div>
    );
};
