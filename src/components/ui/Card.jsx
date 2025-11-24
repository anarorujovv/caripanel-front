import React from 'react';

const Card = ({ children, onClick, className = '' }) => {
  const clickableClasses = onClick ? 'cursor-pointer hover:shadow-lg transition-shadow' : '';

  return (
    <div
      onClick={onClick}
      className={`bg-white p-4 rounded-xl shadow-sm ${clickableClasses} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
