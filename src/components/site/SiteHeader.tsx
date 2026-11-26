import { Link, useLocation } from 'react-router-dom'
import { frame } from './frame'

export default function SiteHeader() {
  const { pathname } = useLocation()
  const home = pathname === '/'

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <div className={`${frame} flex h-14 items-center justify-between gap-6`}>
        <Link to="/" className="group flex items-baseline gap-3 text-ink" aria-current={home ? 'page' : undefined}>
          <span className="thread-link font-serif text-[19px] font-medium tracking-[-0.01em]">Jan Garstecki</span>
          <span className="hidden text-sm text-muted sm:inline">UX/UI designer</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 text-sm text-ink sm:gap-7">
          {home ? (
            <a href="#work" className="thread-link">Work</a>
          ) : (
            <Link to="/" className="thread-link">All work</Link>
          )}
          <a href="#contact" className="thread-link">Contact</a>
          <a href="https://www.linkedin.com/in/jan-garstecki-339068201/" target="_blank" rel="noreferrer" className="thread-link hidden sm:inline">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
