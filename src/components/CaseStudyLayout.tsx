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
  glow: string
  cover: string
  heroShadow?: boolean
  coverAspect?: string
  context: string
  problem: string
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
  glow,
  cover,
  heroShadow,
  coverAspect,
  context,
  problem,
  did,
  outcome,
  retro,
  disclaimer,
  children,
}: Props) {
  const { ref: disclaimerRef, visible: disclaimerVisible } = useReveal<HTMLDivElement>()

  return (
    <div className="flex w-full flex-col items-start bg-white">
      <Nav />
      <CaseStudyHero
        eyebrow={eyebrow}
        heading={heading}
        meta={meta}
        glow={glow}
        cover={cover}
        shadow={heroShadow}
        coverAspect={coverAspect}
      />
      <div className="relative z-10 flex w-full flex-col items-start bg-white">
        <ContextProblem context={context} problem={problem} did={did} outcome={outcome} />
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
