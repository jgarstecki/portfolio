/* Orion card cover – one system, several roles, the same data.
   A parent sends Hanna's declaration, the exam manager's totals take her 13 exams, and the secretariat's
   student record confirms it. Three real Orion fragments linked like the stars of the constellation.
   Loops only while on screen; static for reduced motion. */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import '@fontsource-variable/geist'

const W = 1256
const H = 812
const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

type Pt = { x: number; y: number }

// Hanna's 13 exams by month, and the autumn session totals they land in (as in the manager demo)
const MONTHS = ['Paź', 'Lis', 'Gru', 'Sty', 'Lut', 'Mar']
const HANNA = [2, 3, 3, 2, 2, 1]
const END = [306, 276, 229, 214, 198, 165]
const BEFORE = END.map((v, i) => v - HANNA[i])
const TOTAL_END = END.reduce((a, b) => a + b, 0)
const TOTAL_BEFORE = TOTAL_END - 13

// Lines between the fragments, in stage pixels
const L1 = 'M 542 300 C 616 300 612 262 690 262'
const L2 = 'M 952 392 C 952 520 968 613 880 613'
const L3 = 'M 300 356 C 300 430 380 450 420 500'

function Ico({ size = 14, color = '#fff', children }: { size?: number; color?: string; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className="block shrink-0">
      {children}
    </svg>
  )
}
const I = {
  parent: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </>
  ),
  school: (
    <>
      <path d="M14 22v-4a2 2 0 1 0-4 0v4" />
      <path d="m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10" />
      <path d="M18 5v17" />
      <path d="m4 6 8-4 8 4" />
      <path d="M6 5v17" />
      <circle cx="12" cy="9" r="2" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
}

function Role({ x, y, icon, label }: { x: number; y: number; icon: ReactNode; label: string }) {
  return (
    <div className="absolute flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-[13px] font-medium text-white/85 backdrop-blur-sm" style={{ left: x, top: y }}>
      <Ico size={14} color="rgba(255,255,255,0.85)">{icon}</Ico>
      {label}
    </div>
  )
}

const card = 'absolute flex flex-col rounded-[18px] bg-white p-6'
const cardShadow: CSSProperties = { boxShadow: '0 30px 70px rgba(10,5,40,0.45), 0 2px 6px rgba(0,0,0,0.12)' }

/* ---------- parent: the declaration ---------- */
function Declaration({ n, btn }: { n: number; btn: 'off' | 'on' | 'sent' }) {
  return (
    <div className={`${card} left-[72px] top-[118px] h-[238px] w-[470px] gap-4`} style={cardShadow}>
      <div className="flex flex-col gap-1">
        <span className="text-[13px] text-[#737373]">Deklaracja terminów egzaminów</span>
        <span className="text-[20px] font-semibold tracking-[-0.3px] text-[#0a0a0a]">Hanna Kowalska · Klasa 8</span>
      </div>
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-medium text-[#3f3f46]">Zadeklarowane egzaminy</span>
          <span className="font-semibold text-[#6d28d9]">{n} / 13</span>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 13 }, (_, i) => (
            <span key={i} className="h-2 flex-1 rounded-[3px] transition-colors duration-500" style={{ background: i < n ? '#7c3aed' : '#e4e4e7' }} />
          ))}
        </div>
      </div>
      <div className="mt-auto flex justify-end">
        <span
          data-node="send"
          className="flex items-center gap-1.5 rounded-[10px] px-4 py-2.5 text-[14px] font-medium transition-colors duration-300"
          style={
            btn === 'sent'
              ? { background: '#d1fae5', color: '#047857' }
              : { background: btn === 'on' ? '#7c3aed' : '#c4b5fd', color: '#fff' }
          }
        >
          {btn === 'sent' && <Ico color="#047857">{I.check}</Ico>}
          {btn === 'sent' ? 'Deklaracja wysłana' : 'Wyślij deklarację'}
        </span>
      </div>
    </div>
  )
}

