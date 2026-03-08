import React, { useState, useEffect } from 'react';
import { User, Bell, Lock, Globe, Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Settings = () => {
    const { user, updateUser } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');

    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (user) {
            setName(user.name);
            setEmail(user.email);
        }
    }, [user]);

    const handleSaveProfile = () => {
        setIsSaving(true);
        setTimeout(() => {
            updateUser({ name, email });
            setIsSaving(false);
            alert("Profile updated successfully!");
        }, 500);
    };

    return (
        <div className="dashboard-container fade-in">
            <header className="page-header">
                <div>
                    <h1 className="page-title text-gradient">Account Settings</h1>
                    <p className="page-subtitle">Manage your profile, preferences, and notifications</p>
                </div>
            </header>

            <div className="dashboard-content" style={{ gridTemplateColumns: 'minmax(250px, 1fr) 3fr' }}>
                <div className="glass-panel" style={{ height: 'fit-content', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <button
                        onClick={() => setActiveTab('profile')}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', background: activeTab === 'profile' ? 'rgba(59, 130, 246, 0.1)' : 'transparent', color: activeTab === 'profile' ? 'var(--text-primary)' : 'var(--text-secondary)', textAlign: 'left', fontWeight: activeTab === 'profile' ? '600' : '400', cursor: 'pointer', border: 'none', transition: 'all 0.3s ease' }}
                    >
                        <User size={18} /> Profile Information
                    </button>
                    <button
                        onClick={() => setActiveTab('notifications')}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', background: activeTab === 'notifications' ? 'rgba(59, 130, 246, 0.1)' : 'transparent', color: activeTab === 'notifications' ? 'var(--text-primary)' : 'var(--text-secondary)', textAlign: 'left', fontWeight: activeTab === 'notifications' ? '600' : '400', cursor: 'pointer', border: 'none', transition: 'all 0.3s ease' }}
                    >
                        <Bell size={18} /> Notifications
                    </button>
                    <button
                        onClick={() => setActiveTab('security')}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', background: activeTab === 'security' ? 'rgba(59, 130, 246, 0.1)' : 'transparent', color: activeTab === 'security' ? 'var(--text-primary)' : 'var(--text-secondary)', textAlign: 'left', fontWeight: activeTab === 'security' ? '600' : '400', cursor: 'pointer', border: 'none', transition: 'all 0.3s ease' }}
                    >
                        <Lock size={18} /> Security
                    </button>
                    <button
                        onClick={() => setActiveTab('preferences')}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', background: activeTab === 'preferences' ? 'rgba(59, 130, 246, 0.1)' : 'transparent', color: activeTab === 'preferences' ? 'var(--text-primary)' : 'var(--text-secondary)', textAlign: 'left', fontWeight: activeTab === 'preferences' ? '600' : '400', cursor: 'pointer', border: 'none', transition: 'all 0.3s ease' }}
                    >
                        <Globe size={18} /> Preferences
                    </button>
                </div>

                <div className="glass-panel" style={{ padding: '2rem' }}>
                    {activeTab === 'profile' && (
                        <div className="fade-in">
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>Profile Information</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Full Name</label>
                                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Email Address</label>
                                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Role</label>
                                    <input type="text" value={user?.role || 'user'} disabled style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.02)', color: 'var(--text-tertiary)', textTransform: 'capitalize' }} />
                                </div>
                                <button className="btn-primary" onClick={handleSaveProfile} disabled={isSaving} style={{ width: 'fit-content', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', opacity: isSaving ? 0.7 : 1 }}>
                                    <Save size={16} />
                                    {isSaving ? "Saving..." : "Save Changes"}
                                </button>
                            </div>
                        </div>
                    )}
                    {activeTab === 'notifications' && (
                        <div className="fade-in">
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>Notification Preferences</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                    <div>
                                        <h4 style={{ margin: '0 0 0.25rem 0' }}>Email Alerts</h4>
                                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Receive daily summary emails.</p>
                                    </div>
                                    <input type="checkbox" defaultChecked style={{ width: '1.25rem', height: '1.25rem', cursor: 'pointer' }} />
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                    <div>
                                        <h4 style={{ margin: '0 0 0.25rem 0' }}>System Notifications</h4>
                                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>In-app alerts for critical events.</p>
                                    </div>
                                    <input type="checkbox" defaultChecked style={{ width: '1.25rem', height: '1.25rem', cursor: 'pointer' }} />
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                    <div>
                                        <h4 style={{ margin: '0 0 0.25rem 0' }}>Weekly Reports</h4>
                                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Automated PDF exports of your dashboard.</p>
                                    </div>
                                    <input type="checkbox" style={{ width: '1.25rem', height: '1.25rem', cursor: 'pointer' }} />
                                </div>
                                <button className="btn-primary" style={{ width: 'fit-content', marginTop: '1rem' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>Update Preferences</button>
                            </div>
                        </div>
                    )}
                    {activeTab === 'security' && (
                        <div className="fade-in">
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>Security Settings</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Current Password</label>
                                        <input type="password" placeholder="••••••••" autoComplete="new-password" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)' }} />
                                    </div>
                                    <div></div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>New Password</label>
                                        <input type="password" placeholder="New Password" autoComplete="new-password" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Confirm New Password</label>
                                        <input type="password" placeholder="Confirm Password" autoComplete="new-password" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)' }} />
                                    </div>
                                </div>

                                <button className="btn-primary" style={{ width: 'fit-content', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={(e) => { window.handleAction('Reset Password'); }}>
                                    <Lock size={16} /> Update Password
                                </button>

                                <div style={{ borderTop: '1px dashed var(--border-glass)', marginTop: '1rem', paddingTop: '1.5rem' }}>
                                    <h4 style={{ margin: '0 0 1rem 0' }}>Multi-Factor Authentication (MFA)</h4>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                        <div>
                                            <p style={{ margin: 0, fontSize: '0.9rem' }}>Require an authenticator app code when logging in.</p>
                                        </div>
                                        <button className="btn-secondary" onClick={(e) => { window.handleAction('Enable MFA'); }}>Enable MFA</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    {activeTab === 'preferences' && (
                        <div className="fade-in">
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>Application Preferences</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Theme Preference</label>
                                        <select style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', outline: 'none' }}>
                                            <option>System Default (Dark)</option>
                                            <option>Dark Mode (Midnight)</option>
                                            <option>High Contrast Dark</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Timezone</label>
                                        <select style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', outline: 'none' }}>
                                            <option>US/Pacific (UTC-08:00)</option>
                                            <option>US/Eastern (UTC-05:00)</option>
                                            <option>Europe/London (UTC+00:00)</option>
                                            <option>Asia/Tokyo (UTC+09:00)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Language</label>
                                        <select style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', outline: 'none' }}>
                                            <option>English (US)</option>
                                            <option>Spanish</option>
                                            <option>Mandarin</option>
                                            <option>German</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Default Landing Page</label>
                                        <select style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', outline: 'none' }}>
                                            <option>Executive Dashboard</option>
                                            <option>Program Tracking</option>
                                            <option>Quality Management</option>
                                        </select>
                                    </div>
                                </div>
                                <button className="btn-primary" style={{ width: 'fit-content', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={(e) => { window.handleAction('Save Preferences'); }}>
                                    <Save size={16} /> Save Preferences
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
