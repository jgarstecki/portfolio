import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DemoPlay } from '../orion-identity/demoPlay'
import '@fontsource-variable/geist'
import {
  APPLICANTS,
  AllDone,
  Btn,
  DivisionGroups,
  PageHeader,
  PickTable,
  SchoolTable,
  Sidebar,
  Stepper,
  Summary,
  arrowLeft,
  arrowRight,
  checkWhite,
  ease,
  type Div,
  type Group,
  type School,
} from './AssignScreens'

// The flow's frames are 1440×1024; laid out at that size and scaled to fit
const W = 1440
const H = 1024
const HOME = { x: 1180, y: 960 }

type Pt = { x: number; y: number }

const STEPS = ['Pick the students', 'Choose schools', 'Choose divisions', 'Confirm']

// The batch: who gets picked, where they go, and which division
const BATCH: { name: string; school: School; div: Div }[] = [
  { name: 'Lewandowska Maja', school: 'POL', div: 'C' },
  { name: 'Michalski Szymon', school: 'POL', div: 'A' },
  { name: 'Nowak Zofia', school: 'URS', div: 'B' },
]
export const PICKED = APPLICANTS.filter((s) => BATCH.some((b) => b.name === s.name))
export const GROUPS: Group[] = [
  { school: 'URS', grade: 1, students: PICKED.filter((s) => s.grade === 1) },
  { school: 'POL', grade: 2, students: PICKED.filter((s) => s.grade === 2) },
]
const DIV_ORDER = GROUPS.flatMap((g) => g.students.map((s) => s.name))
export const BASE_TAKEN: Record<School, number> = { URS: 24, POL: 78, AND: 96 }

