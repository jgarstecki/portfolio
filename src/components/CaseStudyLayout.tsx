import type { ReactNode } from 'react'
import Nav from './Nav'
import CaseStudyHero from './CaseStudyHero'
import ContextProblem from './ContextProblem'
import RetroSection from './RetroSection'
import Contact from './Contact'
import OtherWorksSection from './OtherWorksSection'
import Footer from './Footer'
import { sectionPadding } from '../styles/section'
import { useReveal } from '../hooks/useReveal'
import { revealClass } from '../styles/reveal'

type Props = {
  slug: string
  eyebrow: string
  heading: string
  meta: string
  facts?: { label: string; value: string }[]
  glow: string
  cover: string
  // Optional live cover drawn in code, shown instead of the image
  coverNode?: ReactNode
  heroShadow?: boolean
  // Skip the title-and-cover hero; the intro then opens the page and carries the h1
  hideHero?: boolean
  coverAspect?: string
  context?: string
  problem?: string
  // A custom opening that replaces the four summary cards
  intro?: ReactNode
  did?: string
  outcome?: string
  retro: string
  disclaimer?: string
  children: ReactNode
}

export default function CaseStudyLayout({
  slug,
  eyebrow,
  heading,
  meta,
  facts,
  glow,
  cover,
  coverNode,
  heroShadow,
  hideHero,
  coverAspect,
  context,
  problem,
  did,
  outcome,
  intro,
  retro,
  disclaimer,
  children,
}: Props) {
  const { ref: disclaimerRef, visible: disclaimerVisible } = useReveal<HTMLDivElement>()

  return (
    <div className="flex w-full flex-col items-start bg-white">
      <Nav />
      {!hideHero && (
      <CaseStudyHero
        eyebrow={eyebrow}
        heading={heading}
        meta={meta}
        facts={facts}
        glow={glow}
        cover={cover}
        coverNode={coverNode}
        shadow={heroShadow}
        coverAspect={coverAspect}
      />
      )}
      <div className="relative z-10 flex w-full flex-col items-start bg-white">
        {intro ?? <ContextProblem context={context ?? ''} problem={problem ?? ''} did={did} outcome={outcome} />}
        {children}
        <RetroSection body={retro} />
        {disclaimer && (
          <div ref={disclaimerRef} className={`w-full pb-16 ${sectionPadding} ${revealClass(disclaimerVisible)}`}>
            <p className="max-w-[672px] text-xs text-gray-300">{disclaimer}</p>
          </div>
        )}
        <div className="flex w-full flex-col items-start pb-[120px]">
          <Contact tone="gray" />
          <OtherWorksSection excludeSlug={slug} />
        </div>
        <Footer />
      </div>
    </div>
  )
}
