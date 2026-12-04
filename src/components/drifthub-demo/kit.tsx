/* DriftHub demos – shared kit.
   The live product (drifthub.net) rebuilt at 1440×900 and played by a scripted cursor, the same way the
   Orion demos work: the stage keeps its desktop layout and scales to fit, and runs only once its sheet has
   arrived (DemoPlay). Colours and sizes are measured from the live site; type is the product's own New Science and
   New Science Extended, self-hosted in ./fonts. */
import { useContext, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { DemoPlay } from '../orion-identity/demoPlay'
import logo from './assets/logo-white.svg'
import './fonts/fonts.css'

export const W = 1440
export const H = 900

export const C = {
  bg: '#121212',
  line: '#2e2e2e',
  raised: '#1c1c1c',
  chip: '#2b2b2b',
  text: '#fafafa',
  muted: 'rgba(250,250,250,0.6)',
  faint: 'rgba(250,250,250,0.38)',
  red: '#ff4c3d',
  redDark: '#170301',
  green: '#4ade80',
  greenBg: '#16803c',
}

export const sans: CSSProperties = { fontFamily: "'New Science', system-ui, sans-serif" }
export const wide: CSSProperties = { fontFamily: "'New Science Extended', 'New Science', system-ui, sans-serif" }
export const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

export type Pt = { x: number; y: number }

/* ---------- Icons (lucide-style, as on the site) ---------- */

export function Ico({ size = 18, color = 'currentColor', width = 1.8, fill = 'none', children }: { size?: number; color?: string; width?: number; fill?: string; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" className="block shrink-0">
      {children}
    </svg>
  )
}
export const I = {
  bell: (
    <>
      <path d="M10.268 21a2 2 0 0 0 3.464 0" />
      <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  enter: (
    <>
      <path d="m10 17 5-5-5-5" />
      <path d="M15 12H3" />
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    </>
  ),
  cal: (
    <>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </>
  ),
  arrowR: (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
  arrowL: (
    <>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  chevR: <path d="m9 18 6-6-6-6" />,
  chevD: <path d="m6 9 6 6 6-6" />,
  doc: (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M8 13h8" />
      <path d="M8 17h8" />
    </>
  ),
  ext: (
    <>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
  nav: <path d="m3 11 19-9-9 19-2-8-8-2z" />,
  warn: (
    <>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </>
  ),
  share: (
    <>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.59 13.51 6.83 3.98" />
      <path d="m15.41 6.51-6.82 3.98" />
    </>
  ),
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  eye: (
    <>
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  pen: (
    <>
      <path d="M12 20h9" />
      <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
    </>
  ),
  plus: (
    <>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </>
  ),
  pause: (
    <>
      <path d="M8 5v14" />
      <path d="M16 5v14" />
    </>
  ),
  play: <path d="M7 4v16l13-8z" />,
  refresh: (
    <>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </>
  ),
  copy: (
    <>
      <rect width="14" height="14" x="8" y="8" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </>
  ),
  sort: (
    <>
      <path d="m3 16 4 4 4-4" />
      <path d="M7 20V4" />
      <path d="m21 8-4-4-4 4" />
      <path d="M17 4v16" />
    </>
  ),
  logout: (
    <>
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    </>
  ),
  cloud: (
    <>
      <path d="M12 13v8" />
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path d="m8 17 4-4 4 4" />
    </>
  ),
  flag: (
    <>
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <path d="M4 22v-7" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </>
  ),
}

// Filled glyphs the site uses in the panel sidebar
export const Solid = {
  grid: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="block">
      <rect x="3" y="3" width="8" height="8" />
      <rect x="13" y="3" width="8" height="8" />
      <rect x="3" y="13" width="8" height="8" />
      <rect x="13" y="13" width="8" height="8" />
    </svg>
  ),
  car: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="block">
      <path d="M5.2 6.6A2 2 0 0 1 7.1 5h9.8a2 2 0 0 1 1.9 1.6L20 11a2 2 0 0 1 1 1.7V17a1 1 0 0 1-1 1h-1v1.5a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1V18h-7v1.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V18H4a1 1 0 0 1-1-1v-4.3A2 2 0 0 1 4 11Zm1.9.4-.8 3.5h11.4l-.8-3.5ZM6.5 13a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm11 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z" />
    </svg>
  ),
  cal: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="block">
      <path d="M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v4H3V5a1 1 0 0 1 1-1h3Zm-4 9h18v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" />
    </svg>
  ),
  heart: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="block">
      <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 2.9 4 7 4c2.2 0 3.7 1.2 5 3 1.3-1.8 2.8-3 5-3 4.1 0 6.1 4.3 4.6 7.7C19.5 16.4 12 21 12 21Z" />
    </svg>
  ),
  watch: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="block">
      <circle cx="11" cy="10" r="6" />
      <path d="m20 20-4.6-5.4" />
      <path d="M4 20c1-2.6 3.6-4 7-4" />
    </svg>
  ),
  gear: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="block">
      <path d="M10.3 2h3.4l.5 2.6 1.6.7 2.2-1.5 2.4 2.4-1.5 2.2.7 1.6 2.4.5v3.4l-2.6.5-.7 1.6 1.5 2.2-2.4 2.4-2.2-1.5-1.6.7-.5 2.6h-3.4l-.5-2.6-1.6-.7-2.2 1.5-2.4-2.4 1.5-2.2-.7-1.6L2 13.7v-3.4l2.6-.5.7-1.6-1.5-2.2 2.4-2.4 2.2 1.5 1.6-.7ZM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
    </svg>
  ),
  fb: (
    <svg width="20" height="20" viewBox="0 0 24 24" className="block">
      <circle cx="12" cy="12" r="11" fill="#ff4c3d" />
      <path d="M13.2 19v-6h2l.3-2.4h-2.3V9.1c0-.7.2-1.1 1.2-1.1h1.2V5.9a16 16 0 0 0-1.8-.1c-1.8 0-3 1.1-3 3.1v1.7h-2V13h2v6Z" fill="#121212" />
    </svg>
  ),
  ig: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="block">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  ),
  flame: (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="block">
      <path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2.3 1-3.8 2-5 .3 1.7 1 2.8 2 3.3C11 7.5 12 2 12 2Z" />
    </svg>
  ),
}

