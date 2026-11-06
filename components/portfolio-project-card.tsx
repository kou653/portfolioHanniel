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
  onClick?: () => void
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
  onClick,
}: PortfolioProjectCardProps) {
  return (
    <article
      onClick={onClick}
      className={`group ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="relative border border-black/10 bg-white p-3 transition-all duration-500 group-hover:border-black/30 group-hover:shadow-md md:p-4">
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

          {/* Hover overlay with expand prompt */}
          <div
            className={`absolute inset-0 flex flex-col justify-between p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
              darkBackground
                ? 'bg-gradient-to-t from-black/80 via-black/20 to-transparent'
                : 'bg-gradient-to-t from-black/60 via-black/10 to-transparent'
            }`}
          >
            {/* Top expand badge */}
            <div className="flex justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
                Agrandir
              </span>
            </div>

            {/* Bottom Title */}
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-white/95 font-semibold">
                {title}
              </span>
            </div>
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
