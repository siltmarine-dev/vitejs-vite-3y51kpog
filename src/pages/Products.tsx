// src/pages/Products.tsx

import React, { useEffect, useState } from 'react';
import {
  getData,
  saveData,
  addItem,
  updateItem,
  deleteItem,
} from '../utils/storage';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<Omit<Product, 'id'>>({ name: '', price: 0, stock: 0 });
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    setProducts(getData<Product>('products'));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || form.price <= 0 || form.stock < 0) {
      alert('Please enter valid product data.');
      return;
    }

    if (editingId !== null) {
      const updated: Product = { id: editingId, ...form };
      updateItem<Product>('products', updated);
      setProducts(getData<Product>('products'));
      setEditingId(null);
    } else {
      const newId = Date.now(); // simple unique ID
      const newProduct: Product = { id: newId, ...form };
      addItem<Product>('products', newProduct);
      setProducts(getData<Product>('products'));
    }

    setForm({ name: '', price: 0, stock: 0 });
  };

  const handleEdit = (product: Product) => {
    setForm({ name: product.name, price: product.price, stock: product.stock });
    setEditingId(product.id);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteItem<Product>('products', id);
      setProducts(getData<Product>('products'));
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📦 Product Management</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
          required
        />
        <input
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
          required
        />
        <button type="submit">{editingId ? 'Update' : 'Add'} Product</button>
      </form>

      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price ($)</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 && (
            <tr>
              <td colSpan={4}>No products added yet.</td>
            </tr>
          )}
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.price.toFixed(2)}</td>
              <td>{product.stock}</td>
              <td>
                <button onClick={() => handleEdit(product)}>✏️ Edit</button>
                <button onClick={() => handleDelete(product.id)}>🗑️ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Products;
