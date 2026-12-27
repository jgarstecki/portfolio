import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import thumbOrion from '../assets/images/cover-ui-orion.webp'
import thumbDrifthub from '../assets/images/cover-ui-drifthub.webp'
import thumbChange from '../assets/images/cover-ui-change.webp'
import shotOrion from '../assets/images/tiles/shot-orion.webp'
import shotDrifthub from '../assets/images/tiles/shot-drifthub.webp'
import shotChange from '../assets/images/tiles/shot-change.webp'
import groundOrion from '../assets/images/tiles/ground-orion.webp'
import groundDrifthub from '../assets/images/tiles/ground-drifthub.webp'
import groundChange from '../assets/images/tiles/ground-change.webp'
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
  // The tile's picture in the lists: a case study's first screen as it stands before it plays, zoomed in and running out
  // of the frame, on the case study's ground. Without it the tile shows `image`
  tile?: { shot: string; ground: string; alt: string }
  // Optional live cover drawn in code; `image` stays as the fallback while it loads
  Cover?: LazyExoticComponent<ComponentType>
  href: string
  external?: boolean
  inProgress?: boolean
  // Second line under the tags, e.g. 'Shipped'
  status?: string
}

export const works: WorkItem[] = [
  {
    slug: 'orion',
    context: 'Orion · CRM for a network of homeschooling schools · Web app',
    title: 'One system for a school network that had outgrown its spreadsheets',
    subtitle: 'UX/UI Lead · Product logic · Design system · CRM & exam system',
    image: thumbOrion,
    alt: "Orion's exam declaration for Hanna Kowalska: 8 of 13 exams placed, autumn one short of its minimum of six, and October's subject list open",
    Cover: lazy(() => import('../components/orion-cover/OrionRolesCover')),
    tile: { shot: shotOrion, ground: groundOrion, alt: 'Orion’s page for the school SP Polaris: the menu, the school’s tabs and its students listed by class' },
    href: '/orion',
    status: 'Shipped',
  },
  {
    slug: 'drifthub',
    context: 'DriftHub · Marketplace for the drift-car community · Web platform',
    title: 'A drift marketplace designed to grow without losing its look',
    subtitle: 'UX/UI Designer · Art direction · Design system · Marketplace',
    image: thumbDrifthub,
    alt: "DriftHub's filters – BMW, 250–500 KM, Łódź, alerts for new listings on – beside the BMW M3 E92 listing they match",
    tile: { shot: shotDrifthub, ground: groundDrifthub, alt: 'DriftHub’s Driftcary page: the title, the filters and the first cars found' },
    href: '/drifthub',
    status: 'Shipped',
  },
  {
    slug: 'change',
    context: 'Change · English academy in Toruń · Website',
    title: 'A website that confirms what parents feel about the school',
    subtitle: 'UX/UI Designer · UX research · Copywriting · Website',
    image: thumbChange,
    alt: "Change's Brainy Kids course card, with the course's age group, lesson length and group size beside it",
    tile: { shot: shotChange, ground: groundChange, alt: 'Change’s home page: the school’s values with the card for Relacje, relationships' },
    href: '/change',
    status: 'Shipped',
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
