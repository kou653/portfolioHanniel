'use client'

import type { ProjectCategory } from '@/lib/projects'
import { usePortfolioCategory } from './portfolio-category-provider'

function scrollToPortfolio(category: ProjectCategory) {
  const portfolio = document.getElementById('portfolio')
  if (portfolio) {
    portfolio.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  window.history.replaceState(null, '', `#portfolio-${category}`)
}

export function HeroCta() {
  const { setActive } = usePortfolioCategory()

  const handleClick =
    (category: ProjectCategory) => (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()
      setActive(category)
      scrollToPortfolio(category)
    }

  return (
    <div className="flex flex-wrap justify-center gap-4">
      <a
        href="#portfolio-design"
        onClick={handleClick('design')}
        className="group relative inline-flex w-fit items-center gap-2 overflow-hidden rounded-full bg-black px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-all duration-300"
      >
        <span className="relative z-10">Un designer</span>
        <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
        <span className="absolute inset-0 -translate-x-full bg-[var(--red)] transition-transform duration-300 group-hover:translate-x-0" />
      </a>
      <a
        href="#portfolio-photo"
        onClick={handleClick('photo')}
        className="group inline-flex w-fit items-center gap-2 rounded-full border border-black px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-black transition-all duration-300 hover:border-[var(--red)] hover:text-[var(--red)]"
      >
        Un photographe
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </a>
    </div>
  )
}
