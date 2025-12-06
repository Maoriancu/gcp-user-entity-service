// Validation utility functions

export const validateEmail = (email: string): string | null => {
  if (!email.trim()) {
    return 'Email is required';
  }
  
  // RFC 5322 compliant email regex (simplified but comprehensive)
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  
  if (!emailRegex.test(email.trim())) {
    return 'Please enter a valid email address';
  }
  
  // Additional check for length
  if (email.length > 254) {
    return 'Email address is too long';
  }
  
  return null;
};

export const validateName = (name: string, fieldName: string): string | null => {
  if (!name.trim()) {
    return `${fieldName} is required`;
  }
  
  const trimmed = name.trim();
  
  // Check length
  if (trimmed.length < 2) {
    return `${fieldName} must be at least 2 characters`;
  }
  
  if (trimmed.length > 50) {
    return `${fieldName} must be less than 50 characters`;
  }
  
  // Allow letters, spaces, hyphens, apostrophes, and some accented characters
  // This covers most international names
  const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
  
  if (!nameRegex.test(trimmed)) {
    return `${fieldName} can only contain letters, spaces, hyphens, and apostrophes`;
  }
  
  // Check for consecutive special characters (more than one hyphen or apostrophe in a row)
  if (/['-]{2,}/.test(trimmed)) {
    return `${fieldName} cannot contain consecutive special characters`;
  }
  
  // Check that it doesn't start or end with special characters
  if (/^['-]|['-]$/.test(trimmed)) {
    return `${fieldName} cannot start or end with special characters`;
  }
  
  // Check that it contains at least one letter (not just special characters)
  if (!/[a-zA-ZÀ-ÿ]/.test(trimmed)) {
    return `${fieldName} must contain at least one letter`;
  }
  
  return null;
};

export const validatePhone = (phone: string): string | null => {
  if (!phone || !phone.trim()) {
    return null; // Phone is optional
  }
  
  const trimmed = phone.trim();
  
  // Remove common phone formatting characters for validation
  const cleaned = trimmed.replace(/[\s\-\(\)\.\+]/g, '');
  
  // Check if it's all digits (after removing formatting)
  if (!/^\d+$/.test(cleaned)) {
    return 'Phone number can only contain digits and formatting characters (spaces, hyphens, parentheses, dots, or +)';
  }
  
  // Check length (10-15 digits is standard for international numbers)
  if (cleaned.length < 10) {
    return 'Phone number must contain at least 10 digits';
  }
  
  if (cleaned.length > 15) {
    return 'Phone number cannot exceed 15 digits';
  }
  
  // If it starts with +, it should be followed by country code
  if (trimmed.startsWith('+')) {
    if (cleaned.length < 11) {
      return 'International phone numbers must include country code';
    }
  }
  
  return null;
};

