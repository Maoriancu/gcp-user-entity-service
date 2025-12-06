import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ async: false })
export class IsValidPhoneConstraint implements ValidatorConstraintInterface {
  validate(phone: string) {
    if (!phone || phone.trim().length === 0) {
      return true; // Optional field
    }

    const trimmed = phone.trim();

    // Remove common phone formatting characters for validation
    const cleaned = trimmed.replace(/[\s\-\(\)\.\+]/g, '');

    // Check if it's all digits (after removing formatting)
    if (!/^\d+$/.test(cleaned)) {
      return false;
    }

    // Check length (10-15 digits is standard for international numbers)
    if (cleaned.length < 10 || cleaned.length > 15) {
      return false;
    }

    // If it starts with +, it should be followed by country code (at least 11 digits total)
    if (trimmed.startsWith('+') && cleaned.length < 11) {
      return false;
    }

    return true;
  }

  defaultMessage() {
    return 'Phone number must be 10-15 digits and can include formatting (spaces, hyphens, parentheses, dots, or + for international)';
  }
}

export function IsValidPhone(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsValidPhoneConstraint,
    });
  };
}
