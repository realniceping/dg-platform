import React from 'react';
// import { useAuth } from '../hooks/useAuth';
import { Navbar } from '../components/Navbar';

export const DashboardPage: React.FC = () => {
  // const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-4xl mx-auto px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Welcome to Dashboard</h1>
      </div>
    </div>
  );
};
