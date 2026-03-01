'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Calendar, User, MapPin, Phone, Mail, ChevronLeft, ChevronRight, X, Check, Star } from 'lucide-react'
import { directusAPI } from '@/lib/directus'

// Mock for-sale cars data (same as main page)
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
    features: ['Cooper felnik', 'Sportos ülések', 'Eredeti dokumentáció', 'Teljes szervizkönyv', 'Ritka szín'],
    detailedDescription: `
      <p>Ez a gyönyörű Mini Cooper S 1967-ből származik, és eredeti állapotban maradt meg. Az autó teljes dokumentációval rendelkezik, beleértve az eredeti vásárlási papírokat és a szervizkönyvet.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Története</h3>
      <p>Az autó 1967-ben készült a British Motor Corporation gyárában, és az eredeti tulajdonos családjában maradt egészen 2020-ig. Azóta professzionális Mini Cooper szakemberek gondozzák és tartják karban.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Technikai adatok</h3>
      <ul class="list-disc pl-6 space-y-2">
        <li><strong>Motor:</strong> 1275 cm³, 70 lóerő</li>
        <li><strong>Váltó:</strong> 4 sebességes manuális</li>
        <li><strong>Felfüggesztés:</strong> Eredeti Cooper sportos felfüggesztés</li>
        <li><strong>Fékek:</strong> Eredeti Cooper fékek</li>
        <li><strong>Felnik:</strong> Eredeti Cooper 10" felnik</li>
      </ul>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Felszerelés</h3>
      <p>Az autó eredeti Cooper felszereléssel rendelkezik, beleértve a sportos üléseket, a Cooper kormánykerket és az eredeti műszereket. Minden alkatrész eredeti és megfelelően működik.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Állapot</h3>
      <p>Az autó kiváló állapotban van, minden rendszer megfelelően működik. A karosszéria rozsdamentes, a festés eredeti és jó állapotban van. A belső tér is eredeti állapotban maradt meg.</p>
    `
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
    features: ['Sport csomag', 'Panoráma tető', 'Navigáció', 'LED világítás', 'Parkolóradar'],
    detailedDescription: `
      <p>Ez a modern Mini Cooper Countryman 2022-ből származik, és tökéletes családi autó. Alacsony futásteljesítménnyel rendelkezik, és minden modern felszereléssel van ellátva.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Felszerelés</h3>
      <p>Az autó sport csomaggal rendelkezik, amely magában foglalja a sportos felfüggesztést, a nagyobb felniket és a sportos kipufogót. A panoráma tető lehetővé teszi a természetes világítás beáramlását.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Technikai adatok</h3>
      <ul class="list-disc pl-6 space-y-2">
        <li><strong>Motor:</strong> 2.0 liter, 192 lóerő</li>
        <li><strong>Váltó:</strong> 8 sebességes automatikus</li>
        <li><strong>Felfüggesztés:</strong> Sportos felfüggesztés</li>
        <li><strong>Fékek:</strong> Brembo fékek</li>
        <li><strong>Felnik:</strong> 18" sportos felnik</li>
      </ul>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Biztonság</h3>
      <p>Az autó minden modern biztonsági rendszerrel van ellátva, beleértve a parkolóradart, a sávtartó rendszert és a vészfékezést. A LED világítás kiváló látási viszonyokat biztosít.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Kényelem</h3>
      <p>A navigációs rendszer könnyen használható, és a prémium hangrendszer kiváló hangminőséget nyújt. A sportos ülések hosszú utakon is kényelmesek.</p>
    `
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
    features: ['JCW sport kipufogó', 'Brembo fékek', 'Sportos felfüggesztés', '19" felnik', 'Személyre szabott ülések'],
    detailedDescription: `
      <p>Ez a John Cooper Works verzió a Mini Cooper legizgalmasabb változata. Maximális teljesítménnyel és sportos felszereléssel rendelkezik, amely minden vezetési élményt felemelővé tesz.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Teljesítmény</h3>
      <p>A JCW motor 231 lóerős teljesítményt nyújt, amely lehetővé teszi a 0-100 km/h gyorsulást 6.1 másodperc alatt. A sportos kipufogó egyedi hangot biztosít.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Felszerelés</h3>
      <ul class="list-disc pl-6 space-y-2">
        <li><strong>Motor:</strong> 2.0 liter, 231 lóerő</li>
        <li><strong>Váltó:</strong> 8 sebességes automatikus</li>
        <li><strong>Felfüggesztés:</strong> JCW sportos felfüggesztés</li>
        <li><strong>Fékek:</strong> Brembo fékek</li>
        <li><strong>Felnik:</strong> 19" JCW felnik</li>
      </ul>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Külső</h3>
      <p>A JCW külső elemek egyedi megjelenést biztosítanak. A sportos első és hátsó lökhárítók, valamint a szárnyak aerodinamikai előnyöket nyújtanak.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Belső</h3>
      <p>A belső tér JCW elemekkel van felszerelve, beleértve a sportos üléseket, a JCW kormánykerket és az egyedi műszereket.</p>
    `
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
    features: ['Személyre szabott belső', 'Prémium hangrendszer', 'LED világítás', 'Kombi kialakítás', 'Nagy csomagtér'],
    detailedDescription: `
      <p>A Mini Cooper Clubman a stílus és a praktikusság tökéletes egyensúlyát képviseli. A kombi kialakítás nagyobb csomagteret biztosít, miközben megtartja a Mini karaktert.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Térhasználat</h3>
      <p>A Clubman kialakítás lehetővé teszi a nagyobb csomagok szállítását, miközben a hátsó ülések lehajthatók, így még több helyet kapunk.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Felszerelés</h3>
      <ul class="list-disc pl-6 space-y-2">
        <li><strong>Motor:</strong> 2.0 liter dízel, 150 lóerő</li>
        <li><strong>Váltó:</strong> 8 sebességes automatikus</li>
        <li><strong>Felfüggesztés:</strong> Sportos felfüggesztés</li>
        <li><strong>Fékek:</strong> Brembo fékek</li>
        <li><strong>Felnik:</strong> 17" felnik</li>
      </ul>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Kényelem</h3>
      <p>A prémium hangrendszer kiváló hangminőséget nyújt, a LED világítás pedig kiváló látási viszonyokat biztosít. A személyre szabott belső elegáns megjelenést ad.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Gazdaságosság</h3>
      <p>A dízel motor alacsony fogyasztást biztosít, miközben megfelelő teljesítményt nyújt. A Clubman ideális választás hosszú utakra.</p>
    `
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
    features: ['Elektromos hajtás', '270 km hatótávolság', 'Gyors töltés', 'Regeneratív fékezés', 'Digitális műszerfal'],
    detailedDescription: `
      <p>A Mini Cooper SE a jövő technológiáját kínálja a klasszikus Mini karakterrel. Teljesen elektromos hajtással rendelkezik, amely környezetbarát és gazdaságos.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Elektromos hajtás</h3>
      <p>A 32.6 kWh-os akkumulátor 270 km hatótávolságot biztosít, amely tökéletes a napi használatra. A gyors töltési lehetőség 80%-os töltésig 35 perc alatt.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Technikai adatok</h3>
      <ul class="list-disc pl-6 space-y-2">
        <li><strong>Motor:</strong> Elektromos, 184 lóerő</li>
        <li><strong>Váltó:</strong> Automatikus</li>
        <li><strong>Akkumulátor:</strong> 32.6 kWh</li>
        <li><strong>Hatótávolság:</strong> 270 km</li>
        <li><strong>Gyorsulás:</strong> 0-100 km/h 7.3 másodperc</li>
      </ul>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Környezetbarát</h3>
      <p>Az elektromos hajtás nulla emissziót biztosít, így hozzájárul a környezet védelméhez. A regeneratív fékezés visszanyeri a fékezési energiát.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Technológia</h3>
      <p>A digitális műszerfal modern megjelenést biztosít, és minden fontos információt egy helyen jelenít meg. A Mini Connected rendszer intelligens funkciókat nyújt.</p>
    `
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
    features: ['Elektromos tető', 'Sportos ülések', 'Prémium hangrendszer', 'LED világítás', 'Parkolóradar'],
    detailedDescription: `
      <p>A Mini Cooper Convertible tökéletes választás a nyári kikapcsolódáshoz és a városi kirándulásokhoz. Az elektromos tető 18 másodperc alatt nyílik meg vagy záródik be.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Nyitott tetejű élmény</h3>
      <p>Az elektromos tető lehetővé teszi a természetes világítás és a friss levegő élvezetét. A tető 18 másodperc alatt nyílik meg vagy záródik be.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Technikai adatok</h3>
      <ul class="list-disc pl-6 space-y-2">
        <li><strong>Motor:</strong> 2.0 liter, 192 lóerő</li>
        <li><strong>Váltó:</strong> 8 sebességes automatikus</li>
        <li><strong>Felfüggesztés:</strong> Sportos felfüggesztés</li>
        <li><strong>Fékek:</strong> Brembo fékek</li>
        <li><strong>Felnik:</strong> 17" felnik</li>
      </ul>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Kényelem</h3>
      <p>A sportos ülések hosszú utakon is kényelmesek, a prémium hangrendszer pedig kiváló hangminőséget nyújt. A LED világítás kiváló látási viszonyokat biztosít.</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Biztonság</h3>
      <p>A parkolóradar segít a parkolásban, a sávtartó rendszer pedig biztonságosabb utazást tesz lehetővé. A tető automatikusan záródik be eső esetén.</p>
    `
  }
]

