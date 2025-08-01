import Link from 'next/link'
import { Car, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-mini-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-mini-green rounded-full flex items-center justify-center">
                <Car className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Mini Coopers Hungary</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              A Mini Cooper rajongók közösségi oldala Magyarországon. 
              Blog bejegyzések, autó galéria, eladó autók és történelmi tartalmak.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-mini-green transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-mini-green transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-mini-green transition-colors duration-200">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Gyors linkek</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-mini-green transition-colors duration-200">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/history" className="text-gray-300 hover:text-mini-green transition-colors duration-200">
                  Történelem
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-300 hover:text-mini-green transition-colors duration-200">
                  Galéria
                </Link>
              </li>
              <li>
                <Link href="/for-sale" className="text-gray-300 hover:text-mini-green transition-colors duration-200">
                  Eladó autók
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kapcsolat</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-gray-300">
                <Mail className="w-4 h-4" />
                <span>info@minicoopershungary.hu</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <Phone className="w-4 h-4" />
                <span>+36 30 123 4567</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <MapPin className="w-4 h-4" />
                <span>Budapest, Magyarország</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Mini Coopers Hungary. Minden jog fenntartva.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-mini-green transition-colors duration-200 text-sm">
                Adatvédelem
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-mini-green transition-colors duration-200 text-sm">
                Használati feltételek
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
} 