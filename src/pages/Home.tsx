import { useEffect, useRef, useState } from 'react'
import Engagement from '../components/Engagement'
import HeroTitle from '../components/home/HeroTitle'
import WorkRows, { OtherWork, eyebrow, type Arrive } from '../components/home/WorkRows'
import Menu from '../components/Menu'
import { caseStudies, otherWork } from '../data/works'

// The home page on the case studies' grid: the title band across the top, and the work right under it –
// the first case study sits on the bottom edge of the first screen, with the rest folded beneath it,
// and scrolling fans them out.
export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null)

  // The first screen plays in order: empty for a moment, the title, then the line above the work rising from the
  // bottom edge and making room, then the first case study coming up into that room.
  // Coming back to a place further down, or to #work, everything is simply there
  const [work, setWork] = useState<Arrive>('below')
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
      <Menu home />
      <main className="oi-cover overflow-x-clip">
        <section className="hm-intro">
          <div className="p-5 pt-11 md:p-8 md:pt-16">
            <HeroTitle text="UX/UI and product designer" muted="with a multidisciplinary background." />
          </div>
        </section>

        <section id="work" aria-labelledby="selected-work" className="hm-rise scroll-mt-[74px]" data-on={work}>
          <h2 id="selected-work" className={eyebrow}>
            Selected work
          </h2>
          <WorkRows items={caseStudies} arrive={work} />
        </section>

        <OtherWork items={otherWork} />

      </main>

      {/* The invitation lies behind the page, and ends it, the footer in it */}
      <div className="oi-after">
        <Engagement />
      </div>
    </div>
  )
}
