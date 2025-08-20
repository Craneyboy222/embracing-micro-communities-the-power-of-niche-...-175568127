import { useState } from 'react';
import { useValidation } from './useValidation';

interface FormState<T> {
  values: T;
  errors: Record<keyof T, string | null>;
}

export const useForm = <T extends Record<string, any>>(initialValues: T) => {
  const [formState, setFormState] = useState<FormState<T>>({ values: initialValues, errors: {} });
  const validate = useValidation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      values: { ...prev.values, [name]: value },
    }));
  };

  const handleSubmit = (callback: (values: T) => void) => (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(formState.values);
    if (Object.keys(validationErrors).length === 0) {
      callback(formState.values);
    } else {
      setFormState(prev => ({ ...prev, errors: validationErrors }));
    }
  };

  return { ...formState, handleChange, handleSubmit };
};