"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  Car,
  FileText,
  History,
  ShoppingCart,
  User,
  LogIn,
  Layers,
} from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: "Főoldal", href: "/", icon: Car },
    { name: "Generációk", href: "/generations", icon: Layers },
    // { name: "Blog", href: "/blog", icon: FileText },
    { name: "Történelem", href: "/history", icon: History },
    // { name: "Galéria", href: "/gallery", icon: Car },
    // { name: "Eladó", href: "/for-sale", icon: ShoppingCart },
  ];

  return (
    <header className="bg-white shadow-lg border-b-2 border-mini-green">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-mini-green rounded-full flex items-center justify-center">
                <Car className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-mini-black">
                Mini Coopers Hungary
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-1 text-gray-700 hover:text-mini-green transition-colors duration-200 font-medium"
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Auth Buttons */}
          {/*}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/login"
              className="flex items-center space-x-1 text-gray-700 hover:text-mini-green transition-colors duration-200"
            >
              <LogIn className="w-4 h-4" />
              <span>Bejelentkezés</span>
            </Link>
            <Link
              href="/register"
              className="mini-button"
            >
              Regisztráció
            </Link>
          </div>
          */}

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-mini-green transition-colors duration-200"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:text-mini-green hover:bg-gray-50 transition-colors duration-200 rounded-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-gray-200">
                <Link
                  href="/login"
                  className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:text-mini-green hover:bg-gray-50 transition-colors duration-200 rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <LogIn className="w-4 h-4" />
                  <span>Bejelentkezés</span>
                </Link>
                <Link
                  href="/register"
                  className="flex items-center space-x-2 px-3 py-2 text-mini-green hover:bg-green-50 transition-colors duration-200 rounded-md font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <User className="w-4 h-4" />
                  <span>Regisztráció</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
