'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Reveal } from './reveal'

const categories = [
  {
    id: 'design',
    label: 'Design Graphique',
    number: '01',
    description: 'Identités visuelles, direction artistique et systèmes graphiques conçus pour durer.',
    works: [
      { src: '/images/work-design-1.png', alt: 'Projet de design graphique 1' },
      { src: '/images/work-design-2.png', alt: 'Projet de design graphique 2' },
      { src: '/images/work-design-3.png', alt: 'Projet de design graphique 3' },
    ],
  },
  {
    id: 'photo',
    label: 'Photographie',
    number: '02',
    description: 'Portraits, mariages et éditoriaux capturés avec une sensibilité documentaire.',
    works: [
      { src: '/images/work-photo-1.png', alt: 'Projet de photographie 1' },
      { src: '/images/work-photo-2.png', alt: 'Projet de photographie 2' },
      { src: '/images/work-photo-3.png', alt: 'Projet de photographie 3' },
    ],
  },
]

export function Portfolio() {
  const [active, setActive] = useState<'design' | 'photo'>('design')
  const current = categories.find((c) => c.id === active)!

  return (
    <section id="portfolio" className="bg-white">

      {/* ── Header Area (Tabs & Description) ── */}
      <div className="flex flex-col items-center pt-12 pb-10">
        
        {/* Pill switcher */}
        <div className="inline-flex items-center gap-1 rounded-full border border-black/5 bg-black/[0.03] p-1.5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id as 'design' | 'photo')}
              className={[
                'relative flex items-center gap-3 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 sm:px-8',
                active === cat.id
                  ? 'bg-white text-black shadow-sm'
                  : 'text-black/40 hover:bg-black/5 hover:text-black/80',
              ].join(' ')}
            >
              {/* Red dot indicator when active */}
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

        {/* Description text */}
        <div key={`desc-${active}`} className="mt-10 px-6 text-center animate-fade-in">
          <p className="mx-auto max-w-md text-pretty text-sm leading-relaxed text-black/55 sm:text-base">
            {current.description}
          </p>
          <a
            href="#contact"
            className="group mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-black/30 transition-colors duration-200 hover:text-[var(--red)]"
          >
            Voir tous les projets
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>

      {/* ── Content ── */}
      <div key={active} className="animate-fade-in">

        {/* Image grid */}
        <div className="grid grid-cols-1 gap-6 px-6 pt-6 pb-6 md:grid-cols-3 md:px-8">
          {current.works.map((work, i) => (
            <Reveal key={work.src} delay={i * 100} direction="up">
              <div className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl border border-black/[0.04] bg-black/[0.02] shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] md:aspect-[3/4]">
                <Image
                  src={work.src}
                  alt={work.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-end bg-black/0 p-5 opacity-0 transition-all duration-500 group-hover:bg-black/35 group-hover:opacity-100">
                  <span className="text-xs uppercase tracking-[0.2em] text-white/80">
                    Voir le projet
                  </span>
                </div>
                {/* Red sweep line */}
                <span
                  className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 ease-out group-hover:w-full"
                  style={{ background: 'var(--red)' }}
                  aria-hidden
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
