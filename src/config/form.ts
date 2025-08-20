/* Form configuration */

export const FORM_CONFIG = {
  validation: {
    username: {
      minLength: 3,
      maxLength: 30
    },
    email: {
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password: {
      minLength: 8,
      requiresNumbers: true,
      requiresUppercase: true,
      requiresSpecialCharacters: true
    }
  },
  errorMessages: {
    requiredField: 'This field is required',
    invalidEmail: 'Please enter a valid email address',
    passwordStrength: 'Password must be at least 8 characters long and include numbers, uppercase letters, and special characters'
  }
};
