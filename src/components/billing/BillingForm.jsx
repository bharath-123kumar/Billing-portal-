import React from 'react';
import { Building2, Mail, FileText, Hash, Home, Map, MapPin, Globe } from 'lucide-react';
import Card from '../common/Card';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';

/**
 * Premium BillingForm component with segmented inputs, specific icons, and real-time validation highlights
 */
const BillingForm = ({ formData, errors, onChange }) => {
  
  // Custom states list for India, US, and generic countries
  const statesList = [
    { value: 'Maharashtra', label: 'Maharashtra (MH)' },
    { value: 'Delhi', label: 'Delhi (DL)' },
    { value: 'Karnataka', label: 'Karnataka (KA)' },
    { value: 'Tamil Nadu', label: 'Tamil Nadu (TN)' },
    { value: 'Telangana', label: 'Telangana (TS)' },
    { value: 'California', label: 'California (CA)' },
    { value: 'New York', label: 'New York (NY)' },
    { value: 'Texas', label: 'Texas (TX)' },
  ];

  const countriesList = [
    { value: 'India', label: 'India' },
    { value: 'United States', label: 'United States' },
    { value: 'United Kingdom', label: 'United Kingdom' },
    { value: 'Singapore', label: 'Singapore' },
  ];

  return (
    <Card className="lg:col-span-7 flex flex-col gap-8" padding="p-6 sm:p-10">
      
      {/* Form Section Title */}
      <div className="flex flex-col gap-1.5 border-b border-slate-100 pb-5 text-left">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Billing Details</h2>
        <p className="text-sm font-medium text-slate-400">Please provide your official company details and registered billing address below.</p>
      </div>

      <form className="flex flex-col gap-7 text-left" onSubmit={(e) => e.preventDefault()}>
        
        {/* Section 1: Business Identity */}
        <div className="flex flex-col gap-5">
          <h3 className="text-xs font-bold text-brand-600 uppercase tracking-widest">Business Identity</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InputField
              label="Company Name"
              id="companyName"
              placeholder="e.g. Acme Corporation"
              value={formData.companyName}
              onChange={onChange}
              error={errors.companyName}
              required
              icon={Building2}
            />
            <InputField
              label="Billing Email"
              id="email"
              type="email"
              placeholder="e.g. billing@acme.com"
              value={formData.email}
              onChange={onChange}
              error={errors.email}
              required
              icon={Mail}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InputField
              label="GST Number"
              id="gstNumber"
              placeholder="e.g. 27AAAAA1111A1Z1"
              value={formData.gstNumber}
              onChange={onChange}
              error={errors.gstNumber}
              icon={FileText}
            />
            <InputField
              label="PAN Number"
              id="panNumber"
              placeholder="e.g. ABCDE1234F"
              value={formData.panNumber}
              onChange={onChange}
              error={errors.panNumber}
              required
              icon={Hash}
            />
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-100 my-2"></div>

        {/* Section 2: Address Information */}
        <div className="flex flex-col gap-5">
          <h3 className="text-xs font-bold text-brand-600 uppercase tracking-widest">Registered Address</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <InputField
              label="Premise/House No"
              id="houseNo"
              placeholder="e.g. Suite 401, Level 4"
              value={formData.houseNo}
              onChange={onChange}
              error={errors.houseNo}
              required
              icon={Home}
              className="md:col-span-1"
            />
            <InputField
              label="Street/Area"
              id="street"
              placeholder="e.g. Tech Park Phase II, Outer Ring Rd"
              value={formData.street}
              onChange={onChange}
              error={errors.street}
              required
              icon={Map}
              className="md:col-span-2"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InputField
              label="City"
              id="city"
              placeholder="e.g. Bangalore"
              value={formData.city}
              onChange={onChange}
              error={errors.city}
              required
              icon={MapPin}
            />
            <SelectField
              label="State/Region"
              id="state"
              placeholder="Select State"
              options={statesList}
              value={formData.state}
              onChange={onChange}
              error={errors.state}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <SelectField
              label="Country"
              id="country"
              placeholder="Select Country"
              options={countriesList}
              value={formData.country}
              onChange={onChange}
              error={errors.country}
              required
            />
            <InputField
              label="PIN/Postal Code"
              id="pinCode"
              placeholder="e.g. 560001"
              value={formData.pinCode}
              onChange={onChange}
              error={errors.pinCode}
              required
              icon={Globe}
            />
          </div>
        </div>

      </form>
    </Card>
  );
};

export default BillingForm;
