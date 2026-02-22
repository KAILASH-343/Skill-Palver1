import { Activity, FileText, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStats } from '../context/StatsContext';

export default function Dashboard() {
    const { user } = useAuth();
    const { totalAttempts, successfulUploads, failedUploads, avgResponseTime } = useStats();

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '20px' }}>
            <header style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div>
                        <h1 id="dashboardTitle" style={{ margin: 0, fontSize: '1.8rem' }}>Performance Testing Dashboard</h1>
                        <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
                            Welcome back, {user?.username}
                        </p>
                    </div>
                    <div className="glass-panel" style={{
                        padding: '8px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '0.9rem'
                    }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80' }}></div>
                        Simulating Concurrent Users
                    </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '800px', lineHeight: '1.5' }}>
                    This dashboard represents load testing metrics of the invoice upload module under simulated concurrent users.
                </p>
            </header>

            {/* Stats Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '20px',
                marginBottom: '2rem'
            }}>
                <StatCard
                    icon={<FileText />}
                    title="Total Upload Attempts"
                    value={totalAttempts.toLocaleString()}
                    change="+120/min"
                />
                <StatCard
                    icon={<CheckCircle />}
                    title="Successful Uploads"
                    value={successfulUploads.toLocaleString()}
                    change={totalAttempts > 0 ? `${((successfulUploads / totalAttempts) * 100).toFixed(1)}%` : '0%'}
                    color="#22c55e"
                />
                <StatCard
                    icon={<AlertCircle />}
                    title="Failed Uploads"
                    value={failedUploads.toLocaleString()}
                    change={totalAttempts > 0 ? `${((failedUploads / totalAttempts) * 100).toFixed(1)}%` : '0%'}
                    color="#ef4444"
                />
                <StatCard
                    icon={<Clock />}
                    title="Avg. Response Time"
                    value={`${avgResponseTime}s`}
                    change="Target < 2s"
                    color="#a855f7"
                />
            </div>

            {/* Recent Activity & Charts Placeholder */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                <div className="glass-panel" style={{ padding: '20px' }}>
                    <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Activity size={18} /> Live Load Test Feed
                    </h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {[1, 2, 3, 4].map((i) => (
                            <li key={i} style={{
                                padding: '12px 0',
                                borderBottom: i < 4 ? '1px solid var(--glass-border)' : 'none',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                fontSize: '0.9rem'
                            }}>
                                <div>
                                    <div style={{ color: 'var(--text-primary)' }}>Batch #{2024 - i} Processed</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{i * 15}ms ago</div>
                                </div>
                                <span style={{
                                    padding: '4px 8px',
                                    background: 'rgba(99, 102, 241, 0.1)',
                                    color: '#818cf8',
                                    borderRadius: '4px',
                                    fontSize: '0.8rem'
                                }}>Synced</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
                    <Activity size={48} style={{ color: 'var(--text-secondary)', opacity: 0.5, marginBottom: '1rem' }} />
                    <p style={{ color: 'var(--text-secondary)' }}>Latency Distribution Chart</p>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon, title, value, change, color = 'var(--accent-primary)' }) {
    return (
        <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                <div style={{
                    padding: '10px',
                    background: `rgba(255, 255, 255, 0.05)`,
                    borderRadius: '12px',
                    color: color
                }}>
                    {icon}
                </div>
                <span style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    border: '1px solid var(--glass-border)'
                }}>
                    {change}
                </span>
            </div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>{title}</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{value}</div>
        </div>
    );
}
