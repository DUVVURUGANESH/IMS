import { VALIDATION_PATTERNS } from './constants';

// Email validation
export const validateEmail = (email) => {
  if (!email) {
    return 'Email is required';
  }
  if (!VALIDATION_PATTERNS.EMAIL.test(email)) {
    return 'Please enter a valid email address';
  }
  return '';
};

// Password validation
export const validatePassword = (password) => {
  if (!password) {
    return 'Password is required';
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters long';
  }
  return '';
};

// Required field validation
export const validateRequired = (value, fieldName) => {
  if (!value || (typeof value === 'string' && !value.trim())) {
    return `${fieldName} is required`;
  }
  return '';
};

// Number validation
export const validateNumber = (value, fieldName, min = 0) => {
  if (!value && value !== 0) {
    return `${fieldName} is required`;
  }
  const num = Number(value);
  if (isNaN(num)) {
    return `${fieldName} must be a number`;
  }
  if (num < min) {
    return `${fieldName} must be at least ${min}`;
  }
  return '';
};

// Positive number validation
export const validatePositiveNumber = (value, fieldName) => {
  return validateNumber(value, fieldName, 1);
};

// Mobile number validation
export const validateMobile = (mobile) => {
  if (!mobile) {
    return 'Mobile number is required';
  }
  if (!VALIDATION_PATTERNS.MOBILE.test(mobile)) {
    return 'Please enter a valid 10-digit mobile number';
  }
  return '';
};

// Date validation
export const validateDate = (date, fieldName = 'Date') => {
  if (!date) {
    return `${fieldName} is required`;
  }
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (selectedDate > today) {
    return `${fieldName} cannot be in the future`;
  }
  return '';
};

// Future date validation
export const validateFutureDate = (date, fieldName = 'Date') => {
  if (!date) {
    return `${fieldName} is required`;
  }
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (selectedDate < today) {
    return `${fieldName} must be today or in the future`;
  }
  return '';
};

// Quantity validation against available stock
export const validateQuantityAgainstStock = (quantity, availableStock, fieldName = 'Quantity') => {
  const error = validatePositiveNumber(quantity, fieldName);
  if (error) return error;
  
  const qty = Number(quantity);
  const available = Number(availableStock);
  
  if (qty > available) {
    return `${fieldName} cannot exceed available stock (${available})`;
  }
  return '';
};
