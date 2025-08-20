import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button, Input, Select } from '../UI';

const schema = yup.object().shape({
  orderNumber: yup.string().required('Order number is required'),
  customerName: yup.string().required('Customer name is required'),
  status: yup.string().oneOf(['Pending', 'Completed', 'Shipped']).required('Status is required'),
});

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: { orderNumber: string, customerName: string, status: string }) => {
    try {
      // Perform order creation operation
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Order Number"
        {...register('orderNumber')}
        error={errors.orderNumber?.message}
        aria-label="Order Number"
      />
      <Input
        label="Customer Name"
        {...register('customerName')}
        error={errors.customerName?.message}
        aria-label="Customer Name"
      />
      <Select
        label="Status"
        {...register('status')}
        error={errors.status?.message}
        aria-label="Order Status"
        options={[{ value: 'Pending', label: 'Pending' }, { value: 'Completed', label: 'Completed' }, { value: 'Shipped', label: 'Shipped' }]}
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Processing...' : 'Submit Order'}
      </Button>
    </form>
  );
};

export default OrderForm;