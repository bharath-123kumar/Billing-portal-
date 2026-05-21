import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Download, 
  Info,
  Calendar,
  Building,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import Navbar from './components/layout/Navbar';
import ResponsiveLayout from './components/layout/ResponsiveLayout';
import BillingForm from './components/billing/BillingForm';
import OrderSummaryCard from './components/orderSummary/OrderSummaryCard';
import Login from './components/common/Login';
import { validateBillingForm } from './utils/validation';

// Available dummy pricing plans
const PRICING_PLANS = [
  {
    name: 'Developer Pro Suite',
    price: 4999,
    features: [
      'Single User License',
      '100GB Premium Cloud Sync',
      'Core AI Engine & LLM Access',
      'Standard API Integration',
      '8/5 Email & Slack Support'
    ]
  },
  {
    name: 'Enterprise Scaling Suite',
    price: 14999,
    features: [
      '10 seats included (Scalable)',
      '1TB Premium Cloud Sync',
      'Advanced Multi-Model AI Access',
      'Unlimited Multi-Tenant API calls',
      '24/7 Priority SLA Support'
    ]
  }
];

function App() {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Plan states
  const [activePlanIndex, setActivePlanIndex] = useState(0);
  
  // Checkout search filter
  const [searchQuery, setSearchQuery] = useState('');

  // Form states initialized with premium dummy values for instant testing
  const [formData, setFormData] = useState({
    companyName: 'Acme Technologies Inc.',
    email: '', // populated dynamically post-login
    gstNumber: '27AAAAA1111A1Z1',
    panNumber: 'ABCDE1234F',
    houseNo: 'Suite 502, Building C',
    street: 'Infinity Tech Boulevard, Whitefield',
    city: 'Bangalore',
    state: 'Karnataka',
    country: 'India',
    pinCode: '560001'
  });

  const [errors, setErrors] = useState({});
  
  // Wallet states
  const [walletChecked, setWalletChecked] = useState(false);
  const [walletBalance] = useState(1500);

  // Coupon states
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Checkout transaction status: 'idle' | 'processing' | 'success'
  const [paymentState, setPaymentState] = useState('idle');
  const [transactionId, setTransactionId] = useState('');

  // Handle successful login
  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    // Update formData email with logged in user's email
    setFormData(prev => ({
      ...prev,
      email: userData.email
    }));
  };

  // Handle logout action
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setPaymentState('idle');
    setAppliedCoupon(null);
    setWalletChecked(false);
  };

  // Handle inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Dynamic error clearing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Toggle pricing plans
  const handlePlanToggle = () => {
    setActivePlanIndex(prev => (prev === 0 ? 1 : 0));
  };

  // Wallet checkbox
  const handleWalletToggle = () => {
    setWalletChecked(prev => !prev);
  };

  // Apply Coupon
  const handleApplyCoupon = (coupon) => {
    setAppliedCoupon(coupon);
  };

  // Remove Coupon
  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
  };

  // Handle proceed payment
  const handleSubmitPayment = () => {
    // 1. Validate Form
    const validation = validateBillingForm(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      
      // Scroll to the first error smoothly
      const firstErrorKey = Object.keys(validation.errors)[0];
      const errorElement = document.getElementById(firstErrorKey);
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        errorElement.focus();
      }
      return;
    }

    // 2. Process Checkout
    setErrors({});
    setPaymentState('processing');

    // Simulate Payment completion
    setTimeout(() => {
      const generatedTxId = `TX-${Math.floor(10000000 + Math.random() * 90000000)}`;
      setTransactionId(generatedTxId);
      setPaymentState('success');
    }, 2000);
  };

  // Reset checkout after success
  const handleReset = () => {
    setPaymentState('idle');
    setAppliedCoupon(null);
    setWalletChecked(false);
  };

  // Render Login page if not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const activePlan = PRICING_PLANS[activePlanIndex];

  // Pricing math calculations
  const basePrice = activePlan.price;
  const discount = appliedCoupon ? appliedCoupon.discount : 0;
  const postDiscount = Math.max(0, basePrice - discount);
  const walletDeduction = walletChecked ? Math.min(walletBalance, postDiscount) : 0;
  const taxable = Math.max(0, postDiscount - walletDeduction);
  const gst = parseFloat((taxable * 0.18).toFixed(2));
  const finalDue = parseFloat((taxable + gst).toFixed(2));

  // Receipt formatting helper
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(val);
  };

  // Render Checkout Success page if completed
  if (paymentState === 'success') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-between py-12 px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Success Brand */}
        <div className="max-w-3xl mx-auto w-full text-center flex flex-col items-center gap-3">
          <div className="h-12 w-12 bg-emerald-500 rounded-brand-sm flex items-center justify-center text-white shadow-button">
            <CheckCircle2 className="h-6.5 w-6.5 stroke-[2.5]" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">Payment Successful!</h1>
          <p className="text-sm font-medium text-slate-500">Your subscription is now active. A billing copy has been sent to <span className="font-semibold text-slate-700">{formData.email}</span>.</p>
        </div>

        {/* Receipt Container */}
        <div className="max-w-2xl mx-auto w-full bg-white rounded-brand-lg border border-slate-200/80 shadow-card-hover p-6 sm:p-10 my-8 flex flex-col gap-8 relative overflow-hidden">
          
          {/* Header invoice info */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 border-b border-slate-100 pb-6 text-left">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Receipt / Invoice</span>
              <span className="text-lg font-black text-slate-800 mt-2">{transactionId}</span>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mt-1">
                <Calendar className="h-3.5 w-3.5" />
                <span>{new Date().toLocaleDateString('en-IN', { dateStyle: 'long' })}</span>
              </div>
            </div>
            <div className="flex flex-col sm:text-right">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">ApexCore Ltd</span>
              <span className="text-xs font-semibold text-slate-500 mt-2">12th Floor, Tower B, Tech Park</span>
              <span className="text-xs font-semibold text-slate-500">Karnataka, India</span>
            </div>
          </div>

          {/* Plan subscription paid details */}
          <div className="flex flex-col gap-4 text-left">
            <h3 className="text-xs font-extrabold text-brand-600 uppercase tracking-wider">Subscription Details</h3>
            <div className="p-4.5 rounded-brand-sm border border-slate-200/60 bg-slate-50/50 flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-extrabold text-slate-800">{activePlan.name}</span>
                <span className="text-xs font-semibold text-slate-400">Billed annually • 1 Year License</span>
              </div>
              <span className="text-base font-extrabold text-slate-800">{formatCurrency(basePrice)}</span>
            </div>
          </div>

          {/* Pricing Breakdown receipts */}
          <div className="flex flex-col gap-4 text-left">
            <h3 className="text-xs font-extrabold text-brand-600 uppercase tracking-wider">Pricing Summary</h3>
            <div className="flex flex-col gap-3 text-sm text-slate-500 font-semibold border-b border-slate-100 pb-5">
              
              <div className="flex justify-between">
                <span>Base Subtotal</span>
                <span className="text-slate-700">{formatCurrency(basePrice)}</span>
              </div>
              
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Promo Code Savings ({appliedCoupon?.code})</span>
                  <span>-{formatCurrency(discount)}</span>
                </div>
              )}

              {walletDeduction > 0 && (
                <div className="flex justify-between">
                  <span>Apex Wallet Deduction</span>
                  <span className="text-slate-700 font-bold">-{formatCurrency(walletDeduction)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Net Taxable Subtotal</span>
                <span className="text-slate-800 font-bold">{formatCurrency(taxable)}</span>
              </div>

              <div className="flex justify-between">
                <span>GST Charges (18%)</span>
                <span className="text-slate-700">{formatCurrency(gst)}</span>
              </div>

            </div>

            {/* Total Paid amount display */}
            <div className="flex justify-between items-baseline pt-2">
              <span className="text-sm font-extrabold text-slate-800">Total Amount Charged</span>
              <span className="text-2xl font-black text-emerald-600">{formatCurrency(finalDue)}</span>
            </div>
          </div>

          {/* Address receipt billing details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-100 pt-6 text-left">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Billed To</span>
              <div className="flex items-start gap-2 mt-1">
                <Building className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <div className="flex flex-col text-xs font-semibold text-slate-600">
                  <span className="font-extrabold text-slate-800">{formData.companyName}</span>
                  <span>GSTIN: {formData.gstNumber || 'N/A'}</span>
                  <span>PAN: {formData.panNumber}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Registered Address</span>
              <div className="flex items-start gap-2 mt-1">
                <div className="flex flex-col text-xs font-semibold text-slate-600">
                  <span>{formData.houseNo}, {formData.street}</span>
                  <span>{formData.city}, {formData.state} - {formData.pinCode}</span>
                  <span>{formData.country}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Buttons footer receipt */}
        <div className="max-w-2xl mx-auto w-full flex flex-col sm:flex-row gap-4 items-center justify-between">
          <button
            onClick={() => window.print()}
            className="w-full sm:w-auto px-6 py-3 rounded-brand-sm bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold transition-all duration-200 inline-flex items-center justify-center gap-2 focus:outline-none"
          >
            <Download className="h-4 w-4" /> Print Invoice
          </button>
          
          <button
            onClick={handleReset}
            className="w-full sm:w-auto px-7 py-3 rounded-brand-sm bg-brand-600 hover:bg-brand-700 text-white font-bold transition-all duration-200 inline-flex items-center justify-center gap-2 focus:outline-none shadow-button hover:shadow-button-hover"
          >
            Return to Dashboard <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      
      {/* Top Header navbar */}
      <Navbar 
        onSearch={setSearchQuery} 
        searchQuery={searchQuery} 
        onLogout={handleLogout}
        userEmail={user?.email}
      />

      {/* Main Container Layout */}
      <main className="flex-1">
        
        {/* Banner Alert if query search */}
        {searchQuery && (
          <div className="bg-brand-50 border-b border-brand-100 py-3 text-center">
            <span className="text-xs sm:text-sm font-semibold text-brand-700 flex items-center justify-center gap-1.5">
              <Info className="h-4 w-4" /> Filter active for: "{searchQuery}". Try editing the billing fields below.
            </span>
          </div>
        )}

        {/* Main 2-Column Responsive checkout */}
        <ResponsiveLayout>
          
          {/* Left Billing details form */}
          <BillingForm
            formData={formData}
            errors={errors}
            onChange={handleInputChange}
          />

          {/* Right Order Summary & pricing totals */}
          <OrderSummaryCard
            plan={activePlan}
            onPlanToggle={handlePlanToggle}
            walletChecked={walletChecked}
            onWalletToggle={handleWalletToggle}
            walletBalance={walletBalance}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={handleApplyCoupon}
            onRemoveCoupon={handleRemoveCoupon}
            onSubmitPayment={handleSubmitPayment}
            loading={paymentState === 'processing'}
          />

        </ResponsiveLayout>
      </main>

      {/* Footer bar */}
      <footer className="border-t border-slate-200/60 bg-white py-6 text-center text-xs font-semibold text-slate-400 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© 2026 ApexCore Ltd. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Support Portal</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
