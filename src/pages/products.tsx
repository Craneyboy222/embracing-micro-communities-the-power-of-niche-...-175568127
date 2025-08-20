import React from 'react';
import { GetServerSideProps } from 'next';
import Layout from '../components/Layout';
import { fetchProducts } from '../services/api';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

interface ProductsPageProps {
  products: Product[];
}

const ProductsPage: React.FC<ProductsPageProps> = ({ products }) => {
  return (
    <Layout title="Products">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold mb-4">Products</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = async () => {
  const products = await fetchProducts();

  return {
    props: {
      products,
    },
  };
};

export default ProductsPage;
