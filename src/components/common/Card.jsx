import React from 'react';

/**
 * Reusable Card component with curated design tokens
 */
const Card = ({
  children,
  className = '',
  hoverEffect = false,
  glass = false,
  padding = 'p-6 sm:p-8',
  ...props
}) => {
  return (
    <div
      className={`
        rounded-brand-lg bg-white border border-slate-200/60 shadow-card transition-all duration-300
        ${hoverEffect ? 'hover:shadow-card-hover hover:-translate-y-0.5' : ''}
        ${glass ? 'glass-panel' : ''}
        ${padding}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
