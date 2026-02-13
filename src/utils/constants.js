// Application Constants

// Stock Status
export const STOCK_STATUS = {
  IN_STOCK: 'In Stock',
  LOW_STOCK: 'Low Stock',
  OUT_OF_STOCK: 'Out of Stock',
};

// User Types
export const USER_TYPES = {
  STUDENT: 'Student',
  FACULTY: 'Faculty',
};

// Gender Options
export const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

// Categories
export const CATEGORIES = [
  'Electronics',
  'Mechanical',
  'Civil',
  'Chemical',
  'Computer Hardware',
  'Software',
  'Consumables',
  'Safety Equipment',
  'Measurement Tools',
  'Others',
];

// Branches
export const BRANCHES = [
  'Computer Science',
  'Electronics',
  'Mechanical',
  'Civil',
  'Electrical',
  'Chemical',
  'Information Technology',
  'Biotech',
  'Aerospace',
  'Others',
];

// Items per page for pagination
export const ITEMS_PER_PAGE = 10;

// Date format
export const DATE_FORMAT = 'yyyy-MM-dd';
export const DISPLAY_DATE_FORMAT = 'dd MMM yyyy';

// Toast notification duration (ms)
export const TOAST_DURATION = 3000;

// Chart colors
export const CHART_COLORS = {
  primary: 'rgba(13, 110, 253, 0.8)',
  success: 'rgba(25, 135, 84, 0.8)',
  warning: 'rgba(255, 193, 7, 0.8)',
  danger: 'rgba(220, 53, 69, 0.8)',
  info: 'rgba(13, 202, 240, 0.8)',
  secondary: 'rgba(108, 117, 125, 0.8)',
};

// Validation patterns
export const VALIDATION_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  MOBILE: /^[0-9]{10}$/,
  ALPHANUMERIC: /^[a-zA-Z0-9]+$/,
};
