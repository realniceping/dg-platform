import { Button, Input, Typography } from 'antd';
import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { checkAuth, login } from '../store/api/authApi';
import { useNavigate } from 'react-router-dom';

const P = Typography.Text;

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const {user, isLoading, error} = useAppSelector(x => x.auth)

    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const handleCheckAuthAndNavigate = () => {
      dispatch(checkAuth())
        .then(() => {
          navigate("/dashboard");
        });
    }
    
    useEffect(() => {
      handleCheckAuthAndNavigate();
    }, [])

  const handleSubmit = async (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    
    dispatch(login({
      password, email
    }));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-center text-2xl font-bold mb-6 text-gray-800">Авторизация</h1>


        {/* <form onSubmit={handleSubmit} className="space-y-4"> */}
          <div>
            <P >
              Почта
            </P>
            <Input
              type={"email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            ></Input>
          </div>

          <div className='mt-2'>
            <P>
              Пароль
            </P>
            <Input
              type={"password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            ></Input>
          </div>

          <Button type='primary' className='w-full mt-2' loading={isLoading} onClick={handleSubmit}>Войти</Button>
        {/* </form> */}
      </div>
    </div>
  );
};
