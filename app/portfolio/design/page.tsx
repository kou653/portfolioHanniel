import type { Metadata } from 'next'
import { PortfolioGallery } from '@/components/portfolio-gallery'
import {
  getCategory,
  getOtherCategory,
  getProjectsByCategory,
} from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Design Graphique — Jean Hanniel',
  description:
    'Identités visuelles, direction artistique et systèmes graphiques — tous les projets de design graphique de Jean Hanniel.',
}

export default function DesignPortfolioPage() {
  const category = getCategory('design')
  const projects = getProjectsByCategory('design')
  const otherCategory = getOtherCategory('design')

  return (
    <PortfolioGallery
      category={category}
      projects={projects}
      otherCategory={otherCategory}
    />
  )
}
