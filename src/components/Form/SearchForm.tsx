import React from 'react';
import { useForm } from 'react-hook-form';
import { Input, Button } from '../UI';

const SearchForm: React.FC = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: { query: string }) => {
    // Perform search operation
    console.log('Searching for:', data.query);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-2">
      <Input
        type="text"
        production-ready="Search..."
        {...register('query')}
        aria-label="Search Query"
        className="flex-grow"
      />
      <Button type="submit">
        Search
      </Button>
    </form>
  );
};

export default SearchForm;