import { useEffect, useRef, type ReactNode } from 'react'
import SheetLink from '../SheetLink'
import type { WorkItem } from '../../data/works'

// The work as a list of rows on the case-study grid: the name on the left half, what it was and a
// picture on the right half. On wide screens the rows arrive as a stack – folded under the first one, each
// turned a little more around its top-right corner (the same pivot as the case-study sheets) – and fan out
// into the list as it scrolls up, in step with the scroll.

// Where the list's top edge is when the rows are fully open: under the bar and the grey "Selected work" line
const OPEN_AT = 120
// Degrees per row while folded; turned so each row's left end hangs below the one before, never above it
const TILT = 4
const clamp = (v: number) => Math.min(1, Math.max(0, v))

// The grey line above a list of work
export const eyebrow = 'px-5 pb-4 text-base font-medium uppercase leading-[1.3] text-[#8a8a8a] md:px-8 md:text-[20px]'

const name = (w: WorkItem) => w.context?.split(' · ')[0] ?? w.title
const tags = (w: WorkItem) => w.subtitle.split(' · ')

// The stack itself: any rows (li.hw-row) inside fan out from under the first as the list scrolls up
export function FanRows({ children }: { children: ReactNode }) {
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const wide = window.matchMedia('(min-width: 768px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    const draw = () => {
      raf = 0
      const rows = [...list.children] as HTMLElement[]
      if (!wide.matches || reduce.matches) {
        rows.forEach((r) => {
          r.style.transform = ''
          r.style.setProperty('--shade', '0')
          r.style.setProperty('--cast', '0')
        })
        return
      }
      const vh = window.innerHeight
      // Its place in the layout, not where it is drawn: the list may still be on its way up (.hm-rise)
      let top = -window.scrollY
      for (let el: HTMLElement | null = list; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop
      // Folded until the list's top edge is about four fifths down the screen, fully open at OPEN_AT
      // (the same pace as the reference: about half open with the list's top in the middle of the screen)
      const p = clamp((vh * 0.78 - top) / (vh * 0.78 - OPEN_AT))
      const fold = (1 - p) * (1 - p)
      let y = 0
      rows.forEach((r, k) => {
        // Each row slides up under the ones before it by the height above it, and turns
        const lift = y * fold
        y += r.offsetHeight
        r.style.transform = k && fold > 0.001 ? `translate3d(0, ${(-lift).toFixed(1)}px, 0) rotate(${(-TILT * k * fold).toFixed(3)}deg)` : ''
        // A light wash, a little deeper down the stack, and a shadow cast on the row below while it is folded
        r.style.setProperty('--shade', (0.06 * k * fold).toFixed(3))
        r.style.setProperty('--cast', (k < rows.length - 1 ? 0.28 * Math.min(1, fold * 2) : 0).toFixed(3))
      })
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    draw()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    wide.addEventListener('change', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      wide.removeEventListener('change', on)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <ul ref={listRef} className="hw-rows">
      {children}
    </ul>
  )
}

// How the first row's content arrives, once its top line has made room for it: waiting, rising into place, or simply there
export type Arrive = 'below' | 'rise' | 'there'

export function WorkRow({ w, z, arrive = 'there' }: { w: WorkItem; z: number; arrive?: Arrive }) {
  const inner = (
    <>
      <div className="hw-left">
        <div className="flex flex-col gap-3">
          <h3 className="hw-name">{name(w)}</h3>
          <ul className="hw-tags flex flex-wrap gap-x-3 gap-y-1">
            {tags(w).map((t) => (
              <li key={t} className="text-sm font-medium uppercase leading-[1.3] text-[#8a8a8a]">
                {t}
              </li>
            ))}
          </ul>
          {w.status && <p className="status-chip mt-1 self-start">{w.status}</p>}
        </div>
      </div>
      <div className="hw-right">
        <p className="hw-text">{w.title}</p>
        <div className="hw-pic">
          {w.tile ? (
            <div className="hw-tile" style={{ backgroundImage: `url(${w.tile.ground})` }}>
              <img src={w.tile.shot} alt={w.tile.alt} loading="lazy" />
            </div>
          ) : (
            <img src={w.image} alt={w.alt ?? ''} loading="lazy" />
          )}
        </div>
      </div>
    </>
  )
  return (
    <li className="hw-row" data-arrive={arrive} style={{ zIndex: z }}>
      {w.external ? (
        <a href={w.href} target="_blank" rel="noreferrer" className="hw-link">
          {inner}
        </a>
      ) : (
        <SheetLink to={w.href} className="hw-link">
          {inner}
        </SheetLink>
      )}
    </li>
  )
}

export default function WorkRows({ items, arrive }: { items: WorkItem[]; arrive?: Arrive }) {
  return (
    <FanRows>
      {items.map((w, k) => (
        <WorkRow key={w.slug} w={w} z={items.length - k} arrive={k ? undefined : arrive} />
      ))}
    </FanRows>
  )
}

// Work that isn't a product case study (Winekē's launch animation): its own short list under the case studies,
// without the fold
export function OtherWork({ items }: { items: WorkItem[] }) {
  if (!items.length) return null
  return (
    <section aria-labelledby="other-work" className="mt-24">
      <h2 id="other-work" className={eyebrow}>
        Other work
      </h2>
      <ul className="hw-rows">
        {items.map((w, k) => (
          <WorkRow key={w.slug} w={w} z={items.length - k} />
        ))}
      </ul>
    </section>
  )
}
