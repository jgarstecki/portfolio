import { forwardRef, useImperativeHandle, useLayoutEffect, useRef, type CSSProperties, type PointerEvent } from 'react'
import { follow } from '../orion-identity/Scene'

// The case study's directory as a ruler down the left side, always in view: a line for the intro, each chapter and the
// closing note with its name or number, and finer lines between.
// The ruler slides up past a fixed point with the examples, and the lines around that point grow into a bell curve,
// the chapters' own the longest. A chapter with two screens has a stop of its own halfway to the next number. It eases after the scroll, so a mouse wheel's steps don't show.
export type RulerHandle = { to: (at: number) => void }

const PARTS = 6 // steps from one chapter to the next
const STEP = 7.5 // px between two lines
const SMALL = 0.78 // its size at rest
const SPREAD = 0.36 // the bell's width, in chapters
const HOVER = 0.45 // the height of the bell under the pointer, next to the active one's
const TINT = 0.06 // how far the colour reaches past the nearest line, in chapters

// From the first mark to the last, nothing beyond them
const lines = (count: number) => Array.from({ length: (count - 1) * PARTS + 1 }, (_, k) => k)

// arrive: it comes in together with everything under the title
type Props = { marks: { label: string; title: string }[]; active: number; stops: number[]; arrive: 'below' | 'rise' | 'there'; onPick: (i: number) => void }

export default forwardRef<RulerHandle, Props>(function Ruler({ marks, active, stops, arrive, onPick }, ref) {
  const listRef = useRef<HTMLOListElement>(null)
  const pos = useRef({ at: NaN, goal: 0, raf: 0, last: 0, y: 0, yGoal: 0, lift: 0, liftGoal: 0 }) // y: the pointer on the ruler, px; lift: how far its bell is up
  const all = lines(marks.length)

  const draw = () => {
    const list = listRef.current
    const { at, y, lift } = pos.current
    if (!list || Number.isNaN(at)) return
    const under = at + y / (PARTS * STEP)
    list.style.transform = `translate3d(0, ${(-at * PARTS * STEP).toFixed(2)}px, 0)`
    ;[...list.children].forEach((li, k) => {
      const main = k % PARTS === 0 && k >= 0 && k / PARTS < marks.length
      const stop = !main && stops.some((r) => Math.abs(r * PARTS - k) < 0.01) && k > 0 && k / PARTS < marks.length
      const d = k / PARTS - at
      const bell = Math.exp(-(d * d) / (2 * SPREAD * SPREAD))
      // A lower bell follows the pointer; where the two meet they melt into one
      const h = k / PARTS - under
      const both = 1 - (1 - bell) * (1 - HOVER * lift * Math.exp(-(h * h) / (2 * SPREAD * SPREAD)))
      const bar = li.firstElementChild as HTMLElement
      // One bell for all; the extra length of a chapter's or a stop's line comes only right at its peak
      bar.style.width = `${((main ? 4 : 2) + 8 * both + (main ? 4 : stop ? 3 : 0) * bell ** 3).toFixed(2)}px`
      // Grey, a little darker towards the peak; only the line at the fixed point is in the case study's own colour, exactly
      // the active number's, and it is gone two lines further
      const past = Math.max(0, Math.abs(d) - 0.5 / PARTS)
      bar.style.setProperty('--ink', `${(28 + 22 * both).toFixed(1)}%`)
      bar.style.setProperty('--hue', `${(100 * Math.exp(-(past * past) / (2 * TINT * TINT))).toFixed(1)}%`)
    })
  }

  // Everything eases towards its goal: the ruler after the scroll, the lower bell after the pointer
  const run = () => {
    const p = pos.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      p.at = p.goal
      p.y = p.yGoal
      p.lift = p.liftGoal
      draw()
      return
    }
    if (p.raf) return
    p.last = performance.now()
    const step = () => {
      const now = performance.now()
      const ms = Math.min(64, now - p.last)
      p.last = now
      const ease = (from: number, to: number, slow: number, near: number) => (Math.abs(to - from) < near ? to : from + (to - from) * follow(ms, slow))
      p.at = ease(p.at, p.goal, 95, 0.001)
      p.y = ease(p.y, p.yGoal, 70, 0.05)
      p.lift = ease(p.lift, p.liftGoal, 110, 0.002)
      draw()
      p.raf = p.at === p.goal && p.y === p.yGoal && p.lift === p.liftGoal ? 0 : requestAnimationFrame(step)
    }
    p.raf = requestAnimationFrame(step)
  }

  useImperativeHandle(ref, () => ({
    to(goal) {
      const p = pos.current
      p.goal = goal
      if (Number.isNaN(p.at)) {
        p.at = goal
        draw()
      } else if (p.at !== goal) run()
    },
  }))

  useLayoutEffect(() => {
    const p = pos.current
    return () => {
      cancelAnimationFrame(p.raf)
      p.raf = 0
    }
  }, [])

  // Small at rest, it grows under the pointer (SMALL is --small in index.css). What is pointed at stays where it is
  const hold = (e: PointerEvent<HTMLElement>) => {
    const nav = e.currentTarget
    const y = e.clientY - nav.parentElement!.getBoundingClientRect().top - nav.offsetTop
    nav.style.setProperty('--hold', `${(y - y / SMALL).toFixed(1)}px`)
  }

  const point = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return
    const p = pos.current
    const nav = e.currentTarget
    const box = nav.getBoundingClientRect()
    // On the ruler's own scale, which may still be growing
    p.yGoal = (e.clientY - box.top) / (box.width / nav.offsetWidth)
    // Coming in, the bell rises where the pointer is, not where it was last
    if (p.lift < 0.02) p.y = p.yGoal
    p.liftGoal = 1
    run()
  }
  const leave = () => {
    pos.current.liftGoal = 0
    run()
  }

  return (
    <nav aria-label="Case study sections" className="cr-ruler" data-on={arrive} onPointerEnter={hold} onPointerMove={point} onPointerLeave={leave}>
      <ol ref={listRef}>
        {all.map((k) => {
          const i = k / PARTS
          const main = Number.isInteger(i) && i >= 0 && i < marks.length
          return (
            <li key={k} aria-hidden={!main || undefined} data-main={main || undefined} style={{ top: k * STEP, '--from': '32px', '--at': `${k * 12}ms` } as CSSProperties}>
              <span className="cr-line" />
              {main && (
                <button type="button" aria-label={`${marks[i].label}: ${marks[i].title}`} aria-current={active === i ? 'step' : undefined} onClick={() => onPick(i)}>
                  {marks[i].label}
                </button>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
})
