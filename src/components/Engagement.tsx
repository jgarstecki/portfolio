import { useEffect, useRef } from 'react'
import NavLabel from './NavLabel'
import Qna from './Qna'

// The invitation to get in touch and the page's footer in one, the same everywhere: at the end of the home page and of every
// case study, on any screen. A black card with one margin around it at first (--gap in index.css), its top edge always that
// far below the last row of work. It comes in as a low bar at the bottom of the screen and grows taller as the page
// goes up; its side margins and corners close on the way, until it fills the screen from side to side. The title and buttons
// lie in it and go up with it, and further down a grey frame with questions (Qna.tsx).
// (Flow.tsx, a wordless flowchart, and Bloom.tsx, a flower, are earlier grounds for it, not in use.)
export default function Engagement() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sec = sectionRef.current
    const card = cardRef.current
    if (!sec || !card) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let gap = 0
    let corner = 0
    let bar = 0

    const step = () => {
      raf = 0
      // What is left of the margins: all of it until the low bar is whole on the screen, none once the card's top edge is
      // at the top of the screen
      const whole = window.innerHeight - gap - bar
      const open = reduce ? 0 : Math.min(1, Math.max(0, card.getBoundingClientRect().top / Math.max(1, whole)))
      const m = gap * open
      sec.style.setProperty('--m', `${m.toFixed(2)}px`)
      // The margin below, with the 4px that .ct-end reaches past the screen
      sec.style.setProperty('--under', m > 0 ? `${(m + 4).toFixed(2)}px` : '0px')
      sec.style.setProperty('--r', `${(corner * Math.min(1, open * 1.6)).toFixed(2)}px`)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(step)
    }
    const measure = () => {
      const css = getComputedStyle(sec)
      gap = parseFloat(css.getPropertyValue('--gap'))
      corner = parseFloat(css.getPropertyValue('--round'))
      bar = parseFloat(css.getPropertyValue('--bar'))
      on()
    }
    measure()
    step()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', measure)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <footer ref={sectionRef} id="contact" aria-labelledby="contact-title" className="ct">
      <div ref={cardRef} className="ct-card">
        <div className="ct-first">
          <h2 id="contact-title" className="ct-title">
            <span className="whitespace-nowrap">Growing plans?</span>{' '}
            <span className="ct-talk block whitespace-nowrap sm:inline">Let’s talk.</span>
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:mt-10">
            <a href="mailto:jasiek.garstecki@gmail.com" className="ct-button">
              <NavLabel>Send me an email</NavLabel>
            </a>
            <a href="https://www.linkedin.com/in/jan-garstecki-339068201/" target="_blank" rel="noreferrer" className="ct-button ct-button-quiet">
              <NavLabel>LinkedIn</NavLabel>
            </a>
          </div>
        </div>
        <div className="ct-more">
          <Qna />
        </div>
      </div>
      <div aria-hidden className="ct-end" />
    </footer>
  )
}
