import React from 'react';

/**
 * Reusable InputField component with premium design styles and micro-interactions
 */
const InputField = ({
  label,
  id,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error,
  required = false,
  className = '',
  icon: Icon,
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-2 w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-slate-700 flex items-center gap-0.5">
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-4 text-slate-400 pointer-events-none">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <input
          type={type}
          id={id}
          name={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`
            w-full px-4 py-3 rounded-brand-sm border text-slate-800 text-sm bg-slate-50/50
            transition-all duration-200 focus:bg-white placeholder:text-slate-400
            ${Icon ? 'pl-11' : ''}
            ${error 
              ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10' 
              : 'border-slate-200/80 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10'
            }
          `}
          required={required}
          {...props}
        />
      </div>
      {error && (
        <span className="text-xs font-medium text-red-500 animate-slide-in">
          {error}
        </span>
      )}
    </div>
  );
};

export default InputField;
