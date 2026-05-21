import React from 'react';
import { Wallet, CheckCircle2 } from 'lucide-react';

/**
 * WalletBalance widget component with responsive toggle and reduction simulation
 */
const WalletBalance = ({
  balance = 1500, // Dummy wallet balance
  isChecked = false,
  onToggle,
  appliedAmount = 0
}) => {
  const formattedBalance = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(balance);

  const formattedApplied = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(appliedAmount);

  return (
    <div
      onClick={onToggle}
      className={`
        p-4 sm:p-5 rounded-brand-md border transition-all duration-300 cursor-pointer flex items-center justify-between select-none
        ${isChecked 
          ? 'bg-brand-50/50 border-brand-300 ring-1 ring-brand-300' 
          : 'bg-slate-50/50 border-slate-200/80 hover:bg-slate-50 hover:border-slate-300'
        }
      `}
    >
      <div className="flex items-center gap-3.5 text-left">
        <div className={`
          h-10 w-10 rounded-brand-sm flex items-center justify-center transition-all duration-200
          ${isChecked ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-500'}
        `}>
          <Wallet className="h-5 w-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider leading-none">Apex Wallet</span>
          <span className="text-sm sm:text-base font-extrabold text-slate-800 mt-1">{formattedBalance} Available</span>
          {isChecked && appliedAmount > 0 && (
            <span className="text-xs font-semibold text-emerald-600 mt-0.5">
              Deducting {formattedApplied}
            </span>
          )}
        </div>
      </div>

      {/* Switch Checkbox */}
      <div className="flex items-center">
        <div className={`
          h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all duration-200
          ${isChecked 
            ? 'bg-brand-500 border-brand-500 text-white scale-105' 
            : 'border-slate-300 bg-white hover:border-slate-400'
          }
        `}>
          {isChecked && <CheckCircle2 className="h-4 w-4 stroke-[3]" />}
        </div>
      </div>
    </div>
  );
};

export default WalletBalance;
