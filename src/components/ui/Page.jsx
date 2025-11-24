import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IconArrowLeft } from '@tabler/icons-react';

const Page = ({ title, children, backButton = false, headerAction = null }) => {
  const navigate = useNavigate();

  return (
    <div>
      <header className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          {backButton && (
            <button onClick={() => navigate(-1)} className="p-2 mr-2 rounded-full hover:bg-gray-200">
              <IconArrowLeft size={24} />
            </button>
          )}
          <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
        </div>
        {headerAction && (
          <div className="ml-4">
            {headerAction}
          </div>
        )}
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Page;
