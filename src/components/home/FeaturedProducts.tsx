'use client'

import { useState } from 'react'
import Link from 'next/link'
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
    image: '/images/n3.jpeg',
    category: 'Chiffon',
  },
]

export default function FeaturedProducts() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
              Featured Collection
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}