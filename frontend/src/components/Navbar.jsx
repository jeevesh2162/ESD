import { Link } from 'react-router-dom';
import { authAPI } from '../services/api';

function Navbar({ user }) {
    const handleLogout = async () => {
        await authAPI.logout();
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="navbar-brand">
                        Academic ERP
                    </Link>
                    <div className="navbar-nav">
                        {user && (
                            <>
                                <span style={{ color: 'white' }}>{user.name || user.email}</span>
                                <Link to="/admin" className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                                    Admin
                                </Link>
                                <button onClick={handleLogout} className="btn btn-sm" style={{ background: 'white', color: 'var(--primary)' }}>
                                    Logout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
