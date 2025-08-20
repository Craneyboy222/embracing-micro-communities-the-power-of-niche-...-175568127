type ValidationResult<T> = Partial<Record<keyof T, string>>;

export const useValidation = <T>() => {
  const validate = (values: T): ValidationResult<T> => {
    const errors: ValidationResult<T> = {};
    // Add your validation logic here
    return errors;
  };

  return validate;
};