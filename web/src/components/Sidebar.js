import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useEffect } from 'react';
import { Layout, Menu, Drawer, Button, Affix } from 'antd';
import { MenuOutlined, DashboardOutlined, BackwardOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
const { Sider } = Layout;
const menuItems = [
    {
        key: 'dashboard',
        icon: _jsx(DashboardOutlined, {}),
        label: 'Панель управления',
        path: '/dashboard',
    },
    // Добавляйте больше пунктов меню здесь
];
export const Sidebar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const navigate = useNavigate();
    const location = useLocation();
    // Отслеживаем изменение размера окна
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
            if (window.innerWidth >= 768) {
                setMobileOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    const handleMenuClick = (key) => {
        const item = menuItems.find((m) => m.key === key);
        if (item) {
            navigate(item.path);
            setMobileOpen(false);
        }
    };
    const selectedKey = menuItems.find((m) => m.path === location.pathname)?.key || 'dashboard';
    const menuContent = (_jsx(Menu, { mode: "inline", selectedKeys: [selectedKey], items: menuItems.map((item) => ({
            key: item.key,
            icon: item.icon,
            label: item.label,
            onClick: () => handleMenuClick(item.key),
        })), style: { border: 'none' } }));
    // Для мобильного устройства - drawer с кнопкой
    if (isMobile) {
        return (_jsxs(_Fragment, { children: [_jsx(Drawer, { title: "\u041C\u0435\u043D\u044E", placement: "left", onClose: () => setMobileOpen(false), open: mobileOpen, footer: _jsx(_Fragment, { children: _jsx(Button, { icon: _jsx(BackwardOutlined, {}), className: 'w-full', onClick: () => setMobileOpen(false), children: "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C" }) }), children: menuContent }), _jsx(Affix, { style: { position: 'fixed', bottom: 24, left: 24, zIndex: 999 }, children: _jsx(Button, { type: "primary", shape: "circle", size: "large", icon: _jsx(MenuOutlined, {}), onClick: () => setMobileOpen(true) }) })] }));
    }
    // Для десктопа - боковой сайдбар
    return (_jsx(Sider, { width: 250, style: {
            background: '#fff',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            overflowY: 'auto',
            borderRight: '1px solid #f0f0f0',
            zIndex: 999,
        }, children: menuContent }));
};
