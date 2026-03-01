'use client'

type Props = {
  src: string
  alt: string
  className?: string
  fallback?: string
}

const DEFAULT_FALLBACK = '/images/hero.png'

export function GenerationImage({ src, alt, className, fallback = DEFAULT_FALLBACK }: Props) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        e.currentTarget.src = fallback
      }}
    />
  )
}
