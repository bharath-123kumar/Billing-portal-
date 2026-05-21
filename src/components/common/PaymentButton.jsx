import React from 'react';
import { CreditCard, ShieldCheck } from 'lucide-react';
import Button from './Button';

/**
 * Premium checkout payment button with interactive states and security badge
 */
const PaymentButton = ({
  amount,
  onClick,
  disabled = false,
  loading = false,
  ...props
}) => {
  const formattedAmount = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount);

  return (
    <div className="flex flex-col gap-3 w-full">
      <Button
        variant="primary"
        size="lg"
        onClick={onClick}
        disabled={disabled}
        loading={loading}
        className="w-full py-4 text-base tracking-wide flex items-center justify-center gap-2 group transition-all duration-300"
        {...props}
      >
        {!loading && <CreditCard className="h-5 w-5 group-hover:translate-x-0.5 transition-transform duration-200" />}
        {loading ? 'Processing Payment...' : `Proceed to Pay ${formattedAmount}`}
      </Button>
      
      <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-medium select-none">
        <ShieldCheck className="h-4 w-4 text-emerald-500" />
        <span>Secure 256-bit SSL encrypted checkout</span>
      </div>
    </div>
  );
};

export default PaymentButton;
