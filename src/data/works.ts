import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import thumbOrion from '../assets/images/thumb-orion.webp'
import thumbDrifthub from '../assets/images/thumb-drifthub.webp'
import thumbChange from '../assets/images/thumb-change.webp'
import thumbWineke from '../assets/images/thumb-wineke.webp'
import thumbInmed from '../assets/images/thumb-inmed.webp'
import thumbCollective from '../assets/images/thumb-collective.webp'

export type WorkItem = {
  slug: string
  // What · who · kind – the context a reviewer needs before opening the card
  context?: string
  title: string
  subtitle: string
  image: string
  // Optional live cover drawn in code; `image` stays as the fallback while it loads
  Cover?: LazyExoticComponent<ComponentType>
  href: string
  external?: boolean
  inProgress?: boolean
}

export const works: WorkItem[] = [
  {
    slug: 'orion',
    context: 'Orion · CRM for a network of homeschooling schools · Web app',
    title: 'One system for a school network that had outgrown its spreadsheets',
    subtitle: 'UX/UI Lead · 300+ screens · Exam system · Design System',
    image: thumbOrion,
    Cover: lazy(() => import('../components/orion-cover/OrionRolesCover')),
    href: '/orion',
  },
  {
    slug: 'drifthub',
    context: 'DriftHub · Marketplace for the drift-car community · Web platform',
    title: 'A drift marketplace designed to grow without losing its look',
    subtitle: 'UX/UI · Art Direction · Design System · Marketplace',
    image: thumbDrifthub,
    href: '/drifthub',
  },
  {
    slug: 'change',
    context: 'Change · English academy in Toruń · Website',
    title: 'A website that says what parents already say about the school',
    subtitle: 'UX Research · UX/UI · Art Direction · Copywriting · Website',
    image: thumbChange,
    href: '/change',
  },
  {
    slug: 'wineke',
    context: 'Winekē · Wine industry platform · Launch video',
    title: 'A launch animation for a wine industry platform',
    subtitle: 'Animation · Motion Design · Branding',
    image: thumbWineke,
    href: 'https://vimeo.com/773735957/6e9f62ef56?fl=pl&fe=sh',
    external: true,
  },
  {
    slug: 'inmed',
    title: 'Adaptable CMS components for medical equipment',
    subtitle: 'UX/UI · Design System · Healthcare',
    image: thumbInmed,
    href: '#',
    inProgress: true,
  },
  {
    slug: 'collective',
    title: 'Collective work showreel',
    subtitle: 'Branding · Animation · Photography · 3D Design',
    image: thumbCollective,
    href: '#',
    inProgress: true,
  },
]

export function otherWorks(excludeSlug: string, count = 3): WorkItem[] {
  return works.filter((w) => w.slug !== excludeSlug).slice(0, count)
}
