import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DemoPlay } from '../orion-identity/demoPlay'
import '@fontsource-variable/geist'
import ListScreen from './ListScreen'
import { DaneCards, DaneSegment, PanelHeader } from './PanelParts'
import OpsLog, { polarisLog, ursaLog } from './OpsLog'
import ProfileCards from './ProfileCards'
import iconDaneOff from './assets/01068.svg'
import iconDaneOn from './assets/9922e.svg'
import iconEdukacja from './assets/3b041.svg'
import iconSpe from './assets/0fd2b.svg'
import iconDokumenty from './assets/22722.svg'
import iconAktOff from './assets/ac0e3.svg'
import iconAktOn from './assets/5afe9.svg'
import iconProfileOff from './assets/f0ec7.svg'
import iconProfileOn from './assets/4b594.svg'
import iconOpsOff from './assets/f19a7.svg'
import iconOpsOn from './assets/177ed.svg'
import iconNotes from './assets/953b8.svg'

// The UI is laid out at its Figma size and scaled to fit, so every coordinate below is in design pixels
const W = 1440
const H = 900
const PANEL_X = 748
// Fallback row geometry until the rendered table is measured
const ROW_Y = 546
const ROW_H = 38
const STUDENTS = ['Kowalski Jan', 'Łecki Kacper', 'Murawska Alicja', 'Nowosielska Zuzanna', 'Oleksy Marcin', 'Rybicka Zuzanna']

type Tab = 'dane' | 'akt'
type Seg = 'profile' | 'ops'
type Pt = { x: number; y: number }

const STEPS = ['Browse the class', 'Open a student', 'Placement history', 'Past profile', 'Operations log']

// The past profile the walkthrough opens, as printed on its history card
const PAST = '076 (URS)'
const CURRENT = '001 (POL)'

const tabs = [
  { id: 'dane', label: 'Dane', off: iconDaneOff, on: iconDaneOn },
  { id: 'edu', label: 'Edukacja', off: iconEdukacja },
  { id: 'spe', label: 'SPE System', off: iconSpe },
  { id: 'dok', label: 'Dokumenty', off: iconDokumenty },
  { id: 'akt', label: 'Aktywność', off: iconAktOff, on: iconAktOn },
] as const

const segs = [
  { id: 'profile', label: 'Profile ucznia', off: iconProfileOff, on: iconProfileOn },
  { id: 'ops', label: 'Dokonane operacje', off: iconOpsOff, on: iconOpsOn },
  { id: 'notes', label: 'Adnotacje', off: iconNotes },
] as const

const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

function Icon({ off, on, active }: { off: string; on?: string; active: boolean }) {
  return (
    <span className="relative size-5 shrink-0">
      <img alt="" src={off} className="absolute inset-0 size-full transition-opacity duration-300" style={{ opacity: on && active ? 0 : 1 }} />
      {on && (
        <img alt="" src={on} className="absolute inset-0 size-full transition-opacity duration-300" style={{ opacity: active ? 1 : 0 }} />
      )}
    </span>
  )
}

