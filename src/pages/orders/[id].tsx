import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Order } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';
import { formatCurrency } from '../../utils/formatters';

const OrderDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/orders/${id}`)
        .then(response => {
          setOrder(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError('Failed to load order details.');
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Order Details</h1>
      {order && (
        <div className="bg-white shadow-md rounded p-6">
          <p className="mb-2"><strong>Order ID:</strong> {order.id}</p>
          <p className="mb-2"><strong>Status:</strong> {order.status}</p>
          <p className="mb-2"><strong>Total:</strong> {formatCurrency(order.total)}</p>
          <p className="mb-2"><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
          {/* Additional order details here */}
        </div>
      )}
    </div>
  );
};

export default OrderDetailPage;
