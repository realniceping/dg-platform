import { Button, Input, Typography, Space, message } from 'antd';
import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { createOrganization } from '../store/api/authApi';
import { useNavigate } from 'react-router-dom';

const P = Typography.Text;

export const OrganizationSelectionPage: React.FC = () => {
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

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-center text-2xl font-bold mb-2 text-gray-800">Добро пожаловать!</h1>
        <p className="text-center text-gray-600 mb-6">Вы не входите ни в одну организацию. Создайте новую или вступите в существующую.</p>

        <div>
          <P>Название организации</P>
          <Input
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            placeholder="Моя компания"
            disabled={isLoading}
          />
        </div>

        <Space className="w-full mt-6" direction="vertical" size="middle">
          <Button
            type="primary"
            className="w-full"
            loading={isLoading}
            onClick={handleCreateOrganization}
            disabled={!orgName.trim()}
          >
            Создать организацию
          </Button>
          <Button
            className="w-full"
            disabled
          >
            Вступить в организацию
          </Button>
        </Space>
      </div>
    </div>
  );
};
