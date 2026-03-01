/**
 * Generations data source.
 * Currently uses generations-mock.json. When a DB/API is ready,
 * replace the implementation and remove the mock file.
 */

export type Generation = {
  id: string
  slug: string
  name: string
  typeCode: string
  period: string
  shortDescription: string
  description: string
  image: string
  images: string[]
  category: 'classic' | 'new-mini'
  /** Forrás / attribution: honnan származik a kép (pl. Wikimedia Commons, CC, szerző). */
  imageSource?: string
  /** Közvetlen link a kép forrásoldalához (pl. Commons fájllap). */
  imageSourceUrl?: string
}

export type GenerationsData = {
  generations: Generation[]
}

let cached: GenerationsData | null = null

export async function getGenerations(): Promise<Generation[]> {
  if (cached) return cached.generations
  const data = await import('@/data/generations-mock.json')
  cached = data as GenerationsData
  return cached.generations
}

export async function getGenerationBySlug(slug: string): Promise<Generation | null> {
  const list = await getGenerations()
  return list.find((g) => g.slug === slug) ?? null
}
