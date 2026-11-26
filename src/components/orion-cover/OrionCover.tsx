/* Orion card cover – the old spreadsheet hands its data over to the system.
   A row of uczniowie_2025.xlsx lifts out cell by cell and each value lands in its place in the real
   Orion student panel, which then fills in the rest. Loops only while on screen; static for reduced motion. */
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import '@fontsource-variable/geist'
import logo from '../orion-exam-demo/assets/6693e.svg'

const W = 1256
const H = 812
const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

type Pt = { x: number; y: number }

/* ---------- icons (lucide, as in the product) ---------- */
function Ico({ size = 16, color = '#737373', children }: { size?: number; color?: string; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="block shrink-0">
      {children}
    </svg>
  )
}
const I = {
  house: (
    <>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </>
  ),
  recruit: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6" />
      <path d="M22 11h-6" />
    </>
  ),
  grid: (
    <>
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </>
  ),
  book: (
    <>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </>
  ),
  file: (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </>
  ),
  list: (
    <>
      <path d="M3 12h.01" />
      <path d="M3 18h.01" />
      <path d="M3 6h.01" />
      <path d="M8 12h13" />
      <path d="M8 18h13" />
      <path d="M8 6h13" />
    </>
  ),
  cap: (
    <>
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </>
  ),
  activity: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
  user: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  msg: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  check: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  hist: (
    <>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l4 2" />
    </>
  ),
}

/* ---------- the spreadsheet ---------- */
const COLS = [26, 130, 46, 46, 70, 40]
const SHEET = [
  ['', 'A', 'B', 'C', 'D', 'E'],
  ['1', 'Nazwisko i imię', 'Klasa', 'Szk.', 'Status', 'KS'],
  ['2', 'Kowalski Jan', '3A', 'POL', 'aktywny', 'tak'],
  ['3', 'Łecki Kacper', '3A', 'POL', 'aktywny', 'tak'],
  ['4', 'Murawska Alicja', '3A', 'POL', 'aktyw.', 'tak'],
  ['5', 'Oleksy Marcin', '3A', 'POL', '', 'nie'],
  ['6', 'Rybicka Zuzanna', '3A', 'POL', 'aktywny', 'tak'],
  ['7', 'Tomasik Kacper', '3A', 'URS?', 'aktywny', 'tak'],
  ['8', '', '', '', '', ''],
]
// Row 2's cells that travel, in order, and where each one lands in Orion
const FLIGHTS = [
  { col: 1, label: 'Kowalski Jan' },
  { col: 2, label: '3A' },
  { col: 3, label: 'POL' },
  { col: 5, label: 'tak' },
]

