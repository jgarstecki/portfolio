import { useEffect, useRef, useState, type CSSProperties } from 'react'
import ContactLinks from './ContactLinks'
import { display, follow, useWide } from './orion-identity/Scene'

const TITLE = 'Building something that has to hold up as it grows? Let’s talk.'
const BAR = 50

// The invitation to get in touch: a big title in the top-left corner on the same black as the About panel, a short lead
// and the ways to get in touch. It plays in once it comes into view.
// With `stop` (the end of a case study, on wide screens) it lies pinned behind the last chapter instead, and nothing
// runs on a clock: its texts move with the scroll as that chapter slides up off it (.oi-after and .case-text in index.css).
export default function Engagement({ stop = false, className = '' }: { stop?: boolean; className?: string }) {
  const sectionRef = useRef<HTMLElement>(null)
  const dockRef = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  const wide = useWide()
  const pinned = stop && wide

  // On its own: plays once, when it is in view
  useEffect(() => {
    const sec = sectionRef.current
    if (!sec || pinned) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true)
        io.disconnect()
      }
    }, { threshold: 0.4 })
    io.observe(sec)
    return () => io.disconnect()
  }, [pinned])

  // Pinned: how much of it the last chapter still covers (--off) and how much the next projects cover already (--over),
  // read from the marker after it and eased, so the texts trail the scroll softly and glide to a stop
  useEffect(() => {
    const sec = sectionRef.current
    const dock = dockRef.current
    if (!sec || !dock || !pinned) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let off = -1
    let over = -1
    let last = 0
    const step = () => {
      raf = 0
      const now = performance.now()
      const ease = follow(now - last > 1500 ? 16 : now - last, 95)
      last = now
      const vh = window.innerHeight
      const box = dock.getBoundingClientRect()
      const offTo = reduce ? 0 : Math.min(1, Math.max(0, (box.top - BAR) / (vh - BAR)))
      const overTo = reduce ? 0 : Math.min(1, Math.max(0, (vh - box.bottom) / (vh - BAR)))
      const near = (v: number, to: number) => (v < 0 || Math.abs(to - v) < 0.0008 ? to : v + (to - v) * ease)
      off = near(off, offTo)
      over = near(over, overTo)
      sec.style.setProperty('--off', off.toFixed(4))
      sec.style.setProperty('--over', over.toFixed(4))
      if (off !== offTo || over !== overTo) raf = requestAnimationFrame(step)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(step)
    }
    step()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [pinned])

  // Reached by keyboard while the last chapter still covers it: bring it out
  const uncover = () => {
    const dock = dockRef.current
    if (dock?.offsetHeight && dock.getBoundingClientRect().top > BAR + 2) dock.scrollIntoView({ behavior: 'instant' })
  }

  // Each text either follows the scroll at its own pace, or arrives on a clock
  const text = (pace: number, from: number, at: number) =>
    pinned
      ? { className: 'case-text', style: { '--pace': pace } as CSSProperties }
      : { className: 'rv', 'data-on': shown, style: { '--rv-from': `${from}px`, '--rv-at': `${at}ms` } as CSSProperties }

  const section = (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-title"
      onFocus={(e) => pinned && e.target.matches(':focus-visible') && uncover()}
      className={`bg-[#141313] text-[#fbfafa] ${className}`}
    >
      <div className="flex flex-col gap-8 p-5 md:p-8">
        <div {...text(0.94, 48, 0)}>
          <h2 id="contact-title" className={`${display} !text-[#fbfafa]`}>
            {TITLE}
          </h2>
        </div>
        <div className="flex max-w-[560px] flex-col gap-5">
          <div {...text(1.04, 32, 60)}>
            <p className="text-lg leading-[1.35] md:text-xl">I&rsquo;d be glad to help with your product.</p>
          </div>
          <div {...text(1.14, 20, 120)}>
            <ContactLinks light className="!items-start" />
          </div>
        </div>
      </div>
    </section>
  )

  if (!stop) return section
  return (
    <>
      {section}
      <div ref={dockRef} className="case-dock" aria-hidden />
    </>
  )
}
