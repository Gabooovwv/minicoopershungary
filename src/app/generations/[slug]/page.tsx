import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar } from 'lucide-react'
import { getGenerationBySlug, getGenerations } from '@/lib/generations'
import { GenerationImage } from '@/components/GenerationImage'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const gen = await getGenerationBySlug(slug)
  if (!gen) return { title: 'Generáció | Mini Coopers Hungary' }
  return {
    title: `${gen.name} (${gen.typeCode}) | Mini Coopers Hungary`,
    description: gen.shortDescription,
  }
}

export async function generateStaticParams() {
  const generations = await getGenerations()
  return generations.map((g) => ({ slug: g.slug }))
}

export default async function GenerationDetailPage({ params }: Props) {
  const { slug } = await params
  const gen = await getGenerationBySlug(slug)
  if (!gen) notFound()

  const all = await getGenerations()
  const others = all.filter((g) => g.slug !== gen.slug).slice(0, 4)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center space-x-4 mb-4">
            <Link
              href="/generations"
              className="text-mini-green hover:text-green-700 flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Vissza a generációkhoz</span>
            </Link>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
            <span className="px-2 py-0.5 bg-gray-100 rounded font-medium text-gray-700">
              {gen.typeCode}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {gen.period}
            </span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{gen.name}</h1>
          <p className="text-lg text-gray-600">{gen.shortDescription}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <article className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
              <div className="aspect-video bg-gray-200 relative">
                <GenerationImage
                  src={gen.image}
                  alt={gen.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {gen.description}
                  </p>
                </div>
              </div>
            </div>

            {gen.images && gen.images.length > 1 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  További képek
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {gen.images.slice(1).map((url, i) => (
                    <div
                      key={i}
                      className="aspect-video bg-gray-200 rounded-lg overflow-hidden"
                    >
                      <GenerationImage
                        src={url}
                        alt={`${gen.name} - ${i + 2}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(gen.imageSource || gen.imageSourceUrl) && (
              <div className="mt-6 bg-gray-100 rounded-xl p-4 text-sm text-gray-600">
                <p className="font-medium text-gray-700 mb-1">Képforrás</p>
                <p>{gen.imageSource}</p>
                {gen.imageSourceUrl && (
                  <a
                    href={gen.imageSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-mini-green hover:underline"
                  >
                    Forrás megnyitása (Wikimedia Commons) →
                  </a>
                )}
              </div>
            )}
          </article>

          <aside className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Egyéb generációk
              </h3>
              <ul className="space-y-3">
                {others.map((g) => (
                  <li key={g.id}>
                    <Link
                      href={`/generations/${g.slug}`}
                      className="flex gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-16 h-12 flex-shrink-0 bg-gray-200 rounded overflow-hidden">
                        <GenerationImage
                          src={g.image}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="font-medium text-gray-900 block truncate">
                          {g.name}
                        </span>
                        <span className="text-xs text-gray-500">{g.period}</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/generations"
                className="mt-4 block text-center text-mini-green hover:text-green-700 font-medium text-sm"
              >
                Összes generáció →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
