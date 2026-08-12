import type { Metadata } from 'next'
import { PortfolioGallery } from '@/components/portfolio-gallery'
import {
  getCategory,
  getOtherCategory,
  getProjectsByCategory,
} from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Photographie — Jean Hanniel',
  description:
    'Portraits, mariages et éditoriaux — tous les projets photographiques de Jean Hanniel.',
}

export default function PhotoPortfolioPage() {
  const category = getCategory('photo')
  const projects = getProjectsByCategory('photo')
  const otherCategory = getOtherCategory('photo')

  return (
    <PortfolioGallery
      category={category}
      projects={projects}
      otherCategory={otherCategory}
    />
  )
}
