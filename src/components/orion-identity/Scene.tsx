import { createContext, Fragment, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import SheetLink from '../SheetLink'
import About from '../About'
import gradient from '../../assets/images/orion-gradient.png'
import CascadeTitle from './CascadeTitle'
import { DemoPlay } from './demoPlay'

const BAR = 50
const clamp = (v: number) => Math.min(1, Math.max(0, v))
// How far a sheet is tilted, in degrees, as it starts to rise
const TILT = 4
// A sheet counts as docked within this many px of the bar: its hole opens, the one below hides
const DOCK = BAR + 4
// How far, as a share of the screen, an outgoing sheet drifts up while the next one covers it
const DRIFT = 0.25
// The ground behind the screens is a little larger than the stage and drifts across it over the whole story
const GROUND_ZOOM = 1.25
// How softly the parallax and the crops trail the scroll, in ms: the time they take to close about two thirds of the gap
const TRAIL = 110
// The share of the gap to close this frame. Goes by time, so it feels the same at 60 and 120 frames a second
export const follow = (ms: number, trail = TRAIL) => 1 - Math.exp(-ms / trail)

export function useWide() {
  const q = '(min-width: 768px)'
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide
}

// How far down the page the reader is, drawn as a thin line under the top bar
// Scroll progress under the top bar. The home page passes `hairline` to TopBar and gets a plain divider instead.
function Progress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    const draw = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      ref.current?.style.setProperty('transform', `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    draw()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-full h-[2px] bg-[#ebe8e8]"
    >
      <div ref={ref} className="h-full origin-left bg-[#1a1a1a]" style={{ transform: 'scaleX(0)' }} />
    </div>
  )
}

// The bar across the top: back to the list on a case study; on the home page the left link goes to the work instead
// About sits on the right on every page; `right` can replace it
export function TopBar({ left, right, hairline = false }: { left?: { label: string; href: string }; right?: ReactNode; hairline?: boolean } = {}) {
  const link = 'text-base font-medium leading-[0.96] text-[#1a1a1a] underline-offset-4 hover:underline md:text-[20px]'
  return (
    <header className="oi-topbar sticky top-0 z-30 grid h-[50px] grid-cols-3 items-center bg-[#fbfafa] px-5 md:px-8">
      {left ? (
        <a href={left.href} className={`${link} justify-self-start`}>
          {left.label}
        </a>
      ) : (
        <SheetLink to="/" className={`${link} justify-self-start`}>
          Back to list
        </SheetLink>
      )}
      <SheetLink to="/" className="justify-self-center text-base leading-[0.96] text-[#1a1a1a] md:text-[20px]">
        Jan Garstecki
      </SheetLink>
      {right ?? <About />}
      {hairline ? <div aria-hidden className="pointer-events-none absolute inset-x-0 top-full h-px bg-[rgba(26,26,26,0.12)]" /> : <Progress />}
    </header>
  )
}

// The ground the screens sit on: Orion's violet by default; each case study can bring its own
// (any CSS image – a picture or a gradient – plus a colour under it)
export type Ground = { image: string; color: string }
const ORION_GROUND: Ground = { image: `url(${gradient})`, color: '#6b3cf0' }
const GroundCtx = createContext<Ground>(ORION_GROUND)

function StageGround({ className = '', children }: { className?: string; children?: ReactNode }) {
  const g = useContext(GroundCtx)
  return (
    <div className={`overflow-hidden bg-cover bg-center ${className}`} style={{ backgroundImage: g.image, backgroundColor: g.color }}>
      {children}
    </div>
  )
}

export const caps = 'text-base font-medium uppercase leading-[1.3] text-[#8a8a8a] md:text-[20px]'

export const display = 'max-w-[1100px] text-balance text-[36px] font-medium leading-[0.96] tracking-[-0.02em] text-[#1a1a1a] md:text-[clamp(44px,4.45vw,64px)]'

export type Figure = { node: ReactNode; caption: string; ratio?: number; body?: string[] }
// next: a short look ahead under the chapter's text; note: small print under it (the last chapter carries the page's)
export type Chapter = { index: string; title: string; body: string[]; figures: Figure[]; next?: string[]; note?: string[] }
type Stat = { value: string; label: string }

function Stats({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null
  return (
    <dl className="grid grid-cols-3 items-start gap-[10px] text-[#fbfafa]">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col gap-1">
          <dt className="text-sm leading-[1.3] md:text-base">{s.label}</dt>
          <dd className="order-first whitespace-nowrap text-[36px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[clamp(40px,4.4vw,64px)]">{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}

// The step labels under each demo (Browse the class, Open a student…). Hidden for now; flip to true to bring them back.
const SHOW_STEPS = false

// The story on wide screens, after the storyboard: a violet stage fixed in place (half the width) and a stack
// of sheets. Each sheet is a section – an opaque title band on top, the body on the right, and an open left half
// that shows the stage. Scrolling slides the next sheet up over the current one: its band passes over the stage,
// the outgoing title blurs away, the stage switches to the new screen, and the sheet docks.
// A chapter with two screens holds for one more scroll before the next sheet, and its screen changes in place.
// On phones the sections simply stack: title, violet panel, body.
export function OrionStory({
  headline,
  stats,
  aside,
  chapters,
  total,
  ground,
}: {
  headline: string
  stats: Stat[]
  aside: { top: ReactNode; bottom: ReactNode }
  chapters: Chapter[]
  total: string
  ground?: Ground
}) {
  const wide = useWide()
  const g = ground ?? ORION_GROUND
  const groundRef = useRef(g)
  groundRef.current = g
  const storyRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState('opening') // 'opening' or `${chapter}-${figure}`
  // The screen that may play: the active one, a moment after it arrives
  const [playing, setPlaying] = useState('')
  useEffect(() => {
    setPlaying('')
    // A screen that swaps in place within a docked chapter fades in first, so it waits a little longer
    const swapped = active !== 'opening' && !active.endsWith('-0')
    const t = window.setTimeout(() => setPlaying(active), swapped ? 600 : 250)
    return () => window.clearTimeout(t)
  }, [active])

  // Laid out before the first paint, so a page that arrives with a page transition shows its sheets in place
  useLayoutEffect(() => {
    if (!wide) return
    const story = storyRef.current
    if (!story) return
    let raf = 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Eased copies of each sheet's progress coming in and while it is docked; they follow the scroll a little behind
    const soft: { in: number; stay: number }[] = []
    // Returns whether anything is still catching up
    let last = 0
    const update = () => {
      const now = performance.now()
      // After a rest, the first frame counts as an ordinary one
      const ease = follow(now - last > 1500 ? 16 : now - last)
      last = now
      let moving = false
      const vh = window.innerHeight
      const sheets = [...story.querySelectorAll<HTMLElement>('[data-sheet]')]
      // Where each sheet's top edge is, read from the untransformed marker before it (the tilt
      // would skew a sheet's own bounds): its place in the flow, held at the bar once docked
      const marks = [...story.querySelectorAll<HTMLElement>('.oi-snap:not(.oi-hold)')].map((m) => m.getBoundingClientRect().top)
      const tops = marks.map((t) => Math.max(BAR, t))
      const box = story.getBoundingClientRect()
      const W = story.clientWidth
      const stage = story.querySelector<HTMLElement>('.oi-stage')
      // The ground: where its image sits on the stage right now (the holes of rising sheets line up with it)
      const H = vh - BAR
      const S = Math.max(W, H) * GROUND_ZOOM
      const along = reduce ? 0.5 : clamp((BAR - marks[0]) / Math.max(1, box.height - H))
      const groundX = (W - S) / 2
      const groundY = (H - S) * along
      if (stage) {
        stage.style.backgroundSize = `${S}px ${S}px`
        stage.style.backgroundPosition = `${groundX.toFixed(1)}px ${groundY.toFixed(1)}px`
      }
      // A rising sheet comes in tilted, pinned at its top-right corner, and levels out as it docks
      // How far each sheet has come in: 0 while its top is at the bottom of the screen, 1 docked
      const rise = tops.map((t) => clamp((vh - t) / (vh - BAR)))
      const tilt = rise.map((p) => (reduce ? 0 : TILT * (1 - p) * (1 - p)))
      sheets.forEach((el, i) => {
        const next = tops[i + 1]
        // Blur each title and body away as the sheet above it rises over it
        const cover = next !== undefined ? clamp((vh - next) / (vh - BAR)) : 0
        el.style.setProperty('--cover', cover.toFixed(3))
        // The title's letters and the body arrive in step with the sheet coming in
        el.style.setProperty('--in', (reduce ? 1 : rise[i]).toFixed(3))
        // The screen's window opening and its parallax: the same progress, eased, plus how far through its stay
        // the sheet is, so a docked chapter keeps moving a little instead of standing still
        const stay = clamp((BAR - marks[i]) / Math.max(1, (marks[i + 1] ?? box.bottom) - marks[i]))
        const s = (soft[i] ??= { in: rise[i], stay })
        for (const [k, to] of [['in', rise[i]], ['stay', stay]] as const) {
          const d = to - s[k]
          if (Math.abs(d) > 0.0008) {
            s[k] += d * ease
            moving = true
          } else s[k] = to
        }
        el.style.setProperty('--soft-in', (reduce ? 1 : s.in).toFixed(4))
        el.style.setProperty('--stay', (reduce ? 0.5 : s.stay).toFixed(4))
        // The body only scrolls by itself (on short screens) once it is in place
        const body = el.querySelector<HTMLElement>('.oi-sheet-body')
        if (body) body.style.overflowY = tops[i] > DOCK ? 'hidden' : ''
        // Going out, the sheet carries on the incoming one's motion at a slower pace: it drifts up
        // and keeps turning the same way, so the two read as one continuous move
        const out = reduce ? 0 : cover
        const lift = out * DRIFT * (vh - BAR)
        const turn = TILT * out * out - tilt[i]
        el.style.transform = lift > 0.5 || Math.abs(turn) > 0.001 ? `translate3d(0, ${(-lift).toFixed(1)}px, 0) rotate(${turn.toFixed(3)}deg)` : ''
        // Until the sheet docks, its open hole is filled with the same violet, lined up with the
        // backdrop, so nothing from the section before shows through it; once docked it opens
        const hole = el.querySelector<HTMLElement>('.oi-sheet-open')
        if (hole) {
          if (tops[i] > DOCK) {
            hole.style.backgroundImage = groundRef.current.image
            hole.style.backgroundColor = groundRef.current.color
            hole.style.backgroundSize = `${S}px ${S}px`
            hole.style.backgroundPosition = `${groundX.toFixed(1)}px ${(groundY + BAR - tops[i] - H / 3 + 1).toFixed(1)}px`
          } else if (hole.style.backgroundImage) {
            hole.style.backgroundImage = ''
            hole.style.backgroundColor = ''
          }
        }
        // Sheets already passed sit under the docked one; hide them so the drift never shows them
        // (the same moment the next sheet's hole opens, or the tilted body of this one would show in it)
        // (opacity as well: parts of a demo that set their own visibility would otherwise still show)
        const passed = next !== undefined && next <= DOCK
        el.style.visibility = passed ? 'hidden' : ''
        el.style.opacity = passed ? '0' : ''
        el.style.setProperty('--lift', clamp(tilt[i] / TILT * 4).toFixed(3))
      })
      // The active step: a section counts once its sheet has nearly docked, so its demo is already playing;
      // an extra screen inside a docked chapter takes over halfway through its own scroll
      let key = 'opening'
      story.querySelectorAll<HTMLElement>('[data-step]').forEach((el) => {
        const at = el.classList.contains('oi-hold') ? vh * 0.5 : vh * 0.25
        if (el.getBoundingClientRect().top <= at) key = el.dataset.step!
      })
      setActive((cur) => (cur === key ? cur : key))
      return moving
    }
    // Not one update per scroll event but every frame until the page has been still for a while: a fast flick can
    // end without a last scroll event (momentum), and the layout can shift under a
    // still page (images, fonts, the page transition), either of which left sheets frozen mid-tilt
    let settleUntil = 0
    const tick = () => {
      raf = 0
      const moving = update()
      if (moving || performance.now() < settleUntil) raf = requestAnimationFrame(tick)
    }
    const onScroll = () => {
      settleUntil = performance.now() + 600
      if (!raf) raf = requestAnimationFrame(tick)
    }
    update()
    onScroll()
    const ro = new ResizeObserver(onScroll)
    ro.observe(story)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scrollend', onScroll)
    window.addEventListener('resize', onScroll)
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('scrollend', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [wide])

  if (!wide) {
    return (
      <GroundCtx.Provider value={g}>
      <div className="flex flex-col gap-16 pb-8">
        <section>
          <div className="p-5">
            <CascadeTitle as="h1" text={headline} className={display} />
          </div>
          <StageGround className="flex aspect-[4/3] flex-col justify-end p-5">
            <Stats stats={stats} />
          </StageGround>
          <div className="flex flex-col gap-8 px-5 pt-8">
            {aside.top}
            {aside.bottom}
          </div>
        </section>
        {chapters.map((c) => (
          <section key={c.index} aria-labelledby={`chapter-${c.index}`}>
            <div className="flex flex-col gap-[10px] p-5">
              <ChapterIndex index={c.index} total={total} />
              <CascadeTitle id={`chapter-${c.index}`} text={c.title} scrub="self" className={display} />
            </div>
            {c.figures.some((f) => f.body?.length) ? (
              // Narrated step by step: each screen followed by its own part of the text
              <div className="flex flex-col gap-10">
                {c.figures.map((f, fi) => (
                  <div key={fi}>
                    <StageGround className={`p-5 ${SHOW_STEPS ? '' : 'oi-hide-steps'}`}>{f.node}</StageGround>
                    <div className="flex flex-col gap-[1.3em] px-5 pt-8 text-base leading-[1.3]">
                      {(f.body?.length ? f.body : c.body).map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="px-5">
                  <ChapterAfter next={c.next} note={c.note} />
                </div>
              </div>
            ) : (
              <>
                <StageGround className={`flex flex-col gap-8 p-5 ${SHOW_STEPS ? '' : 'oi-hide-steps'}`}>
                  {c.figures.map((f, fi) => (
                    <div key={fi}>{f.node}</div>
                  ))}
                </StageGround>
                <div className="flex flex-col gap-[1.3em] px-5 pt-8 text-base leading-[1.3]">
                  {c.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                  <ChapterAfter next={c.next} note={c.note} />
                </div>
              </>
            )}
          </section>
        ))}
      </div>
      </GroundCtx.Provider>
    )
  }

  const opening = active === 'opening'
  const [ac, af] = opening ? [-1, -1] : active.split('-').map(Number)
  // Which of a chapter's screens its sheet shows: the first while it comes in, the current one while
  // docked, the last one it reached once passed
  const shown = (ci: number) => (ac === ci ? af : ac > ci ? chapters[ci].figures.length - 1 : 0)

  return (
    <GroundCtx.Provider value={g}>
    <div ref={storyRef} className="oi-story relative">
      {/* The violet backdrop, behind every sheet, pinned for the whole story */}
      <div className="oi-stage-layer">
        <StageGround className="oi-stage" />
      </div>

      {/* Opening sheet */}
      <div className="oi-snap" data-step="opening" />
      <section data-sheet className="oi-sheet" style={{ zIndex: 1 }}>
        <div className="oi-sheet-band p-8">
          <div className="oi-sheet-title">
            <CascadeTitle as="h1" text={headline} delay={100} className={display} />
          </div>
        </div>
        <div className="oi-sheet-row">
          <div className="oi-sheet-open relative flex flex-col justify-end p-8">
            <Stats stats={stats} />
          </div>
          <div className="oi-sheet-body flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-8">{aside.top}</div>
            {aside.bottom}
          </div>
        </div>
      </section>

      <div className="oi-dwell" />

      {chapters.map((c, ci) => (
        <Fragment key={c.index}>
          <div className="oi-snap" data-step={`${ci}-0`} />
          <section data-sheet aria-labelledby={`chapter-${c.index}`} className="oi-sheet" style={{ zIndex: ci + 2 }}>
            <div className="oi-sheet-band flex flex-col gap-[10px] p-8">
              <div className="oi-sheet-title flex flex-col gap-[10px]">
                <ChapterIndex index={c.index} total={total} />
                <CascadeTitle id={`chapter-${c.index}`} text={c.title} scrub="sheet" className={display} />
              </div>
            </div>
            <div className="oi-sheet-row">
              {/* The screen travels with its sheet, already in place; it starts playing once the sheet has arrived */}
              <div className={`oi-sheet-open relative ${SHOW_STEPS ? '' : 'oi-hide-steps'}`}>
                {c.figures.map((f, fi) => (
                  <div key={fi} className="oi-shot absolute inset-0 flex items-center justify-center p-8" data-on={shown(ci) === fi}>
                    <div className="oi-screen-fit" style={{ ['--ratio' as string]: f.ratio ?? 1.6 }}>
                      <DemoPlay.Provider value={playing === `${ci}-${fi}`}>{f.node}</DemoPlay.Provider>
                    </div>
                  </div>
                ))}
              </div>
              <div className="oi-sheet-body">
                {c.figures.some((f) => f.body?.length) ? (
                  // Narrated step by step: each screen adds its part after the text already there,
                  // so the whole story stays on the page to read
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div className="flex flex-col gap-[1em] text-base leading-[1.3]">
                      {c.figures.map((f, fi) =>
                        (f.body?.length ? f.body : fi === 0 ? c.body : []).map((para, i) => (
                          <p key={`${fi}-${i}`} className="oi-step" data-on={(ac === ci ? af : 0) >= fi}>
                            {para}
                          </p>
                        )),
                      )}
                    </div>
                    <div className="flex flex-col gap-6">
                    <ChapterAfter note={c.note} />
                    <NextPanel next={c.next} on={ac === ci} />
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div className="flex flex-col gap-8">
                      <div className="flex flex-col gap-[1em] text-base leading-[1.3]">
                        {c.body.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                      <ChapterAfter note={c.note} />
                    </div>
                    <NextPanel next={c.next} on={ac === ci} />
                  </div>
                )}
              </div>
            </div>
          </section>
          {/* Extra screens: one more scroll each, while this sheet stays docked */}
          {c.figures.slice(1).map((_, k) => (
            <div key={k} className="oi-snap oi-hold" data-step={`${ci}-${k + 1}`} />
          ))}
          <div className="oi-dwell" />
        </Fragment>
      ))}

    </div>
    </GroundCtx.Provider>
  )
}

// The look ahead on a wide sheet: a panel along the bottom edge of the body, edge to edge, that rises in once
// the sheet has docked – like the top of a next page showing under this one
function NextPanel({ next, on }: { next?: string[]; on: boolean }) {
  if (!next?.length) return null
  return (
    <div className="-mx-8 -mb-6 overflow-hidden">
      <div className="oi-next flex flex-col gap-[0.4em] border-t border-[#e6e3e3] bg-[#f4f1f1] px-8 pb-6 pt-5" data-on={on}>
        <h3 className={caps}>Looking back</h3>
        {next.map((t, i) => (
          <p key={i} className="text-base leading-[1.3]">
            {t}
          </p>
        ))}
      </div>
    </div>
  )
}

// What comes after a chapter: a short look ahead, then any small print
function ChapterAfter({ next, note }: { next?: string[]; note?: string[] }) {
  if (!next?.length && !note?.length) return null
  return (
    <div className="flex flex-col gap-4">
      {!!next?.length && (
        <div className="flex flex-col gap-[0.4em] border-t border-[#e6e3e3] pt-4">
          <h3 className={caps}>Looking back</h3>
          {next.map((t, i) => (
            <p key={i} className="text-base leading-[1.3]">
              {t}
            </p>
          ))}
        </div>
      )}
      {note?.map((t, i) => (
        <p key={i} className="text-sm leading-[1.3] text-[#8a8a8a]">
          {t}
        </p>
      ))}
    </div>
  )
}

function ChapterIndex({ index, total }: { index: string; total: string }) {
  return (
    <p className="flex gap-[2px] text-base font-medium uppercase leading-[1.3] md:text-[20px]">
      <span className="text-[#1a1a1a]">{index}</span>
      <span className="text-[#8a8a8a]">/</span>
      <span className="text-[#8a8a8a]">{total}</span>
    </p>
  )
}

