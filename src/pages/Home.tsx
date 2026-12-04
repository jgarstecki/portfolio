import { useEffect, useRef } from 'react'
import About from '../components/About'
import Engagement from '../components/Engagement'
import Footer from '../components/Footer'
import WorkRows from '../components/home/WorkRows'
import CascadeTitle from '../components/orion-identity/CascadeTitle'
import { TopBar, display } from '../components/orion-identity/Scene'
import { works } from '../data/works'

// Unfinished presentations (Inmed, Collective) stay in the data but off the homepage until they're ready
const shown = works.filter((w) => !w.inProgress)

// The invitation at the end sits on the same dark ground with a glow as the case studies' endings,
// in the violet of Orion, the lead case study
const GROUND = {
  image: 'radial-gradient(60% 45% at 50% 55%, rgba(124, 77, 255, 0.6), rgba(124, 77, 255, 0) 70%)',
  color: '#141313',
}

// The home page on the case studies' grid: the title band across the top, and the work right under it –
// the first case study sits on the bottom edge of the first screen, with the rest folded beneath it,
// and scrolling fans them out.
export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null)

  // The intro is exactly as tall as the screen minus the first row, so that row lands on the bottom edge
  useEffect(() => {
    const page = pageRef.current
    const first = page?.querySelector<HTMLElement>('.hw-row')
    if (!page || !first) return
    const set = () => page.style.setProperty('--first-row', `${first.offsetHeight}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(first)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={pageRef} className="oi min-h-svh w-full">
      <TopBar left={{ label: 'Work', href: '#work' }} right={<About />} hairline />
      <main>
        <section className="hm-intro">
          <div className="p-5 md:p-8">
            <CascadeTitle
              as="h1"
              text="UX/UI designer with multidisciplinary experience, drawn to reading systems and finding the line through them."
              delay={200}
              className={display}
            />
          </div>
        </section>

        <section id="work" aria-label="Selected work">
          <WorkRows items={shown} />
        </section>

        <Engagement ground={GROUND} className="mt-24 pb-8 md:pb-12" />
      </main>
      <Footer />
    </div>
  )
}
