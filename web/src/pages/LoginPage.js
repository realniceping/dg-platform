import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button, Input, Typography } from 'antd';
import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { checkAuth, login } from '../store/api/authApi';
import { useNavigate } from 'react-router-dom';
const P = Typography.Text;
export const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { isLoading } = useAppSelector((x) => x.auth);
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    // Проверяем авторизацию при загрузке страницы
    useEffect(() => {
        dispatch(checkAuth()).unwrap().then(() => {
            navigate("/dashboard");
        }).catch(() => {
            console.log("[AUTH] cannot login no saved sessions");
        });
    }, []);
    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(login({
            password,
            email,
        }))
            .unwrap().then(() => {
            navigate("/dashboard");
        });
    };
    return (_jsx("div", { className: "flex justify-center items-center min-h-screen bg-gray-100", children: _jsxs("div", { className: "bg-white p-8 rounded-lg shadow-md w-full max-w-md", children: [_jsx("h1", { className: "text-center text-2xl font-bold mb-6 text-gray-800", children: "\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F" }), _jsxs("div", { children: [_jsx(P, { children: "\u041F\u043E\u0447\u0442\u0430" }), _jsx(Input, { type: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "example@mail.com", disabled: isLoading })] }), _jsxs("div", { className: "mt-4", children: [_jsx(P, { children: "\u041F\u0430\u0440\u043E\u043B\u044C" }), _jsx(Input, { type: "password", value: password, onChange: (e) => setPassword(e.target.value), placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", disabled: isLoading })] }), _jsx(Button, { type: "primary", className: "w-full mt-6", loading: isLoading, onClick: handleSubmit, disabled: !email || !password, children: "\u0412\u043E\u0439\u0442\u0438" })] }) }));
};
