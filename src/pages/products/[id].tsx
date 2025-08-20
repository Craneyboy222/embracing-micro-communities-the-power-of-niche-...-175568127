import React from 'react';
import { GetServerSideProps } from 'next';
import Layout from '../../components/Layout';
import { fetchProductById } from '../../services/api';
import { Product } from '../../types';

interface ProductDetailPageProps {
  product: Product;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product }) => {
  return (
    <Layout title={product.name}>
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold mb-4">{product.name}</h1>
        <p>{product.description}</p>
        <p className="text-lg font-bold mt-4">Price: ${product.price}</p>
      </div>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params;
  const product = await fetchProductById(id);

  return {
    props: {
      product,
    },
  };
};

export default ProductDetailPage;
