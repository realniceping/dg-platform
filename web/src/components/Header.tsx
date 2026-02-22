import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout } from '../store/api/authApi';
import { useNavigate } from 'react-router-dom';
import { Button, Dropdown, Avatar, type MenuProps } from 'antd';
import { BankOutlined, LogoutOutlined, UserOutlined } from '@ant-design/icons';



export const Header: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);
  const organizations = useAppSelector((state) => state.organization.items);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const selectedOrganization = user?.selected_org_id
    ? organizations.find((org) => org.org_id === user.selected_org_id)
    : null;

  console.log("header selected organization", selectedOrganization)
  console.log("header user", user)


  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await dispatch(logout());
      navigate('/login');
    } catch {
      console.error('Logout failed');
    } finally {
      setIsLoading(false);
    }
  };


  const items: MenuProps['items'] = [
    {
      key: 'profile',
      label: user?.email || 'Профиль',
      icon: <UserOutlined />,
      disabled: true,
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: 'Выход',
      icon: <LogoutOutlined />,
      onClick: handleLogout,
      danger: true,
    },
];

  return (
    <header
      className="bg-white shadow-md border-b border-gray-200"
      style={{
        padding: '8px 16px',
        position: 'fixed',
        top: 0,
        right: 0,
        left: 0,
        zIndex: 100,
        height: 46,
      }}
    >
      <div className="flex items-center justify-end h-full space-x-4">
        <div className='cursor-pointer'>
          {selectedOrganization && (
            <span className="text-sm font-medium text-gray-700">
              <BankOutlined/> &nbsp;
              {selectedOrganization.name}
            </span>
          )}
        </div>
        
        <div>
          <Dropdown menu={{items}}  placement="bottomRight">
            <Button
              type="text"
              shape="circle"
              size="middle"
              icon={<Avatar size={28} icon={<UserOutlined />} />}
              loading={isLoading}
            />
          </Dropdown>
        </div>
      </div>
    </header>
  );
};
