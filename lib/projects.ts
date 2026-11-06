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
      'Identités visuelles, affiches événementielles et créations graphiques conçues pour marquer les esprits.',
  },
  {
    id: 'photo',
    label: 'Photographie',
    number: '02',
    description:
      'Portraits, séances éditoriales et stylisme contemporain capturés avec un regard authentique.',
  },
]

export const projects: Project[] = [
  /* ──────────────────────────────────────────
     DESIGN GRAPHIQUE — AFFICHES
  ────────────────────────────────────────── */
  {
    slug: 'it-gala-2026',
    title: 'IT Gala 2026',
    description:
      'Affiche officielle de la prestigieuse soirée de gala IT « A night to shine : Behind The mask », organisée par le C2E.',
    src: '/Photos/design17.png',
    alt: 'Affiche IT Gala 2026 - A night to shine',
    category: 'design',
    subcategory: 'affiche',
    year: '2026',
  },
  {
    slug: 'jetic-2026',
    title: 'JETIC 2026',
    description:
      'Identité visuelle et affiche de la Journée de l\'Étudiant en TIC — Innovation numérique, talents et partenariats stratégiques.',
    src: '/Photos/design22.png',
    alt: 'Affiche JETIC 2026 - Journée de l\'Étudiant en TIC',
    category: 'design',
    subcategory: 'affiche',
    year: '2026',
  },
  {
    slug: 'octobre-rose',
    title: 'Octobre Rose',
    description:
      'Campagne visuelle et affiche officielle de sensibilisation et de dépistage du cancer du sein à l\'ESATIC.',
    src: '/Photos/design19.png',
    alt: 'Affiche Octobre Rose - Sensibilisation sur le cancer du sein',
    category: 'design',
    subcategory: 'affiche',
    year: '2026',
  },
  {
    slug: 'brunch-des-privatistes',
    title: 'Le Brunch des Privatistes',
    description:
      'Direction artistique et affiche événementielle estivale pour une journée de détente et de convivialité à Eden Beach Bingerville.',
    src: '/Photos/design2.png',
    alt: 'Affiche Le Brunch des Privatistes à Eden Beach Bingerville',
    category: 'design',
    subcategory: 'affiche',
    year: '2026',
  },
  {
    slug: 'esprit-aime-le-mouvement',
    title: 'L\'Esprit Aime le Mouvement',
    description:
      'Artwork typographique et composition visuelle d\'inspiration spirituelle, explorant la marche, la foi et la lumière.',
    src: '/Photos/design4.png',
    alt: 'Artwork typographique L\'esprit aime le mouvement',
    category: 'design',
    subcategory: 'affiche',
    year: '2025',
  },
  {
    slug: 'it-olympia-en-photos',
    title: 'IT-Olympia — En Photos',
    description:
      'Rétrospective visuelle et composition style Polaroid célébrant l\'esprit d\'équipe et la ferveur sportive.',
    src: '/Photos/design9.png',
    alt: 'Rétrospective en photos IT-Olympia',
    category: 'design',
    subcategory: 'affiche',
    year: '2025',
  },
  {
    slug: 'it-olympia-votes-instagram',
    title: 'IT-Olympia — Résultats des Votes',
    description:
      'Visuel social media et mock-up mobile interactif annonçant les votes des promotions sur Instagram.',
    src: '/Photos/design10.png',
    alt: 'Annonce des résultats des votes IT-Olympia sur Instagram',
    category: 'design',
    subcategory: 'affiche',
    year: '2025',
  },
  {
    slug: 'it-olympia-bientot',
    title: 'IT-Olympia — Bientôt',
    description:
      'Affiche teaser dynamique et identité sportive annonçant l\'ouverture imminente des olympiades de l\'ESATIC.',
    src: '/Photos/design12.png',
    alt: 'Affiche teaser IT-Olympia Bientôt',
    category: 'design',
    subcategory: 'affiche',
    year: '2025',
  },
  {
    slug: 'journee-culturelle-2026',
    title: 'Journée Culturelle 2026',
    description:
      'Création graphique et typographie vernaculaire célébrant les traditions et l\'héritage culturel africain.',
    src: '/Photos/design13.png',
    alt: 'Affiche Journée Culturelle 2026 ESATIC',
    category: 'design',
    subcategory: 'affiche',
    year: '2026',
  },
  {
    slug: 'it-olympia-mets-toi-zo',
    title: 'IT-Olympia — Mets-toi Zo',
    description:
      'Campagne d\'affichage sportive invitant les étudiants à arborer fièrement les couleurs de leurs maillots favoris.',
    src: '/Photos/design14.png',
    alt: 'Affiche IT-Olympia Mets-toi zo dans ton maillot',
    category: 'design',
    subcategory: 'affiche',
    year: '2025',
  },
  {
    slug: 'it-gala-nuit-des-talents',
    title: 'IT Gala — Nuit des Talents',
    description:
      'Déclinaison visuelle prestige aux teintes pourpres et dorées pour la célébration des talents et de l\'excellence académique.',
    src: '/Photos/design15.png',
    alt: 'Affiche IT Gala Nuit des Talents',
    category: 'design',
    subcategory: 'affiche',
    year: '2026',
  },
  {
    slug: 'it-olympia-regles-du-vote',
    title: 'IT-Olympia — Règles du Vote',
    description:
      'Infographie digitale et guide des consignes de vote en story Instagram pour les différentes promotions.',
    src: '/Photos/design16.png',
    alt: 'Infographie Règles du vote IT-Olympia',
    category: 'design',
    subcategory: 'affiche',
    year: '2025',
  },
  {
    slug: 'salon-innovation-projets',
    title: 'Salon de l\'Innovation — Appel à Projets',
    description:
      'Communication officielle invitant les étudiants porteurs de projets technologiques et IoT à exposer leurs innovations.',
    src: '/Photos/design18.png',
    alt: 'Appel à projets innovants Salon de l\'Innovation',
    category: 'design',
    subcategory: 'affiche',
    year: '2026',
  },
  {
    slug: 'it-connect-parrains-filleuls',
    title: 'IT CONNECT — Parrains & Filleuls',
    description:
      'Affiche officielle de la journée prestige axée sur la réussite digitale, le mentorat et l\'insertion professionnelle.',
    src: '/Photos/design20.png',
    alt: 'Affiche IT CONNECT Journée Parrains-Filleuls',
    category: 'design',
    subcategory: 'affiche',
    year: '2026',
  },
  {
    slug: 'semaine-innovation-remerciements',
    title: 'Semaine de l\'Innovation — Remerciements',
    description:
      'Affiche rétrospective en mosaïque photo exprimant les remerciements aux participants, partenaires et intervenants.',
    src: '/Photos/design21.png',
    alt: 'Affiche de remerciements Semaine de l\'Innovation',
    category: 'design',
    subcategory: 'affiche',
    year: '2026',
  },
  {
    slug: 'annonce-couleurs-olympia',
    title: 'IT-Olympia — Couleurs des Promos',
    description:
      'Affiche officielle attribuant le code couleur de chaque promotion (IT 11, 12, 13 et 14) pour le tournoi.',
    src: '/Photos/annonce-couleurs-it-olympia.png',
    alt: 'Affiche Viens aux couleurs de ta promo IT-Olympia',
    category: 'design',
    subcategory: 'affiche',
    year: '2025',
  },

  /* ──────────────────────────────────────────
     DESIGN GRAPHIQUE — LOGOS
  ────────────────────────────────────────── */
  {
    slug: 'logo-it-gala',
    title: 'Logo IT Gala',
    description:
      'Logotype officiel de la soirée de gala IT, mariant calligraphie d\'exception et éclat doré.',
    src: '/Photos/logo-it-gala-v2.png',
    alt: 'Logo IT Gala',
    category: 'design',
    subcategory: 'logo',
    bgBlack: true,
    year: '2025',
  },
  {
    slug: 'logo-jc',
    title: 'Logo JETIC',
    description:
      'Monogramme moderne et dynamique incarnant la technologie et l\'esprit d\'innovation de la Journée de l\'Étudiant en TIC.',
    src: '/Photos/logo-jc-v2.png',
    alt: 'Logo JETIC',
    category: 'design',
    subcategory: 'logo',
    year: '2025',
  },
  {
    slug: 'logo-octobre-rose',
    title: 'Logo Octobre Rose',
    description:
      'Identité visuelle engagée associant le ruban solidaire et une typographie sobre pour la campagne de sensibilisation.',
    src: '/Photos/logo-octobre-rose-v2.png',
    alt: 'Logo Octobre Rose',
    category: 'design',
    subcategory: 'logo',
    year: '2024',
  },

  /* ──────────────────────────────────────────
     PHOTOGRAPHIE
  ────────────────────────────────────────── */
  {
    slug: 'regard-litteraire',
    title: 'Regard Littéraire',
    description:
      'Portrait posé en bibliothèque capturant l\'élégance intellectuelle et le contraste graphique entre livres et modernité.',
    src: '/Photos/photo1.jpeg',
    alt: 'Portrait en bibliothèque avec livres et lunettes',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'detail-mode-escarpins',
    title: 'Détail Mode & Escarpins',
    description:
      'Gros plan éditorial audacieux sur fond vert studio, confrontant denim streetwear et éclat d\'escarpins vernis rubis.',
    src: '/Photos/photo2.jpeg',
    alt: 'Détail stylisme mode escarpins rouges et denim sur fond vert',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'affirmation-corporate',
    title: 'Affirmation Corporate',
    description:
      'Portrait de direction en costume rayé bleu marine, alliant force, assurance et prestance en studio.',
    src: '/Photos/photo3.jpeg',
    alt: 'Portrait d\'une femme en costume tailleur rayé bleu marine',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'derriere-objectif',
    title: 'Derrière l\'Objectif',
    description:
      'Mise en scène créative du geste photographique, capturant le modèle visant le spectateur sur fond vert contrasté.',
    src: '/Photos/photo4.jpeg',
    alt: 'Photographe en action avec appareil reflex sur fond vert',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'attitude-urbaine',
    title: 'Attitude Urbaine',
    description:
      'Pose spontanée et stylisme afro-urbain contemporain, sublimé par des teintes chaudes et un fond vert dynamique.',
    src: '/Photos/photo5.jpeg',
    alt: 'Portrait pose urbaine avec lunettes de soleil et tresses perlées',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'entre-les-rayons',
    title: 'Entre les Rayons',
    description:
      'Séance portrait au cœur des allées d\'une bibliothèque, jouant avec les perspectives et la lumière ambiante.',
    src: '/Photos/photo6.jpeg',
    alt: 'Séance photo dans les allées d\'une bibliothèque',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'regard-feutre',
    title: 'Regard Feutré',
    description:
      'Étude de posture et intensité du regard sous des verres fumés, dans un style tailleur minimaliste et épuré.',
    src: '/Photos/photo7.jpeg',
    alt: 'Portrait studio avec lunettes noires et costume rayé',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'inspiration-studio',
    title: 'Inspiration en Studio',
    description:
      'Portrait en buste sur fond blanc épuré, valorisant la grâce du port de tête et les perles sculptées dans la chevelure.',
    src: '/Photos/photo9.jpeg',
    alt: 'Portrait féminin inspiré sur fond blanc',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'energie-street-basket',
    title: 'Énergie Street & Basket',
    description:
      'Rencontre vibrante entre esthétique sportive et haute couture urbaine sur fond vert monochrome.',
    src: '/Photos/photo10.jpeg',
    alt: 'Shooting mode avec ballon de basketball et escarpins rouges',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'portrait-minimaliste',
    title: 'Portrait Minimaliste',
    description:
      'Portrait masculin frontal au regard direct et sincère, servi par un éclairage studio doux et précis sur fond neutre.',
    src: '/Photos/photo8.jpeg',
    alt: 'Portrait masculin en gros plan avec lunettes et col roulé noir',
    category: 'photo',
    year: '2025',
  },
  {
    slug: 'l-instant-secret',
    title: 'L\'Instant Secret',
    description:
      'Perspective intimiste capturée entre deux pages de livre entrouvertes, saisissant un regard perçant et malicieux.',
    src: '/Photos/photo12.jpeg',
    alt: 'Portrait intimiste cadré entre les pages d\'un livre',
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
