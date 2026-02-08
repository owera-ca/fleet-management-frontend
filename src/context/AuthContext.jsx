import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            // Typically we would validate the token or fetch user profile here
            // For now, we'll assume if token exists, user is logged in (or let API 401 handle it)
            // If there was a /me endpoint we would call it here.
            setUser({ name: 'Admin User', role: 'admin' }); // Placeholder until we have user details
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            // The requirement says: The login is at /api/login and returns access_token
            const response = await api.post('login', { email, password });
            const { access_token } = response.data;
            localStorage.setItem('token', access_token);

            // Mocking Role based on email for demonstration/testing
            let role = 'driver'; // Default
            if (email.includes('admin')) role = 'admin';
            else if (email.includes('payroll')) role = 'payroll';
            else if (email.includes('shop')) role = 'shop';
            else if (email.includes('dispatch')) role = 'dispatch';
            else if (email.includes('finance')) role = 'finance';
            else if (email.includes('customs')) role = 'customs';
            else if (email.includes('shipper')) role = 'shipper';
            else if (email.includes('carrier')) role = 'carrier';

            setUser({ name: email, role: role });
            return true;
        } catch (error) {
            console.error('Login failed', error);
            throw error;
        }
    };

    const register = async (userData) => {
        try {
            await api.post('register', userData);
            return true;
        } catch (error) {
            console.error("Registration failed", error);
            throw error;
        }
    }

    const forgotPassword = async (email) => {
        try {
            await api.post('forgot-password', { email });
            return true;
        } catch (error) {
            console.error("Forgot password failed", error);
            throw error;
        }
    }

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        window.location.href = '/auth/login';
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, register, forgotPassword, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
