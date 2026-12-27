import { useEffect, useRef } from 'react'
import NavLabel from './NavLabel'
import Qna from './Qna'

// The card starts to grow over this many px of scroll, not at once
const SOFT = 80
// How much more than the lower of two values the soft change between them gives, at a distance d: 0 beyond k, k/4 at most
const round = (d: number, k: number) => (Math.abs(d) >= k ? 0 : (k - Math.abs(d)) ** 2 / (4 * k))

// The invitation to get in touch and the page's footer in one, the same everywhere: at the end of the home page and of every
// case study, on any screen. A black card with one margin all around it at first (--gap in index.css).
// At first it is a low rounded bar, lying whole at the bottom of the screen behind the page (.oi-cover), which slides up off
// it. Once their edges are a margin apart, the card's top edge goes up with the page's and the card grows taller, its margins
// and corners closing on the way, until it fills the screen from side to side. The title and buttons don't move: they stand
// in their place on the screen, and the card's edge uncovers them. From there the page scrolls on through it all, down to a
// grey frame with questions (Qna.tsx).
// (Flow.tsx, a wordless flowchart, and Bloom.tsx, a flower, are earlier grounds for it, not in use.)
export default function Engagement() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sec = sectionRef.current
    const card = cardRef.current
    const cover = document.querySelector<HTMLElement>('.oi-cover')
    if (!sec || !card || !cover) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let gap = 0
    let corner = 0
    let hug = 0

    const step = () => {
      raf = 0
      // Where the card's top edge is on the screen: lying still at first, then a margin below the page's edge
      const still = window.innerHeight - gap - hug
      const under = cover.getBoundingClientRect().bottom + gap
      const soft = reduce ? 0 : round(under - still, SOFT)
      const top = Math.min(still, under) - soft
      // What is left of the margins: all of it until the card starts to grow, none once the page is gone
      const open = reduce ? 0 : Math.min(1, Math.max(0, (under - gap) / Math.max(1, still - gap)))
      const m = gap * open
      sec.style.setProperty('--m', `${m.toFixed(2)}px`)
      // The margin below, with the 4px that .ct-end reaches past the screen
      sec.style.setProperty('--under', m > 0 ? `${(m + 4).toFixed(2)}px` : '0px')
      sec.style.setProperty('--r', `${(corner * Math.min(1, open * 1.6)).toFixed(2)}px`)
      sec.style.setProperty('--soft', `${(m - gap - soft).toFixed(2)}px`)
      cover.style.setProperty('--strip', `${Math.max(0, top - under + m).toFixed(2)}px`)
      cover.style.setProperty('--cast', Math.min(1, Math.max(0, (under - top) / (2 * gap))).toFixed(3))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(step)
    }
    const measure = () => {
      const css = getComputedStyle(sec)
      gap = parseFloat(css.getPropertyValue('--gap'))
      corner = parseFloat(css.getPropertyValue('--round'))
      hug = parseFloat(css.getPropertyValue('--hug'))
      sec.style.setProperty('--tall', `${card.offsetHeight}px`)
      on()
    }
    measure()
    step()
    const ro = new ResizeObserver(measure)
    ro.observe(card)
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', measure)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // The keyboard can reach the buttons while the page still covers them: then the page makes way
  const uncover = () => {
    const edge = document.querySelector('.oi-cover')?.getBoundingClientRect().bottom ?? 0
    if (edge > 0) window.scrollBy({ top: edge, behavior: 'instant' })
  }

  return (
    <footer ref={sectionRef} id="contact" aria-labelledby="contact-title" className="ct">
      <div className="ct-behind" />
      <div className="ct-text">
        <div className="ct-still">
          <h2 id="contact-title" className="ct-title">
            <span className="whitespace-nowrap">Growing plans?</span>{' '}
            <span className="ct-talk block whitespace-nowrap sm:inline">Let’s talk.</span>
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:mt-10" onFocus={(e) => e.target.matches(':focus-visible') && uncover()}>
            <a href="mailto:jasiek.garstecki@gmail.com" className="ct-button">
              <NavLabel>Send me an email</NavLabel>
            </a>
            <a href="https://www.linkedin.com/in/jan-garstecki-339068201/" target="_blank" rel="noreferrer" className="ct-button ct-button-quiet">
              <NavLabel>LinkedIn</NavLabel>
            </a>
          </div>
        </div>
      </div>
      <div ref={cardRef} className="ct-card">
        <div className="ct-first" />
        <div className="ct-more">
          <Qna />
        </div>
      </div>
      <div aria-hidden className="ct-end" />
    </footer>
  )
}
