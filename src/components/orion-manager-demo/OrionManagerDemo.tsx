import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DemoPlay } from '../orion-identity/demoPlay'
import '@fontsource-variable/geist'
import { Sidebar } from '../orion-assign-demo/AssignScreens'
import {
  ARRIVING,
  ContractView,
  DeclarationsView,
  Header,
  LineTabs,
  MISSING,
  MONTHS_END,
  MONTHS_START,
  ease,
  type Avail,
} from './ManagerScreens'

const W = 1440
const H = 900
const HOME = { x: 1180, y: 860 }

type Pt = { x: number; y: number }

const STEPS = ['Declarations come in', 'Demand per subject', 'Contract examiners']
const ADDED = ARRIVING.reduce((n, a) => n + a.exams, 0)
const START_STUDENTS = 385

// Month totals after the first `k` arrivals – the new exams spread in proportion
const monthsAfter = (k: number) => {
  const got = ARRIVING.slice(0, k).reduce((n, a) => n + a.exams, 0)
  return MONTHS_START.map((v, i) => v + Math.round(((MONTHS_END[i] - v) * got) / ADDED))
}

export default function OrionManagerDemo() {
  const play = useContext(DemoPlay)
  const frameRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)

  const [scale, setScale] = useState(0)
  const [view, setView] = useState(0)
  const [arrived, setArrived] = useState(0)
  const [leaving, setLeaving] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [avail, setAvail] = useState<Avail>({})
  const [hot, setHot] = useState<string | null>(null)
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

  useEffect(() => {
    if (reduced) {
      setArrived(ARRIVING.length)
      setView(1)
      setOpen(true)
      setAvail({ 'Piotrowicz Anna': [20, 18, 15], 'Wiśniewska Zuzanna': [26, 20, 16] })
      setStep(2)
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

    const arrow = cursor.firstElementChild as SVGElement
    const click = async (signal: AbortSignal) => {
      arrow.animate([{ transform: 'scale(1)' }, { transform: 'scale(0.84)' }, { transform: 'scale(1)' }], { duration: 220, easing: 'ease-out' })
      setRipple({ ...pos, key: Date.now() })
      await sleep(160, signal)
    }

    const pointOf = (el: Element | null, dx?: number): Pt => {
      if (!el) return pos
      const r = el.getBoundingClientRect()
      const s = stage.getBoundingClientRect()
      const k = s.width / W
      const x = dx === undefined ? r.left + r.width / 2 : r.left + dx * k
      return { x: (x - s.left) / k, y: (r.top + r.height / 2 - s.top) / k }
    }
    const q = (sel: string) => stage.querySelector(sel)

    const press = async (sel: string, key: string, ms: number, signal: AbortSignal, dx?: number) => {
      await moveTo(pointOf(q(sel), dx), ms, signal)
      setHot(key)
      await sleep(240, signal)
      await click(signal)
      setHot(null)
    }

    const reset = () => {
      setView(0)
      setArrived(0)
      setLeaving(null)
      setOpen(false)
      setAvail({})
      setHot(null)
      setStep(0)
      place(HOME)
    }

    const run = async (signal: AbortSignal) => {
      for (;;) {
        reset()
        await sleep(900, signal)

        // 1 – declarations arrive: a family leaves the missing list, the counts and bars move with it
        for (let k = 0; k < ARRIVING.length; k++) {
          setLeaving(ARRIVING[k].name)
          await sleep(350, signal)
          setArrived(k + 1)
          await sleep(k === 0 ? 1100 : 750, signal)
        }
        await sleep(600, signal)

        // 2 – the autumn session: declarations become demand per subject and month
        await press('[data-target="tab-1"]', 'tab-1', 1000, signal)
        setView(1)
        setStep(1)
        await sleep(1700, signal)

        // 3 – Polish has nobody yet: open it and give two examiners availability
        setStep(2)
        await press('[data-target="examiners"]', 'examiners', 900, signal, 50)
        setOpen(true)
        await sleep(800, signal)
        await press('[data-avail="Piotrowicz Anna"]', 'avail-Piotrowicz Anna', 800, signal, 50)
        setAvail({ 'Piotrowicz Anna': [20, 18, 15] })
        await sleep(1200, signal)
        await press('[data-avail="Wiśniewska Zuzanna"]', 'avail-Wiśniewska Zuzanna', 600, signal, 50)
        setAvail({ 'Piotrowicz Anna': [20, 18, 15], 'Wiśniewska Zuzanna': [26, 20, 16] })
        await sleep(600, signal)
        await moveTo({ x: 1000, y: 820 }, 900, signal)
        await sleep(2200, signal)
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

  const gone = new Set(ARRIVING.slice(0, arrived).map((a) => a.name))
  const fade = (on: boolean) => ({ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(8px)', transition: `opacity 400ms ease, transform 500ms ${ease}` })

  return (
    <div className="flex w-full flex-col gap-3">
      <div
        ref={frameRef}
        className="relative w-full overflow-hidden rounded-corner bg-[#fafafa] shadow-[0px_1px_18px_0px_rgba(0,0,0,0.09)]"
        style={{ aspectRatio: `${W} / ${H}` }}
        role="img"
        aria-label="Orion exam manager walkthrough: parents' declarations arriving and filling the monthly totals, then the autumn session's demand per subject, where the manager gives examiners availability until Polish is fully covered."
      >
        <div
          ref={stageRef}
          className="orion-demo pointer-events-none absolute left-0 top-0 flex origin-top-left select-none"
          style={{ width: W, height: H, transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden' }}
          aria-hidden
        >
          <Sidebar area="exams" />
          <div className="flex h-full w-[1168px] flex-col gap-5 bg-[#fafafa] px-5 py-7">
            <Header />
            <LineTabs active={view} hot={hot} />
            <div className="relative min-h-0 flex-1">
              <div className="absolute inset-0 flex flex-col" style={{ ...fade(view === 0), pointerEvents: 'none' }}>
                <DeclarationsView
                  months={arrived ? monthsAfter(arrived) : MONTHS_START}
                  students={START_STUDENTS + arrived}
                  missing={MISSING.filter((n) => !gone.has(n) || n === leaving)}
                  count={MISSING.length - arrived}
                  flash={leaving}
                  leaving={leaving && gone.has(leaving) ? leaving : null}
                />
              </div>
              <div className="absolute inset-0 flex flex-col" style={{ ...fade(view === 1), pointerEvents: 'none' }}>
                <ContractView open={open} avail={avail} hot={hot} />
              </div>
            </div>
          </div>

          {ripple && (
            <span key={ripple.key} className="orion-ripple absolute size-10 rounded-full border-2 border-[#7c3aed]" style={{ left: ripple.x - 20, top: ripple.y - 20 }} />
          )}

          <div ref={cursorRef} className="absolute left-0 top-0 z-30" style={{ transform: `translate(${HOME.x}px, ${HOME.y}px)`, display: reduced ? 'none' : 'block' }}>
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
