import React, { useState } from 'react';
import { Mail, Lock, ShieldCheck, Zap, Info } from 'lucide-react';
import Card from './Card';
import InputField from './InputField';
import Button from './Button';
import { validateEmail } from '../../utils/validation';

/**
 * Premium Login component with elegant aesthetics, credential mock pre-fills, and animations
 */
const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('finance@acme.com');
  const [password, setPassword] = useState('password123');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email || !validateEmail(email)) {
      newErrors.email = 'Please enter a valid billing email address.';
    }

    if (!password || password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    // Simulate authentication processing latency
    setTimeout(() => {
      setLoading(false);
      onLogin({ email });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-md w-full flex flex-col gap-6 select-none">
        
        {/* Brand Logo with micro-animations */}
        <div className="flex items-center justify-center gap-3">
          <div className="relative group cursor-pointer">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-indigo-500 rounded-brand-sm blur opacity-25 group-hover:opacity-75 transition duration-300"></div>
            <div className="relative h-12 w-12 bg-brand-600 rounded-brand-sm flex items-center justify-center text-white shadow-button">
              <Zap className="h-6 w-6 fill-white/10" />
            </div>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xl font-bold tracking-tight text-slate-900 leading-none">ApexCore</span>
            <span className="text-[10px] font-semibold text-brand-600 uppercase tracking-widest mt-1">Billing Portal</span>
          </div>
        </div>

        {/* Login Form Card */}
        <Card className="flex flex-col gap-6" padding="p-6 sm:p-8" glass>
          
          <div className="flex flex-col gap-1 border-b border-slate-100 pb-4 text-left">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">Sign In to Checkout</h2>
            <p className="text-xs font-semibold text-slate-400">Enter your enterprise login credentials below.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
            
            <InputField
              label="Billing Email"
              id="email"
              type="email"
              placeholder="e.g. finance@acme.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
              }}
              error={errors.email}
              required
              icon={Mail}
            />

            <InputField
              label="Password"
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
              }}
              error={errors.password}
              required
              icon={Lock}
            />

            {/* Quick Demo Pre-fill Note */}
            <div className="p-3.5 rounded-brand-sm bg-brand-50/50 border border-brand-100/50 flex gap-2.5 text-xs text-brand-700 font-semibold leading-relaxed">
              <Info className="h-4.5 w-4.5 text-brand-500 shrink-0 mt-0.5" />
              <span>We pre-filled your mock credentials for convenient checkout testing! Simply click Sign In.</span>
            </div>

            {/* Submit Trigger */}
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={loading}
              className="w-full py-3.5 mt-2 font-bold tracking-wide"
            >
              Sign In to Billing Portal
            </Button>

          </form>

        </Card>

        {/* Security and SLA Badge */}
        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-semibold">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>Secure Multi-Factor Admin Portal Access</span>
        </div>

      </div>
    </div>
  );
};

export default Login;
