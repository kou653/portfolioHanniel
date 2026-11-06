import Image from 'next/image'

type PortfolioProjectCardProps = {
  src: string
  alt: string
  title: string
  index?: number
  sizes: string
  description?: string
  year?: string
  priority?: boolean
  imageClassName?: string
  containerClassName?: string
  /** Si true, l'overlay hover utilise un gradient clair pour les fonds sombres */
  darkBackground?: boolean
  unoptimized?: boolean
}

export function PortfolioProjectCard({
  src,
  alt,
  title,
  index,
  sizes,
  description,
  year,
  priority = false,
  imageClassName = 'object-cover',
  containerClassName = 'bg-black/[0.03]',
  darkBackground = false,
  unoptimized = false,
}: PortfolioProjectCardProps) {
  return (
    <article className="group">
      <div className="relative border border-black/10 bg-white p-3 transition-colors duration-500 group-hover:border-black/20 md:p-4">
        <span
          className="absolute top-0 left-0 z-10 h-[3px] w-14 bg-[var(--red)] transition-all duration-500 group-hover:w-24"
          aria-hidden
        />

        {index !== undefined && (
          <span
            className="absolute top-4 right-4 z-10 font-display text-[0.6rem] font-bold uppercase tracking-[0.2em] text-black/20 transition-colors duration-300 group-hover:text-[var(--red)] md:top-5 md:right-5"
            aria-hidden
          >
            {String(index).padStart(2, '0')}
          </span>
        )}

        <div className={`relative aspect-[4/5] w-full overflow-hidden ${containerClassName} md:aspect-[3/4]`}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? undefined : 'lazy'}
            unoptimized={unoptimized}
            className={`${imageClassName} transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
          />

          <div className={`absolute inset-0 flex items-end ${darkBackground ? 'bg-gradient-to-t from-black/70 via-black/0 to-transparent' : 'bg-gradient-to-t from-black/50 via-black/0 to-transparent'} p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100`}>
            <span className="text-xs uppercase tracking-[0.2em] text-white/90">
              {title}
            </span>
          </div>

          <span
            className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 ease-out group-hover:w-full"
            style={{ background: 'var(--red)' }}
            aria-hidden
          />
        </div>
      </div>

      {(description || year) && (
        <div className="mt-4 flex items-start justify-between gap-4 px-1">
          {description && (
            <p className="max-w-xs text-sm leading-relaxed text-black/45">
              {description}
            </p>
          )}
          {year && (
            <span className="shrink-0 text-xs uppercase tracking-[0.15em] text-black/25">
              {year}
            </span>
          )}
        </div>
      )}
    </article>
  )
}
