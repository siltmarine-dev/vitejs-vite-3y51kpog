// src/pages/Sales.tsx

import React, { useEffect, useState } from 'react';
import { getData, addItem } from '../utils/storage';

interface Customer {
  id: number;
  name: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

interface Sale {
  id: number;
  customerId: number;
  productId: number;
  qty: number;
  total: number;
}

const Sales: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);

  const [customerId, setCustomerId] = useState<number>(0);
  const [productId, setProductId] = useState<number>(0);
  const [qty, setQty] = useState<number>(1);

  useEffect(() => {
    setCustomers(getData<Customer>('customers'));
    setProducts(getData<Product>('products'));
    setSales(getData<Sale>('salesOrders'));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerId || !productId || qty <= 0) {
      alert('Please select customer, product, and quantity > 0');
      return;
    }

    const product = products.find((p) => p.id === productId);
    if (!product) return;

    if (qty > product.stock) {
      alert(`Not enough stock! Available: ${product.stock}`);
      return;
    }

    const total = product.price * qty;

    const newSale: Sale = {
      id: Date.now(),
      customerId,
      productId,
      qty,
      total,
    };

    addItem<Sale>('salesOrders', newSale);
    setSales(getData<Sale>('salesOrders'));

    setCustomerId(0);
    setProductId(0);
    setQty(1);
  };

  const getCustomerName = (id: number) =>
    customers.find((c) => c.id === id)?.name || 'Unknown';

  const getProductName = (id: number) =>
    products.find((p) => p.id === id)?.name || 'Unknown';

  return (
    <div style={{ padding: 20 }}>
      <h2>💰 Sales Orders</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <select value={customerId} onChange={(e) => setCustomerId(Number(e.target.value))}>
          <option value={0}>Select Customer</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select value={productId} onChange={(e) => setProductId(Number(e.target.value))}>
          <option value={0}>Select Product</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} (${p.price}) - Stock: {p.stock}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Quantity"
          min={1}
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
          required
        />

        <button type="submit">Add Sale</button>
      </form>

      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Total ($)</th>
          </tr>
        </thead>
        <tbody>
          {sales.length === 0 ? (
            <tr>
              <td colSpan={4}>No sales recorded yet.</td>
            </tr>
          ) : (
            sales.map((sale) => (
              <tr key={sale.id}>
                <td>{getCustomerName(sale.customerId)}</td>
                <td>{getProductName(sale.productId)}</td>
                <td>{sale.qty}</td>
                <td>{sale.total.toFixed(2)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Sales;
