// src/pages/Dashboard.tsx

import React, { useEffect, useState } from 'react';
import { getData } from '../utils/storage';

interface Product { id: number }
interface Customer { id: number }
interface Sale { id: number }

const Dashboard: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);

  useEffect(() => {
    setProducts(getData<Product>('products'));
    setCustomers(getData<Customer>('customers'));
    setSales(getData<Sale>('salesOrders'));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>📊 Dashboard</h2>
      <ul>
        <li>Total Products: {products.length}</li>
        <li>Total Customers: {customers.length}</li>
        <li>Total Sales Orders: {sales.length}</li>
      </ul>
    </div>
  );
};

export default Dashboard;
