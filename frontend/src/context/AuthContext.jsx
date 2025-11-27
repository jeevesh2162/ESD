import { createContext, useContext, useState, useEffect } from 'react';
import { courseAPI, authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkUser();
    }, []);

    const checkUser = async () => {
        try {
            const response = await courseAPI.getCurrentUser();
            setUser(response.data);
        } catch (error) {
            console.log('Not authenticated');
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async () => {
        // For this demo, we rely on the backend redirecting to Google
        // After successful login, the user will be redirected back to the app
        // and checkUser will pick up the session
        window.location.href = 'http://localhost:8080/oauth2/authorization/google';
    };

    const logout = async () => {
        await authAPI.logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
