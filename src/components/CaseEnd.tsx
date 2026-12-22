import { useEffect, useRef } from 'react'
import Engagement from './Engagement'
import type { Ground } from './orion-identity/Scene'
import WorkRows from './home/WorkRows'
import { caseStudies } from '../data/works'

// The end of a case study, built like the home page's first screen: a big invitation in the top-left corner of a
// mostly empty screen on the case study's own glow, the ways to get in touch under it, and the other case studies
// as the home page's rows – the first on the bottom edge of the screen, the rest folded under it until scrolling
// fans them out.
export default function CaseEnd({ slug, ground }: { slug: string; ground: Ground }) {
  const ref = useRef<HTMLDivElement>(null)
  const others = caseStudies.filter((w) => w.slug !== slug)

  // The invitation takes the screen minus the first row, so that row lands on the bottom edge (as on the home page)
  useEffect(() => {
    const el = ref.current
    const first = el?.querySelector<HTMLElement>('.hw-row')
    if (!el || !first) return
    const set = () => el.style.setProperty('--first-row', `${first.offsetHeight}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(first)
    return () => ro.disconnect()
  }, [])

  // On wide screens the invitation has no ground of its own: the story's pinned ground runs on under it (see
  // .oi-stage-layer), so the last sheet slides away over one continuous ground. The layer needs its height for that.
  useEffect(() => {
    const contact = ref.current?.querySelector<HTMLElement>('#contact')
    if (!contact) return
    const root = document.documentElement
    const set = () => root.style.setProperty('--contact-h', `${contact.offsetHeight}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(contact)
    return () => {
      ro.disconnect()
      root.style.removeProperty('--contact-h')
    }
  }, [])

  return (
    <div ref={ref} className="oi-case-end bg-[#fbfafa]">
      <Engagement ground={ground} stop className="hm-intro" />
      <section aria-label="More case studies" className="bg-[#fbfafa]">
        <WorkRows items={others} />
      </section>
    </div>
  )
}
