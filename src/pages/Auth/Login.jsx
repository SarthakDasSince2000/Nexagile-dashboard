import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, AlertCircle, Cpu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import '../../styles/Auth.css';

export const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Small artificial delay for effect
            await new Promise(resolve => setTimeout(resolve, 800));
            const response = login(email, password);
            if (response.success) {
                navigate('/');
            } else {
                setError(response.message);
            }
        } catch (err) {
            setError('An unexpected error occurred.');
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
                    <h1 className="text-gradient">Welcome Back</h1>
                    <p>Login to the FactoryIQ Excellence Portal</p>
                </div>

                {error && (
                    <div className="auth-error fade-in">
                        <AlertCircle size={16} style={{ display: 'inline', marginRight: '6px' }} />
                        {error}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email Address</label>
                        <div className="input-icon-wrapper">
                            <Mail className="input-icon" size={18} />
                            <input
                                type="email"
                                className="auth-input"
                                placeholder="Ex. admin@nexagile.com"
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
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? 'Authenticating...' : 'Secure Login'}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>Don't have an account? <Link to="/register" className="auth-link">Create one</Link></p>
                    <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(59, 130, 246, 0.05)', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                        <strong>Demo Accounts:</strong><br />
                        Admin: admin@admin.com <br />
                        User: user@user.com <br />
                        (Any password works for defaults, or register below)
                    </div>
                </div>
            </div>
        </div>
    );
};
