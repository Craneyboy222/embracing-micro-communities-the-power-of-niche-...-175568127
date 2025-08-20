import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button, Input } from '../UI';

const schema = yup.object().shape({
  username: yup.string().required('Username is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup.string().oneOf([yup.ref('password')], 'Passwords must match').required('Confirm password is required'),
});

const RegisterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: { username: string, email: string, password: string, confirmPassword: string }) => {
    try {
      // Perform registration operation
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Username"
        {...register('username')}
        error={errors.username?.message}
        aria-label="Username"
      />
      <Input
        type="email"
        label="Email"
        {...register('email')}
        error={errors.email?.message}
        aria-label="Email Address"
      />
      <Input
        type="password"
        label="Password"
        {...register('password')}
        error={errors.password?.message}
        aria-label="Password"
      />
      <Input
        type="password"
        label="Confirm Password"
        {...register('confirmPassword')}
        error={errors.confirmPassword?.message}
        aria-label="Confirm Password"
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Registering...' : 'Register'}
      </Button>
    </form>
  );
};

export default RegisterForm;