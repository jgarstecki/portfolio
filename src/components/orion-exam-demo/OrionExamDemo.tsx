import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DemoPlay } from '../orion-identity/demoPlay'
import '@fontsource-variable/geist'
import {
  ChildrenCard,
  DeclarationDialog,
  PageHeader,
  Sidebar,
  Stepper,
  ease,
  type Declaration,
  type Month,
} from './ExamScreens'

// Laid out at the Figma size and scaled to fit; all coordinates are design pixels
const W = 1440
const H = 900
const HOME = { x: 1180, y: 860 }

type Pt = { x: number; y: number }

const STEPS = ['Open the declaration', 'Fill the months', 'Send it in']

// Hanna's declaration as the parent finds it: 8 of 13, autumn one short of its minimum of 6
export const START: Declaration = {
  Październik: ['Język Polski'],
  Listopad: ['Matematyka', 'Biologia', 'Fizyka'],
  Grudzień: ['Język Angielski'],
  Styczeń: ['Geografia'],
  Luty: ['Informatyka'],
  Marzec: ['EDB'],
}

// What the parent adds, in order – the first one tips autumn over its minimum
const PICKS: [Month, string][] = [
  ['Październik', 'Język Niemiecki'],
  ['Grudzień', 'Historia'],
  ['Grudzień', 'Chemia'],
  ['Styczeń', 'Etyka'],
  ['Luty', 'WOS'],
]

export const FINAL: Declaration = PICKS.reduce<Declaration>(
  (d, [m, s]) => ({ ...d, [m]: [...d[m], s] }),
  START,
)

