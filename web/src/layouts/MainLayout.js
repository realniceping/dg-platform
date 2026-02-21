import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useEffect } from 'react';
import { Layout } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';
// import { Footer } from '../components/Footer';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { checkAuth, fetchUserOrganizations } from '../store/api/authApi';
import { setIsMobile } from '../store/slices/systemSlice';
const { Content } = Layout;
export const MainLayout = () => {
    const user = useAppSelector((state) => state.auth.user);
    const isLoading = useAppSelector((state) => state.auth.isLoading);
    const isMobile = useAppSelector((state) => state.system.isMobile);
    const organizations = useAppSelector((state) => state.organization.items);
    const organizationLoading = useAppSelector((state) => state.organization.isLoading);
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const location = useLocation();
    useEffect(() => {
        dispatch(checkAuth()).unwrap()
            .then(() => {
            dispatch(fetchUserOrganizations());
        })
            .catch(() => {
            navigate("/login");
        });
    }, []);
    // Проверяем организации, если пользователь авторизован и не на странице выбора организации
    useEffect(() => {
        if (user && organizations.length === 0 && !organizationLoading && location.pathname !== '/select-organization') {
            navigate('/select-organization');
        }
    }, [user, organizations, organizationLoading, location.pathname, navigate]);
    // Отслеживаем изменение размера окна
    useEffect(() => {
        const handleResize = () => {
            dispatch(setIsMobile(window.innerWidth < 768));
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [dispatch]);
    // Показываем loading во время проверки авторизации
    if (isLoading) {
        return (_jsx("div", { className: "flex items-center justify-center min-h-screen", children: _jsx("div", { className: "text-xl text-gray-600", children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430..." }) }));
    }
    // Если пользователь не авторизован, не показываем layout
    if (!user) {
        return null;
    }
    // Если на странице выбора организации, не показываем Header и Sidebar
    if (location.pathname === '/select-organization') {
        return _jsx(Outlet, {});
    }
    return (_jsxs(Layout, { style: { minHeight: '100vh' }, children: [_jsx(Header, {}), _jsxs(Layout, { children: [_jsx(Sidebar, {}), _jsx(Content, { style: {
                            marginLeft: isMobile ? 0 : 250,
                            marginTop: 46,
                            padding: '24px',
                            minHeight: 'calc(100vh - 70px)',
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'margin-left 0.3s ease',
                        }, children: _jsx("div", { style: { flex: 1 }, children: _jsx(Outlet, {}) }) })] })] }));
};
