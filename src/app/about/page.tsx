import Image from 'next/image'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
              About Hafiz Sajid Syed
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Bringing elegance and tradition to your wardrobe since 2020
          </p>
        </div>

        {/* Owner Information */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-500">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative h-96 md:h-full">
                <img
                  src="n1.jpeg"
                  alt="Hafiz Sajid Syed"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent"></div>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Hafiz Sajid Syed</h2>
                <p className="text-gray-600 mb-6">
                  Founder & CEO of Hafiz Sajid Syed's Imported Saree Shop. With over 5 years of experience in the fashion industry, I bring the finest imported sarees to Pakistan.
                </p>
                <div className="space-y-3">
                  <p className="flex items-center text-gray-700">
                    <span className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white mr-3">📞</span>
                    0308 4591993
                  </p>
                  <p className="flex items-center text-gray-700">
                    <span className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white mr-3">✉️</span>
                    sajidsyedhafizsajidsyed@gmail.com
                  </p>
                  <p className="flex items-center text-gray-700">
                    <span className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white mr-3">📍</span>
                    Village Adlana, Teh Bhawana, Dist Chiniot
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-all duration-500">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Story</h3>
            <p className="text-gray-600 leading-relaxed">
              Started in 2020 with a vision to bring the finest imported sarees to Pakistan, 
              Hafiz Sajid Syed's Imported Saree Shop has grown to become a trusted name in the 
              fashion industry. We carefully curate each piece from around the world to ensure 
              our customers get the best quality and design.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-all duration-500">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To provide high-quality imported sarees at affordable prices while maintaining 
              exceptional customer service. We believe every woman deserves to feel beautiful 
              and confident in her traditional attire.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { value: '500+', label: 'Products' },
            { value: '1000+', label: 'Happy Clients' },
            { value: '50+', label: 'Designs' },
            { value: '5+', label: 'Years Experience' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl shadow-lg p-6 text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-gray-600 mt-2">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white font-bold text-lg hover:from-green-400 hover:to-blue-500 transform hover:scale-105 transition-all duration-300 shadow-xl"
          >
            Get in Touch
            <span className="ml-2">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}