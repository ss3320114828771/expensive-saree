'use client'

import { useState } from 'react'
import Link from 'next/link'

const categories = [
  {
    name: 'Silk Sarees',
    image: '/images/n1.jpeg',
    count: '50+ Designs',
    color: 'from-purple-600 to-pink-600',
  },
  {
    name: 'Georgette',
    image: '/images/n2.jpeg',
    count: '40+ Designs',
    color: 'from-blue-600 to-cyan-600',
  },
  {
    name: 'Chiffon',
    image: '/images/n3.jpeg',
    count: '35+ Designs',
    color: 'from-green-600 to-teal-600',
  },
]

export default function CategoryShowcase() {
  const [activeCategory, setActiveCategory] = useState<number | null>(null)

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-green-300 bg-clip-text text-transparent">
              Shop by Category
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div
              key={category.name}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105"
              onMouseEnter={() => setActiveCategory(index)}
              onMouseLeave={() => setActiveCategory(null)}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 group-hover:opacity-80 transition-opacity duration-300`}></div>
              
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {category.name}
                </h3>
                <p className="text-white/90 mb-4">
                  {category.count}
                </p>
                <Link
                  href={`/product?category=${category.name.toLowerCase()}`}
                  className="inline-flex items-center text-white font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                >
                  Explore Collection →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}