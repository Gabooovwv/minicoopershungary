import Link from 'next/link'
import { History, ArrowLeft, Calendar, Award, Users, Car } from 'lucide-react'

// Mock historical data
const historicalContent = [
  {
    id: 1,
    title: 'Az eredeti Mini Cooper születése',
    category: 'Alapítás',
    period: '1959-1961',
    content: `
      <p>A Mini Cooper története 1959-ben kezdődött, amikor Alec Issigonis tervező a British Motor Corporation (BMC) számára megalkotta az eredeti Mini-t. Ez a forradalmi autó a következő újításokat hozta:</p>
      
      <ul class="list-disc pl-6 mt-4 space-y-2">
        <li><strong>Elölkerék-hajtás:</strong> Először használták ezt a rendszert egy brit autóban</li>
        <li><strong>Transzverzális motor:</strong> A motor keresztben helyezkedett el, megtakarítva a helyet</li>
        <li><strong>Független felfüggesztés:</strong> Gumikonzolok használata mind a négy keréken</li>
        <li><strong>Kompakt méret:</strong> Csak 3,05 méter hosszú, de 4 személyt tudott szállítani</li>
      </ul>
      
      <p class="mt-4">Az eredeti Mini 848 cm³-es motorral rendelkezett és 34 lóerőt fejlesztett. A kicsi mérete ellenére rendkívül praktikus volt, és a városi forgalomban való manőverezés egy álom.</p>
    `,
    images: [
      '/images/hero.png',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop'
    ]
  },
  {
    id: 2,
    title: 'John Cooper és a sportos Mini Cooper',
    category: 'Sportos fejlesztés',
    period: '1961-1967',
    content: `
      <p>1961-ben John Cooper, a Cooper Car Company alapítója és Formula 1-es csapat tulajdonosa felismerte a Mini sportos potenciálját. Cooper javaslatára a BMC létrehozta a Mini Cooper-t, amely jelentős fejlesztéseket kapott:</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Mini Cooper (1961-1967)</h3>
      <ul class="list-disc pl-6 space-y-2">
        <li>997 cm³-es motor 55 lóerővel</li>
        <li>Dupla karburátor</li>
        <li>Sportos felfüggesztés</li>
        <li>Nagyobb fékek</li>
        <li>Különleges Cooper felnik</li>
      </ul>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Mini Cooper S (1963-1967)</h3>
      <ul class="list-disc pl-6 space-y-2">
        <li>1071 cm³-es motor 70 lóerővel</li>
        <li>Két karburátor</li>
        <li>Olajhűtő</li>
        <li>Sportos ülések</li>
        <li>Különleges színek és csíkok</li>
      </ul>
      
      <p class="mt-4">A Mini Cooper S lett a legikonikusabb modell, amely a versenyzésben is kiváló eredményeket ért el.</p>
    `,
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop'
    ]
  },
  {
    id: 3,
    title: 'Monte Carlo Rally győzelmek',
    category: 'Versenyzés',
    period: '1964-1967',
    content: `
      <p>A Mini Cooper S legnagyobb sikereit a Monte Carlo Rally-ban érte el, ahol négy egymást követő évben győzött:</p>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div class="bg-gray-50 p-4 rounded-lg">
          <h4 class="font-semibold text-mini-green">1964 - Paddy Hopkirk</h4>
          <p class="text-sm text-gray-600">33-as rajtszámú Mini Cooper S</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg">
          <h4 class="font-semibold text-mini-green">1965 - Timo Mäkinen</h4>
          <p class="text-sm text-gray-600">77-es rajtszámú Mini Cooper S</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg">
          <h4 class="font-semibold text-mini-green">1966 - Timo Mäkinen</h4>
          <p class="text-sm text-gray-600">Ismét győzelem a 77-es rajtszámmal</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg">
          <h4 class="font-semibold text-mini-green">1967 - Rauno Aaltonen</h4>
          <p class="text-sm text-gray-600">52-es rajtszámú Mini Cooper S</p>
        </div>
      </div>
      
      <p class="mt-6">Ezek a győzelmek bebizonyították, hogy a Mini Cooper nem csak egy praktikus városi autó, hanem egy valódi sportautó is. A "Giant Killer" (óriásölő) becenevet kapta, mivel sokkal nagyobb és erősebb autókat is legyőzött.</p>
    `,
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop'
    ]
  },
  {
    id: 4,
    title: 'A Mini kultúrában és filmekben',
    category: 'Kultúra',
    period: '1960-2000',
    content: `
      <p>A Mini Cooper nem csak az autóipar, hanem a popkultúra is ikonikus szimbóluma lett. Számos filmben, sorozatban és reklámban szerepelt:</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Híres filmekben való szereplések:</h3>
      <ul class="list-disc pl-6 space-y-2">
        <li><strong>The Italian Job (1969):</strong> Michael Caine főszereplésével, ahol Mini Cooper S-ek játszottak főszerepet</li>
        <li><strong>Mr. Bean:</strong> Rowan Atkinson karaktere egy zöld Mini Cooper-t vezetett</li>
        <li><strong>The Bourne Identity:</strong> Jason Bourne Mini Cooper S-t használt a Párizs-i üldözésben</li>
        <li><strong>Mission: Impossible - Rogue Nation:</strong> Tom Cruise Mini Cooper S-t vezetett</li>
      </ul>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Kultúrális hatás:</h3>
      <p>A Mini Cooper a 60-as évek Swinging London szimbóluma lett, és a mai napig a brit stílus és kreativitás ikonja. A kicsi, de stílusos autó tökéletesen megfelelt a fiatalok igényeinek.</p>
      
      <p class="mt-4">A Mini Cooper rajongói közösségek világszerte alakultak ki, és számos találkozót, túrát és eseményt szerveznek.</p>
    `,
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop'
    ]
  },
  {
    id: 5,
    title: 'Az új Mini Cooper korszak',
    category: 'Modern korszak',
    period: '2001-napjainkig',
    content: `
      <p>2001-ben a BMW, amely 1994-ben vásárolta meg a Rover Group-ot (amelyhez a Mini is tartozott), bemutatta az új Mini Cooper-t. Ez a modell megtartotta az eredeti Mini karakterét, de modern technológiával:</p>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Új Mini Cooper (2001-2006)</h3>
      <ul class="list-disc pl-6 space-y-2">
        <li>1.6 literes motor 115 lóerővel</li>
        <li>Modern biztonsági rendszerek</li>
        <li>Kényelmes belső</li>
        <li>Kiváló vezetési élmény</li>
        <li>Széles választék színekből és opciókból</li>
      </ul>
      
      <h3 class="text-lg font-semibold mt-6 mb-3">Későbbi generációk:</h3>
      <ul class="list-disc pl-6 space-y-2">
        <li><strong>F56 (2014-2023):</strong> Harmadik generáció, még modernebb technológiával</li>
        <li><strong>Elektromos Mini:</strong> 2020-ban bemutatott teljesen elektromos verzió</li>
        <li><strong>Mini Countryman:</strong> SUV verzió, amely nagyobb családoknak is megfelel</li>
        <li><strong>Mini Clubman:</strong> Kombi verzió extra csomagtérrel</li>
      </ul>
      
      <p class="mt-4">Az új Mini Cooper sikere bebizonyította, hogy az eredeti koncepció időtlen, és a modern autóiparban is helye van a kicsi, stílusos és sportos autóknak.</p>
    `,
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop'
    ]
  }
]

