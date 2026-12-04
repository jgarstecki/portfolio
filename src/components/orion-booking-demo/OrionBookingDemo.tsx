import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DemoPlay } from '../orion-identity/demoPlay'
import '@fontsource-variable/geist'
import { PageHeader, Sidebar, Stepper, ease } from '../orion-exam-demo/ExamScreens'
import { BookingDialog, ChildrenCard, FamilyCalendar, SessionTabs, type Booked } from './BookingScreens'

const W = 1440
const H = 900
const HOME = { x: 1180, y: 860 }

type Pt = { x: number; y: number }

const STEPS = ['Pick a day', 'Book the month', 'Review the session', 'Updated calendar']
// Three days in a row – one trip to the exam centre
const FINAL: Booked = { 8: 'ANG', 9: 'HIST', 10: 'CHEM' }

export default function OrionBookingDemo() {
  const play = useContext(DemoPlay)
  const frameRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)

  const [scale, setScale] = useState(0)
  const [modal, setModal] = useState(true)
  const [booked, setBooked] = useState<Booked>({})
  const [viewing, setViewing] = useState<number | null>(null)
  const [summary, setSummary] = useState(false)
  const [finished, setFinished] = useState(false)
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
      setBooked(FINAL)
      setModal(false)
      setFinished(true)
      setStep(3)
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
      await sleep(220, signal)
      await click(signal)
      setHot(null)
    }

    const reset = () => {
      setModal(true)
      setBooked({})
      setViewing(null)
      setSummary(false)
      setFinished(false)
      setHot(null)
      setStep(0)
      place(HOME)
    }

    const run = async (signal: AbortSignal) => {
      for (;;) {
        reset()
        await sleep(900, signal)

        // 1 – December, the last month: a day shows what can be taken on it
        setStep(0)
        await press('[data-day="9"]', 'day-9', 900, signal)
        setViewing(9)
        await sleep(1000, signal)

        // 2 – each booking takes the whole day and clears that subject from every other day
        setStep(1)
        await press('[data-book="HIST"]', 'book-HIST', 650, signal, 50)
        setBooked({ 9: 'HIST' })
        await sleep(1100, signal)
        await press('[data-day="8"]', 'day-8', 650, signal)
        setViewing(8)
        await sleep(600, signal)
        await press('[data-book="ANG"]', 'book-ANG', 600, signal, 50)
        setBooked({ 8: 'ANG', 9: 'HIST' })
        await sleep(900, signal)
        await press('[data-day="10"]', 'day-10', 650, signal)
        setViewing(10)
        await sleep(600, signal)
        await press('[data-book="CHEM"]', 'book-CHEM', 600, signal, 50)
        setBooked(FINAL)
        await sleep(1100, signal)

        // 3 – the whole session at a glance
        setStep(2)
        await press('[data-target="to-summary"]', 'to-summary', 900, signal, 60)
        setSummary(true)
        await moveTo({ x: 1000, y: 700 }, 800, signal)
        await sleep(2000, signal)
        await press('[data-target="confirm"]', 'confirm', 800, signal, 60)

        // 4 – back on the overview: Hanna is fully booked, December fills in
        setModal(false)
        setFinished(true)
        setStep(3)
        await moveTo({ x: 700, y: 720 }, 900, signal)
        await sleep(3200, signal)
        place(HOME)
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
        aria-label="Orion parent walkthrough: booking the three December exams one day at a time, where each booking clears that day and that subject from the calendar, reviewing the whole session, then the family calendar updated with the new dates."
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
              <Stepper active={2} />
              <SessionTabs />
              <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-4">
                <ChildrenCard hot={hot} hannaDone={finished} />
                <FamilyCalendar month={finished ? 'dec' : 'oct'} dec={FINAL} />
              </div>
            </div>
          </div>

          <div className="absolute inset-0 flex items-center justify-center transition-[background-color] duration-300" style={{ background: modal ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0)' }}>
            <div style={{ opacity: modal ? 1 : 0, transform: modal ? 'none' : 'translateY(8px) scale(0.98)', transition: `opacity 250ms ease, transform 350ms ${ease}` }}>
              <BookingDialog booked={booked} viewing={viewing} hot={hot} summary={summary} />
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
