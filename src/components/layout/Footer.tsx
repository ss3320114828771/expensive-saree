import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
              Hafiz Sajid Syed
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Premium imported sarees for every occasion. Bringing elegance and tradition to your wardrobe since 2020.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center hover:from-pink-400 hover:to-pink-600 transform hover:scale-110 transition-all duration-300">
                <span className="text-xl">📘</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-400 to-pink-600 flex items-center justify-center hover:from-purple-400 hover:to-purple-600 transform hover:scale-110 transition-all duration-300">
                <span className="text-xl">📷</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center hover:from-yellow-400 hover:to-yellow-600 transform hover:scale-110 transition-all duration-300">
                <span className="text-xl">📱</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Products', 'About', 'Contact', 'Directions'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="text-gray-300 hover:text-yellow-300 transition-colors duration-300 flex items-center group">
                    <span className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Contact Info</h3>
            <div className="space-y-3">
              <p className="text-gray-300 flex items-start">
                <span className="mr-2">📞</span>
                <a href="tel:03084591993" className="hover:text-yellow-300 transition-colors">
                  0308 4591993
                </a>
              </p>
              <p className="text-gray-300 flex items-start">
                <span className="mr-2">✉️</span>
                <a href="mailto:sajidsyedhafizsajidsyed@gmail.com" className="hover:text-yellow-300 transition-colors break-all">
                  sajidsyedhafizsajidsyed@gmail.com
                </a>
              </p>
              <p className="text-gray-300 flex items-start">
                <span className="mr-2">📍</span>
                <span>
                  Village Adlana,<br />
                  Teh Bhawana,<br />
                  Dist Chiniot
                </span>
              </p>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Business Hours</h3>
            <div className="space-y-2 text-gray-300">
              <p className="flex justify-between">
                <span>Monday - Friday:</span>
                <span>9:00 AM - 9:00 PM</span>
              </p>
              <p className="flex justify-between">
                <span>Saturday:</span>
                <span>10:00 AM - 8:00 PM</span>
              </p>
              <p className="flex justify-between">
                <span>Sunday:</span>
                <span>11:00 AM - 6:00 PM</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-300 text-center md:text-left">
              © {currentYear} Hafiz Sajid Syed's Imported Saree Shop. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-gray-300 hover:text-yellow-300 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-300 hover:text-yellow-300 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}