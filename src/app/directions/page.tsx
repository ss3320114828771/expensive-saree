'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function DirectionsPage() {
  const [activeTab, setActiveTab] = useState('map')

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
              Directions
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find your way to our store easily
          </p>
        </div>

        {/* Tabs */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setActiveTab('map')}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === 'map'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-purple-100'
              }`}
            >
              📍 Map View
            </button>
            <button
              onClick={() => setActiveTab('directions')}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === 'directions'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-purple-100'
              }`}
            >
              🗺️ Directions
            </button>
            <button
              onClick={() => setActiveTab('transport')}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === 'transport'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-purple-100'
              }`}
            >
              🚗 Transport
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto">
          {activeTab === 'map' && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Location</h2>
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27236.894567890123!2d72.8945678!3d31.5678901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDM0JzA0LjQiTiA3MsKwNTMnNDAuNCJF!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  className="w-full h-full"
                  title="Shop Location"
                ></iframe>
              </div>
              <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                <p className="text-gray-700">
                  <span className="font-bold">Address:</span> Village Adlana, Teh Bhawana, Dist Chiniot
                </p>
              </div>
            </div>
          )}

          {activeTab === 'directions' && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">From Bhawana City</h2>
                <ol className="space-y-4">
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 flex-shrink-0 mt-0.5">1</span>
                    <p className="text-gray-700">Head south on Main Road towards Adlana</p>
                  </li>
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 flex-shrink-0 mt-0.5">2</span>
                    <p className="text-gray-700">Continue for approximately 5 km</p>
                  </li>
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 flex-shrink-0 mt-0.5">3</span>
                    <p className="text-gray-700">Turn right at the Adlana Chowk</p>
                  </li>
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 flex-shrink-0 mt-0.5">4</span>
                    <p className="text-gray-700">Our shop is 200 meters ahead on the left side</p>
                  </li>
                </ol>
              </div>

              <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">From Chiniot City</h2>
                <ol className="space-y-4">
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 flex-shrink-0 mt-0.5">1</span>
                    <p className="text-gray-700">Take the Bhawana Road from Chiniot</p>
                  </li>
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 flex-shrink-0 mt-0.5">2</span>
                    <p className="text-gray-700">Continue for approximately 20 km</p>
                  </li>
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 flex-shrink-0 mt-0.5">3</span>
                    <p className="text-gray-700">Turn left at Adlana intersection</p>
                  </li>
                  <li className="flex items-start">
                    <span className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 flex-shrink-0 mt-0.5">4</span>
                    <p className="text-gray-700">Shop is 500 meters ahead on the right side</p>
                  </li>
                </ol>
              </div>
            </div>
          )}

          {activeTab === 'transport' && (
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                  🚗
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">By Car</h3>
                <p className="text-gray-600">
                  Ample parking space available right in front of the shop. Follow the main road from Bhawana or Chiniot.
                </p>
              </div>

              <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                  🚌
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">By Bus</h3>
                <p className="text-gray-600">
                  Regular bus service from Bhawana and Chiniot to Adlana. Get off at Adlana Chowk, walk 5 minutes.
                </p>
              </div>

              <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                  🛵
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">By Rickshaw</h3>
                <p className="text-gray-600">
                  Local rickshaws available from Bhawana and surrounding areas. Fare is approximately PKR 200-300.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Contact for Help */}
        <div className="max-w-4xl mx-auto mt-12 text-center">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Need Help Finding Us?</h3>
            <p className="mb-6">Call us anytime for assistance with directions</p>
            <a
              href="tel:03084591993"
              className="inline-flex items-center px-6 py-3 bg-white text-purple-600 rounded-full font-bold hover:bg-purple-100 transform hover:scale-105 transition-all duration-300"
            >
              📞 0308 4591993
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}