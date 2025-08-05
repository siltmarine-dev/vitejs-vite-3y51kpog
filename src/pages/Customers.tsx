// src/pages/Customers.tsx

import React, { useEffect, useState } from 'react';
import {
  getData,
  addItem,
  updateItem,
  deleteItem,
} from '../utils/storage';

interface Customer {
  id: number;
  name: string;
  email: string;
}

const Customers: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [form, setForm] = useState<Omit<Customer, 'id'>>({ name: '', email: '' });
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    setCustomers(getData<Customer>('customers'));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email.includes('@')) {
      alert('Please enter a valid name and email.');
      return;
    }

    if (editingId !== null) {
      const updated: Customer = { id: editingId, ...form };
      updateItem<Customer>('customers', updated);
      setCustomers(getData<Customer>('customers'));
      setEditingId(null);
    } else {
      const newId = Date.now();
      const newCustomer: Customer = { id: newId, ...form };
      addItem<Customer>('customers', newCustomer);
      setCustomers(getData<Customer>('customers'));
    }

    setForm({ name: '', email: '' });
  };

  const handleEdit = (customer: Customer) => {
    setForm({ name: customer.name, email: customer.email });
    setEditingId(customer.id);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this customer?')) {
      deleteItem<Customer>('customers', id);
      setCustomers(getData<Customer>('customers'));
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>👥 Customer Management</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Customer Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <button type="submit">{editingId ? 'Update' : 'Add'} Customer</button>
      </form>

      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.length === 0 && (
            <tr>
              <td colSpan={3}>No customers added yet.</td>
            </tr>
          )}
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>
                <button onClick={() => handleEdit(customer)}>✏️ Edit</button>
                <button onClick={() => handleDelete(customer.id)}>🗑️ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Customers;
