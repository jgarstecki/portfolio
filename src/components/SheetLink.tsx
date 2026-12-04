import type { MouseEvent, ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { waitForArrival } from './pageArrival'

// A link between pages that brings the next page in the way the case-study sheets arrive: it rises from the
// bottom, turned a little around its top-right corner, and settles over the page you're leaving
// (the view transition's animation lives in index.css). Browsers without view transitions, and reduced motion,
// get a plain page change.
export default function SheetLink({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  const navigate = useNavigate()
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => unknown }
    if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    e.preventDefault()
    // The new snapshot is taken once the next page is rendered and at its top, not before
    doc.startViewTransition(() => {
      const arrival = waitForArrival()
      navigate(to)
      return arrival
    })
  }
  return (
    <Link to={to} className={className} onClick={go}>
      {children}
    </Link>
  )
}
