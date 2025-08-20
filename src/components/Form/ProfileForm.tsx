import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button, Input, Textarea } from '../UI';

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  bio: yup.string().optional(),
  location: yup.string().optional(),
});

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: { name: string, bio: string, location: string }) => {
    try {
      // Perform profile update operation
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Name"
        {...register('name')}
        error={errors.name?.message}
        aria-label="Name"
      />
      <Textarea
        label="Bio"
        {...register('bio')}
        error={errors.bio?.message}
        aria-label="Bio"
      />
      <Input
        label="Location"
        {...register('location')}
        error={errors.location?.message}
        aria-label="Location"
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Saving...' : 'Save Profile'}
      </Button>
    </form>
  );
};

export default ProfileForm;