export default function OrionAssignDemo() {
  const play = useContext(DemoPlay)
  const frameRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)

  const [scale, setScale] = useState(0)
  const [view, setView] = useState(0) // 0 pick · 1 schools · 2 divisions · 3 done
  const [picked, setPicked] = useState<Set<string>>(new Set())
  const [schools, setSchools] = useState<Record<string, School | undefined>>({})
  const [divs, setDivs] = useState<Record<string, Div | undefined>>({})
  const [open, setOpen] = useState<string | null>(null)
  const [hot, setHot] = useState<string | null>(null)
  const [hotOption, setHotOption] = useState<string | null>(null)
  const [modal, setModal] = useState(false)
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
      setView(2)
      setPicked(new Set(PICKED.map((s) => s.name)))
      setSchools(Object.fromEntries(BATCH.map((b) => [b.name, b.school])))
      setDivs(Object.fromEntries(BATCH.map((b) => [b.name, b.div])))
      setModal(true)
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
    const frameTick = () => new Promise((r) => requestAnimationFrame(() => r(null)))

    // Open a row's select and choose an option; `detour` lingers on an option that can't be chosen
    const choose = async (slot: string, name: string, option: string, signal: AbortSignal, detour?: string) => {
      await moveTo(pointOf(q(`[data-slot="${slot}:${name}"]`), 70), 420, signal)
      setHot(`slot-${name}`)
      await sleep(60, signal)
      await click(signal)
      setOpen(name)
      await frameTick()
      await sleep(170, signal)
      if (detour) {
        await moveTo(pointOf(q(`[data-option="${detour}"]`), 60), 380, signal)
        setHotOption(detour)
        await sleep(900, signal)
      }
      await moveTo(pointOf(q(`[data-option="${option}"]`), 60), 300, signal)
      setHotOption(option)
      await sleep(slot === 'school' ? 650 : 110, signal)
      await click(signal)
      setOpen(null)
      setHot(null)
      setHotOption(null)
    }

    const pressButton = async (target: string, signal: AbortSignal, dx = 50) => {
      await moveTo(pointOf(q(`[data-target="${target}"]`), dx), 850, signal)
      setHot(target)
      await sleep(260, signal)
      await click(signal)
      setHot(null)
    }

    const reset = () => {
      setView(0)
      setPicked(new Set())
      setSchools({})
      setDivs({})
      setOpen(null)
      setHot(null)
      setHotOption(null)
      setModal(false)
      setStep(0)
      place(HOME)
    }

    const run = async (signal: AbortSignal) => {
      for (;;) {
        reset()
        await sleep(700, signal)

        // 1 – tick the batch
        const ticked = new Set<string>()
        for (const s of PICKED) {
          await moveTo(pointOf(q(`[data-check="${s.name}"]`), 16), ticked.size ? 320 : 900, signal)
          await click(signal)
          ticked.add(s.name)
          setPicked(new Set(ticked))
          await sleep(80, signal)
        }
        await sleep(300, signal)
        await pressButton('next', signal)
        setView(1)
        setStep(1)
        await sleep(700, signal)

        // 2 – a school for each, with the full one visible but out of reach
        const chosen: Record<string, School> = {}
        for (const [i, b] of BATCH.entries()) {
          await choose('school', b.name, b.school, signal, i === 0 ? 'AND' : undefined)
          chosen[b.name] = b.school
          setSchools({ ...chosen })
          await sleep(60, signal)
        }
        await sleep(300, signal)
        await pressButton('next', signal)
        setView(2)
        setStep(2)
        await sleep(800, signal)

        // 3 – a division for each, capacity counting up as places fill
        const placed: Record<string, Div> = {}
        for (const name of DIV_ORDER) {
          const b = BATCH.find((x) => x.name === name)!
          await choose('div', name, b.div, signal)
          placed[name] = b.div
          setDivs({ ...placed })
          await sleep(60, signal)
        }
        await sleep(300, signal)

        // 4 – review, confirm, done
        await pressButton('next', signal, 80)
        setModal(true)
        setStep(3)
        await sleep(2200, signal)
        await pressButton('confirm', signal)
        setModal(false)
        setView(3)
        await moveTo({ x: 1100, y: 820 }, 900, signal)
        await sleep(2400, signal)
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

  const taken = { ...BASE_TAKEN }
  for (const v of Object.values(schools)) if (v) taken[v] += 1
  const filledSchools = Object.values(schools).filter(Boolean).length
  const filledDivs = Object.values(divs).filter(Boolean).length
  const fade = (on: boolean) => ({ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(8px)', transition: `opacity 400ms ease, transform 500ms ${ease}`, pointerEvents: 'none' as const })

  return (
    <div className="flex w-full flex-col gap-3">
      <div
        ref={frameRef}
        className="relative w-full overflow-hidden rounded-corner bg-[#fafafa] shadow-[0px_1px_18px_0px_rgba(0,0,0,0.09)]"
        style={{ aspectRatio: `${W} / ${H}` }}
        role="img"
        aria-label="Orion secretariat walkthrough: picking a batch of recruited students, choosing a school for each with its divisions' capacity shown on hover while a full school stays out of reach, choosing a division, then confirming the summary."
      >
        <div
          ref={stageRef}
          className="orion-demo pointer-events-none absolute left-0 top-0 flex origin-top-left select-none"
          style={{ width: W, height: H, transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden' }}
          aria-hidden
        >
          <Sidebar />

          <div className="relative flex h-full w-[1168px] flex-col gap-6 bg-[#fafafa] px-5 py-8">
            <PageHeader />
            <div className="flex min-h-0 flex-1 flex-col gap-6" style={{ opacity: view === 3 ? 0 : 1, transition: 'opacity 400ms ease' }}>
              <Stepper active={Math.min(view, 2)} />
              <div className="relative min-h-0 flex-1">
                <div className="absolute inset-0" style={fade(view === 0)}>
                  <PickTable picked={picked} hot={hot} />
                </div>
                <div className="absolute inset-0" style={fade(view === 1)}>
                  <SchoolTable students={PICKED} schools={schools} open={view === 1 ? open : null} hot={hot} hotOption={hotOption} taken={taken} />
                </div>
                <div className="absolute inset-0" style={fade(view === 2)}>
                  <DivisionGroups groups={GROUPS} divs={divs} open={view === 2 ? open : null} hot={hot} hotOption={hotOption} />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {view > 0 && (
                    <Btn kind="secondary" icon={arrowLeft}>
                      Poprzedni krok
                    </Btn>
                  )}
                  <p className="text-[14px] leading-[20px] text-[#737373]">
                    {view === 0 ? `Wybrano: ${picked.size} z ${APPLICANTS.length} wyników` : `Uzupełniono: ${view === 1 ? filledSchools : filledDivs} z ${PICKED.length}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Btn kind="outline">Anuluj</Btn>
                  {view === 2 ? (
                    <Btn kind="primary" hot={hot === 'next'} target="next" iconRight={checkWhite} disabled={filledDivs < PICKED.length}>
                      Zatwierdź przypisywanie
                    </Btn>
                  ) : (
                    <Btn kind="primary" hot={hot === 'next'} target="next" iconRight={arrowRight} disabled={view === 0 ? picked.size === 0 : filledSchools < PICKED.length}>
                      Następny krok
                    </Btn>
                  )}
                </div>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 top-[120px] flex items-center justify-center" style={fade(view === 3)}>
              <AllDone />
            </div>
          </div>

          {/* Summary */}
          <div className="absolute inset-0 flex items-center justify-center transition-[background-color] duration-300" style={{ background: modal ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0)' }}>
            <div style={{ opacity: modal ? 1 : 0, transform: modal ? 'none' : 'translateY(8px) scale(0.98)', transition: `opacity 250ms ease, transform 350ms ${ease}` }}>
              <Summary groups={GROUPS} hot={hot} />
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
