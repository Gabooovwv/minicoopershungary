import Link from 'next/link'
import { ArrowLeft, Car, Layers } from 'lucide-react'
import { getGenerations } from '@/lib/generations'
import { GenerationImage } from '@/components/GenerationImage'

export const metadata = {
  title: 'Generációk | Mini Coopers Hungary',
  description: 'Mini Cooper generációk és típuskódok: az eredeti Mark I–VII-től az új Mini R és F szériáig.',
}

export default async function GenerationsPage() {
  const generations = await getGenerations()
  const classic = generations.filter((g) => g.category === 'classic')
  const newMini = generations.filter((g) => g.category === 'new-mini')

  return (
    <div className="min-h-screen bg-gray-50">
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
            Mini Cooper Generációk
          </h1>
          <p className="text-lg text-gray-600">
            Az eredeti Mini-tól az új Mini típuskódokig – generációk és modellek áttekintése
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Eredeti Mini */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
            <Car className="w-7 h-7 text-mini-green" />
            Eredeti Mini (1959–2000)
          </h2>
          <p className="text-gray-600 mb-8">
            Az Alec Issigonis által tervezett klasszikus Mini generációi és típuskódjai.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {classic.map((gen) => (
              <Link
                key={gen.id}
                href={`/generations/${gen.slug}`}
                className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-48 bg-gray-200 relative overflow-hidden">
                  <GenerationImage
                    src={gen.image}
                    alt={gen.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-xs font-medium text-white/90 uppercase tracking-wide">
                      {gen.typeCode}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-0.5">
                      {gen.name}
                    </h3>
                    <p className="text-sm text-white/80">{gen.period}</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {gen.shortDescription}
                  </p>
                  <span className="inline-flex items-center mt-3 text-mini-green font-medium text-sm group-hover:underline">
                    Részletek
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Új Mini */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
            <Layers className="w-7 h-7 text-mini-green" />
            Új Mini (2001–)
          </h2>
          <p className="text-gray-600 mb-8">
            A BMW által 2001 óta gyártott Mini generációk (R és F típuskódok).
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newMini.map((gen) => (
              <Link
                key={gen.id}
                href={`/generations/${gen.slug}`}
                className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-48 bg-gray-200 relative overflow-hidden">
                  <GenerationImage
                    src={gen.image}
                    alt={gen.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-xs font-medium text-white/90 uppercase tracking-wide">
                      {gen.typeCode}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-0.5">
                      {gen.name}
                    </h3>
                    <p className="text-sm text-white/80">{gen.period}</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {gen.shortDescription}
                  </p>
                  <span className="inline-flex items-center mt-3 text-mini-green font-medium text-sm group-hover:underline">
                    Részletek
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
