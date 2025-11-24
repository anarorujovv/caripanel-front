import React from 'react';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <main className="container mx-auto max-w-lg p-4">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;