function Sheet({ row, lifted, gone }: { row: boolean; lifted: number; gone: number }) {
  return (
    <div
      className="absolute left-[28px] top-[274px] overflow-hidden rounded-[10px] bg-white"
      style={{ transform: 'rotate(-3deg)', opacity: 0.62, boxShadow: '0 16px 40px rgba(40,40,60,0.10)' }}
    >
      <div className="flex items-center gap-2 bg-[#f4f4f5] px-3 py-2.5">
        <span className="flex size-[18px] items-center justify-center rounded-[4px] bg-[#71717a] text-[11px] font-bold text-white">X</span>
        <span className="text-[13px] font-medium text-[#52525b]">uczniowie_2025.xlsx</span>
      </div>
      {SHEET.map((cells, ri) => {
        const hot = ri === 2 && row
        return (
          <div key={ri} className="flex transition-colors duration-300" style={{ background: ri < 2 ? '#fafafa' : hot ? '#ede9fe' : 'transparent' }}>
            {cells.map((v, ci) => {
              const f = ri === 2 ? FLIGHTS.findIndex((x) => x.col === ci) : -1
              const head = ci === 0 || ri === 0
              return (
                <div
                  key={ci}
                  data-src={f >= 0 ? f : undefined}
                  className={`flex shrink-0 items-center border border-[#e4e4e7] px-[7px] ${head ? 'justify-center' : ''}`}
                  style={{
                    width: COLS[ci],
                    height: ri === 0 ? 22 : 30,
                    marginLeft: -1,
                    marginTop: -1,
                    outline: f >= 0 && f === lifted ? '2px solid #7c3aed' : 'none',
                    outlineOffset: -1,
                  }}
                >
                  <span
                    className="whitespace-nowrap transition-opacity duration-300"
                    style={{
                      fontSize: head ? 10 : 12,
                      fontWeight: ri === 1 ? 500 : 400,
                      color: head ? '#a1a1aa' : hot ? '#4c1d95' : '#3f3f46',
                      opacity: f >= 0 && f < gone ? 0.25 : 1,
                    }}
                  >
                    {v}
                  </span>
                </div>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}

/* ---------- the Orion window ---------- */
function NavItem({ icon, label, active }: { icon?: ReactNode; label: string; active?: boolean }) {
  return (
    <div
      className="flex items-center gap-2.5 rounded-[8px] py-2 text-[13px]"
      style={{ paddingLeft: icon ? 10 : 34, paddingRight: 10, background: active ? '#7c3aed' : 'transparent', color: active ? '#fff' : '#e0e7ff', fontWeight: active ? 500 : 400 }}
    >
      {icon && <Ico size={15} color="#c7d2fe">{icon}</Ico>}
      {label}
    </div>
  )
}

const Skel = ({ w, h = 12 }: { w: number; h?: number }) => <span className="block rounded-full bg-[#f0f0f2]" style={{ width: w, height: h }} />

// Swaps a grey placeholder for the real value, with a short violet glow as it lands
function Slot({ on, skel, children, id, glow = true }: { on: boolean; skel: ReactNode; children: ReactNode; id?: number; glow?: boolean }) {
  return (
    <div data-dst={id} className="relative grid">
      <div className="col-start-1 row-start-1 transition-opacity duration-300" style={{ opacity: on ? 0 : 1 }}>
        {skel}
      </div>
      <div
        className="col-start-1 row-start-1 rounded-[8px]"
        style={{
          opacity: on ? 1 : 0,
          transform: on ? 'none' : 'translateY(4px)',
          transition: `opacity 350ms ease, transform 500ms ${ease}`,
          animation: on && glow ? 'orion-cover-land 900ms ease-out' : undefined,
        }}
      >
        {children}
      </div>
    </div>
  )
}

function Record({ school, code, current, dates }: { school: string; code: string; current?: boolean; dates: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-[10px] border bg-white py-3 pl-3.5 pr-3" style={{ borderColor: current ? '#a3a3a3' : '#e5e5e5' }}>
      <span className="w-[92px] shrink-0 text-[13px] font-medium text-[#0a0a0a]">{school}</span>
      <span className="w-[64px] shrink-0 text-[11px] text-[#737373]">{code}</span>
      <span
        className="flex items-center gap-1 rounded-[6px] py-0.5 pl-1.5 pr-[7px] text-[11px] font-medium"
        style={{ background: current ? '#d1fae5' : '#f4f4f5', color: current ? '#047857' : '#334155' }}
      >
        <Ico size={11} color={current ? '#047857' : '#334155'}>
          {current ? I.check : I.hist}
        </Ico>
        {current ? 'Bieżący' : 'Historyczny'}
      </span>
      <span className="whitespace-nowrap text-[11px] text-[#737373]">{dates}</span>
      <span className="flex-1" />
      <span
        className="rounded-[8px] px-2.5 py-1.5 text-[12px] font-medium"
        style={current ? { background: '#fafafa', color: '#a3a3a3' } : { border: '1px solid #e5e5e5', color: '#0a0a0a' }}
      >
        {current ? 'Wyświetlany' : 'Wyświetl'}
      </span>
    </div>
  )
}

function OrionWindow({ got, rest, out }: { got: number; rest: boolean; out: boolean }) {
  const show = (on: boolean, i = 0) => ({
    opacity: on ? 1 : 0,
    transform: on ? 'none' : 'translateY(6px)',
    transition: `opacity 400ms ease ${i * 90}ms, transform 550ms ${ease} ${i * 90}ms`,
  })
  return (
    <div
      className="absolute left-[462px] top-[136px] flex h-[540px] w-[770px] overflow-hidden rounded-[16px] bg-white"
      style={{ boxShadow: '0 40px 90px rgba(46,16,115,0.35), 0 2px 8px rgba(0,0,0,0.08)' }}
    >
      <div className="flex w-[176px] shrink-0 flex-col gap-1 bg-[#1e1b4b] px-3 pb-5 pt-[22px]">
        <img src={logo} alt="" className="mb-[18px] ml-2 block h-[18.3px] w-[78px]" />
        <NavItem icon={I.house} label="Strona główna" />
        <NavItem icon={I.recruit} label="Rekrutacja" />
        <NavItem icon={I.grid} label="Zarządzanie" />
        <NavItem label="Szkoły" />
        <NavItem label="Uczniowie" active />
        <NavItem label="Kooperatywy" />
        <NavItem icon={I.book} label="Egzaminy" />
        <NavItem icon={I.file} label="Dokumenty" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-[18px] p-[26px] transition-opacity duration-500" style={{ opacity: out ? 0 : 1 }}>
        <div className="flex items-start gap-3.5">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-[10px] bg-[#ede9fe] text-[18px] font-semibold text-[#6d28d9]">
            <span style={show(got > 0)}>JK</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2.5">
              <Slot id={0} on={got > 0} skel={<div className="py-[7px]"><Skel w={260} h={16} /></div>}>
                <span className="whitespace-nowrap text-[24px] font-semibold leading-[30px] tracking-[-0.6px] text-[#0a0a0a]">Kowalski Jan Krzysztof</span>
              </Slot>
              <span className="rounded-full bg-[#d1fae5] px-2 py-0.5 text-[12px] font-medium text-[#047857]" style={show(rest)}>
                Aktywny
              </span>
            </div>
            <Slot id={1} on={got > 1} skel={<div className="py-1"><Skel w={180} h={10} /></div>}>
              <span className="whitespace-nowrap text-[13px] text-[#737373]">001 (POL) · SP Polaris · 3A</span>
            </Slot>
            <div className="flex items-center gap-1.5">
              <Slot id={3} on={got > 3} skel={<Skel w={34} h={20} />}>
                <span className="block rounded-[6px] border border-[#e5e5e5] px-2 py-0.5 text-[11px] font-medium text-[#0a0a0a]">KS</span>
              </Slot>
              {['ZE', 'WEE', 'DOST', 'KOOP'].map((c, i) => (
                <span key={c} className="rounded-[6px] border border-[#e5e5e5] px-2 py-0.5 text-[11px] font-medium text-[#0a0a0a]" style={show(rest, i + 1)}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-end gap-[18px] border-b border-[#e5e5e5]">
          {[
            [I.list, 'Dane'],
            [I.cap, 'Edukacja'],
            [I.file, 'Dokumenty'],
            [I.activity, 'Aktywność', true],
          ].map(([icon, label, act]) => (
            <div
              key={label as string}
              className="flex items-center gap-1.5 px-0.5 pb-2.5 text-[13px] font-medium"
              style={{ color: act ? '#6d28d9' : '#737373', borderBottom: act ? '2px solid #7c3aed' : '2px solid transparent', marginBottom: -1 }}
            >
              <Ico size={14} color={act ? '#6d28d9' : '#737373'}>
                {icon}
              </Ico>
              {label}
            </div>
          ))}
        </div>

        <div className="flex gap-1.5">
          {[
            [I.user, 'Profile ucznia', true],
            [I.list, 'Dokonane operacje'],
            [I.msg, 'Adnotacje'],
          ].map(([icon, label, act]) => (
            <div
              key={label as string}
              className="flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium"
              style={act ? { background: '#f5f3ff', border: '1px solid #c4b5fd', color: '#6d28d9' } : { border: '1px solid transparent', color: '#404040' }}
            >
              <Ico size={14} color={act ? '#6d28d9' : '#525252'}>
                {icon}
              </Ico>
              {label}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <Slot id={2} on={got > 2} skel={<div className="h-[50px] rounded-[10px] border border-dashed border-[#e5e5e5]" />}>
            <Record current school="SP Polaris" code="001 (POL)" dates="01.09.2026 – obecnie" />
          </Slot>
          <div style={show(rest, 2)}>
            <Record school="SP Ursa" code="076 (URS)" dates="15.09.2024 – 30.06.2026" />
          </div>
          <div style={show(rest, 3)}>
            <Record school="SP Andromeda" code="045 (AND)" dates="01.09.2023 – 14.09.2024" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function OrionCover() {
  const frameRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const flyRef = useRef<HTMLDivElement>(null)

  const [scale, setScale] = useState(0)
  const [row, setRow] = useState(false)
  const [lifted, setLifted] = useState(-1)
  const [got, setGot] = useState(0)
  const [rest, setRest] = useState(false)
  const [out, setOut] = useState(false)
  const [label, setLabel] = useState('')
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
      setGot(FLIGHTS.length)
      setRest(true)
      return
    }
    const frame = frameRef.current
    const stage = stageRef.current
    const fly = flyRef.current
    if (!frame || !stage || !fly) return

    let ctrl: AbortController | null = null

    const sleep = (ms: number, signal: AbortSignal) =>
      new Promise<void>((resolve, reject) => {
        const id = setTimeout(resolve, ms)
        signal.addEventListener('abort', () => {
          clearTimeout(id)
          reject(new DOMException('aborted', 'AbortError'))
        })
      })
    const nextFrame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(null))))

    // Centre of a live element, in stage coordinates
    const centre = (el: Element | null): Pt => {
      if (!el) return { x: 0, y: 0 }
      const r = el.getBoundingClientRect()
      const s = stage.getBoundingClientRect()
      const k = s.width / W
      return { x: (r.left + r.width / 2 - s.left) / k, y: (r.top + r.height / 2 - s.top) / k }
    }

    const reset = () => {
      setRow(false)
      setLifted(-1)
      setGot(0)
      setRest(false)
      setOut(false)
      fly.getAnimations().forEach((a) => a.cancel())
      fly.style.opacity = '0'
    }

    const flight = async (i: number, signal: AbortSignal) => {
      setLabel(FLIGHTS[i].label)
      setLifted(i)
      await nextFrame()
      const from = centre(stage.querySelector(`[data-src="${i}"]`))
      const to = centre(stage.querySelector(`[data-dst="${i}"]`))
      const w = fly.offsetWidth / 2
      const h = fly.offsetHeight / 2
      const mid = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 70 }
      const at = (p: Pt, extra: string) => `translate(${p.x - w}px, ${p.y - h}px) ${extra}`
      const anim = fly.animate(
        [
          { transform: at(from, 'rotate(-3deg) scale(1)'), opacity: 0 },
          { transform: at({ x: from.x + 6, y: from.y - 14 }, 'rotate(-5deg) scale(1.06)'), opacity: 1, offset: 0.18 },
          { transform: at(mid, 'rotate(2deg) scale(1.08)'), opacity: 1, offset: 0.55 },
          { transform: at(to, 'rotate(0deg) scale(0.96)'), opacity: 1, offset: 0.9 },
          { transform: at(to, 'rotate(0deg) scale(0.9)'), opacity: 0 },
        ],
        { duration: 1150, easing: 'cubic-bezier(0.45, 0, 0.2, 1)', fill: 'forwards' },
      )
      signal.addEventListener('abort', () => anim.cancel())
      await sleep(1000, signal)
      setGot(i + 1)
      setLifted(-1)
      await sleep(250, signal)
    }

    const run = async (signal: AbortSignal) => {
      for (;;) {
        reset()
        await sleep(900, signal)
        setRow(true)
        await sleep(500, signal)
        for (let i = 0; i < FLIGHTS.length; i++) await flight(i, signal)
        setRest(true)
        await sleep(3200, signal)
        setOut(true)
        setRow(false)
        await sleep(650, signal)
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
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0.35 })
    io.observe(frame)
    return () => {
      io.disconnect()
      stop()
    }
  }, [reduced])

  return (
    <div ref={frameRef} className="relative size-full overflow-hidden" aria-hidden>
      <div
        ref={stageRef}
        className="orion-demo pointer-events-none absolute left-0 top-0 origin-top-left select-none"
        style={{
          width: W,
          height: H,
          transform: `scale(${scale})`,
          visibility: scale ? 'visible' : 'hidden',
          background: [
            'radial-gradient(520px 520px at 1000px 40px, rgba(124,58,237,0.55), transparent 70%)',
            'radial-gradient(560px 560px at 1200px 760px, rgba(139,92,246,0.6), transparent 70%)',
            'radial-gradient(420px 420px at 820px 440px, rgba(196,181,253,0.55), transparent 70%)',
            'radial-gradient(460px 460px at 80px 700px, rgba(212,212,216,0.55), transparent 70%)',
            'linear-gradient(90deg, #eef0f2 0%, #e6e1fa 38%, #a78bfa 100%)',
          ].join(', '),
        }}
      >
        <Sheet row={row} lifted={lifted} gone={got} />
        <OrionWindow got={got} rest={rest} out={out} />
        <div
          ref={flyRef}
          className="absolute left-0 top-0 z-20 whitespace-nowrap rounded-[6px] border border-[#c4b5fd] bg-white px-2.5 py-[7px] text-[13px] text-[#3f3f46]"
          style={{ opacity: 0, boxShadow: '0 10px 24px rgba(46,16,115,0.18)' }}
        >
          {label}
        </div>
      </div>
    </div>
  )
}
