import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import thumbOrion from '../assets/images/cover-orion.jpg'
import thumbDrifthub from '../assets/images/cover-drifthub.jpg'
import thumbChange from '../assets/images/cover-change.jpg'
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
  // What the picture shows, for screen readers
  alt?: string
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
    subtitle: 'UX/UI Lead · Product logic · Design system · CRM & exam system',
    image: thumbOrion,
    alt: "Orion's student panel next to the spreadsheet it replaced",
    Cover: lazy(() => import('../components/orion-cover/OrionRolesCover')),
    href: '/orion',
  },
  {
    slug: 'drifthub',
    context: 'DriftHub · Marketplace for the drift-car community · Web platform',
    title: 'A drift marketplace designed to grow without losing its look',
    subtitle: 'UX/UI Designer · Art direction · Design system · Marketplace',
    image: thumbDrifthub,
    alt: 'A featured car listing lifted out of the DriftHub marketplace grid',
    href: '/drifthub',
  },
  {
    slug: 'change',
    context: 'Change · English academy in Toruń · Website',
    title: 'A website that says what parents already say about the school',
    subtitle: 'UX/UI Designer · UX research · Copywriting · Website',
    image: thumbChange,
    alt: "The Change website's tiles of places nearby for a parent waiting during class",
    href: '/change',
  },
  {
    slug: 'wineke',
    context: 'Winekē · Wine industry platform · Launch video',
    title: 'A launch animation for a wine industry platform',
    subtitle: 'Motion Designer · Animation · Branding · Launch video',
    image: thumbWineke,
    alt: 'A frame from the Winekē launch animation',
    href: 'https://vimeo.com/773735957/6e9f62ef56?fl=pl&fe=sh',
    external: true,
  },
  {
    slug: 'inmed',
    title: 'Adaptable CMS components for medical equipment',
    subtitle: 'UX/UI Designer · Design system · CMS components · Healthcare website',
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

// The product case studies, numbered on the home page; and the rest of the finished work, shown apart
export const caseStudies = works.filter((w) => !w.inProgress && !w.external)
export const otherWork = works.filter((w) => !w.inProgress && w.external)

export function otherWorks(excludeSlug: string, count = 3): WorkItem[] {
  return works.filter((w) => w.slug !== excludeSlug).slice(0, count)
}
