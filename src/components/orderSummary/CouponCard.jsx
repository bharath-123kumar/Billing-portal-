import React, { useState } from 'react';
import { Tag, Sparkles, Check, ChevronDown, ChevronUp } from 'lucide-react';
import InputField from '../common/InputField';
import Button from '../common/Button';

/**
 * CouponCard component supporting manual entering and list selection with micro-animations
 */
const CouponCard = ({
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [showCouponList, setShowCouponList] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Available dummy coupons list
  const availableCoupons = [
    { code: 'APEXWELCOME', discount: 500, description: '₹500 Off on your first developer plan purchase', minBill: 2000 },
    { code: 'ENTERPRISE30', discount: 1000, description: '₹1,000 Off on selected Enterprise licenses', minBill: 5000 },
    { code: 'FESTIVE250', discount: 250, description: '₹250 Off across all purchases', minBill: 1000 },
  ];

  const handleApply = (code) => {
    const codeToApply = code || couponCode.toUpperCase().trim();
    if (!codeToApply) return;

    const coupon = availableCoupons.find(c => c.code === codeToApply);
    if (coupon) {
      onApplyCoupon(coupon);
      setErrorMsg('');
      setCouponCode('');
    } else {
      setErrorMsg('Invalid coupon code. Please try again!');
    }
  };

  const handleRemove = () => {
    onRemoveCoupon();
    setErrorMsg('');
  };

  return (
    <div className="flex flex-col gap-4 p-5 rounded-brand-md border border-slate-200/80 bg-slate-50/20 text-left">
      
      {/* Title Header */}
      <div className="flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          <Tag className="h-4.5 w-4.5 text-slate-500" />
          <span className="text-sm font-bold text-slate-700">Promo Code or Coupons</span>
        </div>
        <button
          type="button"
          onClick={() => setShowCouponList(!showCouponList)}
          className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1 focus:outline-none"
        >
          {showCouponList ? (
            <>Hide Codes <ChevronUp className="h-3.5 w-3.5" /></>
          ) : (
            <>View Offers <ChevronDown className="h-3.5 w-3.5" /></>
          )}
        </button>
      </div>

      {/* Manual Input Apply box */}
      {!appliedCoupon ? (
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. APEXWELCOME"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-brand-sm border border-slate-200/80 text-sm font-medium bg-white focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 placeholder:text-slate-400"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleApply()}
              className="py-2.5 px-4 font-bold border-brand-500 text-brand-600 hover:bg-brand-50 hover:text-brand-700"
            >
              Apply
            </Button>
          </div>
          {errorMsg && <span className="text-xs font-medium text-red-500">{errorMsg}</span>}
        </div>
      ) : (
        /* Applied Coupon Display card */
        <div className="flex items-center justify-between p-3.5 rounded-brand-sm bg-emerald-50 border border-emerald-200/80 animate-scale-up">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-full bg-emerald-500 text-white flex items-center justify-center">
              <Check className="h-4.5 w-4.5 stroke-[3]" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-extrabold text-emerald-800 tracking-wide uppercase leading-none">
                {appliedCoupon.code} APPLIED
              </span>
              <span className="text-[11px] font-medium text-emerald-600 mt-1">
                Saved ₹{appliedCoupon.discount} on this purchase
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="text-xs font-bold text-red-500 hover:text-red-600 focus:outline-none hover:underline"
          >
            Remove
          </button>
        </div>
      )}

      {/* Dropdown list of offers */}
      {showCouponList && (
        <div className="flex flex-col gap-3 border-t border-slate-200/50 pt-4 animate-slide-down">
          {availableCoupons.map((coupon) => {
            const isCouponSelected = appliedCoupon?.code === coupon.code;
            return (
              <div
                key={coupon.code}
                className={`
                  p-3.5 rounded-brand-sm border transition-all duration-200 flex flex-col gap-2 relative overflow-hidden group
                  ${isCouponSelected
                    ? 'border-emerald-300 bg-emerald-50/20'
                    : 'border-slate-200/80 bg-white hover:border-brand-300 hover:shadow-sm'
                  }
                `}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className={`h-4 w-4 ${isCouponSelected ? 'text-emerald-500' : 'text-slate-400 group-hover:text-brand-500'}`} />
                    <span className="text-xs font-extrabold text-slate-800 tracking-wider bg-slate-100 px-2 py-0.5 rounded uppercase border border-slate-200/60">
                      {coupon.code}
                    </span>
                  </div>
                  {!isCouponSelected ? (
                    <button
                      type="button"
                      onClick={() => handleApply(coupon.code)}
                      className="text-xs font-bold text-brand-600 hover:text-brand-700 uppercase focus:outline-none"
                    >
                      Apply
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-0.5 select-none">
                      <Check className="h-3.5 w-3.5" /> Applied
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-slate-400 leading-tight">
                  {coupon.description}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CouponCard;
