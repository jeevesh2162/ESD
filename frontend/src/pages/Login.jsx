import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import Alert from '../components/Alert';

function Login() {
    const [alert, setAlert] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleMockLogin = async () => {
        setLoading(true);
        try {
            await authAPI.mockLogin();
            navigate('/');
        } catch (error) {
            setAlert({ type: 'error', message: 'Mock login failed. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        window.location.href = '/oauth2/authorization/google';
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '1rem'
        }}>
            <div className="card" style={{
                maxWidth: '450px',
                width: '100%',
                textAlign: 'center',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)'
            }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '0.5rem'
                    }}>
                        Academic ERP
                    </h1>
                    <p className="text-muted">Sign in to access course selection</p>
                </div>

                {alert && (
                    <Alert
                        type={alert.type}
                        message={alert.message}
                        onClose={() => setAlert(null)}
                    />
                )}

                <button
                    onClick={handleGoogleLogin}
                    className="btn btn-outline w-full mb-3"
                    style={{
                        borderColor: '#db4437',
                        color: '#db4437'
                    }}
                >
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
                        <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4" />
                        <path d="M9.003 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.96v2.332C2.44 15.983 5.485 18 9.003 18z" fill="#34A853" />
                        <path d="M3.964 10.712c-.18-.54-.282-1.117-.282-1.71 0-.593.102-1.17.282-1.71V4.96H.957C.347 6.175 0 7.55 0 9.002c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05" />
                        <path d="M9.003 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.464.891 11.426 0 9.003 0 5.485 0 2.44 2.017.96 4.958L3.967 7.29c.708-2.127 2.692-3.71 5.036-3.71z" fill="#EA4335" />
                    </svg>
                    Sign in with Google
                </button>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    margin: '1.5rem 0',
                    gap: '1rem'
                }}>
                    <hr style={{ flex: 1, border: 'none', borderTop: '1px solid var(--gray-300)' }} />
                    <span className="text-muted" style={{ fontSize: '0.875rem' }}>OR</span>
                    <hr style={{ flex: 1, border: 'none', borderTop: '1px solid var(--gray-300)' }} />
                </div>

                <button
                    onClick={handleMockLogin}
                    className="btn btn-secondary w-full"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div>
                            Logging in...
                        </>
                    ) : (
                        <>
                            🔧 Dev Login (Mock)
                        </>
                    )}
                </button>

                <p className="text-muted mt-3" style={{ fontSize: '0.75rem' }}>
                    Use mock login for development and testing purposes
                </p>
            </div>
        </div>
    );
}

export default Login;