/* ---------- Pieces of the site ---------- */

// A photo with the site's screen texture: scanlines and a faint RGB column split (DHstyling's .dh-photo)
export function Photo({ src, className = '', style, zoom = false }: { src: string; className?: string; style?: CSSProperties; zoom?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={style}>
      <img src={src} alt="" className="block size-full object-cover" style={{ transform: zoom ? 'scale(1.05)' : 'none', transition: `transform 700ms ${ease}` }} />
      <span
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(rgba(18,16,16,0) 50%, rgba(0,0,0,0.18) 50%), linear-gradient(90deg, rgba(255,0,0,0.04), rgba(0,255,0,0.015), rgba(0,0,255,0.04))',
          backgroundSize: '100% 2px, 3px 100%',
        }}
      />
    </div>
  )
}

const NAV = ['Driftcary', 'Wydarzenia', 'Miejscówki', 'Blog']

// The signed-in header at 1440: logo, four nav cells, notifications and the account
// guest: the signed-out header as the live site shows it to visitors – no bell, a person icon before "Konto"
export function Header({ active, guest }: { active?: string; guest?: boolean }) {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex h-20 items-stretch border-b" style={{ background: C.bg, borderColor: C.line }}>
      <div className="flex w-[390px] items-center pl-[60px]">
        <img src={logo} alt="" width={130} height={19} className="block" />
      </div>
      <nav className="flex w-[660px] border-x" style={{ borderColor: C.line }}>
        {NAV.map((n) => (
          <span key={n} className="relative flex flex-1 items-center justify-center text-[16px]" style={{ color: C.text }}>
            {n}
            {n === active && <span className="absolute inset-x-0 -bottom-px h-[2px]" style={{ background: C.red }} />}
          </span>
        ))}
      </nav>
      {guest ? (
        <div className="flex flex-1 items-center justify-center gap-2 text-[16px]" style={{ color: C.text }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="block">
            <circle cx="12" cy="7" r="5" />
            <path d="M2 23c0-5.5 4.5-9 10-9s10 3.5 10 9Z" />
          </svg>
          Konto
        </div>
      ) : (
        <>
          <div className="flex w-[66px] items-center justify-center" style={{ color: C.text }}>
            <Ico size={22}>{I.bell}</Ico>
          </div>
          <div className="flex flex-1 items-center gap-2 pl-[94px] text-[16px]" style={{ color: C.text }}>
            <span className="size-[22px] rounded-full" style={{ background: 'radial-gradient(circle at 50% 70%, #c8251a 0 45%, #3a1a18 46%)' }} />
            Konto
          </div>
        </>
      )}
    </header>
  )
}

