import React from 'react';
import { GetServerSideProps } from 'next';
import Layout from '../components/Layout';
import { fetchUserOrders } from '../services/api';
import { Order } from '../types';
import OrderCard from '../components/OrderCard';

interface OrdersPageProps {
  orders: Order[];
}

const OrdersPage: React.FC<OrdersPageProps> = ({ orders }) => {
  return (
    <Layout title="Orders">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold mb-4">Your Orders</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      </div>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const orders = await fetchUserOrders(context.req);

  return {
    props: {
      orders,
    },
  };
};

export default OrdersPage;
