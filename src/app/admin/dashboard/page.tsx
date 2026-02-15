'use client'

import { useState } from 'react'
import Link from 'next/link'
import GradientBox from '@/components/ui/GradientBox'
import { GradientText } from '@/components/ui/GradientBox'

interface Stat {
  label: string
  value: string
  icon: string
  color: string
}

interface Order {
  id: string
  customer: string
  amount: string
  status: 'Delivered' | 'Processing' | 'Shipped' | 'Pending'
  date: string
}

interface Product {
  id: number
  name: string
  price: string
  stock: number
  category: string
}

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  orders: number
  joined: string
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'customers'>('overview')

  const stats: Stat[] = [
    { label: 'Total Products', value: '156', icon: '📦', color: 'from-blue-600 to-cyan-600' },
    { label: 'Total Orders', value: '89', icon: '🛒', color: 'from-green-600 to-teal-600' },
    { label: 'Total Customers', value: '234', icon: '👥', color: 'from-purple-600 to-pink-600' },
    { label: 'Revenue', value: 'PKR 1.2M', icon: '💰', color: 'from-yellow-600 to-orange-600' },
  ]

  const recentOrders: Order[] = [
    { id: '#001', customer: 'Fatima Khan', amount: 'PKR 15,000', status: 'Delivered', date: '2024-01-15' },
    { id: '#002', customer: 'Ayesha Malik', amount: 'PKR 12,500', status: 'Processing', date: '2024-01-14' },
    { id: '#003', customer: 'Sara Ahmed', amount: 'PKR 18,000', status: 'Shipped', date: '2024-01-13' },
    { id: '#004', customer: 'Zainab Ali', amount: 'PKR 22,000', status: 'Pending', date: '2024-01-12' },
    { id: '#005', customer: 'Maria Khan', amount: 'PKR 25,000', status: 'Delivered', date: '2024-01-11' },
  ]

  const products: Product[] = [
    { id: 1, name: 'Premium Silk Saree', price: 'PKR 15,000', stock: 45, category: 'Silk' },
    { id: 2, name: 'Designer Georgette', price: 'PKR 12,500', stock: 30, category: 'Georgette' },
    { id: 3, name: 'Embroidered Chiffon', price: 'PKR 18,000', stock: 25, category: 'Chiffon' },
    { id: 4, name: 'Banarasi Silk', price: 'PKR 22,000', stock: 20, category: 'Banarasi' },
    { id: 5, name: 'Party Wear Saree', price: 'PKR 20,000', stock: 15, category: 'Party Wear' },
  ]

  const customers: Customer[] = [
    { id: '#001', name: 'Fatima Khan', email: 'fatima@email.com', phone: '0300-1234567', orders: 5, joined: '2023-01-15' },
    { id: '#002', name: 'Ayesha Malik', email: 'ayesha@email.com', phone: '0301-2345678', orders: 3, joined: '2023-02-20' },
    { id: '#003', name: 'Sara Ahmed', email: 'sara@email.com', phone: '0302-3456789', orders: 4, joined: '2023-03-10' },
    { id: '#004', name: 'Zainab Ali', email: 'zainab@email.com', phone: '0303-4567890', orders: 2, joined: '2023-04-05' },
  ]

  const getStatusColor = (status: Order['status']): string => {
    const colors = {
      Delivered: 'bg-green-100 text-green-800',
      Processing: 'bg-blue-100 text-blue-800',
      Shipped: 'bg-purple-100 text-purple-800',
      Pending: 'bg-yellow-100 text-yellow-800',
    }
    return colors[status]
  }

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab)
  }

  const StatCard = ({ stat }: { stat: Stat }) => (
    <div className={`bg-gradient-to-r ${stat.color} rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all duration-300`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-white/80 mb-1">{stat.label}</p>
          <p className="text-3xl font-bold">{stat.value}</p>
        </div>
        <span className="text-4xl">{stat.icon}</span>
      </div>
    </div>
  )

  const TabButton = ({ tab, label }: { tab: typeof activeTab; label: string }) => (
    <button
      onClick={() => handleTabChange(tab)}
      className={`px-6 py-4 font-semibold capitalize transition-all duration-300 ${
        activeTab === tab
          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
          : 'text-gray-600 hover:bg-purple-50'
      }`}
    >
      {label}
    </button>
  )

  const OverviewTab = () => (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Welcome Back, Admin!</h2>
      <p className="text-gray-600 mb-6">Here's what's happening with your store today.</p>
      
      {/* Recent Orders */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Order ID</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Customer</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Amount</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentOrders.slice(0, 4).map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{order.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{order.customer}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{order.amount}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const ProductsTab = () => (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Products Management</h2>
        <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-green-400 hover:to-blue-500 transform hover:scale-105 transition-all duration-300">
          + Add New Product
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Product Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Price</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Stock</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Category</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm text-gray-600">{product.id}</td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{product.name}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{product.price}</td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  <span className={product.stock < 20 ? 'text-orange-600 font-semibold' : 'text-gray-600'}>
                    {product.stock}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{product.category}</td>
                <td className="px-4 py-3 text-sm">
                  <button className="text-blue-600 hover:text-blue-800 mr-3 transition-colors">Edit</button>
                  <button className="text-red-600 hover:text-red-800 transition-colors">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  const OrdersTab = () => (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">All Orders</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Order ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Customer</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Amount</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Date</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {recentOrders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{order.id}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{order.customer}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{order.amount}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{order.date}</td>
                <td className="px-4 py-3 text-sm">
                  <button className="text-blue-600 hover:text-blue-800 mr-3 transition-colors">View</button>
                  <button className="text-green-600 hover:text-green-800 transition-colors">Update</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  const CustomersTab = () => (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Customers</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Email</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Phone</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Orders</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {customers.map((customer) => (
              <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm text-gray-600">{customer.id}</td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{customer.name}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{customer.email}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{customer.phone}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{customer.orders}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{customer.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  const QuickActionButton = ({ icon, label }: { icon: string; label: string }) => (
    <button className="p-4 bg-purple-50 rounded-xl text-center hover:bg-purple-100 transition-all duration-300 transform hover:scale-105">
      <span className="text-2xl block mb-2">{icon}</span>
      <span className="text-sm font-semibold text-gray-700">{label}</span>
    </button>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <GradientText variant="primary" as="h1" className="text-3xl sm:text-4xl font-bold">
            Admin Dashboard
          </GradientText>
          <Link
            href="/"
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:from-green-400 hover:to-blue-500 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            ← Back to Shop
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>

        {/* Tabs */}
        <GradientBox variant="primary" borderRadius="2xl" className="mb-8" animated={false}>
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="flex flex-wrap border-b border-gray-200">
              <TabButton tab="overview" label="Overview" />
              <TabButton tab="products" label="Products" />
              <TabButton tab="orders" label="Orders" />
              <TabButton tab="customers" label="Customers" />
            </div>

            <div className="p-6">
              {activeTab === 'overview' && <OverviewTab />}
              {activeTab === 'products' && <ProductsTab />}
              {activeTab === 'orders' && <OrdersTab />}
              {activeTab === 'customers' && <CustomersTab />}
            </div>
          </div>
        </GradientBox>

        {/* Quick Actions */}
        <GradientBox variant="secondary" borderRadius="2xl" animated={false}>
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <QuickActionButton icon="📦" label="Add Product" />
              <QuickActionButton icon="🛒" label="New Order" />
              <QuickActionButton icon="📊" label="Reports" />
              <QuickActionButton icon="⚙️" label="Settings" />
            </div>
          </div>
        </GradientBox>
      </div>
    </div>
  )
}