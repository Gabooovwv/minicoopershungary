'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Car, ArrowLeft, User, Calendar, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { directusAPI } from '@/lib/directus'

// Mock gallery data
const galleryCars = [
  {
    id: 1,
    title: 'Mini Cooper S Classic',
    description: 'Egy gyönyörű, eredeti állapotban megőrzött Mini Cooper S, amely tökéletesen reprezentálja a 60-as évek stílusát és hangulatát.',
    model: 'Mini Cooper S',
    year: '1967',
    color: 'British Racing Green',
    modifications: 'Eredeti állapot, Cooper felnik, sportos ülések',
    owner: { first_name: 'Kovács', last_name: 'János' },
    date_created: '2024-01-15',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop'
    ]
  },
  {
    id: 2,
    title: 'Mini Cooper Countryman',
    description: 'Modern Mini Cooper Countryman, amely tökéletesen kombinálja a Mini karaktert a praktikusságával és a családi használatra való alkalmasságával.',
    model: 'Mini Cooper Countryman',
    year: '2022',
    color: 'Chili Red',
    modifications: 'Sport csomag, panoráma tető, navigáció',
    owner: { first_name: 'Nagy', last_name: 'Márta' },
    date_created: '2024-01-10',
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop'
    ]
  },
  {
    id: 3,
    title: 'Mini Cooper JCW',
    description: 'John Cooper Works verzió maximális teljesítménnyel és sportos felszereléssel. A Mini Cooper legizgalmasabb változata.',
    model: 'Mini Cooper JCW',
    year: '2023',
    color: 'Midnight Black',
    modifications: 'JCW sport kipufogó, Brembo fékek, sportos felfüggesztés',
    owner: { first_name: 'Szabó', last_name: 'Péter' },
    date_created: '2024-01-05',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop'
    ]
  },
  {
    id: 4,
    title: 'Mini Cooper Clubman',
    description: 'Elegáns Mini Cooper Clubman, amely a stílus és a praktikusság tökéletes egyensúlyát képviseli.',
    model: 'Mini Cooper Clubman',
    year: '2021',
    color: 'Moonwalk Grey',
    modifications: 'Személyre szabott belső, hangrendszer, LED világítás',
    owner: { first_name: 'Kiss', last_name: 'Anna' },
    date_created: '2023-12-28',
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop'
    ]
  },
  {
    id: 5,
    title: 'Mini Cooper Electric',
    description: 'A jövő Mini Cooper-je - teljesen elektromos hajtással, de megtartva a klasszikus Mini karaktert.',
    model: 'Mini Cooper SE',
    year: '2023',
    color: 'British Racing Green',
    modifications: 'Elektromos hajtás, 270 km hatótávolság, gyors töltés',
    owner: { first_name: 'Tóth', last_name: 'Gábor' },
    date_created: '2023-12-20',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop'
    ]
  },
  {
    id: 6,
    title: 'Mini Cooper Convertible',
    description: 'Nyitott tetejű Mini Cooper, amely tökéletes a nyári kikapcsolódáshoz és a városi kirándulásokhoz.',
    model: 'Mini Cooper Convertible',
    year: '2022',
    color: 'Chili Red',
    modifications: 'Elektromos tető, sportos ülések, hangrendszer',
    owner: { first_name: 'Varga', last_name: 'Eszter' },
    date_created: '2023-12-15',
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop'
    ]
  }
]