export default function OrionExamDemo() {
  const play = useContext(DemoPlay)
  const frameRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)

  const [scale, setScale] = useState(0)
  const [modal, setModal] = useState(false)
  const [decl, setDecl] = useState<Declaration>(START)
  const [openMonth, setOpenMonth] = useState<Month | null>(null)
  const [hot, setHot] = useState<string | null>(null)
  const [hotOption, setHotOption] = useState<string | null>(null)
  const [declared, setDeclared] = useState(false)
  const [step, setStep] = useState(0)
  const [ripple, setRipple] = useState<(Pt & { key: number }) | null>(null)
  const [reduced, setReduced] = useState(false)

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

  // The scripted walkthrough. Runs only while visible; restarts from the top when it comes back.
  useEffect(() => {
    if (reduced) {
      setDecl(FINAL)
      setModal(true)
      setStep(1)
      return
    }
    const frame = frameRef.current
    const cursor = cursorRef.current
    const stage = stageRef.current
    if (!frame || !cursor || !stage) return

    let ctrl: AbortController | null = null
    let pos: Pt = HOME

    const sleep = (ms: number, signal: AbortSignal) =>
      new Promise<void>((resolve, reject) => {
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

    const moveTo = async (to: Pt, ms: number, signal: AbortSignal) => {
      const from = pos
      const dx = to.x - from.x
      const dy = to.y - from.y
      const len = Math.hypot(dx, dy) || 1
      const bend = Math.min(50, len * 0.1)
      const mid = { x: from.x + dx / 2 - (dy / len) * bend, y: from.y + dy / 2 + (dx / len) * bend }
      const anim = cursor.animate(
        [
          { transform: `translate(${from.x}px, ${from.y}px)` },
          { transform: `translate(${mid.x}px, ${mid.y}px)`, offset: 0.5 },
          { transform: `translate(${to.x}px, ${to.y}px)` },
        ],
        { duration: ms, easing: 'cubic-bezier(0.45, 0, 0.2, 1)', fill: 'forwards' },
      )
      signal.addEventListener('abort', () => anim.cancel())
      await sleep(ms, signal)
      pos = to
    }

    // Pressed from the arrow's tip, so the pointer never shifts off its target
    const arrow = cursor.firstElementChild as SVGElement
    const click = async (signal: AbortSignal) => {
      arrow.animate([{ transform: 'scale(1)' }, { transform: 'scale(0.84)' }, { transform: 'scale(1)' }], { duration: 220, easing: 'ease-out' })
      setRipple({ ...pos, key: Date.now() })
      await sleep(160, signal)
    }

    // A point on a live element, in stage coordinates (dx from its left edge, or its centre)
    const pointOf = (el: Element | null, dx?: number): Pt => {
      if (!el) return pos
      const r = el.getBoundingClientRect()
      const s = stage.getBoundingClientRect()
      const k = s.width / W
      const x = dx === undefined ? r.left + r.width / 2 : r.left + dx * k
      return { x: (x - s.left) / k, y: (r.top + r.height / 2 - s.top) / k }
    }
    const q = (sel: string) => stage.querySelector(sel)
    const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r(null)))

    const reset = () => {
      setModal(false)
      setDecl(START)
      setOpenMonth(null)
      setHot(null)
      setHotOption(null)
      setDeclared(false)
      setStep(0)
      place(HOME)
    }

    const run = async (signal: AbortSignal) => {
      for (;;) {
        reset()
        await sleep(700, signal)

        // 1 – open Hanna's declaration
        await moveTo(pointOf(q('[data-target="declare-hanna"]'), 40), 1100, signal)
        setHot('declare-hanna')
        await sleep(300, signal)
        await click(signal)
        setHot(null)
        setModal(true)
        await sleep(900, signal)

        // 2 – fill the months; the bar recolours as each rule is met
        setStep(1)
        let d = START
        for (const [month, subject] of PICKS) {
          await moveTo(pointOf(q(`[data-slot="${month}"]`), 60), 650, signal)
          setHot(`slot-${month}`)
          await sleep(150, signal)
          await click(signal)
          setOpenMonth(month)
          await nextFrame()
          await sleep(260, signal)
          await moveTo(pointOf(q(`[data-option="${subject}"]`), 50), 420, signal)
          setHotOption(subject)
          await sleep(220, signal)
          await click(signal)
          d = { ...d, [month]: [...d[month], subject] }
          setDecl(d)
          setOpenMonth(null)
          setHot(null)
          setHotOption(null)
          await sleep(subject === 'Język Niemiecki' ? 900 : 380, signal)
        }
        await sleep(500, signal)

        // 3 – send it in
        setStep(2)
        await moveTo(pointOf(q('[data-target="submit"]'), 60), 900, signal)
        setHot('submit')
        await sleep(300, signal)
        await click(signal)
        setHot(null)
        setModal(false)
        setDeclared(true)
        // the row now offers editing, like its siblings'
        await moveTo({ x: 1130, y: 700 }, 900, signal)
        await sleep(2400, signal)
        await moveTo(HOME, 1000, signal)
        await sleep(500, signal)
      }
    }

    const start = () => {
      if (ctrl) return
      ctrl = new AbortController()
      run(ctrl.signal).catch(() => {})
    }
    const stop = () => {
      ctrl?.abort()
      ctrl = null
    }

    // Plays while on screen and allowed to; held at its first frame until then
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && play) start()
        else {
          stop()
          if (!play) reset()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(frame)
    return () => {
      io.disconnect()
      stop()
    }
  }, [reduced, play])

  return (
    <div className="flex w-full flex-col gap-3">
      <div
        ref={frameRef}
        className="relative w-full overflow-hidden rounded-corner bg-[#fafafa] shadow-[0px_1px_18px_0px_rgba(0,0,0,0.09)]"
        style={{ aspectRatio: `${W} / ${H}` }}
        role="img"
        aria-label="Orion parent walkthrough: declaring in which months a child sits 13 exams, with a bar that tracks the session rules until the declaration can be sent."
      >
        <div
          ref={stageRef}
          className="orion-demo pointer-events-none absolute left-0 top-0 flex origin-top-left select-none"
          style={{ width: W, height: H, transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden' }}
          aria-hidden
        >
          <Sidebar />

          <div className="flex h-full w-[1168px] flex-col gap-6 bg-[#fafafa] px-5 py-8">
            <PageHeader />
            <div className="flex min-h-0 flex-1 flex-col gap-4">
              <Stepper active={1} />
              <div className="min-h-0 flex-1">
                <ChildrenCard hannaDeclared={declared} hot={hot} />
              </div>
            </div>
          </div>

          {/* Declaration dialog */}
          <div
            className="absolute inset-0 flex items-start justify-center pt-[70px] transition-[background-color] duration-300"
            style={{ background: modal ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0)' }}
          >
            <div
              style={{
                opacity: modal ? 1 : 0,
                transform: modal ? 'none' : 'translateY(8px) scale(0.98)',
                transition: `opacity 250ms ease, transform 350ms ${ease}`,
              }}
            >
              <DeclarationDialog d={decl} openMonth={openMonth} hot={hot} hotOption={hotOption} />
            </div>
          </div>

          {ripple && (
            <span
              key={ripple.key}
              className="orion-ripple absolute size-10 rounded-full border-2 border-[#7c3aed]"
              style={{ left: ripple.x - 20, top: ripple.y - 20 }}
            />
          )}

          <div
            ref={cursorRef}
            className="absolute left-0 top-0 z-30"
            style={{ transform: `translate(${HOME.x}px, ${HOME.y}px)`, display: reduced ? 'none' : 'block' }}
          >
            <svg width="26" height="30" viewBox="0 0 26 30" fill="none" className="block drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)]" style={{ transformOrigin: '2px 2px' }}>
              <path d="M2 2v21.5l6-5.6 4.1 9.3 4-1.8-4-9.1 8.4-.4L2 2Z" fill="#0a0a0a" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      <ol className="flex flex-wrap gap-x-5 gap-y-1 text-sm" aria-hidden>
        {STEPS.map((label, i) => (
          <li key={label} className="flex items-center gap-2 transition-colors duration-300" style={{ color: i === step ? '#1a1a1a' : '#838383' }}>
            <span className="h-[2px] rounded-full transition-all duration-500" style={{ width: i === step ? 20 : 8, background: i === step ? '#7c3aed' : '#cfcfcf' }} />
            {label}
          </li>
        ))}
      </ol>
    </div>
  )
}
