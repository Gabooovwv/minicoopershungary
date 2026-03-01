'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ShoppingCart, ArrowLeft, Calendar, User, MapPin, Phone, Mail, Filter } from 'lucide-react'
import { directusAPI } from '@/lib/directus'

// Mock for-sale cars data
const forSaleCars = [
  {
    id: 1,
    title: 'Mini Cooper S Classic - Eredeti állapot',
    description: 'Gyönyörű, eredeti állapotban megőrzött Mini Cooper S 1967-ből. Teljes dokumentációval, Cooper felnikkel és sportos ülésekkel. Ritka példány, amely tökéletesen reprezentálja a 60-as évek stílusát.',
    model: 'Mini Cooper S',
    year: 1967,
    mileage: 45000,
    fuel_type: 'Benzin',
    transmission: 'Manuális',
    color: 'British Racing Green',
    condition: 'Kiváló',
    price: 8500000,
    currency: 'HUF',
    seller: { first_name: 'Kovács', last_name: 'János' },
    date_created: '2024-01-15',
    contact_info: {
      phone: '+36 30 123 4567',
      email: 'kovacs.janos@email.hu',
      location: 'Budapest'
    },
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop'
    ],
    features: ['Cooper felnik', 'Sportos ülések', 'Eredeti dokumentáció', 'Teljes szervizkönyv', 'Ritka szín']
  },
  {
    id: 2,
    title: 'Mini Cooper Countryman - Családi használatra',
    description: 'Modern Mini Cooper Countryman 2022-ből, alacsony futásteljesítménnyel. Sport csomaggal, panoráma tetővel és navigációval. Tökéletes családi autó, amely megtartja a Mini karaktert.',
    model: 'Mini Cooper Countryman',
    year: 2022,
    mileage: 25000,
    fuel_type: 'Benzin',
    transmission: 'Automatikus',
    color: 'Chili Red',
    condition: 'Újszerű',
    price: 12500000,
    currency: 'HUF',
    seller: { first_name: 'Nagy', last_name: 'Márta' },
    date_created: '2024-01-10',
    contact_info: {
      phone: '+36 20 987 6543',
      email: 'nagy.marta@email.hu',
      location: 'Debrecen'
    },
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop'
    ],
    features: ['Sport csomag', 'Panoráma tető', 'Navigáció', 'LED világítás', 'Parkolóradar']
  },
  {
    id: 3,
    title: 'Mini Cooper JCW - Teljesítmény és stílus',
    description: 'John Cooper Works verzió maximális teljesítménnyel és sportos felszereléssel. Brembo fékek, sportos kipufogó és egyedi felszereléssel. A Mini Cooper legizgalmasabb változata.',
    model: 'Mini Cooper JCW',
    year: 2023,
    mileage: 15000,
    fuel_type: 'Benzin',
    transmission: 'Automatikus',
    color: 'Midnight Black',
    condition: 'Újszerű',
    price: 18500000,
    currency: 'HUF',
    seller: { first_name: 'Szabó', last_name: 'Péter' },
    date_created: '2024-01-05',
    contact_info: {
      phone: '+36 70 555 1234',
      email: 'szabo.peter@email.hu',
      location: 'Szeged'
    },
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop'
    ],
    features: ['JCW sport kipufogó', 'Brembo fékek', 'Sportos felfüggesztés', '19" felnik', 'Személyre szabott ülések']
  },
  {
    id: 4,
    title: 'Mini Cooper Clubman - Elegáns praktikusság',
    description: 'Elegáns Mini Cooper Clubman, amely a stílus és a praktikusság tökéletes egyensúlyát képviseli. Személyre szabott belsővel és prémium hangrendszerrel.',
    model: 'Mini Cooper Clubman',
    year: 2021,
    mileage: 35000,
    fuel_type: 'Dízel',
    transmission: 'Automatikus',
    color: 'Moonwalk Grey',
    condition: 'Kiváló',
    price: 9500000,
    currency: 'HUF',
    seller: { first_name: 'Kiss', last_name: 'Anna' },
    date_created: '2023-12-28',
    contact_info: {
      phone: '+36 30 777 8888',
      email: 'kiss.anna@email.hu',
      location: 'Miskolc'
    },
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop'
    ],
    features: ['Személyre szabott belső', 'Prémium hangrendszer', 'LED világítás', 'Kombi kialakítás', 'Nagy csomagtér']
  },
  {
    id: 5,
    title: 'Mini Cooper Electric - A jövő most',
    description: 'Teljesen elektromos Mini Cooper SE, amely a jövő technológiáját kínálja a klasszikus Mini karakterrel. 270 km hatótávolsággal és gyors töltési lehetőséggel.',
    model: 'Mini Cooper SE',
    year: 2023,
    mileage: 8000,
    fuel_type: 'Elektromos',
    transmission: 'Automatikus',
    color: 'British Racing Green',
    condition: 'Újszerű',
    price: 16500000,
    currency: 'HUF',
    seller: { first_name: 'Tóth', last_name: 'Gábor' },
    date_created: '2023-12-20',
    contact_info: {
      phone: '+36 20 444 5555',
      email: 'toth.gabor@email.hu',
      location: 'Pécs'
    },
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop'
    ],
    features: ['Elektromos hajtás', '270 km hatótávolság', 'Gyors töltés', 'Regeneratív fékezés', 'Digitális műszerfal']
  },
  {
    id: 6,
    title: 'Mini Cooper Convertible - Nyári élmények',
    description: 'Nyitott tetejű Mini Cooper, amely tökéletes a nyári kikapcsolódáshoz és a városi kirándulásokhoz. Elektromos tetővel és sportos ülésekkel.',
    model: 'Mini Cooper Convertible',
    year: 2022,
    mileage: 18000,
    fuel_type: 'Benzin',
    transmission: 'Automatikus',
    color: 'Chili Red',
    condition: 'Kiváló',
    price: 11500000,
    currency: 'HUF',
    seller: { first_name: 'Varga', last_name: 'Eszter' },
    date_created: '2023-12-15',
    contact_info: {
      phone: '+36 30 999 0000',
      email: 'varga.eszter@email.hu',
      location: 'Győr'
    },
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop'
    ],
    features: ['Elektromos tető', 'Sportos ülések', 'Prémium hangrendszer', 'LED világítás', 'Parkolóradar']
  }
]

