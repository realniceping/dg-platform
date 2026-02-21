import React, { useState, useEffect } from 'react';
import { Layout, Menu, Drawer, Button, Affix } from 'antd';
import { MenuOutlined, DashboardOutlined, BackwardOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

const { Sider } = Layout;

interface MenuItem {
  key: string;
  icon: React.ReactNode;
  label: string;
  path: string;
}

const menuItems: MenuItem[] = [
  {
    key: 'dashboard',
    icon: <DashboardOutlined />,
    label: 'Панель управления',
    path: '/dashboard',
  },
  // Добавляйте больше пунктов меню здесь
];

export const Sidebar: React.FC = () => {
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

  const handleMenuClick = (key: string) => {
    const item = menuItems.find((m) => m.key === key);
    if (item) {
      navigate(item.path);
      setMobileOpen(false);
    }
  };

  const selectedKey = menuItems.find((m) => m.path === location.pathname)?.key || 'dashboard';

  const menuContent = (
    <Menu
      mode="inline"
      selectedKeys={[selectedKey]}
      items={menuItems.map((item) => ({
        key: item.key,
        icon: item.icon,
        label: item.label,
        onClick: () => handleMenuClick(item.key),
      }))}
      style={{ border: 'none' }}
    />
  );

  // Для мобильного устройства - drawer с кнопкой
  if (isMobile) {
    return (
      <>
        <Drawer
          title="Меню"
          placement="left"
          onClose={() => setMobileOpen(false)}
          open={mobileOpen}
          footer={<><Button icon={<BackwardOutlined/>} className='w-full' onClick={() => setMobileOpen(false)}>Свернуть</Button></>}
        >
          {menuContent}
        </Drawer>

        <Affix style={{ position: 'fixed', bottom: 24, left: 24, zIndex: 999 }}>
          <Button
            type="primary"
            shape="circle"
            size="large"
            icon={<MenuOutlined />}
            onClick={() => setMobileOpen(true)}
          />
        </Affix>
      </>
    );
  }

  // Для десктопа - боковой сайдбар
  return (
    <Sider
      width={250}
      style={{
        background: '#fff',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        overflowY: 'auto',
        borderRight: '1px solid #f0f0f0',
        zIndex: 999,
      }}
    >
      {menuContent}
    </Sider>
  );
};
