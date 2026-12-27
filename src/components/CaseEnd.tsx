import { useEffect, useRef, useState } from 'react'
import WorkRows, { eyebrow, type Arrive } from './home/WorkRows'
import { caseStudies } from '../data/works'

// The end of a case study's page: the other case studies, as the home page's rows under the same grey line. They are part
// of the page, which then slides up off the invitation to get in touch (IdentityCase.tsx).
// As on the home page, the top edge comes first: the first row is empty until there is room for it, then it fills.
export default function CaseEnd({ slug }: { slug: string }) {
  const moreRef = useRef<HTMLElement>(null)
  const [arrive, setArrive] = useState<Arrive>('below')

  useEffect(() => {
    const row = moreRef.current?.querySelector('.hw-row')
    if (!row) return
    const io = new IntersectionObserver(
      ([e]) => {
        // Most of the row is in view (or, where it is taller than the screen, a good part of the screen), or it was passed already
        const room = Math.min(e.boundingClientRect.height * 0.6, window.innerHeight * 0.4)
        if (e.intersectionRect.height < room && e.boundingClientRect.top > 0) return
        setArrive('rise')
        io.disconnect()
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    )
    io.observe(row)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={moreRef} aria-labelledby="more-work" className="overflow-x-clip pt-24">
      <h2 id="more-work" className={eyebrow}>
        More work
      </h2>
      <WorkRows items={caseStudies.filter((w) => w.slug !== slug)} arrive={arrive} />
    </section>
  )
}
