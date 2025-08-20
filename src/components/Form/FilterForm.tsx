import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Select } from '../UI';

const FilterForm: React.FC = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: { category: string, sort: string }) => {
    // Perform filter operation
    console.log('Filtering with:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-4">
      <Select
        {...register('category')}
        aria-label="Category"
        options={[{ value: 'all', label: 'All' }, { value: 'tech', label: 'Tech' }, { value: 'health', label: 'Health' }]}
      />
      <Select
        {...register('sort')}
        aria-label="Sort By"
        options={[{ value: 'latest', label: 'Latest' }, { value: 'popular', label: 'Popular' }]}
      />
      <Button type="submit">
        Apply
      </Button>
    </form>
  );
};

export default FilterForm;