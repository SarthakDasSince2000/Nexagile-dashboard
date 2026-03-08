import React, { useState } from 'react';
import { Map, Clock, CheckCircle, Search, Calendar, FileText, Database, Shield, BookOpen, ChevronRight, Activity, Paperclip, BarChart2, Edit, Trash2, ShoppingCart, Plus } from 'lucide-react';
import { useCrud } from '../../context/CrudContext';
import { SearchFilter } from '../../components/common/SearchFilter';
export const ProgramTracking = () => {
    const [activeTab, setActiveTab] = useState('portfolio');
    const { openModal, addToCart } = useCrud();
    const [searchQuery, setSearchQuery] = useState('');

    const [programs, setPrograms] = useState([
        { id: 'PRJ-1024', name: 'Alpha Chassis Assembly', phase: 'NPI', status: 'On Track', health: 'success', manager: 'Sarah Jenkins', progress: 85 },
        { id: 'PRJ-1031', name: 'Motor Controller V2', phase: 'Proto', status: 'Delayed', health: 'warning', manager: 'Mark Rivera', progress: 40 },
        { id: 'PRJ-1045', name: 'Heat Sink Overhaul', phase: 'R&D', status: 'Review', health: 'success', manager: 'Anna Lin', progress: 95 },
        { id: 'PRJ-1050', name: 'Battery Housing', phase: 'Production', status: 'Critical', health: 'error', manager: 'David Kim', progress: 10 },
    ]);

    const [milestones, setMilestones] = useState([
        { id: '1', name: 'Concept Design Approval', date: '2025-01-15', status: 'Completed', type: 'Gate' },
        { id: '2', name: 'Prototype Build', date: '2025-03-10', status: 'In Progress', type: 'Milestone' },
        { id: '3', name: 'Design Qualification', date: '2025-05-20', status: 'Pending', type: 'Gate' },
        { id: '4', name: 'NPI Launch', date: '2025-08-01', status: 'Pending', type: 'Milestone' },
    ]);

    const [artifacts, setArtifacts] = useState([
        { id: 'BOM-402', type: 'BOM', name: 'Chassis Assy Rev B', date: '2025-02-12', status: 'Approved' },
        { id: 'ECO-991', type: 'ECO Log', name: 'Thermal Pad Update', date: '2025-02-15', status: 'Under Review' },
        { id: 'DWG-110', type: 'Drawing', name: 'Housing Spec 2D', date: '2025-01-20', status: 'Approved' },
    ]);

    const [selectedArtifacts, setSelectedArtifacts] = useState([]);
    const [evidences, setEvidences] = useState([
        { id: 'EVD-901', name: 'Thermal Test Run #1.pdf', date: '2025-02-14' },
        { id: 'EVD-902', name: 'Vibration Analysis Data.xlsx', date: '2025-02-18' }
    ]);
    const [isVaultOpen, setIsVaultOpen] = useState(false);

    const handleArtifactSelect = (id) => {
        setSelectedArtifacts(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
    };

    const tabs = [
        { id: 'portfolio', label: 'Portfolio View' },
        { id: 'milestones', label: 'Planned vs Actual / Gates' },
        { id: 'workorders', label: 'Work-order Drill-down' },
        { id: 'artifacts', label: 'Engineering Artifacts' },
        { id: 'evidence', label: 'Evidence Repository' },
    ];

    return (
        <div className="dashboard-container fade-in">
            <header className="page-header">
                <div>
                    <h1 className="page-title text-gradient">Program & Project Tracking</h1>
                    <p className="page-subtitle">R&D &rarr; NPI &rarr; Production</p>
                </div>
            </header>

            <div className="tabs-container glass-panel" style={{ marginBottom: '1.5rem', padding: '0.5rem', display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            padding: '0.75rem 1.5rem',
                            border: 'none',
                            borderRadius: 'var(--radius-md)',
                            background: activeTab === tab.id ? 'var(--primary-glow)' : 'transparent',
                            color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                            cursor: 'pointer',
                            fontWeight: activeTab === tab.id ? '600' : '400',
                            transition: 'all 0.3s ease',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {activeTab === 'portfolio' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h3>Active Portfolios</h3>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <SearchFilter
                                placeholder="Filter programs..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{ width: '250px' }}
                            />
                            <button className="btn-primary" onClick={() => {
                                const newProg = { id: `PRJ-10${Math.floor(Math.random() * 90) + 10}`, name: '', phase: 'Draft', status: 'Pending', health: 'warning', manager: '', progress: 0 };
                                openModal('insert', 'Program', newProg, (formData) => {
                                    setPrograms([{ ...newProg, ...formData }, ...programs]);
                                });
                            }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}>
                                <Plus size={16} /> Add Program
                            </button>
                        </div>
                    </div>
                    <div className="card-body" style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                    <th style={{ padding: '1rem' }}>ID</th>
                                    <th style={{ padding: '1rem' }}>Project Name</th>
                                    <th style={{ padding: '1rem' }}>Phase</th>
                                    <th style={{ padding: '1rem' }}>Progress</th>
                                    <th style={{ padding: '1rem' }}>Manager</th>
                                    <th style={{ padding: '1rem' }}>Status</th>
                                    <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {programs.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.toLowerCase())).map((prog, idx) => (
                                    <tr key={prog.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>{prog.id}</td>
                                        <td style={{ padding: '1rem' }}>{prog.name}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{ background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem' }}>
                                                {prog.phase}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ width: '100px', height: '8px', background: 'var(--bg-secondary)', borderRadius: '4px', overflow: 'hidden' }}>
                                                <div style={{ width: `${prog.progress}%`, height: '100%', background: prog.health === 'success' ? 'var(--accent-success)' : prog.health === 'warning' ? 'var(--accent-warning)' : 'var(--accent-danger)' }} />
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem' }}>{prog.manager}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <div className={`status-indicator ${prog.health}`} style={{ marginTop: 0 }}></div>
                                                <span>{prog.status}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                                <button onClick={() => addToCart({ name: prog.name, source: 'Program Tracking' })} title="Add to Operations Cart" style={{ color: 'var(--text-tertiary)' }}><ShoppingCart size={16} /></button>
                                                <button onClick={() => openModal('update', 'Program', prog, (formData) => {
                                                    setPrograms(programs.map(p => p.id === prog.id ? { ...p, ...formData } : p));
                                                })} title="Edit Configuration" style={{ color: 'var(--accent-info)' }}><Edit size={16} /></button>
                                                <button onClick={() => {
                                                    openModal('delete', 'Program', prog, () => {
                                                        setPrograms(programs.filter(p => p.id !== prog.id));
                                                    });
                                                }} title="Delete Configuration" style={{ color: 'var(--accent-danger)' }}><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {programs.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                                    <tr>
                                        <td colSpan="7" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No programs found matching "{searchQuery}"</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'milestones' && (
                <div className="dashboard-content" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="chart-card glass-panel slide-up">
                        <div className="card-header">
                            <h3>R&D/NPI Stage Gates & Milestones</h3>
                            <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }} onClick={() => {
                                const newMilestone = { id: Date.now().toString(), name: '', date: new Date().toISOString().split('T')[0], status: 'Pending', type: 'Milestone' };
                                openModal('insert', 'Milestone', newMilestone, (formData) => {
                                    setMilestones([{ ...newMilestone, ...formData }, ...milestones]);
                                });
                            }}>Add Milestone</button>
                        </div>
                        <div className="card-body">
                            <div className="timeline" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                                {milestones.map((m) => (
                                    <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: m.status === 'Completed' ? 'rgba(16,185,129,0.2)' : m.status === 'In Progress' ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                            {m.status === 'Completed' ? <CheckCircle size={20} color="var(--accent-success)" /> : m.status === 'In Progress' ? <Activity size={20} color="var(--accent-info)" /> : <Clock size={20} color="var(--text-tertiary)" />}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <h4 style={{ margin: 0 }}>{m.name}</h4>
                                            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Due: {m.date} • Type: {m.type}</p>
                                        </div>
                                        <span style={{ fontSize: '0.9rem', color: m.status === 'Completed' ? 'var(--accent-success)' : m.status === 'In Progress' ? 'var(--accent-info)' : 'var(--text-tertiary)', marginRight: '1rem' }}>{m.status}</span>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button onClick={() => openModal('update', 'Milestone', m, (formData) => {
                                                setMilestones(milestones.map(item => item.id === m.id ? { ...item, ...formData } : item));
                                            })} title="Edit Milestone" style={{ color: 'var(--accent-info)', background: 'none', border: 'none', cursor: 'pointer' }}><Edit size={16} /></button>
                                            <button onClick={() => {
                                                openModal('delete', 'Milestone', m, () => {
                                                    setMilestones(milestones.filter(item => item.id !== m.id));
                                                });
                                            }} title="Delete Milestone" style={{ color: 'var(--accent-danger)', background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 size={16} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'workorders' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header">
                        <h3>Work-order Drill-down</h3>
                    </div>
                    <div className="card-body" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1rem' }}>
                        {[1, 2, 3].map((wo) => (
                            <div key={wo} style={{ flex: '1 1 30%', background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--accent-info)' }}>
                                <h4>WO-400{wo}82</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Operation: Surface Mount (SMT)</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                                    <span>Throughput</span>
                                    <span>240 units/hr</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                                    <span>Cycle Time</span>
                                    <span>15s</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--accent-warning)' }}>
                                    <span>Bottleneck</span>
                                    <span>Oven Cooling</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'artifacts' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header">
                        <h3>Engineering Artifacts</h3>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }} onClick={() => {
                                if (selectedArtifacts.length !== 2) {
                                    alert("Please select exactly 2 artifacts using the checkboxes below to compare their revision history.");
                                } else {
                                    const art1 = artifacts.find(a => a.id === selectedArtifacts[0])?.name;
                                    const art2 = artifacts.find(a => a.id === selectedArtifacts[1])?.name;
                                    alert(`Comparing revisions:\n\n1) ${art1}\n2) ${art2}\n\nSystem Report:\nNo critical dimension differences found. Minor metadata changes only.`);
                                }
                            }}>Compare Revisions (Active)</button>
                            <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }} onClick={() => document.getElementById('artifact-upload').click()}>Upload</button>
                            <input type="file" id="artifact-upload" style={{ display: 'none' }} onChange={(e) => {
                                if (e.target.files.length > 0) {
                                    const file = e.target.files[0];
                                    const newArtifact = { id: `DOC-${Math.floor(Math.random() * 900) + 100}`, type: 'Document', name: file.name, date: new Date().toISOString().split('T')[0], status: 'Pending Review' };
                                    setArtifacts(prev => [newArtifact, ...prev]);
                                    e.target.value = null;
                                }
                            }} />
                        </div>
                    </div>
                    <div className="card-body">
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginTop: '1rem' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                    <th style={{ padding: '1rem', width: '40px' }}></th>
                                    <th style={{ padding: '1rem' }}>Artifact ID</th>
                                    <th style={{ padding: '1rem' }}>Type</th>
                                    <th style={{ padding: '1rem' }}>Name</th>
                                    <th style={{ padding: '1rem' }}>Date modified</th>
                                    <th style={{ padding: '1rem' }}>Status</th>
                                    <th style={{ padding: '1rem' }}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {artifacts.map((art) => (
                                    <tr key={art.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                        <td style={{ padding: '1rem' }}>
                                            <input
                                                type="checkbox"
                                                checked={selectedArtifacts.includes(art.id)}
                                                onChange={() => handleArtifactSelect(art.id)}
                                                style={{ cursor: 'pointer', accentColor: 'var(--accent-primary)' }}
                                            />
                                        </td>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>{art.id}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <FileText size={16} color="var(--text-tertiary)" /> {art.type}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>{art.name}</td>
                                        <td style={{ padding: '1rem' }}>{art.date}</td>
                                        <td style={{ padding: '1rem' }}>
                                            {art.status}
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <button style={{ background: 'none', border: 'none', color: 'var(--accent-info)', cursor: 'pointer' }} onClick={(e) => { window.handleAction(e.currentTarget.innerText); }}>View</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'evidence' && (
                <div className="chart-card glass-panel slide-up">
                    <div className="card-header">
                        <h3>Evidence Repository</h3>
                    </div>
                    <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{ flex: 1, padding: '2rem', textAlign: 'center', border: '1px dashed var(--border-glass)', borderRadius: 'var(--radius-md)' }}>
                                <BookOpen size={48} color="var(--text-tertiary)" style={{ margin: '0 auto 1rem' }} />
                                <h4>Test Plans / Results</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Upload FAI/PPAP readiness artifacts</p>
                                <button className="btn-secondary" style={{ marginTop: '1rem' }} onClick={() => document.getElementById('evidence-upload').click()}>Browse Files</button>
                                <input type="file" id="evidence-upload" style={{ display: 'none' }} onChange={(e) => {
                                    if (e.target.files.length > 0) {
                                        const file = e.target.files[0];
                                        const newEv = { id: `EVD-${Math.floor(Math.random() * 900) + 100}`, name: file.name, date: new Date().toISOString().split('T')[0] };
                                        setEvidences(prev => [newEv, ...prev]);
                                        alert(`Successfully uploaded test evidence: ${file.name}`);
                                        e.target.value = null;
                                        setIsVaultOpen(true);
                                    }
                                }} />
                            </div>
                            <div style={{ flex: 1, padding: '2rem', textAlign: 'center', border: '1px dashed var(--border-glass)', borderRadius: 'var(--radius-md)' }}>
                                <Shield size={48} color="var(--text-tertiary)" style={{ margin: '0 auto 1rem' }} />
                                <h4>Sign-off Records</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>View and approve final completion records</p>
                                <button className="btn-secondary" style={{ marginTop: '1rem' }} onClick={() => setIsVaultOpen(!isVaultOpen)}>
                                    {isVaultOpen ? 'Close Vault' : 'View Vault'}
                                </button>
                            </div>
                        </div>

                        {isVaultOpen && (
                            <div className="slide-up" style={{ marginTop: '1rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1.5rem' }}>
                                <h4>Vault Records Overview</h4>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginTop: '1rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                                    <thead style={{ background: 'rgba(255,255,255,0.02)' }}>
                                        <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                                            <th style={{ padding: '1rem' }}>Record ID</th>
                                            <th style={{ padding: '1rem' }}>File Name</th>
                                            <th style={{ padding: '1rem' }}>Upload Date</th>
                                            <th style={{ padding: '1rem', textAlign: 'right' }}>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {evidences.map(ev => (
                                            <tr key={ev.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                                <td style={{ padding: '1rem', fontWeight: 'bold' }}>{ev.id}</td>
                                                <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FileText size={16} color="var(--accent-info)" /> {ev.name}</td>
                                                <td style={{ padding: '1rem' }}>{ev.date}</td>
                                                <td style={{ padding: '1rem', textAlign: 'right' }}>
                                                    <button style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', cursor: 'pointer', fontWeight: '600' }} onClick={() => alert(`Starting download for ${ev.name}`)}>Download</button>
                                                </td>
                                            </tr>
                                        ))}
                                        {evidences.length === 0 && (
                                            <tr>
                                                <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No evidence uploaded yet.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
