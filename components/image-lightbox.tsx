'use client'

import { useEffect, useCallback } from 'react'
import Image from 'next/image'
import type { Project } from '@/lib/projects'

type ImageLightboxProps = {
  projects: Project[]
  currentIndex: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

export function ImageLightbox({
  projects,
  currentIndex,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < projects.length
  const currentProject = isOpen ? projects[currentIndex] : null

  const handlePrev = useCallback(() => {
    if (currentIndex === null || projects.length <= 1) return
    onNavigate((currentIndex - 1 + projects.length) % projects.length)
  }, [currentIndex, projects.length, onNavigate])

  const handleNext = useCallback(() => {
    if (currentIndex === null || projects.length <= 1) return
    onNavigate((currentIndex + 1) % projects.length)
  }, [currentIndex, projects.length, onNavigate])

  useEffect(() => {
    if (!isOpen) return

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') handlePrev()
      else if (e.key === 'ArrowRight') handleNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, handlePrev, handleNext])

  if (!isOpen || !currentProject) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentProject.title}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-black/95 p-4 sm:p-6 md:p-8 backdrop-blur-md animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {/* ── Top Bar ── */}
      <div className="flex items-center justify-between z-10 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full" style={{ background: 'var(--red)' }} />
          <span className="font-display text-xs uppercase tracking-[0.2em] text-white/50">
            {currentProject.category === 'design' ? 'Design Graphique' : 'Photographie'}
          </span>
          <span className="text-white/20">/</span>
          <span className="text-xs uppercase tracking-[0.15em] text-white/40">
            {currentIndex + 1} sur {projects.length}
          </span>
        </div>

        <button
          onClick={onClose}
          type="button"
          aria-label="Fermer"
          className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:bg-white/20 hover:scale-105"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-200 group-hover:rotate-90"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* ── Main Image Canvas ── */}
      <div
        className="relative my-auto flex h-[68vh] sm:h-[72vh] md:h-[76vh] w-full items-center justify-center min-h-0"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        {/* Navigation Previous */}
        {projects.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              handlePrev()
            }}
            type="button"
            aria-label="Projet précédent"
            className="absolute left-1 sm:left-4 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:bg-white/25 hover:scale-110 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}

        {/* The uncropped full image container */}
        <div
          className={`relative h-full w-full max-w-5xl flex items-center justify-center ${
            currentProject.subcategory === 'logo'
              ? currentProject.bgBlack
                ? 'rounded-2xl bg-[#0f0f0f] p-8 sm:p-12 border border-white/10 shadow-2xl'
                : 'rounded-2xl bg-white p-8 sm:p-12 shadow-2xl'
              : ''
          }`}
        >
          <Image
            key={currentProject.slug}
            src={currentProject.src}
            alt={currentProject.alt}
            fill
            sizes="92vw"
            priority
            unoptimized={currentProject.subcategory === 'logo'}
            className="object-contain select-none transition-all duration-300"
          />
        </div>

        {/* Navigation Next */}
        {projects.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              handleNext()
            }}
            type="button"
            aria-label="Projet suivant"
            className="absolute right-1 sm:right-4 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:bg-white/25 hover:scale-110 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
      </div>

      {/* ── Bottom Information Bar ── */}
      <div className="z-10 w-full max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-t border-white/10 pt-4 text-white">
        <div>
          <h3 className="font-serif text-lg sm:text-2xl font-normal text-white">
            {currentProject.title}
          </h3>
          {currentProject.description && (
            <p className="mt-1 max-w-2xl text-xs sm:text-sm text-white/60 leading-relaxed">
              {currentProject.description}
            </p>
          )}
        </div>
        {currentProject.year && (
          <span className="shrink-0 font-display text-xs font-bold uppercase tracking-[0.2em] text-[var(--red)]">
            {currentProject.year}
          </span>
        )}
      </div>
    </div>
  )
}
