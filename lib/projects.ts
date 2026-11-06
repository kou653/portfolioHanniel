export type ProjectCategory = 'design' | 'photo'
export type ProjectSubcategory = 'affiche' | 'logo'

export type Project = {
  slug: string
  title: string
  description: string
  src: string
  alt: string
  category: ProjectCategory
  subcategory?: ProjectSubcategory
  year?: string
  bgBlack?: boolean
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
    slug: 'atelier-nord',
    title: 'Atelier Nord',
    description:
      'Direction artistique et packaging pour une maison de design scandinave, entre minimalisme et chaleur.',
    src: '/Photos/design2.png',
    alt: 'Direction artistique Atelier Nord',
    category: 'design',
    subcategory: 'affiche',
    year: '2025',
  },
  {
    slug: 'cafe-rivage',
    title: 'Café Rivage',
    description:
      'Branding complet pour un coffee shop de quartier : logo, menu, vitrine et réseaux sociaux.',
    src: '/Photos/design4.png',
    alt: 'Branding Café Rivage',
    category: 'design',
    subcategory: 'affiche',
    year: '2024',
  },
  {
    slug: 'revue-prisme',
    title: 'Revue Prisme',
    description:
      'Direction éditoriale, mise en page et expérimentations typographiques.',
    src: '/Photos/design9.png',
    alt: 'Revue Prisme',
    category: 'design',
    subcategory: 'affiche',
    year: '2025',
  },
  {
    slug: 'label-nocturne',
    title: 'Label Nocturne',
    description:
      'Pochettes vinyles et univers visuel pour un label de musique électronique.',
    src: '/Photos/design10.png',
    alt: 'Label Nocturne',
    category: 'design',
    subcategory: 'affiche',
    year: '2025',
  },
  {
    slug: 'aura-botanique',
    title: 'Aura Botanique',
    description:
      'Packaging raffiné et univers graphique pour une gamme de soins biologiques.',
    src: '/Photos/design12.png',
    alt: 'Aura Botanique',
    category: 'design',
    subcategory: 'affiche',
    year: '2024',
  },
  {
    slug: 'cercle-typographique',
    title: 'Cercle Typographique',
    description:
      'Affiches sérigraphiées et travail sur les polices à empattements contemporaines.',
    src: '/Photos/design13.png',
    alt: 'Cercle Typographique',
    category: 'design',
    subcategory: 'affiche',
    year: '2024',
  },
  {
    slug: 'galerie-orbe',
    title: 'Galerie Orbe',
    description:
      'Campagne d\'exposition et déclinaisons imprimées sur papier d\'art texturé.',
    src: '/Photos/design14.png',
    alt: 'Galerie Orbe',
    category: 'design',
    subcategory: 'affiche',
    year: '2024',
  },
  {
    slug: 'resonance-visuelle',
    title: 'Résonance Visuelle',
    description:
      'Exploration géométrique et contrastes monochromes pour des supports imprimés.',
    src: '/Photos/design15.png',
    alt: 'Résonance Visuelle',
    category: 'design',
    subcategory: 'affiche',
    year: '2024',
  },
  {
    slug: 'territoires-inconnus',
    title: 'Territoires Inconnus',
    description:
      'Identité globale, affichage et guide culturel pour un festival d\'exploration.',
    src: '/Photos/design16.png',
    alt: 'Territoires Inconnus',
    category: 'design',
    subcategory: 'affiche',
    year: '2024',
  },
  {
    slug: 'reflet-creatif',
    title: 'Reflet Créatif',
    description:
      'Direction de marque et déclinaisons papeterie de prestige.',
    src: '/Photos/design17.png',
    alt: 'Reflet Créatif',
    category: 'design',
    subcategory: 'affiche',
    year: '2024',
  },
  {
    slug: 'impulsion-graphique',
    title: 'Impulsion Graphique',
    description:
      'Système d\'icônes et typographie sur mesure pour une interface digitale.',
    src: '/Photos/design18.png',
    alt: 'Impulsion Graphique',
    category: 'design',
    subcategory: 'affiche',
    year: '2023',
  },
  {
    slug: 'lumiere-noire',
    title: 'Lumière Noire',
    description:
      'Création visuelle expérimentale jouant sur les noirs profonds et les reflets métalliques.',
    src: '/Photos/design19.png',
    alt: 'Lumière Noire',
    category: 'design',
    subcategory: 'affiche',
    year: '2023',
  },
  {
    slug: 'atelier-singulier',
    title: 'Atelier Singulier',
    description:
      'Identité visuelle minimaliste pour un studio de design d\'intérieur.',
    src: '/Photos/design20.png',
    alt: 'Atelier Singulier',
    category: 'design',
    subcategory: 'affiche',
    year: '2023',
  },
  {
    slug: 'convergence-visuelle',
    title: 'Convergence',
    description:
      'Direction artistique globale, mise en scène de marque et supports promotionnels.',
    src: '/Photos/design21.png',
    alt: 'Convergence',
    category: 'design',
    subcategory: 'affiche',
    year: '2023',
  },
  {
    slug: 'harmonie-graphique',
    title: 'Harmonie Graphique',
    description:
      'Recherche chromatique et compositions graphiques équilibrées.',
    src: '/Photos/design22.png',
    alt: 'Harmonie Graphique',
    category: 'design',
    subcategory: 'affiche',
    year: '2023',
  },
  {
    slug: 'annonce-couleurs-olympia',
    title: 'Annonce des Couleurs — IT Olympia',
    description:
      'Affiche et communication visuelle officielle pour l\'événement IT-Olympia.',
    src: '/Photos/annonce-couleurs-it-olympia.png',
    alt: 'Affiche Annonce des couleurs IT Olympia',
    category: 'design',
    subcategory: 'affiche',
    year: '2025',
  },
  {
    slug: 'logo-it-gala',
    title: 'Logo IT Gala',
    description:
      'Identité visuelle et logotype officiel conçu pour la soirée de gala IT.',
    src: '/Photos/logo-it-gala-v2.png',
    alt: 'Logo IT Gala',
    category: 'design',
    subcategory: 'logo',
    bgBlack: true,
    year: '2025',
  },
  {
    slug: 'logo-jc',
    title: 'Logo JC',
    description:
      'Monogramme et signature visuelle minimaliste JC.',
    src: '/Photos/logo-jc-v2.png',
    alt: 'Logo JC',
    category: 'design',
    subcategory: 'logo',
    year: '2025',
  },
  {
    slug: 'logo-octobre-rose',
    title: 'Logo Octobre Rose',
    description:
      'Identité graphique engagée et logotype dédié à la campagne Octobre Rose.',
    src: '/Photos/logo-octobre-rose-v2.png',
    alt: 'Logo Octobre Rose',
    category: 'design',
    subcategory: 'logo',
    year: '2024',
  },
  {
    slug: 'mariage-camille-lucas',
    title: 'Camille & Lucas',
    description:
      'Reportage intimiste dans les vignobles du Beaujolais — une journée capturée en lumière naturelle.',
    src: '/Photos/photo1.jpeg',
    alt: 'Mariage Camille et Lucas',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'portrait-editorial',
    title: 'Portrait Éditorial',
    description:
      'Série studio pour une publication mode indépendante, entre contraste et sensibilité.',
    src: '/Photos/photo2.jpeg',
    alt: 'Portrait éditorial',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'famille-dubois',
    title: 'Famille Dubois',
    description:
      'Séance lifestyle en lumière naturelle — des instants sincères, loin des poses figées.',
    src: '/Photos/photo3.jpeg',
    alt: 'Séance famille Dubois',
    category: 'photo',
    year: '2024',
  },
  {
    slug: 'corporate-nexa',
    title: 'Corporate Nexa',
    description:
      'Portraits professionnels pour une startup tech — image de marque humaine et moderne.',
    src: '/Photos/photo4.jpeg',
    alt: 'Portraits Corporate Nexa',
    category: 'photo',
    year: '2024',
  },
  {
    slug: 'anniversaire-solstice',
    title: 'Anniversaire Solstice',
    description:
      'Célébration familiale capturée en noir et blanc, entre émotion et détails du quotidien.',
    src: '/Photos/photo5.jpeg',
    alt: 'Anniversaire Solstice',
    category: 'photo',
    year: '2024',
  },
  {
    slug: 'landscape-auvergne',
    title: 'Landscape Auvergne',
    description:
      'Série documentaire sur les paysages volcaniques — lumière, matière et silence.',
    src: '/Photos/photo6.jpeg',
    alt: 'Paysages Auvergne',
    category: 'photo',
    year: '2023',
  },
  {
    slug: 'lumieres-urbaines',
    title: 'Lumières Urbaines',
    description:
      'Exploration nocturne et jeux de lumière au cœur de la ville.',
    src: '/Photos/photo7.jpeg',
    alt: 'Lumières urbaines',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'instants-voles',
    title: 'Instants Volés',
    description:
      'Portraits spontanés et scènes de vie captées sur le vif.',
    src: '/Photos/photo9.jpeg',
    alt: 'Instants volés',
    category: 'photo',
    year: '2024',
  },
  {
    slug: 'harmonie-naturelle',
    title: 'Harmonie Naturelle',
    description:
      'Composition minimaliste entre ombre, texture et éléments naturels.',
    src: '/Photos/photo10.jpeg',
    alt: 'Harmonie naturelle',
    category: 'photo',
    year: '2024',
  },
  {
    slug: 'regards-croises',
    title: 'Regards Croisés',
    description:
      'Portraits intimes capturant l\'émotion brute et la spontanéité.',
    src: '/Photos/photo8.jpeg',
    alt: 'Portraits Regards Croisés',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'clairs-obscurs',
    title: 'Clairs-Obscurs',
    description:
      'Travail sur les contrastes d\'ombres et de hautes lumières en studio.',
    src: '/Photos/photo12.jpeg',
    alt: 'Série Clairs-Obscurs',
    category: 'photo',
    year: '2025',
  },
]

export function getCategory(id: ProjectCategory): Category {
  return categories.find((c) => c.id === id)!
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((p) => p.category === category)
}

export function getProjectsByCategoryAndSubcategory(
  category: ProjectCategory,
  subcategory: ProjectSubcategory,
): Project[] {
  return projects.filter(
    (p) => p.category === category && p.subcategory === subcategory,
  )
}

export function getFeaturedProjects(category: ProjectCategory, limit = 3): Project[] {
  return getProjectsByCategory(category).slice(0, limit)
}

export function getOtherCategory(id: ProjectCategory): Category {
  return categories.find((c) => c.id !== id)!
}