export default function OrionLiveDemo() {
  const play = useContext(DemoPlay)
  const frameRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const tabBarRef = useRef<HTMLDivElement>(null)
  const segBarRef = useRef<HTMLDivElement>(null)

  const [scale, setScale] = useState(0)
  const [row, setRow] = useState<number | null>(null)
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<Tab>('dane')
  const [seg, setSeg] = useState<Seg>('profile')
  const [past, setPast] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const [step, setStep] = useState(0)
  const [ripple, setRipple] = useState<(Pt & { key: number }) | null>(null)
  const [underline, setUnderline] = useState({ left: 0, width: 0 })
  const [pill, setPill] = useState({ left: 0, width: 0 })
  const [reduced, setReduced] = useState(false)
  // Row boxes measured from the rendered table, in stage pixels
  const [rows, setRows] = useState<{ top: number; height: number }[]>([])
  const [table, setTable] = useState({ left: 309, width: 1094 })
  const rowsRef = useRef(rows)
  rowsRef.current = rows

  // Fit the 1440×900 stage into the column
  useLayoutEffect(() => {
    const el = frameRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Underline and pill follow the real tab positions
  useLayoutEffect(() => {
    const t = tabBarRef.current?.querySelector<HTMLElement>(`[data-tab="${tab}"]`)
    if (t) setUnderline({ left: t.offsetLeft, width: t.offsetWidth })
    const s = segBarRef.current?.querySelector<HTMLElement>(`[data-seg="${seg}"]`)
    if (s) setPill({ left: s.offsetLeft, width: s.offsetWidth })
  }, [tab, seg, scale])

  // Measure the real student rows once the font has settled, so the hover sits exactly on them
  useEffect(() => {
    const stage = stageRef.current
    if (!stage || !scale) return
    let cancelled = false
    document.fonts.ready.then(() => {
      if (cancelled) return
      const s = stage.getBoundingClientRect()
      const k = s.width / W
      const cells = STUDENTS.map(
        (name) => [...stage.querySelectorAll('p')].find((p) => p.textContent?.trim() === name)?.parentElement,
      )
      if (cells.some((c) => !c)) return
      setRows(
        cells.map((c) => {
          const r = c!.getBoundingClientRect()
          return { top: (r.top - s.top) / k, height: r.height / k }
        }),
      )
      const block = cells[0]!.parentElement?.parentElement?.getBoundingClientRect()
      if (block) setTable({ left: (block.left - s.left) / k + 1, width: block.width / k - 2 })
    })
    return () => {
      cancelled = true
    }
  }, [scale])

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
      setOpen(true)
      setTab('akt')
      setSeg('ops')
      setPast(true)
      setRow(0)
      setStep(4)
      return
    }
    const frame = frameRef.current
    const cursor = cursorRef.current
    const stage = stageRef.current
    if (!frame || !cursor || !stage) return

    let ctrl: AbortController | null = null
    let pos: Pt = { x: 1180, y: 860 }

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

    // A slightly curved path reads as a hand, not a tween
    const moveTo = async (to: Pt, ms: number, signal: AbortSignal) => {
      const from = pos
      const dx = to.x - from.x
      const dy = to.y - from.y
      const bend = Math.min(60, Math.hypot(dx, dy) * 0.12)
      const mid = { x: from.x + dx / 2 - (dy / (Math.hypot(dx, dy) || 1)) * bend, y: from.y + dy / 2 + (dx / (Math.hypot(dx, dy) || 1)) * bend }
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

    // Press on the arrow itself, scaled from its tip, so the pointer never shifts off its target
    const arrow = cursor.firstElementChild as SVGElement
    const click = async (signal: AbortSignal) => {
      arrow.animate([{ transform: 'scale(1)' }, { transform: 'scale(0.84)' }, { transform: 'scale(1)' }], {
        duration: 220,
        easing: 'ease-out',
      })
      setRipple({ ...pos, key: Date.now() })
      await sleep(160, signal)
    }

    // Row hover follows the pointer while it is over the table; the frame loop only runs during that phase
    let followRows = false
    let lastRow: number | null = null
    let raf = 0
    const track = () => {
      if (!followRows) {
        raf = 0
        return
      }
      const m = new DOMMatrixReadOnly(getComputedStyle(cursor).transform)
      const x = m.m41 + 3
      const y = m.m42 + 3
      const geo = rowsRef.current
      let hit: number | null = null
      if (x > 309 && x < 1403) geo.forEach((r, i) => (y >= r.top && y < r.top + r.height ? (hit = i) : null))
      if (hit !== lastRow) {
        lastRow = hit
        setRow(hit)
      }
      raf = requestAnimationFrame(track)
    }
    const follow = (on: boolean) => {
      followRows = on
      if (on && !raf) raf = requestAnimationFrame(track)
    }

    // Centre of a real element in stage coordinates
    const centerOf = (el: Element | null | undefined, nudge: Pt = { x: 0, y: 0 }): Pt => {
      if (!el) return pos
      const r = el.getBoundingClientRect()
      const s = stage.getBoundingClientRect()
      const k = s.width / W
      return { x: (r.left + r.width / 2 - s.left) / k + nudge.x, y: (r.top + r.height / 2 - s.top) / k + nudge.y }
    }
    const rowPt = (i: number, x = 404): Pt => {
      const r = rowsRef.current[i]
      return { x, y: r ? r.top + r.height / 2 : ROW_Y + ROW_H * i + ROW_H / 2 }
    }

    const reset = () => {
      setOpen(false)
      setTab('dane')
      setSeg('profile')
      setPast(false)
      setRow(null)
      setHover(null)
      setStep(0)
      lastRow = null
      follow(false)
      place({ x: 1180, y: 860 })
    }

    const run = async (signal: AbortSignal) => {
      for (;;) {
        reset()
        await sleep(700, signal)

        // 1 – one sweep up the class to the student
        setStep(0)
        follow(true)
        await moveTo(rowPt(4, 640), 950, signal)
        await sleep(300, signal)
        await moveTo(rowPt(0, 430), 900, signal)
        await sleep(400, signal)

        // 2 – open the student
        follow(false)
        setRow(0)
        await click(signal)
        setStep(1)
        setOpen(true)
        await moveTo({ x: 1110, y: 470 }, 1100, signal)
        await sleep(1300, signal)

        // 3 – Aktywność → placement history
        const aktTab = tabBarRef.current?.querySelector('[data-tab="akt"]')
        await moveTo(centerOf(aktTab, { x: 8, y: 2 }), 1000, signal)
        setHover('tab-akt')
        await sleep(380, signal)
        await click(signal)
        setHover(null)
        setTab('akt')
        setStep(2)
        await sleep(500, signal)
        await moveTo({ x: 1250, y: 610 }, 900, signal)
        await sleep(1700, signal)

        // 4 – open the previous school's profile
        const view = stage.querySelector(`[data-view="${PAST}"]`)
        await moveTo(centerOf(view, { x: 6, y: 4 }), 900, signal)
        setHover(`view-${PAST}`)
        await sleep(380, signal)
        await click(signal)
        setHover(null)
        setPast(true)
        setStep(3)
        await sleep(500, signal)
        await moveTo({ x: 1240, y: 700 }, 900, signal)
        await sleep(2600, signal)

        // 5 – that profile's operations log
        const opsSeg = segBarRef.current?.querySelector('[data-seg="ops"]')
        await moveTo(centerOf(opsSeg, { x: 10, y: 3 }), 950, signal)
        setHover('seg-ops')
        await sleep(380, signal)
        await click(signal)
        setHover(null)
        setSeg('ops')
        setStep(4)
        await sleep(400, signal)
        await moveTo({ x: 1290, y: 866 }, 1000, signal)
        await sleep(3800, signal)

        // close and start over
        const close = stage.querySelector('[data-name="Icon / x"]')?.parentElement
        await moveTo(centerOf(close), 1000, signal)
        setHover('close')
        await sleep(400, signal)
        await click(signal)
        setHover(null)
        setOpen(false)
        setRow(null)
        setStep(0)
        await moveTo({ x: 1180, y: 860 }, 1200, signal)
        await sleep(800, signal)
      }
    }

    const start = () => {
      if (ctrl) return
      ctrl = new AbortController()
      run(ctrl.signal).catch(() => {})
    }
    const stop = () => {
      follow(false)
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
      cancelAnimationFrame(raf)
    }
  }, [reduced, play])

  return (
    <div className="flex w-full flex-col gap-3">
      <div
        ref={frameRef}
        className="relative w-full overflow-hidden rounded-corner bg-[#fafafa] shadow-[0px_1px_18px_0px_rgba(0,0,0,0.09)]"
        style={{ aspectRatio: `${W} / ${H}` }}
        role="img"
        aria-label="Orion admin walkthrough: browsing a class list, opening a student, their placement history, a past school profile, and the log of every change made in it by people and by the system."
      >
        <div
          ref={stageRef}
          className="orion-demo pointer-events-none absolute left-0 top-0 origin-top-left select-none"
          style={{ width: W, height: H, transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden' }}
          aria-hidden
        >
          <ListScreen />

          {/* Row hover / selection */}
          <div
            className="absolute bg-[#f4f4f5] mix-blend-multiply transition-opacity duration-150 ease-out"
            style={{
              left: table.left,
              width: table.width,
              top: rows[row ?? 0]?.top ?? ROW_Y + ROW_H * (row ?? 0),
              height: rows[row ?? 0]?.height ?? ROW_H,
              opacity: row === null ? 0 : 1,
            }}
          />

          {/* Student panel */}
          <div
            className="absolute top-0 flex h-[900px] w-[692px] flex-col gap-6 overflow-hidden border-l border-[#e5e5e5] px-5 pb-8"
            style={{
              left: PANEL_X,
              paddingTop: past ? 88 : 32,
              transform: open ? 'translateX(0)' : 'translateX(105%)',
              transition: `transform 700ms ${ease}, padding-top 500ms ${ease}`,
              backgroundImage: 'linear-gradient(180deg, #ede9fe 0%, rgba(255,255,255,0) 16.35%), linear-gradient(#fff, #fff)',
              filter: 'drop-shadow(0 25px 25px rgba(0,0,0,0.1))',
            }}
          >
            {/* Past-profile bar: which profile the panel is showing */}
            <div
              className="absolute inset-x-0 top-0 flex h-14 items-center justify-between gap-3 border-b border-[#f59e0b] bg-[#fbbf24] px-5"
              style={{ transform: past ? 'none' : 'translateY(-100%)', transition: `transform 500ms ${ease}` }}
            >
              <span className="flex items-center gap-3">
                <span className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#451a03" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                    <path d="M22 10v6" />
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                  </svg>
                  <span className="whitespace-nowrap text-[16px] font-semibold leading-[24px] text-[#451a03]">Profil historyczny</span>
                </span>
                <span className="flex h-8 items-center gap-2 rounded-[8px] border border-[#d97706] bg-white px-3 text-[12px] leading-[16px] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                  <span className="whitespace-nowrap text-[#0a0a0a]">SP Ursa {PAST}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#737373" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </span>
              <span className="flex h-8 items-center rounded-[8px] bg-[#f5f5f5] px-3 py-[6px] text-[14px] font-medium leading-[20px] text-[#171717]">
                Pokaż najnowszy
              </span>
            </div>

            <PanelHeader past={past} />
            <div
              className="absolute right-5 size-8 rounded-[8px] bg-[#f5f5f5] mix-blend-multiply transition-opacity duration-200"
              style={{ top: past ? 88 : 32, opacity: hover === 'close' ? 1 : 0 }}
            />

            <div className="flex w-full min-h-0 flex-1 flex-col gap-4">
              {/* Tabs */}
              <div ref={tabBarRef} className="relative flex w-[652px] items-end border-b border-[#e5e5e5]">
                {tabs.map((t) => {
                  const active = t.id === tab
                  const hot = hover === `tab-${t.id}`
                  return (
                    <div key={t.id} data-tab={t.id} className="flex flex-col pb-1">
                      <div className="flex min-h-8 items-center justify-center gap-2 rounded-[10px] px-[10px] py-[5.5px]">
                        <Icon off={t.off} on={'on' in t ? t.on : undefined} active={active} />
                        <span
                          className="whitespace-nowrap text-[14px] font-medium leading-[20px] transition-colors duration-300"
                          style={{ color: active ? '#6d28d9' : hot ? '#0a0a0a' : '#737373' }}
                        >
                          {t.label}
                        </span>
                      </div>
                    </div>
                  )
                })}
                <span
                  className="absolute bottom-[-1px] h-[2px] rounded-full bg-[#7c3aed]"
                  style={{ left: underline.left, width: underline.width, transition: `left 450ms ${ease}, width 450ms ${ease}` }}
                />
              </div>

              <div className="relative w-full flex-1">
                {/* Dane */}
                <div
                  className="absolute inset-0 flex flex-col gap-4 transition-[opacity,transform] duration-500"
                  style={{ opacity: tab === 'dane' ? 1 : 0, transform: tab === 'dane' ? 'none' : 'translateY(6px)' }}
                >
                  <DaneSegment />
                  <DaneCards />
                </div>

                {/* Aktywność */}
                <div
                  className="absolute inset-0 flex flex-col gap-4 transition-[opacity,transform] duration-500"
                  style={{ opacity: tab === 'akt' ? 1 : 0, transform: tab === 'akt' ? 'none' : 'translateY(6px)' }}
                >
                  <div className="flex w-full">
                    <div ref={segBarRef} className="relative flex h-10 items-center rounded-[12px] bg-[#f5f5f5] p-1">
                      <span
                        className="absolute top-1 h-8 rounded-[10px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.1)]"
                        style={{ left: pill.left, width: pill.width, transition: `left 450ms ${ease}, width 450ms ${ease}` }}
                      />
                      {segs.map((s) => {
                        const active = s.id === seg
                        const hot = hover === `seg-${s.id}`
                        return (
                          <div
                            key={s.id}
                            data-seg={s.id}
                            className="relative flex min-h-8 items-center justify-center gap-2 rounded-[10px] px-[10px] py-[5.5px] transition-colors duration-200"
                            style={{ background: hot && !active ? 'rgba(255,255,255,0.55)' : 'transparent' }}
                          >
                            <Icon off={s.off} on={'on' in s ? s.on : undefined} active={active} />
                            <span
                              className="whitespace-nowrap text-[14px] font-medium leading-[20px] transition-colors duration-300"
                              style={{ color: active ? '#6d28d9' : hot ? '#0a0a0a' : '#404040' }}
                            >
                              {s.label}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                  <div className="relative w-full flex-1">
                    <div
                      className="absolute inset-0 transition-[opacity,transform] duration-500"
                      style={{ opacity: seg === 'profile' ? 1 : 0, transform: seg === 'profile' ? 'none' : 'translateY(8px)' }}
                    >
                      <ProfileCards viewing={past ? PAST : CURRENT} hot={hover?.startsWith('view-') ? hover.slice(5) : null} />
                    </div>
                    <div
                      className={`orion-ops absolute inset-0 flex flex-col items-center gap-4 ${seg === 'ops' && tab === 'akt' ? 'is-on' : ''}`}
                    >
                      <OpsLog entries={past ? ursaLog : polarisLog} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Click ripple */}
          {ripple && (
            <span
              key={ripple.key}
              className="orion-ripple absolute size-10 rounded-full border-2 border-[#7c3aed]"
              style={{ left: ripple.x - 20, top: ripple.y - 20 }}
            />
          )}

          {/* Cursor */}
          <div
            ref={cursorRef}
            className="absolute left-0 top-0 z-10"
            style={{ transform: 'translate(1180px, 860px)', display: reduced ? 'none' : 'block' }}
          >
            <svg
              width="26"
              height="30"
              viewBox="0 0 26 30"
              fill="none"
              className="block drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)]"
              style={{ transformOrigin: '2px 2px' }}
            >
              <path d="M2 2v21.5l6-5.6 4.1 9.3 4-1.8-4-9.1 8.4-.4L2 2Z" fill="#0a0a0a" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* Where we are in the walkthrough */}
      <ol className="flex flex-wrap gap-x-5 gap-y-1 text-sm" aria-hidden>
        {STEPS.map((label, i) => (
          <li key={label} className="flex items-center gap-2 transition-colors duration-300" style={{ color: i === step ? '#1a1a1a' : '#838383' }}>
            <span
              className="h-[2px] rounded-full transition-all duration-500"
              style={{ width: i === step ? 20 : 8, background: i === step ? '#7c3aed' : '#cfcfcf' }}
            />
            {label}
          </li>
        ))}
      </ol>
    </div>
  )
}
