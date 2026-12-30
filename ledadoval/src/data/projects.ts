export type FeaturedProject = {
  id: string
  title: string
  category: string
  description: string
  previewLabel: string
  image?: string
}

export type MoreProject = {
  id: string
  title: string
  description: string
  href?: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'bakery',
    title: 'Bakery food control',
    category: 'Data · Real business',
    description: "A food control project made for a friend's bakery. [Problem, solution and outcome.]",
    previewLabel: 'Project screenshot — bakery food control',
  },
  {
    id: 'sanitation',
    title: 'Basic sanitation',
    category: 'Data · Public interest',
    description: 'A data project about basic sanitation. [Research question and key finding.]',
    previewLabel: 'Project chart — basic sanitation',
  },
]

export const moreProjects: MoreProject[] = [
  {
    id: 'social-media',
    title: 'Social media portfolio',
    description: 'Bia Santiago Portfolio',
    href: 'https://biasantiagoportfolio.vercel.app/',
  },
  {
    id: 'plantbuddy',
    title: 'PlantBuddy',
    description: 'React Native app for growing plants',
  },
  {
    id: 'lr-burger',
    title: 'LR Burger',
    description: 'Burger shop landing page · redesign in progress',
    href: 'https://github.com/ledadoval/lrburguer',
  },
]
