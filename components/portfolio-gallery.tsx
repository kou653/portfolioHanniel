'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from './reveal'
import type { Category, Project } from '@/lib/projects'

type PortfolioGalleryProps = {
  category: Category
  projects: Project[]
  otherCategory: Category
}

export function PortfolioGallery({
  category,
  projects,
  otherCategory,
}: PortfolioGalleryProps) {
  return (
    <div className="bg-white pt-24 pb-20 md:pt-28 md:pb-28">
      {/* ── Hero ── */}
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal direction="up" delay={0}>
          <Link
            href="/#portfolio"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-black/30 transition-colors duration-200 hover:text-[var(--red)]"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            Retour au portfolio
          </Link>
        </Reveal>

        <Reveal direction="up" delay={80}>
          <p className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-black/30">
            <span className="h-px w-6" style={{ background: 'var(--red)' }} />
            {category.number} — {category.label}
          </p>
        </Reveal>

        <Reveal direction="up" delay={160}>
          <h1 className="mt-6 max-w-3xl font-serif text-4xl font-medium leading-tight text-balance text-black md:text-5xl lg:text-6xl">
            {category.label}
          </h1>
        </Reveal>

        <Reveal direction="up" delay={240}>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-black/55">
            {category.description}
          </p>
        </Reveal>

        <Reveal direction="up" delay={320}>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-black/25">
            {projects.length} projets
          </p>
        </Reveal>
      </div>

      {/* ── Projects grid ── */}
      <div className="mx-auto mt-16 max-w-7xl px-6 md:mt-20 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-10 md:gap-y-16 lg:gap-x-14 lg:gap-y-20">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 80} direction="up">
              <article className="group">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-black/[0.04] bg-black/[0.02] shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]">
                  <Image
                    src={project.src}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <span
                    className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 ease-out group-hover:w-full"
                    style={{ background: 'var(--red)' }}
                    aria-hidden
                  />
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-xl font-medium text-black md:text-2xl">
                      {project.title}
                    </h2>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-black/50">
                      {project.description}
                    </p>
                  </div>
                  {project.year && (
                    <span className="shrink-0 text-xs uppercase tracking-[0.15em] text-black/25">
                      {project.year}
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ── Cross-link ── */}
      <div className="mx-auto mt-20 max-w-7xl border-t border-black/[0.06] px-6 pt-12 md:mt-28 md:px-8">
        <Reveal direction="up" delay={0}>
          <p className="text-xs uppercase tracking-[0.2em] text-black/30">
            Découvrir aussi
          </p>
          <Link
            href={`/portfolio/${otherCategory.id}`}
            className="group mt-4 inline-flex items-center gap-3"
          >
            <span
              className="font-display text-sm font-bold uppercase tracking-[0.12em] text-black transition-colors duration-200 group-hover:text-[var(--red)]"
            >
              {otherCategory.number} — {otherCategory.label}
            </span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </div>
  )
}
