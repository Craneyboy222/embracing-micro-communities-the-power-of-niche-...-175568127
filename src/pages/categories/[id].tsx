import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Category, Product } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';

const CategoryDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/categories/${id}`)
        .then(response => {
          setCategory(response.data.category);
          setProducts(response.data.products);
          setLoading(false);
        })
        .catch(err => {
          setError('Failed to load category details.');
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Category Details</h1>
      {category && (
        <div className="bg-white shadow-md rounded p-6">
          <p className="mb-2"><strong>Name:</strong> {category.name}</p>
          <p className="mb-2"><strong>Description:</strong> {category.description}</p>
          <h2 className="text-xl font-bold mt-4 mb-2">Products</h2>
          <ul className="list-disc pl-6">
            {products.map(product => (
              <li key={product.id} className="mb-2">{product.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CategoryDetailPage;
