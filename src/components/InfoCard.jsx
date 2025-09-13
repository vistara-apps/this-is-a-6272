import React from 'react';

const InfoCard = ({ 
  children, 
  variant = 'default',
  className = '',
  hover = false,
  ...props 
}) => {
  const baseClasses = 'rounded-lg border transition-all duration-250';
  
  const variantClasses = {
    default: 'dark:bg-dark-surface bg-surface dark:border-dark-surface-2 border-gray-200 p-6',
    compact: 'dark:bg-dark-surface bg-surface dark:border-dark-surface-2 border-gray-200 p-4',
    detailed: 'dark:bg-dark-surface bg-surface dark:border-dark-surface-2 border-gray-200 p-8',
  };

  const hoverClasses = hover 
    ? 'hover:shadow-card-dark hover:dark:border-dark-accent/50 hover:border-accent/50 cursor-pointer transform hover:-translate-y-1' 
    : '';

  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default InfoCard;