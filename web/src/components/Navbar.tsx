import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../hooks/useAuth';

export const Navbar: React.FC = () => {

  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
   
  };

  return (
    <nav className="bg-blue-500 text-white shadow-md">
      <div className="max-w-4xl mx-auto px-8 py-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">DG Platform</h2>
        </div>
        <div className="flex items-center gap-4">
       
        </div>
      </div>
    </nav>
  );
};
