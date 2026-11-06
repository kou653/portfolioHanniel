'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Reveal } from './reveal'
import { PortfolioProjectCard } from './portfolio-project-card'
import { ImageLightbox } from './image-lightbox'
import { usePortfolioCategory } from './portfolio-category-provider'
import {
  categories,
  getFeaturedProjects,
} from '@/lib/projects'

export function Portfolio() {
  const { active, setActive } = usePortfolioCategory()
  const current = categories.find((c) => c.id === active)!
  const works = getFeaturedProjects(active, 3)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <section id="portfolio" className="bg-white">

      {/* ── Header Area (Tabs & Description) ── */}
      <div className="flex flex-col items-center pt-12 pb-10">
        
        {/* Pill switcher */}
        <div className="inline-flex items-center gap-1 rounded-full border border-black/5 bg-black/[0.03] p-1.5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActive(cat.id)
                setLightboxIndex(null)
              }}
              className={[
                'relative flex items-center gap-3 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 sm:px-8',
                active === cat.id
                  ? 'bg-white text-black shadow-sm'
                  : 'text-black/40 hover:bg-black/5 hover:text-black/80',
              ].join(' ')}
            >
              {active === cat.id && (
                <span
                  className="absolute left-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full sm:left-4"
                  style={{ background: 'var(--red)' }}
                  aria-hidden
                />
              )}
              <span
                className={[
                  'font-display text-[0.65rem] transition-colors duration-300',
                  active === cat.id ? 'pl-2 text-[var(--red)] sm:pl-1' : 'text-black/30',
                ].join(' ')}
              >
                {cat.number}
              </span>
              {cat.label}
            </button>
          ))}
        </div>

        <div key={`desc-${active}`} className="mt-10 px-6 text-center animate-fade-in">
          <p className="mx-auto max-w-md text-pretty text-sm leading-relaxed text-black/55 sm:text-base">
            {current.description}
          </p>
          <Link
            href={active === 'design' ? '/portfolio/design' : '/portfolio/photo'}
            className="group mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-black/30 transition-colors duration-200 hover:text-[var(--red)]"
          >
            Voir tous les projets
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      {/* ── Content ── */}
      <div key={active} className="animate-fade-in">
        <div className="grid grid-cols-1 gap-8 px-6 pt-6 pb-12 md:grid-cols-3 md:gap-6 md:px-8 lg:gap-8">
          {works.map((work, i) => (
            <Reveal key={work.slug} delay={i * 100} direction="up">
              <PortfolioProjectCard
                src={work.src}
                alt={work.alt}
                title={work.title}
                description={work.description}
                year={work.year}
                index={i + 1}
                sizes="(max-width: 768px) 100vw, 33vw"
                priority={i === 0}
                containerClassName={work.bgBlack ? 'bg-[#0f0f0f]' : 'bg-black/[0.03]'}
                imageClassName={work.subcategory === 'logo' ? 'object-contain p-8' : 'object-cover'}
                darkBackground={work.bgBlack}
                unoptimized={work.subcategory === 'logo'}
                onClick={() => setLightboxIndex(i)}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* ── Fullscreen Lightbox Modal ── */}
      <ImageLightbox
        projects={works}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </section>
  )
}
