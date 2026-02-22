import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useStats } from '../context/StatsContext';
import { LayoutDashboard, UploadCloud, LogOut, Activity } from 'lucide-react';

export default function Navbar() {
    const { logout, user } = useAuth();
    const { totalAttempts } = useStats();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <nav className="glass-panel navbar">
            <div className="nav-brand">
                <div style={{
                    width: '32px',
                    height: '32px',
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    color: 'white'
                }}>
                    IL
                </div>
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>InvoiceLoader</span>
            </div>

            <div className="nav-links">
                <NavLink to="/" icon={<LayoutDashboard size={18} />} label="Dashboard" active={location.pathname === '/'} />
                <NavLink id="navUploadInvoice" to="/upload" icon={<UploadCloud size={18} />} label="Upload Invoice" active={location.pathname === '/upload'} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                    padding: '6px 12px',
                    background: 'rgba(99, 102, 241, 0.1)',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    color: 'var(--accent-primary)',
                    border: '1px solid rgba(99, 102, 241, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: '500',
                    whiteSpace: 'nowrap'
                }}>
                    <Activity size={14} />
                    Total Uploads: {totalAttempts}
                </div>

                <button className="btn btn-ghost" onClick={handleLogout} style={{ color: '#ef4444' }}>
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
            </div>
        </nav>
    );
}

function NavLink({ to, icon, label, active, id }) {
    return (
        <Link to={to} className={`nav-link ${active ? 'active' : ''}`} id={id}>
            {icon}
            <span>{label}</span>
        </Link>
    );
}
