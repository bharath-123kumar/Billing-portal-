import React, { useState } from 'react';
import { Menu, X, Bell, User, Zap, LogOut, Settings } from 'lucide-react';
import SearchBar from './SearchBar';



/**
 * Premium Header / Navbar component with responsive hamburger menu, glassmorphic layout and logout support
 */
const Navbar = ({ onSearch, searchQuery, onLogout, userEmail }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Logo Brand with Micro-animation */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-indigo-500 rounded-brand-sm blur opacity-25 group-hover:opacity-75 transition duration-300"></div>
              <div className="relative h-10 w-10 sm:h-11 sm:w-11 bg-brand-600 rounded-brand-sm flex items-center justify-center text-white shadow-button transform group-hover:rotate-6 group-hover:scale-105 transition-all duration-300">
                <Zap className="h-5.5 w-5.5 fill-white/10" />
              </div>
            </div>
            <div className="flex flex-col select-none">
              <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 leading-none">ApexCore</span>
              <span className="text-[10px] font-semibold text-brand-600 uppercase tracking-widest mt-1">Billing Portal</span>
            </div>
          </div>

          {/* Centered SearchBar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <SearchBar onSearch={onSearch} value={searchQuery} />
          </div>

          {/* Navigation Items (Desktop) */}
          <div className="hidden lg:flex items-center gap-6">
            <nav className="flex items-center gap-5 text-sm font-semibold text-slate-600">
              <a href="#" className="hover:text-brand-600 transition-colors py-1.5 border-b-2 border-transparent">Dashboard</a>
              <a href="#" className="text-brand-600 transition-colors py-1.5 border-b-2 border-brand-500">Billing</a>
              <a href="#" className="hover:text-brand-600 transition-colors py-1.5 border-b-2 border-transparent">Analytics</a>
              <a href="#" className="hover:text-brand-600 transition-colors py-1.5 border-b-2 border-transparent">Settings</a>
            </nav>
            
            <div className="h-6 w-px bg-slate-200"></div>
          </div>

          {/* Actions & Profiles */}
          <div className="hidden sm:flex items-center gap-4">
            {/* Notification Widget */}
            <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-brand-sm transition-all duration-200 focus:outline-none">
              <Bell className="h-5 w-5" />
              {notifications > 0 && (
                <span className="absolute top-1.5 right-1.5 h-4 w-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center border-2 border-white ring-1 ring-red-500/20 animate-pulse">
                  {notifications}
                </span>
              )}
            </button>

            {/* Quick Profile Badge */}
            <div className="flex items-center gap-3 pl-1.5 border-l border-slate-200/80 group">
              <div className="h-9 w-9 bg-slate-100 border border-slate-200 rounded-full flex items-center justify-center text-slate-600 group-hover:border-brand-300 group-hover:bg-brand-50/50 transition-all duration-200">
                <User className="h-4.5 w-4.5 group-hover:text-brand-600 transition-colors" />
              </div>
              <div className="hidden md:flex flex-col text-left mr-2">
                <span className="text-xs font-bold text-slate-800">Acme Corp</span>
                <span className="text-[10px] font-medium text-slate-400 truncate max-w-[120px]" title={userEmail}>
                  {userEmail || 'finance@acme.com'}
                </span>
              </div>
            </div>

            {/* Logout Trigger (Desktop) */}
            <button
              onClick={onLogout}
              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-brand-sm transition-all duration-200 focus:outline-none flex items-center gap-1.5 text-xs font-bold"
              title="Sign Out"
            >
              <LogOut className="h-4.5 w-4.5" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="flex lg:hidden items-center gap-3">
            {/* Notification (Mobile icon) */}
            <button className="sm:hidden relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-brand-sm focus:outline-none">
              <Bell className="h-5.5 w-5.5" />
              {notifications > 0 && (
                <span className="absolute top-1 right-1 h-3.5 w-3.5 bg-red-500 rounded-full text-[8px] font-bold text-white flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-brand-sm focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-200/60 bg-white/95 backdrop-blur-md px-4 py-6 shadow-lg animate-slide-down">
          {/* Mobile search bar */}
          <div className="md:hidden mb-5">
            <SearchBar onSearch={onSearch} value={searchQuery} />
          </div>

          <nav className="flex flex-col gap-4 text-base font-semibold text-slate-600">
            <a href="#" className="py-2 px-3 rounded-brand-sm hover:bg-slate-50 hover:text-brand-600 transition-all duration-200">Dashboard</a>
            <a href="#" className="py-2 px-3 rounded-brand-sm bg-brand-50/70 text-brand-600 transition-all duration-200">Billing</a>
            <a href="#" className="py-2 px-3 rounded-brand-sm hover:bg-slate-50 hover:text-brand-600 transition-all duration-200">Analytics</a>
            <a href="#" className="py-2 px-3 rounded-brand-sm hover:bg-slate-50 hover:text-brand-600 transition-all duration-200">Settings</a>
            <button
              onClick={() => {
                setIsOpen(false);
                onLogout();
              }}
              className="py-2 px-3 text-left rounded-brand-sm text-red-600 hover:bg-red-50 transition-all duration-200 flex items-center gap-2 font-semibold"
            >
              <LogOut className="h-4.5 w-4.5" /> Logout
            </button>
          </nav>
          
          <div className="h-px bg-slate-200/80 my-5"></div>
          
          {/* Mobile User Profile details */}
          <div className="flex items-center gap-3.5 px-3">
            <div className="h-11 w-11 bg-slate-100 border border-slate-200 rounded-full flex items-center justify-center text-slate-600">
              <User className="h-5.5 w-5.5 text-slate-600" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold text-slate-800">Acme Corp</span>
              <span className="text-xs font-semibold text-slate-400 truncate max-w-[200px]">{userEmail || 'finance@acme.com'}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