export default function HistoryPage() {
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
            Mini Cooper Történelem
          </h1>
          <p className="text-lg text-gray-600">
            Fedezd fel a Mini Cooper gazdag történelmét és fejlődését
          </p>
        </div>
      </div>

      {/* Historical Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-12">
          {historicalContent.map((item) => (
            <div key={item.id} className="mini-card overflow-hidden">
              <div className="md:flex">
                {item.images && item.images[0] && (
                  <div className="md:w-1/3">
                    <div className="h-64 md:h-full bg-gray-200">
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}
                <div className="md:w-2/3 p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="px-3 py-1 bg-mini-green text-white text-sm rounded-full">
                      {item.category}
                    </span>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>{item.period}</span>
                    </div>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {item.title}
                  </h2>
                  
                  <div className="prose prose-gray max-w-none">
                    <div 
                      className="text-gray-600 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: item.content }}
                    />
                  </div>

                  {item.images && item.images.length > 1 && (
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        További képek
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {item.images.slice(1).map((image, index) => (
                          <div key={index} className="h-24 bg-gray-200 rounded-lg overflow-hidden">
                            <img
                              src={image}
                              alt={`${item.title} - ${index + 2}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Mini Cooper Idővonal
          </h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[42%] transform -translate-x-1/2 h-full w-0.5 bg-mini-green"></div>
            
            {/* Timeline items */}
            <div className="space-y-12">
              <div className="relative flex items-center">
                <div className="absolute left-[42%] transform -translate-x-1/2 w-4 h-4 bg-mini-green rounded-full z-10"></div>
                <div className="w-5/12 pr-12 text-right">
                  <h3 className="text-lg font-semibold text-gray-900">1959</h3>
                  <p className="text-gray-600">Az első Mini Cooper megjelenése</p>
                </div>
                <div className="w-5/12 pl-12">
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">
                      Alec Issigonis tervezte meg az eredeti Mini-t, amely forradalmi újításokat hozott az autóiparba.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative flex items-center">
                <div className="absolute left-[42%] transform -translate-x-1/2 w-4 h-4 bg-mini-green rounded-full z-10"></div>
                <div className="w-5/12 pr-12 text-right">
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">
                      John Cooper és a Cooper Car Company fejlesztette ki a sportosabb Mini Cooper verziókat.
                    </p>
                  </div>
                </div>
                <div className="w-5/12 pl-12">
                  <h3 className="text-lg font-semibold text-gray-900">1961</h3>
                  <p className="text-gray-600">Mini Cooper S bemutatása</p>
                </div>
              </div>

              <div className="relative flex items-center">
                <div className="absolute left-[42%] transform -translate-x-1/2 w-4 h-4 bg-mini-green rounded-full z-10"></div>
                <div className="w-5/12 pr-12 text-right">
                  <h3 className="text-lg font-semibold text-gray-900">1964-1967</h3>
                  <p className="text-gray-600">Monte Carlo Rally győzelmek</p>
                </div>
                <div className="w-5/12 pl-12">
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">
                      A Mini Cooper S négy egymást követő évben nyerte meg a híres Monte Carlo Rally-t.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative flex items-center">
                <div className="absolute left-[42%] transform -translate-x-1/2 w-4 h-4 bg-mini-green rounded-full z-10"></div>
                <div className="w-5/12 pr-12 text-right">
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">
                      Az eredeti Mini gyártása befejeződött, de a márka továbbra is él a BMW tulajdonában.
                    </p>
                  </div>
                </div>
                <div className="w-5/12 pl-12">
                  <h3 className="text-lg font-semibold text-gray-900">2000</h3>
                  <p className="text-gray-600">Az eredeti Mini utolsó példánya</p>
                </div>
              </div>

              <div className="relative flex items-center">
                <div className="absolute left-[42%] transform -translate-x-1/2 w-4 h-4 bg-mini-green rounded-full z-10"></div>
                <div className="w-5/12 pr-12 text-right">
                  <h3 className="text-lg font-semibold text-gray-900">2001</h3>
                  <p className="text-gray-600">Új Mini Cooper bemutatása</p>
                </div>
                <div className="w-5/12 pl-12">
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">
                      A BMW bemutatta az új Mini Cooper-t, amely megtartotta az eredeti karaktert modern technológiával.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative flex items-center">
                <div className="absolute left-[42%] transform -translate-x-1/2 w-4 h-4 bg-mini-green rounded-full z-10"></div>
                <div className="w-5/12 pr-12 text-right">
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">
                      Az új Mini Cooper világszerte sikert arat, és további modellek jelennek meg.
                    </p>
                  </div>
                </div>
                <div className="w-5/12 pl-12">
                  <h3 className="text-lg font-semibold text-gray-900">2001-2024</h3>
                  <p className="text-gray-600">Modern Mini Cooper korszak</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-mini-green text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Mini Cooper Számok
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8" />
              </div>
              <div className="text-3xl font-bold mb-2">5.3M+</div>
              <p className="text-green-100">Eredeti Mini gyártva</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8" />
              </div>
              <div className="text-3xl font-bold mb-2">4</div>
              <p className="text-green-100">Monte Carlo Rally győzelem</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <div className="text-3xl font-bold mb-2">100+</div>
              <p className="text-green-100">Mini klub világszerte</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <History className="w-8 h-8" />
              </div>
              <div className="text-3xl font-bold mb-2">65+</div>
              <p className="text-green-100">Év történelem</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 