export default function GalleryPage() {
  const [selectedCar, setSelectedCar] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isViewerOpen, setIsViewerOpen] = useState(false)

  const openImageViewer = (car, imageIndex = 0) => {
    setSelectedCar(car)
    setCurrentImageIndex(imageIndex)
    setIsViewerOpen(true)
  }

  const closeImageViewer = () => {
    setIsViewerOpen(false)
    setSelectedCar(null)
    setCurrentImageIndex(0)
  }

  const nextImage = () => {
    if (selectedCar && selectedCar.images) {
      setCurrentImageIndex((prev) => 
        prev === selectedCar.images.length - 1 ? 0 : prev + 1
      )
    }
  }

  const prevImage = () => {
    if (selectedCar && selectedCar.images) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedCar.images.length - 1 : prev - 1
      )
    }
  }

  const goToImage = (index) => {
    setCurrentImageIndex(index)
  }

  const handleKeyDown = (e) => {
    if (!isViewerOpen) return
    
    switch (e.key) {
      case 'Escape':
        closeImageViewer()
        break
      case 'ArrowLeft':
        prevImage()
        break
      case 'ArrowRight':
        nextImage()
        break
    }
  }

  return (
    <div className="min-h-screen bg-gray-50" onKeyDown={handleKeyDown} tabIndex={0}>
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center space-x-4 mb-4">
            <Link
              href="/"
              className="text-mini-green hover:text-green-700 flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Vissza a főoldalra</span>
            </Link>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Autó Galéria
          </h1>
          <p className="text-lg text-gray-600">
            A közösség tagjainak gyönyörű Mini Cooper autói
          </p>
        </div>
      </div>

      {/* Cars Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryCars.map((car) => (
            <div key={car.id} className="mini-card overflow-hidden">
              {car.images && car.images[0] && (
                <div className="h-64 bg-gray-200 relative group cursor-pointer">
                  <img
                    src={directusAPI.getFileUrl(car.images[0]) || '/images/hero.png'}
                    alt={car.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onClick={() => openImageViewer(car, 0)}
                  />
                  {car.images.length > 1 && (
                    <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                      +{car.images.length - 1} kép
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Kattints a megtekintéshez
                    </div>
                  </div>
                </div>
              )}
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  {car.title}
                </h2>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {car.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Modell:</span>
                    <span className="font-medium">{car.model}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Év:</span>
                    <span className="font-medium">{car.year}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Szín:</span>
                    <span className="font-medium">{car.color}</span>
                  </div>
                </div>

                {car.modifications && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-500 mb-1">Módosítások:</p>
                    <p className="text-sm text-gray-700">{car.modifications}</p>
                  </div>
                )}

                <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{car.owner.first_name} {car.owner.last_name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(car.date_created).toLocaleDateString('hu-HU')}</span>
                  </div>
                </div>

                {/* Thumbnail Gallery */}
                {car.images && car.images.length > 1 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500 mb-2">Képek:</p>
                    <div className="flex space-x-2 overflow-x-auto">
                      {car.images.map((image, index) => (
                        <div
                          key={index}
                          className="flex-shrink-0 w-16 h-12 bg-gray-200 rounded cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => openImageViewer(car, index)}
                        >
                          <img
                            src={directusAPI.getFileUrl(image) || '/images/hero.png'}
                            alt={`${car.title} - ${index + 1}`}
                            className="w-full h-full object-cover rounded"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Screen Image Viewer */}
      {isViewerOpen && selectedCar && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
          {/* Close Button */}
          <button
            onClick={closeImageViewer}
            className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
          >
            <ChevronLeft className="w-12 h-12" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
          >
            <ChevronRight className="w-12 h-12" />
          </button>

          {/* Main Image */}
          <div className="relative max-w-4xl max-h-full mx-4">
            <img
              src={directusAPI.getFileUrl(selectedCar.images[currentImageIndex]) || '/images/hero.png'}
              alt={`${selectedCar.title} - ${currentImageIndex + 1}`}
              className="max-w-full max-h-full object-contain"
            />
            
            {/* Image Info */}
            <div className="absolute bottom-4 left-4 right-4 bg-black bg-opacity-50 text-white p-4 rounded">
              <h3 className="text-lg font-semibold mb-1">{selectedCar.title}</h3>
              <p className="text-sm opacity-90">
                {currentImageIndex + 1} / {selectedCar.images.length}
              </p>
            </div>
          </div>

          {/* Dots Navigation */}
          {selectedCar.images.length > 1 && (
            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {selectedCar.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentImageIndex
                      ? 'bg-white'
                      : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Keyboard Instructions */}
          <div className="absolute bottom-4 right-4 text-white text-xs opacity-70">
            <p>Használd a nyilakat a navigáláshoz</p>
            <p>ESC a bezáráshoz</p>
          </div>
        </div>
      )}
    </div>
  )
} 