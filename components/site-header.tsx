'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { HomeLink } from './home-link'

const nav = [
  { label: 'Accueil', href: '/', home: true },
  { label: 'À propos', href: '/#apropos' },
  { label: 'Portfolio', href: '/#portfolio' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact', href: '/#contact' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      id="top"
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.08)]'
          : 'bg-white',
      )}
    >
      <div className="flex items-center justify-between gap-6 px-6 py-4 md:px-8">
        {/* Logo */}
        <HomeLink
          className="group flex items-center gap-2 font-bold uppercase tracking-[0.18em] text-black text-sm"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {/* Red dot accent */}
          <span
            className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-150"
            style={{ background: 'var(--red)' }}
            aria-hidden
          />
          JEAN HANNIEL
        </HomeLink>

        {/* Nav */}
        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex"
          aria-label="Primary"
        >
          {nav.map((item) =>
            item.home ? (
              <HomeLink
                key={item.label}
                href={item.href}
                className="group relative text-sm text-black/50 transition-colors duration-200 hover:text-black"
              >
                {item.label}
                <span
                  className="absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
                  style={{ background: 'var(--red)' }}
                  aria-hidden
                />
              </HomeLink>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="group relative text-sm text-black/50 transition-colors duration-200 hover:text-black"
              >
                {item.label}
                <span
                  className="absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
                  style={{ background: 'var(--red)' }}
                  aria-hidden
                />
              </a>
            ),
          )}
        </nav>

        {/* CTA */}
        <a
          href="/#contact"
          className="group relative overflow-hidden rounded-full bg-black px-5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors duration-300 md:px-6"
        >
          <span className="relative z-10">Travaillons ensemble</span>
          <span
            className="absolute inset-0 -translate-x-full transition-transform duration-300 group-hover:translate-x-0"
            style={{ background: 'var(--red)' }}
            aria-hidden
          />
        </a>
      </div>
    </header>
  )
}
