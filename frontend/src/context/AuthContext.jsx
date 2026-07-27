import React, { createContext, useState, useEffect } from 'react';
import api from '../api/axiosConfig';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for user info on initial load
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (usernameOrEmail, password) => {
        try {
            const response = await api.post('/api/auth/login', { usernameOrEmail, password });
            if (response.data.success) {
                const data = response.data.data;
                const userInfo = {
                    userId: data.userId,
                    username: data.username,
                    email: data.email,
                    roles: data.roles
                };
                localStorage.setItem('accessToken', data.accessToken);
                localStorage.setItem('refreshToken', data.refreshToken);
                localStorage.setItem('user', JSON.stringify(userInfo));
                setUser(userInfo);
                return { success: true };
            }
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Login failed' };
        }
    };

    const register = async (userData) => {
        try {
            const response = await api.post('/api/auth/register', userData);
            if (response.data.success) {
                const data = response.data.data;
                const userInfo = {
                    userId: data.userId,
                    username: data.username,
                    email: data.email,
                    roles: data.roles
                };
                localStorage.setItem('accessToken', data.accessToken);
                localStorage.setItem('refreshToken', data.refreshToken);
                localStorage.setItem('user', JSON.stringify(userInfo));
                setUser(userInfo);
                return { success: true };
            }
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Registration failed' };
        }
    };

    const logout = async () => {
        try {
            // Optional: Call the backend logout endpoint to blacklist the token
            await api.post('/api/auth/logout');
        } catch (error) {
            console.error("Error during backend logout", error);
        } finally {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            localStorage.removeItem('user');
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