export default function CarDetailPage() {
  const router = useRouter()
  const params = useParams()
  const [car, setCar] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isViewerOpen, setIsViewerOpen] = useState(false)

  useEffect(() => {
    if (params.slug) {
      // Extract ID from slug (format: title-slug-id)
      const slugParts = params.slug.toString().split('-')
      const id = parseInt(slugParts[slugParts.length - 1])
      
      const foundCar = forSaleCars.find(c => c.id === id)
      if (foundCar) {
        setCar(foundCar)
      } else {
        router.push('/for-sale')
      }
    }
  }, [params.slug, router])

  const openImageViewer = (imageIndex = 0) => {
    setCurrentImageIndex(imageIndex)
    setIsViewerOpen(true)
  }

  const closeImageViewer = () => {
    setIsViewerOpen(false)
  }

  const nextImage = () => {
    if (car && currentImageIndex < car.images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1)
    }
  }

  const prevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1)
    }
  }

  const goToImage = (index) => {
    setCurrentImageIndex(index)
  }

  const handleKeyDown = (e) => {
    if (isViewerOpen) {
      if (e.key === 'ArrowLeft') {
        prevImage()
      } else if (e.key === 'ArrowRight') {
        nextImage()
      } else if (e.key === 'Escape') {
        closeImageViewer()
      }
    }
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mini-green mx-auto mb-4"></div>
          <p className="text-gray-600">Betöltés...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50" onKeyDown={handleKeyDown} tabIndex={0}>
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center space-x-4 mb-4">
            <Link
              href="/for-sale"
              className="text-mini-green hover:text-green-700 flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Vissza a listához</span>
            </Link>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {car.title}
          </h1>
          <p className="text-lg text-gray-600">
            {car.description}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Images and Details */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
              <div className="relative">
                <img
                  src={directusAPI.getFileUrl(car.images[currentImageIndex]) || '/images/hero.png'}
                  alt={`${car.title} - ${currentImageIndex + 1}`}
                  className="w-full h-96 object-cover cursor-pointer"
                  onClick={() => openImageViewer(currentImageIndex)}
                />
                <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded text-sm">
                  {currentImageIndex + 1} / {car.images.length}
                </div>
              </div>
              
              {/* Thumbnail Gallery */}
              {car.images.length > 1 && (
                <div className="p-4">
                  <div className="flex space-x-2 overflow-x-auto">
                    {car.images.map((image, index) => (
                      <img
                        key={index}
                        src={directusAPI.getFileUrl(image) || '/images/hero.png'}
                        alt={`${car.title} - ${index + 1}`}
                        className={`w-20 h-16 object-cover rounded cursor-pointer border-2 transition-colors ${
                          index === currentImageIndex ? 'border-mini-green' : 'border-gray-200'
                        }`}
                        onClick={() => setCurrentImageIndex(index)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Price */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-mini-green">
                  {car.price.toLocaleString()} {car.currency}
                </h2>
                <div className="text-sm text-gray-500">
                  <Calendar className="inline w-4 h-4 mr-1" />
                  {new Date(car.date_created).toLocaleDateString('hu-HU')}
                </div>
              </div>
            </div>

            {/* Detailed Description */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Részletes leírás</h3>
              <div 
                className="prose prose-gray max-w-none"
                dangerouslySetInnerHTML={{ __html: car.detailedDescription }}
              />
            </div>

            {/* Features */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Felszerelés</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {car.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-mini-green flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Car Info and Contact */}
          <div className="lg:col-span-1">
            {/* Car Information */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Autó adatok</h3>
              <div className="space-y-4">
                <div>
                  <span className="text-gray-500 text-sm">Modell</span>
                  <p className="font-medium">{car.model}</p>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Évjárat</span>
                  <p className="font-medium">{car.year}</p>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Kilométeróra állás</span>
                  <p className="font-medium">{car.mileage.toLocaleString()} km</p>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Üzemanyag típus</span>
                  <p className="font-medium">{car.fuel_type}</p>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Váltó</span>
                  <p className="font-medium">{car.transmission}</p>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Szín</span>
                  <p className="font-medium">{car.color}</p>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Állapot</span>
                  <p className="font-medium">{car.condition}</p>
                </div>
              </div>
            </div>

            {/* Seller Information */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Eladó adatok</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="font-medium">{car.seller.first_name} {car.seller.last_name}</span>
                </div>
                {car.contact_info?.location && (
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <span>{car.contact_info.location}</span>
                  </div>
                )}
                {car.contact_info?.phone && (
                  <div className="flex items-center space-x-2">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <a 
                      href={`tel:${car.contact_info.phone}`}
                      className="text-mini-green hover:text-green-700"
                    >
                      {car.contact_info.phone}
                    </a>
                  </div>
                )}
                {car.contact_info?.email && (
                  <div className="flex items-center space-x-2">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <a 
                      href={`mailto:${car.contact_info.email}`}
                      className="text-mini-green hover:text-green-700"
                    >
                      {car.contact_info.email}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Kapcsolat</h3>
              <div className="space-y-3">
                {car.contact_info?.phone && (
                  <a
                    href={`tel:${car.contact_info.phone}`}
                    className="w-full bg-mini-green text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Hívás</span>
                  </a>
                )}
                {car.contact_info?.email && (
                  <a
                    href={`mailto:${car.contact_info.email}`}
                    className="w-full border-2 border-mini-green text-mini-green py-3 px-4 rounded-lg hover:bg-mini-green hover:text-white transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <Mail className="w-5 h-5" />
                    <span>Email</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Screen Image Viewer */}
      {isViewerOpen && car && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
          <button onClick={closeImageViewer} className="absolute top-4 right-4 text-white hover:text-gray-300 z-10">
            <X className="w-8 h-8" />
          </button>
          <button onClick={prevImage} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10">
            <ChevronLeft className="w-12 h-12" />
          </button>
          <button onClick={nextImage} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10">
            <ChevronRight className="w-12 h-12" />
          </button>
          <div className="relative max-w-4xl max-h-full mx-4">
            <img 
              src={directusAPI.getFileUrl(car.images[currentImageIndex]) || '/images/hero.png'} 
              alt={`${car.title} - ${currentImageIndex + 1}`} 
              className="max-w-full max-h-full object-contain" 
            />
            <div className="absolute bottom-4 left-4 right-4 bg-black bg-opacity-50 text-white p-4 rounded">
              <h3 className="text-lg font-semibold mb-1">{car.title}</h3>
              <p className="text-sm opacity-90">{currentImageIndex + 1} / {car.images.length}</p>
            </div>
          </div>
          {car.images.length > 1 && (
            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {car.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                  }`}
                />
              ))}
            </div>
          )}
          <div className="absolute bottom-4 right-4 text-white text-xs opacity-70">
            <p>Használd a nyilakat a navigáláshoz</p>
            <p>ESC a bezáráshoz</p>
          </div>
        </div>
      )}
    </div>
  )
} 