/* ---------- exam manager: the session totals ---------- */
function Totals({ total, got }: { total: number; got: boolean }) {
  const max = Math.max(...END)
  return (
    <div className={`${card} left-[690px] top-[92px] h-[300px] w-[500px] gap-4`} style={cardShadow}>
      <div className="flex items-center justify-between">
        <span className="text-[13px] text-[#737373]">Deklaracje · sesja jesienna</span>
        <span className="rounded-full bg-[#f5f3ff] px-2 py-0.5 text-[12px] font-medium text-[#6d28d9]">2026/27</span>
      </div>
      <div className="flex items-end gap-3">
        <span className="text-[40px] font-semibold leading-none tracking-[-1px] text-[#0a0a0a] tabular-nums">{total}</span>
        <span className="pb-1 text-[15px] text-[#a3a3a3]">z 1430 egzaminów</span>
        <span
          className="mb-1 rounded-full bg-[#7c3aed] px-2 py-0.5 text-[12px] font-semibold text-white"
          style={{ opacity: got ? 1 : 0, transform: got ? 'none' : 'translateY(4px)', transition: `opacity 300ms ease, transform 450ms ${ease}` }}
        >
          +13
        </span>
      </div>
      <div className="mt-auto flex h-[132px] items-end gap-3">
        {MONTHS.map((m, i) => {
          const v = got ? END[i] : BEFORE[i]
          return (
            <div key={m} className="flex flex-1 flex-col items-center gap-1.5">
              <span className="relative text-[11px] tabular-nums text-[#737373]">
                {v}
                <span
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-[#7c3aed]"
                  style={{ opacity: got ? 1 : 0, transition: `opacity 300ms ease ${i * 70}ms` }}
                >
                  +{HANNA[i]}
                </span>
              </span>
              <span className="relative w-full overflow-hidden rounded-[6px] bg-[#ddd6fe]" style={{ height: (BEFORE[i] / max) * 92 }}>
                <span
                  className="absolute inset-x-0 top-0 bg-[#7c3aed]"
                  style={{ height: got ? 8 : 0, transition: `height 500ms ${ease} ${i * 70}ms` }}
                />
              </span>
              <span className="text-[11px] text-[#a3a3a3]">{m}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- secretariat: the student record ---------- */
function Record({ done }: { done: boolean }) {
  return (
    <div className={`${card} left-[300px] top-[500px] h-[226px] w-[580px] gap-4`} style={cardShadow}>
      <div className="flex items-center gap-3.5">
        <span className="flex size-12 items-center justify-center rounded-[10px] bg-[#ede9fe] text-[16px] font-semibold text-[#6d28d9]">HK</span>
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2.5">
            <span className="text-[20px] font-semibold tracking-[-0.3px] text-[#0a0a0a]">Kowalska Hanna</span>
            <span className="rounded-full bg-[#d1fae5] px-2 py-0.5 text-[12px] font-medium text-[#047857]">Aktywny</span>
          </div>
          <span className="text-[13px] text-[#737373]">Klasa 8 · SP Polaris (POL)</span>
        </div>
      </div>
      <div
        className="flex items-center gap-3 rounded-[12px] border border-[#e5e5e5] px-4 py-3"
        style={{ animation: done ? 'orion-cover-land 1000ms ease-out' : undefined }}
      >
        <div className="flex flex-1 flex-col gap-0.5">
          <span className="text-[14px] font-medium text-[#0a0a0a]">Egzaminy klasyfikacyjne</span>
          <span className="text-[12px] text-[#737373]">Sesja jesienna · {done ? '13 egzaminów' : 'czeka na rodzica'}</span>
        </div>
        <span
          className="flex items-center gap-1 rounded-[8px] px-2 py-1 text-[12px] font-medium transition-colors duration-300"
          style={done ? { background: '#d1fae5', color: '#047857' } : { background: '#fef3c7', color: '#b45309' }}
        >
          <Ico size={12} color={done ? '#047857' : '#b45309'}>
            {done ? I.check : I.clock}
          </Ico>
          {done ? 'Deklaracja złożona' : 'Brak deklaracji'}
        </span>
      </div>
      <span className="text-[12px] text-[#a3a3a3] transition-opacity duration-300" style={{ opacity: done ? 1 : 0 }}>
        Zmiana: Wiesław Kowalski (rodzic) · przed chwilą
      </span>
    </div>
  )
}

// A faint starfield, fixed so it never reshuffles
const STARS = Array.from({ length: 46 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1
  return { x: r(1) * W, y: r(2) * H, s: 1 + r(3) * 1.8, o: 0.15 + r(4) * 0.45 }
})

export default function OrionRolesCover() {
  const frameRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const pulseRef = useRef<HTMLDivElement>(null)

  const [scale, setScale] = useState(0)
  const [n, setN] = useState(12)
  const [btn, setBtn] = useState<'off' | 'on' | 'sent'>('off')
  const [total, setTotal] = useState(TOTAL_BEFORE)
  const [got, setGot] = useState(false)
  const [done, setDone] = useState(false)
  const [lit, setLit] = useState(0)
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
      setN(13)
      setBtn('sent')
      setTotal(TOTAL_END)
      setGot(true)
      setDone(true)
      return
    }
    const frame = frameRef.current
    const stage = stageRef.current
    const cursor = cursorRef.current
    const pulse = pulseRef.current
    if (!frame || !stage || !cursor || !pulse) return

    let ctrl: AbortController | null = null
    const HOME = { x: 380, y: 420 }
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
      const mid = { x: (from.x + to.x) / 2 + 30, y: (from.y + to.y) / 2 + 20 }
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
    const centre = (el: Element | null): Pt => {
      if (!el) return pos
      const r = el.getBoundingClientRect()
      const s = stage.getBoundingClientRect()
      const k = s.width / W
      return { x: (r.left + r.width / 2 - s.left) / k, y: (r.top + r.height / 2 - s.top) / k }
    }

    // A point of light travelling along one of the lines
    const travel = async (path: string, which: number, signal: AbortSignal) => {
      setLit(which)
      pulse.style.offsetPath = `path('${path}')`
      const anim = pulse.animate(
        [
          { offsetDistance: '0%', opacity: 0 },
          { offsetDistance: '12%', opacity: 1 },
          { offsetDistance: '88%', opacity: 1 },
          { offsetDistance: '100%', opacity: 0 },
        ],
        { duration: 950, easing: 'cubic-bezier(0.45, 0, 0.25, 1)', fill: 'forwards' },
      )
      signal.addEventListener('abort', () => anim.cancel())
      await sleep(950, signal)
      setLit(0)
    }

    const countUp = (signal: AbortSignal) =>
      new Promise<void>((resolve) => {
        const t0 = performance.now()
        const step = (t: number) => {
          if (signal.aborted) return resolve()
          const p = Math.min(1, (t - t0) / 900)
          setTotal(Math.round(TOTAL_BEFORE + 13 * (1 - Math.pow(1 - p, 3))))
          if (p < 1) requestAnimationFrame(step)
          else resolve()
        }
        requestAnimationFrame(step)
      })

    const reset = () => {
      setN(12)
      setBtn('off')
      setTotal(TOTAL_BEFORE)
      setGot(false)
      setDone(false)
      setLit(0)
      place(HOME)
      cursor.style.opacity = '1'
    }

    const run = async (signal: AbortSignal) => {
      for (;;) {
        reset()
        await sleep(900, signal)
        // the parent fills the last month, the send button wakes up
        setN(13)
        await sleep(350, signal)
        setBtn('on')
        await moveTo(centre(stage.querySelector('[data-node="send"]')), 800, signal)
        await sleep(200, signal)
        ;(cursor.firstElementChild as SVGElement).animate([{ transform: 'scale(1)' }, { transform: 'scale(0.84)' }, { transform: 'scale(1)' }], { duration: 220 })
        await sleep(160, signal)
        setBtn('sent')
        await sleep(250, signal)
        // into the exam manager's totals
        await travel(L1, 1, signal)
        setGot(true)
        await countUp(signal)
        await sleep(350, signal)
        // and onto the student's record at the school
        await travel(L2, 2, signal)
        setDone(true)
        await sleep(3400, signal)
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

  const line = (d: string, on: boolean, faint = false) => (
    <>
      <path d={d} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={faint ? 1.2 : 1.5} strokeDasharray={faint ? '3 6' : undefined} />
      {!faint && <path d={d} fill="none" stroke="#c4b5fd" strokeWidth={2.5} strokeLinecap="round" style={{ opacity: on ? 1 : 0, transition: 'opacity 300ms ease', filter: 'drop-shadow(0 0 6px rgba(196,181,253,0.9))' }} />}
    </>
  )
  const nodes: Pt[] = [
    { x: 542, y: 300 },
    { x: 690, y: 262 },
    { x: 952, y: 392 },
    { x: 880, y: 613 },
    { x: 300, y: 356 },
    { x: 420, y: 500 },
  ]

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
            'radial-gradient(620px 520px at 1080px 120px, rgba(139,92,246,0.55), transparent 70%)',
            'radial-gradient(560px 480px at 180px 760px, rgba(91,33,182,0.55), transparent 70%)',
            'radial-gradient(420px 360px at 640px 420px, rgba(167,139,250,0.25), transparent 70%)',
            'linear-gradient(135deg, #1e1b4b 0%, #2e1065 50%, #4c1d95 100%)',
          ].join(', '),
        }}
      >
        <svg width={W} height={H} className="absolute inset-0">
          {STARS.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.s / 2} fill="#fff" opacity={s.o} />
          ))}
          {line(L3, false, true)}
          {line(L1, lit === 1)}
          {line(L2, lit === 2)}
          {nodes.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={4} fill="#ede9fe" style={{ filter: 'drop-shadow(0 0 6px rgba(237,233,254,0.9))' }} />
          ))}
        </svg>

        <Role x={72} y={80} icon={I.parent} label="Rodzic" />
        <Role x={690} y={54} icon={I.chart} label="Kierownik egzaminów" />
        <Role x={300} y={462} icon={I.school} label="Sekretariat" />

        <Declaration n={n} btn={btn} />
        <Totals total={total} got={got} />
        <Record done={done} />

        <div
          ref={pulseRef}
          className="absolute left-0 top-0 z-20 size-3.5 rounded-full bg-white"
          style={{ opacity: 0, offsetRotate: '0deg', boxShadow: '0 0 0 4px rgba(196,181,253,0.45), 0 0 18px 6px rgba(167,139,250,0.9)' } as CSSProperties}
        />
        <div ref={cursorRef} className="absolute left-0 top-0 z-30" style={{ display: reduced ? 'none' : 'block' }}>
          <svg width="26" height="30" viewBox="0 0 26 30" fill="none" className="block drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]" style={{ transformOrigin: '2px 2px' }}>
            <path d="M2 2v21.5l6-5.6 4.1 9.3 4-1.8-4-9.1 8.4-.4L2 2Z" fill="#0a0a0a" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  )
}
