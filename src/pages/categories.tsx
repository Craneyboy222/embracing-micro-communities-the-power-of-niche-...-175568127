import { useEffect, useState } from 'react';
import axios from 'axios';
import { Category } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import Link from 'next/link';

const CategoriesPage = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/api/categories')
      .then(response => {
        setCategories(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load categories.');
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Categories</h1>
      <ul className="list-disc pl-6">
        {categories.map(category => (
          <li key={category.id} className="mb-2">
            <Link href={`/categories/${category.id}`} passHref>
              <a className="text-blue-600 hover:underline">{category.name}</a>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoriesPage;
