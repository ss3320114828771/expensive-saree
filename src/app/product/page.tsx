'use client'

import { useState } from 'react'
import ProductCard from '@/components/ui/ProductCard'

const products = [
  {
    id: 1,
    name: 'Premium Silk Saree',
    price: 'PKR 15,000',
    image: 'n1.jpeg',
    category: 'Silk',
  },
  {
    id: 2,
    name: 'Designer Georgette',
    price: 'PKR 12,500',
    image: 'n2.jpeg',
    category: 'Georgette',
  },
  {
    id: 3,
    name: 'Embroidered Chiffon',
    price: 'PKR 18,000',
    image: 'n3.jpeg',
    category: 'Chiffon',
  },
  {
    id: 4,
    name: 'Banarasi Silk',
    price: 'PKR 22,000',
    image: 'n4.jpeg',
    category: 'Banarasi',
  },
  {
    id: 5,
    name: 'Party Wear Saree',
    price: 'PKR 20,000',
    image: 'n5.jpeg',
    category: 'Party Wear',
  },
  {
    id: 6,
    name: 'Wedding Collection',
    price: 'PKR 25,000',
    image: '/images/n6.jpeg',
    category: 'Wedding',
  },
  {
    id: 7,
    name: 'Kanjivaram Silk',
    price: 'PKR 30,000',
    image: '/images/n1.jpeg',
    category: 'Kanjivaram',
  },
  {
    id: 8,
    name: 'Designer Lehenga',
    price: 'PKR 35,000',
    image: '/images/n2.jpeg',
    category: 'Lehenga',
  },
  {
    id: 9,
    name: 'Printed Chiffon',
    price: 'PKR 10,000',
    image: 'n3.jpeg',
    category: 'Chiffon',
  },
]

const categories = ['All', 'Silk', 'Georgette', 'Chiffon', 'Banarasi', 'Party Wear', 'Wedding', 'Kanjivaram', 'Lehenga']

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
              Our Collection
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our exclusive range of imported sarees
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 justify-between items-center">
          {/* Search Bar */}
          <div className="relative w-full sm:w-96">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-full border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all duration-300"
            />
            <svg
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-purple-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-500">No products found</p>
          </div>
        )}
      </div>
    </div>
  )
}