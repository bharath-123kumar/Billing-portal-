/**
 * Form Validation Utilities for Billing Checkout Form
 */

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePAN = (pan) => {
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return panRegex.test(pan.toUpperCase());
};

export const validateGST = (gst) => {
  if (!gst) return true; // Optional field
  const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return gstRegex.test(gst.toUpperCase());
};

export const validatePinCode = (pin, country) => {
  if (country === 'India') {
    return /^[1-9][0-9]{5}$/.test(pin);
  }
  // Generic standard postal code validation (5 to 10 alphanumeric characters)
  return /^[a-zA-Z0-9\s-]{5,10}$/.test(pin);
};

export const validateBillingForm = (data) => {
  const errors = {};

  if (!data.companyName || data.companyName.trim().length < 3) {
    errors.companyName = 'Company Name must be at least 3 characters.';
  }

  if (!data.email || !validateEmail(data.email)) {
    errors.email = 'Please enter a valid billing email address.';
  }

  if (data.gstNumber && !validateGST(data.gstNumber)) {
    errors.gstNumber = 'Please enter a valid 15-character Indian GSTIN.';
  }

  if (!data.panNumber || !validatePAN(data.panNumber)) {
    errors.panNumber = 'Please enter a valid 10-character PAN number (e.g. ABCDE1234F).';
  }

  if (!data.houseNo || data.houseNo.trim().length === 0) {
    errors.houseNo = 'House/Premise No is required.';
  }

  if (!data.street || data.street.trim().length === 0) {
    errors.street = 'Street details are required.';
  }

  if (!data.city || data.city.trim().length === 0) {
    errors.city = 'City is required.';
  }

  if (!data.state || data.state.trim().length === 0) {
    errors.state = 'State selection is required.';
  }

  if (!data.country || data.country.trim().length === 0) {
    errors.country = 'Country selection is required.';
  }

  if (!data.pinCode || !validatePinCode(data.pinCode, data.country)) {
    errors.pinCode = data.country === 'India' 
      ? 'Please enter a valid 6-digit PIN code.'
      : 'Please enter a valid postal code (5-10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