// Helper function to generate slug from title and ID
const generateSlug = (title: string, id: number) => {
  return `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}-${id}`
}

// Filter options
const filterOptions = {
  models: ['Mini Cooper S', 'Mini Cooper Countryman', 'Mini Cooper JCW', 'Mini Cooper Clubman', 'Mini Cooper SE', 'Mini Cooper Convertible'],
  years: [2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010, 2009, 2008, 2007, 2006, 2005, 2004, 2003, 2002, 2001, 2000, 1999, 1998, 1997, 1996, 1995, 1994, 1993, 1992, 1991, 1990, 1989, 1988, 1987, 1986, 1985, 1984, 1983, 1982, 1981, 1980, 1979, 1978, 1977, 1976, 1975, 1974, 1973, 1972, 1971, 1970, 1969, 1968, 1967, 1966, 1965, 1964, 1963, 1962, 1961, 1960, 1959],
  fuelTypes: ['Benzin', 'Dízel', 'Elektromos', 'Hibrid'],
  transmissions: ['Manuális', 'Automatikus'],
  colors: ['British Racing Green', 'Chili Red', 'Midnight Black', 'Moonwalk Grey', 'White', 'Blue'],
  conditions: ['Újszerű', 'Kiváló', 'Jó', 'Megfelelő'],
  priceRanges: [
    { label: '5M HUF alatt', min: 0, max: 5000000 },
    { label: '5-10M HUF', min: 5000000, max: 10000000 },
    { label: '10-15M HUF', min: 10000000, max: 15000000 },
    { label: '15M HUF felett', min: 15000000, max: Infinity }
  ]
}

