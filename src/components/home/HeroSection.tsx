'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  if (!mounted) {
    return (
      <section className="relative min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-900">
        <div className="container mx-auto px-4 py-12">
          <div className="animate-pulse">
            <div className="h-20 bg-white/20 rounded w-3/4 mb-4"></div>
            <div className="h-20 bg-white/20 rounded w-1/2 mb-8"></div>
            <div className="h-12 bg-white/20 rounded w-48"></div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-red-900">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-0 -right-4 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        </div>
      </div>

      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full mix-blend-overlay filter blur-xl animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 300 + 50}px`,
              height: `${Math.random() * 300 + 50}px`,
              background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), rgba(255,255,255,0.2))`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 10}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-green-300 bg-clip-text text-transparent">
                Hafiz Sajid Syed's
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-red-300 bg-clip-text text-transparent">
                Imported Saree Shop
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-2xl mx-auto lg:mx-0">
              Discover the elegance of tradition with our premium collection of imported sarees.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/product"
                className="group relative px-8 py-4 rounded-full overflow-hidden bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 text-white font-bold text-lg hover:scale-105 transition-all duration-300"
              >
                Explore Collection
              </Link>

              <Link
                href="/about"
                className="px-8 py-4 rounded-full bg-white/10 backdrop-blur-lg border-2 border-white/20 text-white font-bold text-lg hover:bg-white/20 hover:scale-105 transition-all duration-300"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="relative h-[400px] sm:h-[500px] lg:h-[600px]">
            <div 
              className="relative w-full h-full transition-transform duration-200 ease-out"
              style={{
                transform: `rotateY(${mousePosition.x}deg) rotateX(${mousePosition.y}deg)`,
              }}
            >
              <div className="absolute top-0 left-0 w-64 h-80 rounded-2xl overflow-hidden shadow-2xl transform -rotate-12">
                <img src="n1.jpeg" alt="Saree 1" className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-20 right-0 w-64 h-80 rounded-2xl overflow-hidden shadow-2xl transform rotate-12">
                <img src="n2.jpeg" alt="Saree 2" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 left-20 w-64 h-80 rounded-2xl overflow-hidden shadow-2xl transform -rotate-6">
                <img src="n3.jpeg" alt="Saree 3" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}