import React from 'react';
import { Award, CheckCircle, ShieldCheck, ArrowRightLeft } from 'lucide-react';
import Card from '../common/Card';
import WalletBalance from './WalletBalance';
import CouponCard from './CouponCard';
import PaymentButton from '../common/PaymentButton';

/**
 * OrderSummaryCard component with pricing plans toggle, itemized price calculations, and checkout triggers
 */
const OrderSummaryCard = ({
  plan,
  onPlanToggle,
  walletChecked,
  onWalletToggle,
  walletBalance,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onSubmitPayment,
  loading
}) => {
  // Pricing math calculations
  const basePrice = plan.price;
  
  // Calculate coupon discount
  let couponDiscount = 0;
  if (appliedCoupon) {
    couponDiscount = Math.min(appliedCoupon.discount, basePrice);
  }

  // Calculate Subtotal post-coupon
  const subtotalPostCoupon = Math.max(0, basePrice - couponDiscount);

  // Calculate wallet deduction amount
  let walletDeduction = 0;
  if (walletChecked) {
    walletDeduction = Math.min(walletBalance, subtotalPostCoupon);
  }

  // Calculate net taxable price
  const netTaxable = Math.max(0, subtotalPostCoupon - walletDeduction);

  // Calculate GST (18%)
  const gstAmount = parseFloat((netTaxable * 0.18).toFixed(2));

  // Calculate total due price
  const totalDue = parseFloat((netTaxable + gstAmount).toFixed(2));

  // Standard Indian Currency formatter
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(val);
  };

  return (
    <Card className="lg:col-span-5 flex flex-col gap-6" padding="p-6 sm:p-8" glass>
      
      {/* Title Header */}
      <div className="flex flex-col gap-1 border-b border-slate-100 pb-4 text-left">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">Order Summary</h2>
        <p className="text-xs font-semibold text-slate-400">Review your subscription plan and checkout pricing.</p>
      </div>

      {/* Plans Selection display card */}
      <div className="p-4.5 rounded-brand-md border border-brand-100 bg-brand-50/20 text-left flex flex-col gap-4 relative overflow-hidden group">
        
        {/* Decorative Blur */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-brand-200/20 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-all duration-300"></div>

        <div className="flex items-start justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-brand-600 rounded-brand-sm flex items-center justify-center text-white">
              <Award className="h-5 w-5 fill-white/10" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-slate-800">{plan.name}</span>
              <span className="text-xs font-semibold text-slate-400">Billed annually • Cancel anytime</span>
            </div>
          </div>
          
          {/* Interactive plan toggler */}
          <button
            type="button"
            onClick={onPlanToggle}
            className="p-2 rounded-full border border-slate-200 bg-white text-slate-500 hover:text-brand-600 hover:border-brand-200 shadow-sm focus:outline-none transition-all duration-200"
            title="Switch Plan"
          >
            <ArrowRightLeft className="h-4 w-4" />
          </button>
        </div>

        {/* Features */}
        <ul className="flex flex-col gap-1.5 text-xs text-slate-500 font-semibold border-t border-slate-200/40 pt-3.5 relative z-10">
          {plan.features.map((feat, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <CheckCircle className="h-3.5 w-3.5 text-brand-500 shrink-0" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        {/* Plan price */}
        <div className="flex items-baseline gap-1 relative z-10 pt-1">
          <span className="text-xl sm:text-2xl font-extrabold text-slate-900">{formatCurrency(basePrice)}</span>
          <span className="text-xs font-semibold text-slate-400">/ year</span>
        </div>

      </div>

      {/* Wallet Balance Integration widget */}
      <WalletBalance
        balance={walletBalance}
        isChecked={walletChecked}
        onToggle={onWalletToggle}
        appliedAmount={walletDeduction}
      />

      {/* Coupons Widget */}
      <CouponCard
        appliedCoupon={appliedCoupon}
        onApplyCoupon={onApplyCoupon}
        onRemoveCoupon={onRemoveCoupon}
      />

      {/* Price Itemized Breakdown Details */}
      <div className="flex flex-col gap-3.5 border-t border-slate-100 pt-5 text-sm select-none">
        
        <div className="flex items-center justify-between text-slate-500 font-semibold">
          <span>Base Plan Price</span>
          <span className="font-extrabold text-slate-700">{formatCurrency(basePrice)}</span>
        </div>

        {couponDiscount > 0 && (
          <div className="flex items-center justify-between text-emerald-600 font-bold">
            <span>Coupon Discount</span>
            <span>-{formatCurrency(couponDiscount)}</span>
          </div>
        )}

        {walletDeduction > 0 && (
          <div className="flex items-center justify-between text-slate-500 font-semibold">
            <span>Wallet Applied</span>
            <span className="font-bold text-slate-700">-{formatCurrency(walletDeduction)}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-slate-500 font-semibold">
          <span>Taxable Amount</span>
          <span className="font-extrabold text-slate-800">{formatCurrency(netTaxable)}</span>
        </div>

        <div className="flex items-center justify-between text-slate-500 font-semibold">
          <span>GST (18%)</span>
          <span className="font-extrabold text-slate-700">{formatCurrency(gstAmount)}</span>
        </div>

        {/* Total due final price */}
        <div className="flex items-baseline justify-between border-t border-slate-200/80 pt-4.5 select-text">
          <span className="text-base font-extrabold text-slate-900">Total Due</span>
          <div className="flex flex-col text-right">
            <span className="text-xl sm:text-2xl font-black text-brand-600 leading-none">{formatCurrency(totalDue)}</span>
            <span className="text-[10px] font-bold text-slate-400 mt-1.5 uppercase tracking-wider">All Taxes Included</span>
          </div>
        </div>

      </div>

      {/* Proceed to checkout trigger */}
      <div className="pt-2">
        <PaymentButton
          amount={totalDue}
          onClick={onSubmitPayment}
          loading={loading}
        />
      </div>

    </Card>
  );
};

export default OrderSummaryCard;
