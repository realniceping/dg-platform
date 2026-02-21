import { Button, Input, Typography } from 'antd';
import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { checkAuth, login } from '../store/api/authApi';
import { useNavigate } from 'react-router-dom';

const P = Typography.Text;

export const LoginPage: React.FC = () => {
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
    })
  }, []);

  const handleSubmit = async (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();

    dispatch(login({
        password,
        email,
      }))
    .unwrap().then(() => {
      navigate("/dashboard");
    });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-center text-2xl font-bold mb-6 text-gray-800">Авторизация</h1>

        <div>
          <P>Почта</P>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@mail.com"
            disabled={isLoading}
          />
        </div>

        <div className="mt-4">
          <P>Пароль</P>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            disabled={isLoading}
          />
        </div>

        <Button
          type="primary"
          className="w-full mt-6"
          loading={isLoading}
          onClick={handleSubmit}
          disabled={!email || !password}
        >
          Войти
        </Button>
      </div>
    </div>
  );
};
