import { useEffect, useState, type MouseEvent } from 'react'
import SheetLink from './SheetLink'
import About, { Contact } from './About'
import NavLabel from './NavLabel'

// A shaky hand or a trackpad's last breath is not a change of direction
const SLACK = 4

// True while the visitor scrolls on down; any scroll up, or the top of the page, brings it back to false
function useAway() {
  const [away, setAway] = useState(false)
  useEffect(() => {
    // The furthest point in the current direction
    let from = Math.max(0, window.scrollY)
    let down = false
    const on = () => {
      const y = Math.max(0, window.scrollY)
      if (y < 8) down = false
      else if (y > from + SLACK) down = true
      else if (y < from - SLACK) down = false
      if (Math.abs(y - from) > SLACK || (down ? y > from : y < from)) from = y
      setAway(down)
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return away
}

// Already home: up to the top, without loading the page again. A new tab or window still opens as asked
function toTop(e: MouseEvent) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}

// The menu: one floating pill, the page passing under it. It clears the way while the page is scrolled down and comes
// back with the first scroll up (.nav-* in index.css). The name leads home, as a
// site's name does, but looks like a name and not like one of the buttons; on the home page it goes back up to the top.
// Work leads to the list of works, on the home page (`home`) further down; About to the questions at the end of the same page,
// Contact to its very end
export default function Menu({ home = false }: { home?: boolean }) {
  const away = useAway()
  return (
    <header className="oi-topbar">
      <nav aria-label="Main" className="nav-pill" data-away={away || undefined}>
        {home ? (
          <a href={import.meta.env.BASE_URL} className="nav-name" onClick={toTop}>
            Jan Garstecki
          </a>
        ) : (
          <SheetLink to="/" className="nav-name">
            Jan Garstecki
          </SheetLink>
        )}
        {home ? (
          <a href="#work" className="nav-item">
            <NavLabel>Work</NavLabel>
          </a>
        ) : (
          <SheetLink to="/" className="nav-item">
            <NavLabel>Work</NavLabel>
          </SheetLink>
        )}
        <About />
        <Contact />
      </nav>
    </header>
  )
}
