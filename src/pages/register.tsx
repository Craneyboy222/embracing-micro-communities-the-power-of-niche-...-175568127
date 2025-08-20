import React from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import { registerUser } from '../services/api';

interface RegisterFormData {
  username: string;
  email: string;
  password: string;
}

const RegisterPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormData>();
  const router = useRouter();

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerUser(data);
      router.push('/login');
    } catch (error) {
      console.error(error);
      alert('Registration failed');
    }
  };

  return (
    <Layout title="Register">
      <div className="flex justify-center items-center h-screen">
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded shadow-md">
          <h1 className="text-xl font-bold mb-4">Register</h1>
          <div className="mb-4">
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
            <input type="text" id="username" {...register('username', { required: true })} className="mt-1 block w-full" />
            {errors.username && <span className="text-red-500 text-sm">Username is required</span>}
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" id="email" {...register('email', { required: true })} className="mt-1 block w-full" />
            {errors.email && <span className="text-red-500 text-sm">Email is required</span>}
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" id="password" {...register('password', { required: true })} className="mt-1 block w-full" />
            {errors.password && <span className="text-red-500 text-sm">Password is required</span>}
          </div>
          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded">Register</button>
        </form>
      </div>
    </Layout>
  );
};

export default RegisterPage;
