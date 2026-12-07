/* Change demos – shared kit.
   change.edu.pl as it is live, built in code at the size of the case study's still it replaces. The design is the
   site's own: its tokens (below), Manrope and its inline SVG icons. The only addition is motion – once the sheet has
   arrived (DemoPlay), the page's elements come in one after another, all with the same gentle rise and fade.
   Nothing is clicked or hovered. Under reduced motion the page is simply there. */
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { DemoPlay } from '../orion-identity/demoPlay'
import './fonts/fonts.css'
import { ICONS, type IconName } from './icons'

// The live site's CSS variables
export const C = {
  primary: '#39A2F1',
  primaryDark: '#3271B8',
  text: '#535E6B',
  textSecondary: '#738499',
  white1: '#EBECF2', // ground
  white2: '#F2F4FA',
  white3: '#FAFBFF', // cards
  black: '#1A1816',
}

const font: CSSProperties = { fontFamily: "'Manrope', system-ui, sans-serif" }
const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

// One of the site's own inline SVG icons
export function Svg({ name, size, color = C.primary }: { name: IconName; size: number; color?: string }) {
  const i = ICONS[name]
  const [, , vw, vh] = i.vb.split(' ').map(Number)
  return (
    <svg width={(size * vw) / vh} height={size} viewBox={i.vb} fill="none" className="block shrink-0">
      {i.paths.map((p) => (
        <path key={p.d.slice(0, 16)} d={p.d} fill={color} fillRule={'evenodd' in p ? 'evenodd' : undefined} clipRule={'evenodd' in p ? 'evenodd' : undefined} />
      ))}
    </svg>
  )
}

// 'in' once the page has arrived; 'still' under reduced motion
const Shown = createContext<'out' | 'in' | 'still'>('still')

// An element that comes in: the n-th one starts n steps after the first, every one with the same motion
export function In({ n, className, style, children }: { n: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  const s = useContext(Shown)
  const on = s !== 'out'
  return (
    <div
      className={className}
      style={{
        ...style,
        opacity: on ? 1 : 0,
        translate: on ? '0 0' : '0 28px',
        transition: s === 'in' ? `opacity 600ms ${ease} ${n * 55}ms, translate 750ms ${ease} ${n * 55}ms` : 'none',
      }}
    >
      {children}
    </div>
  )
}

export function Page({ label, w, h, children }: { label: string; w: number; h: number; children: ReactNode }) {
  const play = useContext(DemoPlay)
  const frameRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  const [shown, setShown] = useState<'out' | 'in' | 'still'>('out')

  useLayoutEffect(() => {
    const el = frameRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / w))
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown('still')
      return
    }
    const el = frameRef.current
    if (!el) return
    let t = 0
    // comes in each time its sheet arrives in view, and goes back out once it has left
    const io = new IntersectionObserver(
      ([e]) => {
        clearTimeout(t)
        if (e.isIntersecting && play) t = window.setTimeout(() => setShown('in'), 0)
        else setShown('out')
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => {
      clearTimeout(t)
      io.disconnect()
    }
  }, [play])

  return (
    <div
      ref={frameRef}
      className="relative w-full overflow-hidden rounded-corner shadow-[0px_1px_18px_0px_rgba(0,0,0,0.25)]"
      style={{ aspectRatio: `${w} / ${h}`, background: C.white1 }}
      role="img"
      aria-label={label}
    >
      <div
        className="pointer-events-none absolute left-0 top-0 origin-top-left select-none overflow-hidden"
        style={{ ...font, width: w, height: h, transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden', color: C.text, background: C.white1 }}
        aria-hidden
      >
        <Shown.Provider value={shown}>{children}</Shown.Provider>
      </div>
    </div>
  )
}
