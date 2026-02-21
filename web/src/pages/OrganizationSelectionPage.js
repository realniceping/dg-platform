import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button, Input, Typography, Space, message } from 'antd';
import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { createOrganization } from '../store/api/authApi';
import { useNavigate } from 'react-router-dom';
const P = Typography.Text;
export const OrganizationSelectionPage = () => {
    const [orgName, setOrgName] = useState('');
    const { isLoading } = useAppSelector((x) => x.organization);
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const handleCreateOrganization = async () => {
        if (!orgName.trim()) {
            message.error('Пожалуйста, введите название организации');
            return;
        }
        dispatch(createOrganization({ name: orgName }))
            .unwrap()
            .then(() => {
            message.success('Организация создана успешно');
            navigate('/dashboard');
        })
            .catch(() => {
            message.error('Ошибка при создании организации');
        });
    };
    return (_jsx("div", { className: "flex justify-center items-center min-h-screen bg-gray-100", children: _jsxs("div", { className: "bg-white p-8 rounded-lg shadow-md w-full max-w-md", children: [_jsx("h1", { className: "text-center text-2xl font-bold mb-2 text-gray-800", children: "\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C!" }), _jsx("p", { className: "text-center text-gray-600 mb-6", children: "\u0412\u044B \u043D\u0435 \u0432\u0445\u043E\u0434\u0438\u0442\u0435 \u043D\u0438 \u0432 \u043E\u0434\u043D\u0443 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044E. \u0421\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043D\u043E\u0432\u0443\u044E \u0438\u043B\u0438 \u0432\u0441\u0442\u0443\u043F\u0438\u0442\u0435 \u0432 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0443\u044E." }), _jsxs("div", { children: [_jsx(P, { children: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438" }), _jsx(Input, { value: orgName, onChange: (e) => setOrgName(e.target.value), placeholder: "\u041C\u043E\u044F \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u044F", disabled: isLoading })] }), _jsxs(Space, { className: "w-full mt-6", direction: "vertical", size: "middle", children: [_jsx(Button, { type: "primary", className: "w-full", loading: isLoading, onClick: handleCreateOrganization, disabled: !orgName.trim(), children: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044E" }), _jsx(Button, { className: "w-full", disabled: true, children: "\u0412\u0441\u0442\u0443\u043F\u0438\u0442\u044C \u0432 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044E" })] })] }) }));
};