// The page frame: two hairlines at the content edges, under the header
export function FrameLines() {
  return (
    <>
      <span className="pointer-events-none absolute bottom-0 top-20 z-10 w-px" style={{ left: 60, background: C.line }} />
      <span className="pointer-events-none absolute bottom-0 top-20 z-10 w-px" style={{ left: 1379, background: C.line }} />
    </>
  )
}

/* ---------- The stage and its script ---------- */

export type Api = {
  signal: AbortSignal
  sleep: (ms: number) => Promise<void>
  // move the cursor to a point or to the centre of [data-t="…"] (dx/dy shift from the left/top edge instead)
  move: (to: string | Pt, ms?: number, at?: { dx?: number; dy?: number }) => Promise<void>
  click: () => Promise<void>
  // move, hold, click – the usual press
  press: (to: string | Pt, ms?: number, at?: { dx?: number; dy?: number }) => Promise<void>
  // eased scroll of [data-scroll="…"]; the RGB split swells with the speed, as on the site
  scroll: (name: string, top: number, ms: number) => Promise<void>
  // types text one key at a time through a setter
  type: (text: string, set: (v: string) => void, perKey?: number) => Promise<void>
  place: (p: Pt) => void
}

export function DemoStage({
  label,
  steps,
  step,
  home,
  run,
  reset,
  final,
  children,
}: {
  label: string
  steps: string[]
  step: number
  home: Pt
  run: (api: Api) => Promise<void>
  reset: () => void
  final: () => void
  children: ReactNode
}) {
  const play = useContext(DemoPlay)
  const frameRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const rOff = useRef<SVGFEOffsetElement>(null)
  const bOff = useRef<SVGFEOffsetElement>(null)
  const [scale, setScale] = useState(0)
  const [ripple, setRipple] = useState<(Pt & { key: number }) | null>(null)
  const [reduced, setReduced] = useState(false)
  const fid = `dh-ca-${useId().replace(/:/g, '')}`

  // The script and its resets change identity every render; the runner reads the latest through refs
  const runRef = useRef(run)
  const resetRef = useRef(reset)
  const finalRef = useRef(final)
  runRef.current = run
  resetRef.current = reset
  finalRef.current = final

  useLayoutEffect(() => {
    const el = frameRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduced(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  useEffect(() => {
    if (reduced) {
      finalRef.current()
      return
    }
    const frame = frameRef.current
    const cursor = cursorRef.current
    const stage = stageRef.current
    if (!frame || !cursor || !stage) return

    let ctrl: AbortController | null = null
    let pos: Pt = home
    const BASE = 0.5

    const setSplit = (px: number) => {
      rOff.current?.setAttribute('dx', String(px))
      bOff.current?.setAttribute('dx', String(-px))
    }

    const sleep = (ms: number, signal: AbortSignal) =>
      new Promise<void>((resolve, reject) => {
        if (signal.aborted) return reject(new DOMException('aborted', 'AbortError'))
        const id = setTimeout(resolve, ms)
        signal.addEventListener('abort', () => {
          clearTimeout(id)
          reject(new DOMException('aborted', 'AbortError'))
        })
      })

    const place = (p: Pt) => {
      cursor.getAnimations().forEach((a) => a.cancel())
      cursor.style.transform = `translate(${p.x}px, ${p.y}px)`
      pos = p
    }

    const pointOf = (sel: string, at?: { dx?: number; dy?: number }): Pt => {
      const el = stage.querySelector(`[data-t="${sel}"]`)
      if (!el) return pos
      const r = el.getBoundingClientRect()
      const s = stage.getBoundingClientRect()
      const k = s.width / W
      const x = at?.dx === undefined ? r.left + r.width / 2 : r.left + at.dx * k
      const y = at?.dy === undefined ? r.top + r.height / 2 : r.top + at.dy * k
      return { x: (x - s.left) / k, y: (y - s.top) / k }
    }

    const make = (signal: AbortSignal): Api => {
      const move = async (to: string | Pt, ms = 800, at?: { dx?: number; dy?: number }) => {
        const dest = typeof to === 'string' ? pointOf(to, at) : to
        const from = pos
        const dx = dest.x - from.x
        const dy = dest.y - from.y
        const len = Math.hypot(dx, dy) || 1
        const bend = Math.min(50, len * 0.1)
        const mid = { x: from.x + dx / 2 - (dy / len) * bend, y: from.y + dy / 2 + (dx / len) * bend }
        const anim = cursor.animate(
          [
            { transform: `translate(${from.x}px, ${from.y}px)` },
            { transform: `translate(${mid.x}px, ${mid.y}px)`, offset: 0.5 },
            { transform: `translate(${dest.x}px, ${dest.y}px)` },
          ],
          { duration: ms, easing: 'cubic-bezier(0.45, 0, 0.2, 1)', fill: 'forwards' },
        )
        signal.addEventListener('abort', () => anim.cancel())
        await sleep(ms, signal)
        pos = dest
      }
      const arrow = cursor.firstElementChild as SVGElement
      const click = async () => {
        arrow.animate([{ transform: 'scale(1)' }, { transform: 'scale(0.84)' }, { transform: 'scale(1)' }], { duration: 220, easing: 'ease-out' })
        setRipple({ ...pos, key: Date.now() })
        await sleep(160, signal)
      }
      const scroll = (name: string, top: number, ms: number) =>
        new Promise<void>((resolve, reject) => {
          const el = stage.querySelector<HTMLElement>(`[data-scroll="${name}"]`)
          if (!el) return resolve()
          const from = el.scrollTop
          const d = top - from
          const t0 = performance.now()
          let last = from
          let id = 0
          const e = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
          const tick = (now: number) => {
            const t = Math.min(1, (now - t0) / ms)
            const y = from + d * e(t)
            el.scrollTop = y
            setSplit(Math.min(3, BASE + Math.abs(y - last) * 0.09))
            last = y
            if (t < 1) id = requestAnimationFrame(tick)
            else {
              setSplit(BASE)
              resolve()
            }
          }
          id = requestAnimationFrame(tick)
          signal.addEventListener('abort', () => {
            cancelAnimationFrame(id)
            setSplit(BASE)
            reject(new DOMException('aborted', 'AbortError'))
          })
        })
      const type = async (text: string, set: (v: string) => void, perKey = 110) => {
        for (let i = 1; i <= text.length; i++) {
          set(text.slice(0, i))
          await sleep(perKey, signal)
        }
      }
      return {
        signal,
        sleep: (ms) => sleep(ms, signal),
        move,
        click,
        press: async (to, ms = 800, at) => {
          await move(to, ms, at)
          await sleep(200, signal)
          await click()
        },
        scroll,
        type,
        place,
      }
    }

    const restart = () => {
      resetRef.current()
      stage.querySelectorAll<HTMLElement>('[data-scroll]').forEach((el) => (el.scrollTop = 0))
      setSplit(BASE)
      place(home)
    }

    const loop = async (signal: AbortSignal) => {
      for (;;) {
        restart()
        await sleep(700, signal)
        await runRef.current(make(signal))
      }
    }

    const start = () => {
      if (ctrl) return
      ctrl = new AbortController()
      loop(ctrl.signal).catch(() => {})
    }
    const stop = () => {
      ctrl?.abort()
      ctrl = null
    }
    restart()
    // Plays while on screen and allowed to; held at its first frame until then
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && play) start()
        else {
          stop()
          if (!play) restart()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(frame)
    return () => {
      io.disconnect()
      stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, play])

  return (
    <div className="flex w-full flex-col gap-3">
      <div
        ref={frameRef}
        className="relative w-full overflow-hidden rounded-corner shadow-[0px_1px_18px_0px_rgba(0,0,0,0.25)]"
        style={{ aspectRatio: `${W} / ${H}`, background: C.bg }}
        role="img"
        aria-label={label}
      >
        <svg className="absolute size-0" aria-hidden>
          <filter id={fid} colorInterpolationFilters="sRGB" x="-3%" y="0%" width="106%" height="100%">
            <feOffset ref={rOff} in="SourceGraphic" dx="0.5" dy="0" result="rShift" />
            <feColorMatrix in="rShift" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
            <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
            <feOffset ref={bOff} in="SourceGraphic" dx="-0.5" dy="0" result="bShift" />
            <feColorMatrix in="bShift" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
            <feBlend in="r" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="b" mode="screen" />
          </filter>
        </svg>
        <div
          ref={stageRef}
          className="pointer-events-none absolute left-0 top-0 origin-top-left select-none overflow-hidden"
          style={{ ...sans, width: W, height: H, transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden', color: C.text, background: C.bg }}
          aria-hidden
        >
          <div className="absolute inset-0" style={{ filter: `url(#${fid})` }}>
            {children}
          </div>

          {ripple && (
            <span key={ripple.key} className="orion-ripple absolute z-40 size-10 rounded-full border-2" style={{ left: ripple.x - 20, top: ripple.y - 20, borderColor: C.red }} />
          )}

          <div ref={cursorRef} className="absolute left-0 top-0 z-50" style={{ transform: `translate(${home.x}px, ${home.y}px)`, display: reduced ? 'none' : 'block' }}>
            <svg width="26" height="30" viewBox="0 0 26 30" fill="none" className="block drop-shadow-[0_2px_3px_rgba(0,0,0,0.5)]" style={{ transformOrigin: '2px 2px' }}>
              <path d="M2 2v21.5l6-5.6 4.1 9.3 4-1.8-4-9.1 8.4-.4L2 2Z" fill="#fafafa" stroke="#0a0a0a" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      <ol className="flex flex-wrap gap-x-5 gap-y-1 text-sm" aria-hidden>
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2 transition-colors duration-300" style={{ color: i === step ? '#1a1a1a' : '#838383' }}>
            <span className="h-[2px] rounded-full transition-all duration-500" style={{ width: i === step ? 20 : 8, background: i === step ? C.red : '#cfcfcf' }} />
            {s}
          </li>
        ))}
      </ol>
    </div>
  )
}

/* A page change inside a demo: the new page fades in and rises 14px while the old one is already gone, so a
   click reads as a move to another page rather than a hard cut. Not the live site's behaviour (Livewire swaps
   pages with no transition) – added for the demos. Key it by the page. */
export function Swap({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div key={id} className="absolute inset-0" style={{ animation: `dh-swap 420ms ${ease} both` }}>
      <style>{'@keyframes dh-swap { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }'}</style>
      {children}
    </div>
  )
}
