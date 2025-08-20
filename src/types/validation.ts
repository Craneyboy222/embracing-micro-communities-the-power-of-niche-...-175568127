/* Validation types */

/**
 * Represents validation errors for a field.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents the result of a validation.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}