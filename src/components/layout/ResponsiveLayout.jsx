import React from 'react';

/**
 * Responsive layout container wrapper (Desktop: 2-columns, Mobile/Tablet: Stacked/Reduced gaps)
 */
const ResponsiveLayout = ({ children, className = '' }) => {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 ${className}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {children}
      </div>
    </div>
  );
};

export default ResponsiveLayout;
