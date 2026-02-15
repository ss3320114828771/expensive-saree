'use client'

import { useState, useEffect } from 'react'

interface Testimonial {
  id: number
  name: string
  role: string
  content: string
  rating: number
  image: string
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const [mounted, setMounted] = useState(false)

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Fatima Khan',
      role: 'Happy Customer',
      content: 'Amazing quality sarees! The embroidery work is exquisite and the colors are vibrant. Highly recommended!',
      rating: 5,
      image: '/images/n1.jpeg',
    },
    {
      id: 2,
      name: 'Ayesha Malik',
      role: 'Regular Client',
      content: 'Best place for imported sarees in town. Great collection and reasonable prices.',
      rating: 5,
      image: '/images/n2.jpeg',
    },
    {
      id: 3,
      name: 'Sara Ahmed',
      role: 'Fashion Enthusiast',
      content: 'The customer service is excellent. They helped me choose the perfect saree.',
      rating: 5,
      image: '/images/n3.jpeg',
    },
  ]

  useEffect(() => {
    setMounted(true)
    
    const interval = setInterval(() => {
      handleNext()
    }, 5000)

    return () => clearInterval(interval)
  }, [currentIndex])

  const handleNext = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const handlePrevious = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      handleNext()
    }
    if (touchStart - touchEnd < -75) {
      handlePrevious()
    }
  }

  if (!mounted) {
    return (
      <section className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-10 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-96 mx-auto mb-8"></div>
            <div className="bg-white rounded-2xl p-8 max-w-2xl mx-auto">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 bg-gray-200 rounded-full"></div>
              </div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
              What Our Customers Say
            </span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            className="px-4"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className={`bg-white rounded-3xl shadow-2xl p-8 transition-all duration-500 ${
              isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
            }`}>
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-purple-600">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <p className="text-xl text-gray-700 mb-6 italic">
                  "{testimonials[currentIndex].content}"
                </p>

                <h3 className="text-2xl font-bold text-gray-800 mb-1">
                  {testimonials[currentIndex].name}
                </h3>
                <p className="text-gray-500">{testimonials[currentIndex].role}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAnimating(true)
                  setTimeout(() => {
                    setCurrentIndex(index)
                    setIsAnimating(false)
                  }, 500)
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-gradient-to-r from-purple-600 to-pink-600'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}