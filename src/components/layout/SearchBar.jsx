import React from 'react';
import { Search, X } from 'lucide-react';

/**
 * Premium SearchBar component with active borders, search icon, and reset button
 */
const SearchBar = ({ onSearch, value = '', className = '', placeholder = 'Search bills, coupons, plans...' }) => {
  const handleChange = (e) => {
    if (onSearch) {
      onSearch(e.target.value);
    }
  };

  const handleClear = () => {
    if (onSearch) {
      onSearch('');
    }
  };

  return (
    <div className={`relative w-full flex items-center ${className}`}>
      <div className="absolute left-4.5 text-slate-400 pointer-events-none transition-colors duration-200">
        <Search className="h-5 w-5" />
      </div>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="
          w-full pl-12 pr-11 py-3 text-slate-800 text-sm font-medium bg-slate-50 border border-slate-200/80 rounded-brand-sm
          form-input-focus-ring focus:bg-white placeholder:text-slate-400/80
        "
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-4.5 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 transition-all duration-200 focus:outline-none"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
