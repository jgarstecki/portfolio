import { useEffect, useRef, useState } from 'react'
import Engagement from '../components/Engagement'
import Footer from '../components/Footer'
import WorkRows, { OtherWork, eyebrow } from '../components/home/WorkRows'
import CascadeTitle from '../components/orion-identity/CascadeTitle'
import { TopBar, display } from '../components/orion-identity/Scene'
import { caseStudies, otherWork } from '../data/works'

// The home page on the case studies' grid: the title band across the top, and the work right under it –
// the first case study sits on the bottom edge of the first screen, with the rest folded beneath it,
// and scrolling fans them out.
export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null)

  // The first screen plays in order: empty for a moment, the title, then the work rising from the bottom edge.
  // Coming back to a place further down, or to #work, everything is simply there
  const [work, setWork] = useState<'below' | 'rise' | 'there'>('below')
  useEffect(() => {
    const raf = requestAnimationFrame(() => setWork(window.scrollY > 50 || window.location.hash ? 'there' : 'rise'))
    return () => cancelAnimationFrame(raf)
  }, [])

  // The intro is exactly as tall as the screen minus the "Selected work" line and the first row, so that row lands on the bottom edge
  useEffect(() => {
    const page = pageRef.current
    const first = page?.querySelector<HTMLElement>('.hw-row')
    const label = page?.querySelector<HTMLElement>('#selected-work')
    if (!page || !first || !label) return
    const set = () => page.style.setProperty('--first-row', `${label.offsetHeight + first.offsetHeight}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(first)
    ro.observe(label)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={pageRef} className="oi min-h-svh w-full">
      <TopBar left={{ label: 'Work', href: '#work' }} hairline />
      <main>
        <section className="hm-intro">
          <div className="p-5 md:p-8">
            <CascadeTitle
              as="h1"
              text="UX/UI and product designer with a multidisciplinary background."
              muted="with a multidisciplinary background."
              delay={250}
              className={display}
            />
          </div>
        </section>

        <section id="work" aria-labelledby="selected-work" className="hm-rise scroll-mt-[74px]" data-on={work}>
          <h2 id="selected-work" className={eyebrow}>
            Selected work
          </h2>
          <WorkRows items={caseStudies} />
        </section>

        <OtherWork items={otherWork} />

        <Engagement className="mt-24 pb-8 md:pb-12" />
      </main>
      <Footer />
    </div>
  )
}
