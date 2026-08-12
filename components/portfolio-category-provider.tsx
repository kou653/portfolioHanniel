'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import type { ProjectCategory } from '@/lib/projects'

type PortfolioCategoryContextValue = {
  active: ProjectCategory
  setActive: (category: ProjectCategory) => void
}

const PortfolioCategoryContext =
  createContext<PortfolioCategoryContextValue | null>(null)

export function PortfolioCategoryProvider({ children }: { children: ReactNode }) {
  const [active, setActiveState] = useState<ProjectCategory>('design')

  const setActive = useCallback((category: ProjectCategory) => {
    setActiveState(category)
  }, [])

  useEffect(() => {
    const hash = window.location.hash
    if (hash === '#portfolio-photo') {
      setActiveState('photo')
    } else if (hash === '#portfolio-design') {
      setActiveState('design')
    }
  }, [])

  return (
    <PortfolioCategoryContext.Provider value={{ active, setActive }}>
      {children}
    </PortfolioCategoryContext.Provider>
  )
}

export function usePortfolioCategory() {
  const context = useContext(PortfolioCategoryContext)
  if (!context) {
    throw new Error(
      'usePortfolioCategory must be used within PortfolioCategoryProvider',
    )
  }
  return context
}