export default function ForSalePage() {
  const [filters, setFilters] = useState({
    model: '',
    year: '',
    yearFrom: '',
    yearTo: '',
    fuelType: '',
    transmission: '',
    color: '',
    condition: '',
    priceRange: '',
    searchTerm: ''
  })

  const [filteredCars, setFilteredCars] = useState(forSaleCars)

  const applyFilters = () => {
    let filtered = forSaleCars

    if (filters.searchTerm) {
      filtered = filtered.filter(car => 
        car.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        car.description.toLowerCase().includes(filters.searchTerm.toLowerCase())
      )
    }

    if (filters.model) {
      filtered = filtered.filter(car => car.model === filters.model)
    }

    if (filters.year) {
      filtered = filtered.filter(car => car.year === parseInt(filters.year))
    }

    if (filters.yearFrom || filters.yearTo) {
      const fromYear = filters.yearFrom ? parseInt(filters.yearFrom) : 0
      const toYear = filters.yearTo ? parseInt(filters.yearTo) : 9999
      filtered = filtered.filter(car => car.year >= fromYear && car.year <= toYear)
    }

    if (filters.fuelType) {
      filtered = filtered.filter(car => car.fuel_type === filters.fuelType)
    }

    if (filters.transmission) {
      filtered = filtered.filter(car => car.transmission === filters.transmission)
    }

    if (filters.color) {
      filtered = filtered.filter(car => car.color === filters.color)
    }

    if (filters.condition) {
      filtered = filtered.filter(car => car.condition === filters.condition)
    }

    if (filters.priceRange) {
      const range = filterOptions.priceRanges.find(r => r.label === filters.priceRange)
      if (range) {
        filtered = filtered.filter(car => car.price >= range.min && car.price <= range.max)
      }
    }

    setFilteredCars(filtered)
  }

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({
      model: '',
      year: '',
      yearFrom: '',
      yearTo: '',
      fuelType: '',
      transmission: '',
      color: '',
      condition: '',
      priceRange: '',
      searchTerm: ''
    })
    setFilteredCars(forSaleCars)
  }

  // Apply filters when filters change
  useEffect(() => {
    applyFilters()
  }, [filters])

  return (
    <div className="min-h-screen bg-gray-50">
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
            Eladó Mini Cooper Autók
          </h1>
          <p className="text-lg text-gray-600">
            Találd meg álmaid Mini Cooper autóját vagy add el a tiédet
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
                     {/* Left Side - Car Listings */}
           <div className="lg:w-3/4">
             {/* Results Count */}
             <div className="mb-6">
               <p className="text-gray-600">
                 {filteredCars.length} autó található
               </p>
             </div>

                         {/* Car Listings */}
             <div className="space-y-4">
                                               {filteredCars.map((car) => (
                  <div key={car.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                                         {/* Title and Price above image */}
                     <div className="p-4 pb-2">
                       <div className="flex justify-between items-start">
                         <Link href={`/for-sale/${generateSlug(car.title, car.id)}`}>
                           <h2 className="text-base font-semibold text-gray-900 hover:text-mini-green cursor-pointer line-clamp-1">
                             {car.title}
                           </h2>
                         </Link>
                         <span className="text-lg font-bold text-mini-green">
                           {car.price.toLocaleString()} {car.currency}
                         </span>
                       </div>
                     </div>

                    {/* Features between title and image */}
                    <div className="px-4 pb-2">
                      <div className="flex flex-wrap gap-1">
                        {car.features.slice(0, 7).map((feature, index) => (
                          <span
                            key={index}
                            className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex">
                      {/* Image */}
                      <div className="w-1/3 h-48 relative group">
                        <Link href={`/for-sale/${generateSlug(car.title, car.id)}`} className="block w-full h-full">
                          <img
                            src={directusAPI.getFileUrl(car.images[0]) || '/images/hero.png'}
                            alt={car.title}
                            className="w-full h-full object-cover cursor-pointer"
                          />
                          {car.images.length > 1 && (
                            <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded pointer-events-none">
                              +{car.images.length - 1} kép
                            </div>
                          )}
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center pointer-events-none">
                            <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm">
                              Kattints a részletekhez
                            </div>
                          </div>
                        </Link>
                      </div>

                      {/* Content */}
                      <div className="w-2/3 p-4">
                        <p className="text-gray-600 mb-3 text-sm line-clamp-1">
                          {car.description}
                        </p>
                        
                        <div className="grid grid-cols-2 gap-3 mb-3 text-xs">
                          <div className="flex items-center space-x-1">
                            <span className="text-gray-500">Kilométeróra:</span>
                            <span className="font-medium">{car.mileage.toLocaleString()} km</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span className="text-gray-500">Üzemanyag:</span>
                            <span className="font-medium">{car.fuel_type}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span className="text-gray-500">Évjárat:</span>
                            <span className="font-medium">{car.year}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span className="text-gray-500">Állapot:</span>
                            <span className="font-medium">{car.condition}</span>
                          </div>
                        </div>

                        {/* Contact */}
                        <div className="flex items-center justify-between space-x-4 text-xs text-gray-500">
                          {car.contact_info?.location && (
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{car.contact_info.location}</span>
                            </div>
                          )}

                          {/* Details button at the bottom right */}
                          <div className="p-4 pt-2 border-t border-gray-100">
                            <div className="flex justify-end">
                              <Link
                                href={`/for-sale/${generateSlug(car.title, car.id)}`}
                                className="inline-block bg-mini-green text-white px-4 py-1.5 rounded text-sm hover:bg-green-700 transition-colors duration-200"
                              >
                                Részletek
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    
                    </div>
                  </div>
                ))}
             </div>

            {filteredCars.length === 0 && (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Nincs találat a szűrők alapján
                </h3>
                <p className="text-gray-500 mb-6">
                  Próbáld meg módosítani a szűrőket vagy töröld őket.
                </p>
                <button
                  onClick={clearFilters}
                  className="bg-mini-green text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200"
                >
                  Szűrők törlése
                </button>
              </div>
            )}
          </div>

          {/* Right Side - Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <div className="flex items-center space-x-2 mb-6">
                <Filter className="w-5 h-5 text-mini-green" />
                <h3 className="text-lg font-semibold text-gray-900">Szűrők</h3>
              </div>

              <div className="space-y-6">
                {/* Model Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Modell
                  </label>
                  <select
                    value={filters.model}
                    onChange={(e) => handleFilterChange('model', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mini-green focus:border-transparent"
                  >
                    <option value="">Összes modell</option>
                    {filterOptions.models.map(model => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                </div>

                                 {/* Year Filter */}
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Év
                   </label>
                   <select
                     value={filters.year}
                     onChange={(e) => handleFilterChange('year', e.target.value)}
                     className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mini-green focus:border-transparent"
                   >
                     <option value="">Összes év</option>
                     {filterOptions.years.map(year => (
                       <option key={year} value={year}>{year}</option>
                     ))}
                   </select>
                 </div>

                 {/* Year Range Filter */}
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Év tartomány
                   </label>
                   <div className="grid grid-cols-2 gap-2">
                     <div>
                       <label className="block text-xs text-gray-500 mb-1">Tól</label>
                       <select
                         value={filters.yearFrom}
                         onChange={(e) => handleFilterChange('yearFrom', e.target.value)}
                         className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mini-green focus:border-transparent text-sm"
                       >
                         <option value="">Tól</option>
                         {filterOptions.years.map(year => (
                           <option key={year} value={year}>{year}</option>
                         ))}
                       </select>
                     </div>
                     <div>
                       <label className="block text-xs text-gray-500 mb-1">Ig</label>
                       <select
                         value={filters.yearTo}
                         onChange={(e) => handleFilterChange('yearTo', e.target.value)}
                         className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mini-green focus:border-transparent text-sm"
                       >
                         <option value="">Ig</option>
                         {filterOptions.years.map(year => (
                           <option key={year} value={year}>{year}</option>
                         ))}
                       </select>
                     </div>
                   </div>
                 </div>

                {/* Fuel Type Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Üzemanyag típus
                  </label>
                  <select
                    value={filters.fuelType}
                    onChange={(e) => handleFilterChange('fuelType', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mini-green focus:border-transparent"
                  >
                    <option value="">Összes típus</option>
                    {filterOptions.fuelTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Transmission Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Váltó
                  </label>
                  <select
                    value={filters.transmission}
                    onChange={(e) => handleFilterChange('transmission', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mini-green focus:border-transparent"
                  >
                    <option value="">Összes váltó</option>
                    {filterOptions.transmissions.map(transmission => (
                      <option key={transmission} value={transmission}>{transmission}</option>
                    ))}
                  </select>
                </div>

                {/* Color Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Szín
                  </label>
                  <select
                    value={filters.color}
                    onChange={(e) => handleFilterChange('color', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mini-green focus:border-transparent"
                  >
                    <option value="">Összes szín</option>
                    {filterOptions.colors.map(color => (
                      <option key={color} value={color}>{color}</option>
                    ))}
                  </select>
                </div>

                {/* Condition Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Állapot
                  </label>
                  <select
                    value={filters.condition}
                    onChange={(e) => handleFilterChange('condition', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mini-green focus:border-transparent"
                  >
                    <option value="">Összes állapot</option>
                    {filterOptions.conditions.map(condition => (
                      <option key={condition} value={condition}>{condition}</option>
                    ))}
                  </select>
                </div>

                                 {/* Price Range Filter */}
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Ár tartomány
                   </label>
                   <select
                     value={filters.priceRange}
                     onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                     className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mini-green focus:border-transparent"
                   >
                     <option value="">Összes ár</option>
                     {filterOptions.priceRanges.map(range => (
                       <option key={range.label} value={range.label}>{range.label}</option>
                     ))}
                   </select>
                 </div>
               </div>

               {/* Clear Filters Button - Only show when filters are active */}
               {(filters.model || filters.year || filters.yearFrom || filters.yearTo || filters.fuelType || filters.transmission || filters.color || filters.condition || filters.priceRange || filters.searchTerm) && (
                 <div className="pt-4 border-t border-gray-200">
                   <button
                     onClick={clearFilters}
                     className="w-full px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                   >
                     Szűrők törlése
                   </button>
                 </div>
               )}
             </div>
           </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-mini-green text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Szeretnéd eladni a Mini Cooper autódat?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Csatlakozz a közösséghez és találd meg a tökéletes vevőt!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-white text-mini-green px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Regisztráció
            </Link>
            <Link
              href="/login"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-mini-green transition-colors duration-200"
            >
              Bejelentkezés
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
} 