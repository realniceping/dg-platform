import { jsx as _jsx } from "react/jsx-runtime";
import React, { createContext, useState, useEffect } from 'react';
import http from '../api/axiosInstance';
export const AuthContext = createContext(undefined);
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    // Проверяем авторизацию при загрузке приложения
    useEffect(() => {
        checkAuth();
    }, []);
    const checkAuth = async () => {
        try {
            setIsLoading(true);
            const response = await http.get('/user');
            setUser(response.data.user || response.data);
        }
        catch {
            setUser(null);
        }
        finally {
            setIsLoading(false);
        }
    };
    const login = async (email, password) => {
        try {
            const response = await http.post('/login', {
                email,
                password,
            });
            if (response.data.user) {
                setUser(response.data.user);
            }
            else {
                setUser(response.data);
            }
        }
        catch (error) {
            setUser(null);
            throw error;
        }
    };
    const logout = async () => {
        try {
            await http.post('/logout');
            setUser(null);
        }
        catch (error) {
            setUser(null);
            throw error;
        }
    };
    const value = {
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        checkAuth,
    };
    return _jsx(AuthContext.Provider, { value: value, children: children });
};
