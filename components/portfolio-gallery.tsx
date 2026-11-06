'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Reveal } from './reveal'
import { PortfolioProjectCard } from './portfolio-project-card'
import { ImageLightbox } from './image-lightbox'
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
  const isDesign = category.id === 'design'
  const affiches = isDesign ? projects.filter((p) => p.subcategory !== 'logo') : []
  const logos = isDesign ? projects.filter((p) => p.subcategory === 'logo') : []

  const [lightboxProjects, setLightboxProjects] = useState<Project[]>(projects)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const openLightbox = (list: Project[], index: number) => {
    setLightboxProjects(list)
    setLightboxIndex(index)
  }

  return (
    <div className="bg-white pt-24 pb-20 md:pt-28 md:pb-28">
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
          <h1 className="mt-6 max-w-3xl font-serif text-4xl font-normal leading-tight text-balance text-black md:text-5xl lg:text-6xl">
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

      <div className="mx-auto mt-16 max-w-7xl px-6 md:mt-20 md:px-8">
        {isDesign ? (
          <div className="space-y-20">
            {/* Section Affiches */}
            <div>
              <Reveal direction="left" delay={0}>
                <div className="mb-8 flex items-center gap-3 text-left">
                  <span className="h-px w-6" style={{ background: 'var(--red)' }} />
                  <h2 className="font-display text-base font-bold uppercase tracking-[0.2em] text-black">
                    Affiches ({affiches.length})
                  </h2>
                </div>
              </Reveal>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
                {affiches.map((project, i) => (
                  <Reveal key={project.slug} delay={i * 60} direction="up">
                    <PortfolioProjectCard
                      src={project.src}
                      alt={project.alt}
                      title={project.title}
                      description={project.description}
                      year={project.year}
                      index={i + 1}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      onClick={() => openLightbox(affiches, i)}
                    />
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Section Logos */}
            <div>
              <Reveal direction="left" delay={50}>
                <div className="mb-8 flex items-center gap-3 text-left">
                  <span className="h-px w-6" style={{ background: 'var(--red)' }} />
                  <h2 className="font-display text-base font-bold uppercase tracking-[0.2em] text-black">
                    Logos ({logos.length})
                  </h2>
                </div>
              </Reveal>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
                {logos.map((project, i) => (
                  <Reveal key={project.slug} delay={i * 60} direction="up">
                    <PortfolioProjectCard
                      src={project.src}
                      alt={project.alt}
                      title={project.title}
                      description={project.description}
                      year={project.year}
                      index={i + 1}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      containerClassName={project.bgBlack ? 'bg-[#0f0f0f]' : 'bg-black/[0.03]'}
                      imageClassName="object-contain p-8"
                      darkBackground={project.bgBlack}
                      unoptimized={true}
                      onClick={() => openLightbox(logos, i)}
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
            {projects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 80} direction="up">
                <PortfolioProjectCard
                  src={project.src}
                  alt={project.alt}
                  title={project.title}
                  description={project.description}
                  year={project.year}
                  index={i + 1}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  onClick={() => openLightbox(projects, i)}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <div className="mx-auto mt-20 max-w-7xl border-t border-black/[0.06] px-6 pt-12 md:mt-28 md:px-8">
        <Reveal direction="up" delay={0}>
          <p className="text-xs uppercase tracking-[0.2em] text-black/30">
            Découvrir aussi
          </p>
          <Link
            href={`/portfolio/${otherCategory.id}`}
            className="group mt-4 inline-flex items-center gap-3"
          >
            <span className="font-display text-sm font-bold uppercase tracking-[0.12em] text-black transition-colors duration-200 group-hover:text-[var(--red)]">
              {otherCategory.number} — {otherCategory.label}
            </span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>
      </div>

      {/* ── Fullscreen Lightbox Modal ── */}
      <ImageLightbox
        projects={lightboxProjects}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </div>
  )
}
