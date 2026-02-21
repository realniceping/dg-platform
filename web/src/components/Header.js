import { jsx as _jsx } from "react/jsx-runtime";
import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout } from '../store/api/authApi';
import { useNavigate } from 'react-router-dom';
import { Button, Dropdown, Avatar } from 'antd';
import { LogoutOutlined, UserOutlined } from '@ant-design/icons';
export const Header = () => {
    const user = useAppSelector((state) => state.auth.user);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const handleLogout = async () => {
        setIsLoading(true);
        try {
            await dispatch(logout());
            navigate('/login');
        }
        catch {
            console.error('Logout failed');
        }
        finally {
            setIsLoading(false);
        }
    };
    const items = [
        {
            key: 'profile',
            label: user?.email || 'Профиль',
            icon: _jsx(UserOutlined, {}),
            disabled: true,
        },
        {
            type: 'divider',
        },
        {
            key: 'logout',
            label: 'Выход',
            icon: _jsx(LogoutOutlined, {}),
            onClick: handleLogout,
            danger: true,
        },
    ];
    return (_jsx("header", { className: "bg-white shadow-md border-b border-gray-200", style: {
            padding: '8px 16px',
            position: 'fixed',
            top: 0,
            right: 0,
            left: 0,
            zIndex: 100,
            height: 46,
        }, children: _jsx("div", { className: "flex items-center justify-end h-full", children: _jsx("div", { children: _jsx(Dropdown, { menu: { items }, placement: "bottomRight", children: _jsx(Button, { type: "text", shape: "circle", size: "middle", icon: _jsx(Avatar, { size: 28, icon: _jsx(UserOutlined, {}) }), loading: isLoading }) }) }) }) }));
};
