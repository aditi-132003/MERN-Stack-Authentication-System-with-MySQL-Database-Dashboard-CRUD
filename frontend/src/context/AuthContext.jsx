import { createContext, useState, useEffect } from 'react';
import api from '../api/axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            const token = localStorage.getItem('token');
            const storedUser = localStorage.getItem('user');
            
            if (token && storedUser) {
                setUser(JSON.parse(storedUser));
                // Optional: Verify token with backend
                try {
                    const { data } = await api.get('/auth/me');
                    setUser(data);
                    localStorage.setItem('user', JSON.stringify(data));
                } catch (error) {
                    console.error("Token invalid or expired");
                    logout();
                }
            }
            setLoading(false);
        };

        loadUser();

        // Listen for global auth errors
        window.addEventListener('auth-error', logout);
        return () => window.removeEventListener('auth-error', logout);
    }, []);

    const login = async (email, password) => {
        const { data } = await api.post('/auth/login', { email, password });
        localStorage.setItem('token', data.token);
        // Exclude token from stored user object
        const userData = { id: data._id, name: data.name, email: data.email, phone: data.phone };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    const register = async (name, email, phone, password) => {
        const { data } = await api.post('/auth/register', { name, email, phone, password });
        localStorage.setItem('token', data.token);
        const userData = { id: data._id, name: data.name, email: data.email, phone: data.phone };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
