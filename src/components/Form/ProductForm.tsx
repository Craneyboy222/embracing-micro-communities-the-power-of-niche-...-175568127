import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button, Input, Textarea } from '../UI';

const schema = yup.object().shape({
  name: yup.string().required('Product name is required'),
  price: yup.number().positive('Price must be a positive number').required('Price is required'),
  description: yup.string().required('Description is required'),
});

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: { name: string, price: number, description: string }) => {
    try {
      // Perform product creation operation
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Product Name"
        {...register('name')}
        error={errors.name?.message}
        aria-label="Product Name"
      />
      <Input
        type="number"
        label="Price"
        {...register('price')}
        error={errors.price?.message}
        aria-label="Price"
      />
      <Textarea
        label="Description"
        {...register('description')}
        error={errors.description?.message}
        aria-label="Product Description"
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Saving...' : 'Save Product'}
      </Button>
    </form>
  );
};

export default ProductForm;