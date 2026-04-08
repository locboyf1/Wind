import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from '../bootstrap';

const AuthContext = createContext(null);

/**
 * AuthProvider bọc toàn bộ app.
 * Cung cấp state: user, token, loading
 * Cung cấp actions: login, register, logout
 */
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('auth_token'));
    const [loading, setLoading] = useState(true);

    // Khi mount: kiểm tra token có hợp lệ không
    useEffect(() => {
        if (token) {
            fetchUser();
        } else {
            setLoading(false);
        }
    }, []);

    const fetchUser = async () => {
        try {
            const res = await axios.get('/api/auth/me');
            setUser(res.data.user);
        } catch (err) {
            // Token hết hạn hoặc sai
            localStorage.removeItem('auth_token');
            localStorage.removeItem('auth_user');
            setToken(null);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        const res = await axios.post('/api/auth/login', { email, password });
        const { user: userData, token: newToken } = res.data;

        localStorage.setItem('auth_token', newToken);
        localStorage.setItem('auth_user', JSON.stringify(userData));
        setToken(newToken);
        setUser(userData);

        return res.data;
    };

    const register = async (data) => {
        const res = await axios.post('/api/auth/register', data);
        const { user: userData, token: newToken } = res.data;

        localStorage.setItem('auth_token', newToken);
        localStorage.setItem('auth_user', JSON.stringify(userData));
        setToken(newToken);
        setUser(userData);

        return res.data;
    };

    const logout = async () => {
        try {
            await axios.post('/api/auth/logout');
        } catch (err) {
            // Ignore - có thể token đã hết hạn
        }
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        setToken(null);
        setUser(null);
    };

    const value = {
        user,
        token,
        loading,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

/**
 * Custom hook để dùng auth context.
 * Ví dụ: const { user, login, logout } = useAuth();
 */
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth phải được dùng bên trong <AuthProvider>');
    }
    return context;
}
