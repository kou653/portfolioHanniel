export type ProjectCategory = 'design' | 'photo'

export type Project = {
  slug: string
  title: string
  description: string
  src: string
  alt: string
  category: ProjectCategory
  year?: string
}

export type Category = {
  id: ProjectCategory
  label: string
  number: string
  description: string
}

export const categories: Category[] = [
  {
    id: 'design',
    label: 'Design Graphique',
    number: '01',
    description:
      'Identités visuelles, direction artistique et systèmes graphiques conçus pour durer.',
  },
  {
    id: 'photo',
    label: 'Photographie',
    number: '02',
    description:
      'Portraits, mariages et éditoriaux capturés avec une sensibilité documentaire.',
  },
]

export const projects: Project[] = [
  {
    slug: 'maison-eclat',
    title: 'Maison Éclat',
    description:
      'Identité visuelle pour une marque de parfumerie artisanale lyonnaise — logo, packaging et direction artistique.',
    src: '/images/work-design-1.png',
    alt: 'Identité visuelle Maison Éclat',
    category: 'design',
    year: '2025',
  },
  {
    slug: 'atelier-nord',
    title: 'Atelier Nord',
    description:
      'Direction artistique et packaging pour une maison de design scandinave, entre minimalisme et chaleur.',
    src: '/images/work-design-2.png',
    alt: 'Direction artistique Atelier Nord',
    category: 'design',
    year: '2025',
  },
  {
    slug: 'festival-lumiere',
    title: 'Festival Lumière',
    description:
      'Affichage et signalétique pour un festival de cinéma indépendant — une identité graphique vivante et lumineuse.',
    src: '/images/work-design-3.png',
    alt: 'Affichage Festival Lumière',
    category: 'design',
    year: '2024',
  },
  {
    slug: 'cafe-rivage',
    title: 'Café Rivage',
    description:
      'Branding complet pour un coffee shop de quartier : logo, menu, vitrine et réseaux sociaux.',
    src: '/images/work-design-1.png',
    alt: 'Branding Café Rivage',
    category: 'design',
    year: '2024',
  },
  {
    slug: 'editions-silencieuses',
    title: 'Éditions Silencieuses',
    description:
      'Couvertures et mise en page pour une maison d\'édition indépendante, entre typographie et espace blanc.',
    src: '/images/work-design-2.png',
    alt: 'Éditions Silencieuses',
    category: 'design',
    year: '2024',
  },
  {
    slug: 'studio-forme',
    title: 'Studio Forme',
    description:
      'Charte graphique et supports digitaux pour un atelier d\'architecture contemporaine.',
    src: '/images/work-design-3.png',
    alt: 'Charte graphique Studio Forme',
    category: 'design',
    year: '2023',
  },
  {
    slug: 'mariage-camille-lucas',
    title: 'Camille & Lucas',
    description:
      'Reportage intimiste dans les vignobles du Beaujolais — une journée capturée en lumière naturelle.',
    src: '/images/work-photo-1.png',
    alt: 'Mariage Camille et Lucas',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'portrait-editorial',
    title: 'Portrait Éditorial',
    description:
      'Série studio pour une publication mode indépendante, entre contraste et sensibilité.',
    src: '/images/work-photo-2.png',
    alt: 'Portrait éditorial',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'famille-dubois',
    title: 'Famille Dubois',
    description:
      'Séance lifestyle en lumière naturelle — des instants sincères, loin des poses figées.',
    src: '/images/work-photo-3.png',
    alt: 'Séance famille Dubois',
    category: 'photo',
    year: '2024',
  },
  {
    slug: 'corporate-nexa',
    title: 'Corporate Nexa',
    description:
      'Portraits professionnels pour une startup tech — image de marque humaine et moderne.',
    src: '/images/work-photo-1.png',
    alt: 'Portraits Corporate Nexa',
    category: 'photo',
    year: '2024',
  },
  {
    slug: 'anniversaire-solstice',
    title: 'Anniversaire Solstice',
    description:
      'Célébration familiale capturée en noir et blanc, entre émotion et détails du quotidien.',
    src: '/images/work-photo-2.png',
    alt: 'Anniversaire Solstice',
    category: 'photo',
    year: '2024',
  },
  {
    slug: 'landscape-auvergne',
    title: 'Landscape Auvergne',
    description:
      'Série documentaire sur les paysages volcaniques — lumière, matière et silence.',
    src: '/images/work-photo-3.png',
    alt: 'Paysages Auvergne',
    category: 'photo',
    year: '2023',
  },
]

export function getCategory(id: ProjectCategory): Category {
  return categories.find((c) => c.id === id)!
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((p) => p.category === category)
}

export function getFeaturedProjects(category: ProjectCategory, limit = 3): Project[] {
  return getProjectsByCategory(category).slice(0, limit)
}

export function getOtherCategory(id: ProjectCategory): Category {
  return categories.find((c) => c.id !== id)!
}
