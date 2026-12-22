/* Orion exam manager – the exam year dashboard (ORION – Sekretariat 40004222:238685 and 40004222:238686).
   Hand-built in the Orion polish; numbers add up across the chart, the KPIs and the demand table. */
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { I, Ico } from '../orion-assign-demo/AssignScreens'

export const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

export const X = {
  calendar: (
    <>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </>
  ),
  timer: (
    <>
      <path d="M10 2h4" />
      <path d="M12 14l3-3" />
      <circle cx="12" cy="14" r="8" />
    </>
  ),
  fileCheck: (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="m9 15 2 2 4-4" />
    </>
  ),
  bookCheck: (
    <>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <path d="m9 9.5 2 2 4-4" />
    </>
  ),
  cap: (
    <>
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path d="M7 16V9" />
      <path d="M12 16V5" />
      <path d="M17 16v-4" />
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
  filePlus: (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M9 15h6" />
      <path d="M12 18v-6" />
    </>
  ),
  calPlus: (
    <>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <path d="M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" />
      <path d="M3 10h18" />
      <path d="M16 19h6" />
      <path d="M19 16v6" />
    </>
  ),
  pencil: <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />,
  chevLeft: <path d="m15 18-6-6 6-6" />,
}

/* ---------- Count-up number ---------- */

export function Num({ value, ms = 700 }: { value: number; ms?: number }) {
  const [shown, setShown] = useState(value)
  const from = useRef(value)
  useEffect(() => {
    const start = performance.now()
    const a = from.current
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / ms)
      const v = Math.round(a + (value - a) * (1 - Math.pow(1 - p, 3)))
      setShown(v)
      from.current = v
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, ms])
  return <>{shown.toLocaleString('pl-PL')}</>
}

/* ---------- Data ---------- */

export const STUDENTS = 400
export const TARGET = 1430
export const MONTHS = ['Październik', 'Listopad', 'Grudzień', 'Styczeń', 'Luty', 'Marzec']
export const MONTHS_START = [292, 265, 221, 205, 191, 161] // 1 335 exams
export const MONTHS_END = [306, 276, 229, 214, 198, 165] // 1 388 exams – autumn alone is 811

// Families who haven't declared yet; four of them (with 13, 14, 13 and 13 exams) declare during the loop
export const MISSING = [
  'Adamczyk Oliwia',
  'Bąk Julian',
  'Czarnecka Lena',
  'Dudek Wiktor',
  'Górska Maja',
  'Jabłoński Kacper',
  'Kowalska Hanna',
  'Krawczyk Igor',
  'Lis Natalia',
  'Majewski Tymon',
  'Nowicka Ewa',
  'Ostrowski Bruno',
  'Pietrzak Amelia',
  'Sadowski Leon',
  'Wróbel Zuzanna',
]
export const ARRIVING: { name: string; exams: number }[] = [
  { name: 'Kowalska Hanna', exams: 13 },
  { name: 'Dudek Wiktor', exams: 14 },
  { name: 'Lis Natalia', exams: 13 },
  { name: 'Ostrowski Bruno', exams: 13 },
]
const COOP = new Set(['Bąk Julian', 'Majewski Tymon'])

// Autumn demand per subject (October, November, December) – sums to 811, the KPI
type Row = { subject: string; demand: [number, number, number]; covered: number }
export const DEMAND: Row[] = [
  { subject: 'Ed. wczesnoszkolna', demand: [64, 41, 35], covered: 140 },
  { subject: 'Język Polski', demand: [46, 38, 31], covered: 0 },
  { subject: 'Język Angielski', demand: [52, 40, 33], covered: 90 },
  { subject: 'Język Niemiecki', demand: [18, 14, 12], covered: 44 },
  { subject: 'Matematyka', demand: [41, 37, 30], covered: 69 },
  { subject: 'Historia', demand: [22, 25, 19], covered: 30 },
  { subject: 'Geografia', demand: [17, 21, 16], covered: 54 },
  { subject: 'Biologia', demand: [19, 24, 18], covered: 23 },
  { subject: 'Fizyka', demand: [15, 20, 17], covered: 30 },
  { subject: 'Chemia', demand: [12, 16, 18], covered: 12 },
]
export const POLISH_EXAMINERS = ['Piotrowicz Anna', 'Wiśniewska Zuzanna', 'Koronowicz Monika']
export type Avail = Record<string, [number, number, number] | undefined>

/* ---------- Shell ---------- */

export function Header() {
  return (
    <div className="flex items-center justify-between">
      <p className="text-[30px] font-semibold leading-[36px] tracking-[-1px] text-[#0a0a0a]">Rok egzaminacyjny 2026/27</p>
      <div className="flex min-h-8 items-center rounded-[8px] border border-[#d4d4d4] bg-white px-3 py-[6px] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <p className="text-[14px] font-medium leading-[20px] text-[#0a0a0a]">Edytuj szczegóły</p>
      </div>
    </div>
  )
}

export function LineTabs({ active, hot }: { active: number; hot: string | null }) {
  const ref = useRef<HTMLDivElement>(null)
  const [bar, setBar] = useState({ left: 0, width: 0 })
  useLayoutEffect(() => {
    const t = ref.current?.querySelector<HTMLElement>(`[data-ltab="${active}"]`)
    if (t) setBar({ left: t.offsetLeft, width: t.offsetWidth })
  }, [active])
  return (
    <div ref={ref} className="relative flex border-b border-[#e5e5e5]">
      {['Deklaracja miesięcy', 'Sesja jesienna', 'Sesja wiosenna'].map((t, i) => (
        <div key={t} data-ltab={i} data-target={`tab-${i}`} className="px-3 pb-3 pt-1">
          <p
            className="whitespace-nowrap text-[15px] font-medium leading-[20px] transition-colors duration-300"
            style={{ color: i === active ? '#6d28d9' : hot === `tab-${i}` ? '#0a0a0a' : '#737373' }}
          >
            {t}
          </p>
        </div>
      ))}
      <span className="absolute bottom-[-1px] h-[2px] rounded-full bg-[#7c3aed]" style={{ left: bar.left, width: bar.width, transition: `left 450ms ${ease}, width 450ms ${ease}` }} />
    </div>
  )
}

export function Kpi({ title, icon, value, unit, caption }: { title: string; icon: ReactNode; value: ReactNode; unit?: ReactNode; caption: string }) {
  return (
    <div className="flex flex-1 flex-col gap-2 rounded-[10px] border border-[#e5e5e5] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-medium leading-[20px] text-[#0a0a0a]">{title}</p>
        <span className="flex size-8 items-center justify-center rounded-[8px] bg-[#f5f3ff]">
          <Ico color="#7c3aed" width={1.8}>
            {icon}
          </Ico>
        </span>
      </div>
      <div className="flex items-baseline gap-1">
        <p className="text-[30px] font-semibold leading-[34px] tracking-[-0.5px] text-[#0a0a0a]">{value}</p>
        {unit && <p className="text-[15px] leading-[20px] text-[#737373]">{unit}</p>}
      </div>
      <p className="text-[12px] leading-[16px] text-[#737373]">{caption}</p>
    </div>
  )
}

/* ---------- 1 · Declarations ---------- */

// `missing` still holds a row that is on its way out; `flash` marks it as declared, `leaving` folds it away
export function DeclarationsView({ months, students, missing, count, flash, leaving }: { months: number[]; students: number; missing: string[]; count: number; flash: string | null; leaving: string | null }) {
  const total = months.reduce((a, b) => a + b, 0)
  const max = 360
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <div className="flex gap-4">
        <Kpi title="Ramy czasowe" icon={X.calendar} value="1–15.09" caption="Zakres dat wybranego etapu" />
        <Kpi title="Pozostało" icon={X.timer} value="3" unit="dni" caption="Do końca wybranego etapu" />
        <Kpi title="Uczniowie" icon={I.users} value={STUDENTS} caption="Podchodzący do egzaminów w szkole" />
        <Kpi title="Uczniowie z deklaracjami" icon={X.fileCheck} value={<Num value={students} />} unit={`/${STUDENTS}`} caption="Uczniów złożyło deklarację" />
      </div>
      <div className="flex min-h-0 flex-1 gap-4">
        <div className="flex min-w-0 flex-[1.55] flex-col gap-4 rounded-[10px] border border-[#e5e5e5] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-[18px] font-semibold leading-[27px] text-[#0a0a0a]">Deklaracje z przedmiotów</p>
            <div className="flex items-center rounded-[10px] bg-[#f5f5f5] p-[3px]">
              <span className="flex items-center gap-[6px] rounded-[8px] bg-white px-2 py-1 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
                <Ico size={14} color="#6d28d9">
                  {X.chart}
                </Ico>
                <span className="text-[13px] font-medium leading-[18px] text-[#6d28d9]">Wykres</span>
              </span>
              <span className="flex items-center gap-[6px] px-2 py-1">
                <Ico size={14} color="#404040">
                  {X.list}
                </Ico>
                <span className="text-[13px] font-medium leading-[18px] text-[#404040]">Lista</span>
              </span>
            </div>
          </div>
          <div className="flex items-end gap-8">
            <div className="flex items-baseline gap-2">
              <p className="text-[32px] font-semibold leading-[36px] tracking-[-0.5px] text-[#0a0a0a]">
                <Num value={total} />
              </p>
              <p className="text-[13px] leading-[18px] text-[#737373]">zadeklarowanych egzaminów</p>
            </div>
            <div className="flex items-baseline gap-2">
              <p className="text-[32px] font-semibold leading-[36px] tracking-[-0.5px] text-[#0a0a0a]">
                <Num value={Math.round((total / TARGET) * 100)} />%
              </p>
              <p className="text-[13px] leading-[18px] text-[#737373]">docelowej liczby</p>
            </div>
          </div>
          <div className="relative flex min-h-0 flex-1 items-end gap-5 border-b border-[#e5e5e5] px-2 pt-6">
            {[0.25, 0.5, 0.75, 1].map((g) => (
              <span key={g} className="absolute inset-x-0 border-t border-dashed border-[#f0f0f0]" style={{ bottom: `${g * 100}%` }} />
            ))}
            {months.map((v, i) => (
              <div key={MONTHS[i]} className="relative flex h-full flex-1 flex-col items-center justify-end gap-2">
                <p className="text-[13px] font-medium leading-[18px] text-[#404040]">
                  <Num value={v} />
                </p>
                <div
                  className="w-full max-w-[64px] rounded-t-[8px]"
                  style={{
                    height: `${(v / max) * 82}%`,
                    background: i < 3 ? 'linear-gradient(180deg, #8b5cf6 0%, #6d28d9 100%)' : 'linear-gradient(180deg, #c4b5fd 0%, #a78bfa 100%)',
                    transition: `height 700ms ${ease}`,
                  }}
                />
              </div>
            ))}
          </div>
          <div className="-mt-2 flex gap-5 px-2">
            {MONTHS.map((m) => (
              <p key={m} className="flex-1 text-center text-[12px] leading-[16px] text-[#737373]">
                {m}
              </p>
            ))}
          </div>
          <div className="flex items-center gap-4 text-[12px] leading-[16px] text-[#737373]">
            <span className="flex items-center gap-[6px]">
              <span className="size-2 rounded-[2px] bg-[#6d28d9]" />
              Sesja jesienna
            </span>
            <span className="flex items-center gap-[6px]">
              <span className="size-2 rounded-[2px] bg-[#a78bfa]" />
              Sesja wiosenna
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3 rounded-[10px] border border-[#e5e5e5] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-[18px] font-semibold leading-[27px] text-[#0a0a0a]">
              Bez deklaracji{' '}
              <span className="font-normal text-[#737373]">
                <Num value={count} />
              </span>
            </p>
            <span className="flex size-8 items-center justify-center rounded-[8px] border border-[#e5e5e5]">
              <Ico size={14} color="#404040">
                {I.search}
              </Ico>
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-[#e5e5e5] pb-2 text-[13px] leading-[18px] text-[#737373]">
            <p>Nazwisko i imię</p>
            <p>Akcje</p>
          </div>
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            {missing.map((n) => (
              <div
                key={n}
                className="flex shrink-0 items-center justify-between overflow-hidden border-b border-[#f0f0f0]"
                style={{
                  height: leaving === n ? 0 : 38,
                  opacity: leaving === n ? 0 : 1,
                  background: flash === n ? '#ecfdf5' : 'transparent',
                  transition: `height 450ms ${ease} 250ms, opacity 400ms ease 200ms, background-color 200ms`,
                }}
              >
                <div className="flex items-center gap-2">
                  <p className="text-[14px] leading-[20px] text-[#0a0a0a]">{n}</p>
                  {COOP.has(n) && <span className="rounded-[6px] bg-[#f5f5f5] px-[6px] py-[1px] text-[11px] leading-[16px] text-[#404040]">Koop.</span>}
                </div>
                <div className="flex items-center gap-1">
                  <span className="flex size-7 items-center justify-center rounded-[6px]">
                    <Ico size={14} color="#525252">
                      {I.user}
                    </Ico>
                  </span>
                  <span className="flex size-7 items-center justify-center rounded-[6px]">
                    <Ico size={14} color="#525252">
                      {X.filePlus}
                    </Ico>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- 2 · Contracting examiners ---------- */

function Coverage({ pct }: { pct: number }) {
  const full = pct >= 100
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-[6px] w-[120px] overflow-hidden rounded-full bg-[#ececec]">
        <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${Math.min(100, pct)}%`, background: full ? '#059669' : '#7c3aed', transition: `width 700ms ${ease}, background-color 300ms` }} />
      </div>
      <p className="w-10 text-[13px] font-medium leading-[18px]" style={{ color: full ? '#047857' : '#404040' }}>
        <Num value={pct} />%
      </p>
    </div>
  )
}

const COLS = 'grid grid-cols-[minmax(0,1.6fr)_72px_72px_72px_80px_190px_170px] items-center'

export function ContractView({ open, avail, hot }: { open: boolean; avail: Avail; hot: string | null }) {
  const polishCovered = POLISH_EXAMINERS.reduce((n, e) => n + (avail[e] ? avail[e]!.reduce((a, b) => a + b, 0) : 0), 0)
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <div className="flex w-fit items-center rounded-[10px] bg-[#f5f5f5] p-[3px]">
        {['Kontraktowanie egzaminatorów', 'Rezerwacja terminów', 'Sesja egzaminacyjna'].map((t, i) => (
          <div key={t} className={`rounded-[8px] px-3 py-[5px] ${i === 0 ? 'bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08)]' : ''}`}>
            <p className={`whitespace-nowrap text-[14px] font-medium leading-[20px] ${i === 0 ? 'text-[#6d28d9]' : 'text-[#404040]'}`}>{t}</p>
          </div>
        ))}
      </div>
      <div className="flex gap-4">
        <Kpi title="Ramy czasowe" icon={X.calendar} value="16–22.09" caption="Zakres dat wybranego etapu" />
        <Kpi title="Pozostało" icon={X.timer} value="7" unit="dni" caption="Do końca wybranego etapu" />
        <Kpi title="Egzaminy" icon={X.bookCheck} value="811" caption="Do przeprowadzenia w tej sesji" />
        <Kpi title="Egzaminatorzy" icon={X.cap} value="19" caption="Dostępnych w bazie" />
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white px-5 pt-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between pb-1">
          <p className="text-[18px] font-semibold leading-[27px] text-[#0a0a0a]">Zapotrzebowanie na egzaminatorów</p>
          <div className="flex min-h-8 items-center rounded-[8px] border border-[#d4d4d4] px-3 py-[6px]">
            <p className="text-[14px] font-medium leading-[20px] text-[#0a0a0a]">Zobacz kalendarz</p>
          </div>
        </div>
        <div className={`${COLS} h-9 border-b border-[#e5e5e5] px-2 text-[13px] leading-[18px] text-[#737373]`}>
          <p>Przedmiot</p>
          <p>Paź</p>
          <p>Lis</p>
          <p>Gru</p>
          <p>Razem</p>
          <p>Pokrycie sesji</p>
          <p className="text-right">Akcje</p>
        </div>
        {DEMAND.map((r) => {
          const total = r.demand.reduce((a, b) => a + b, 0)
          const polish = r.subject === 'Język Polski'
          const covered = polish ? polishCovered : r.covered
          const pct = Math.round((covered / total) * 100)
          return (
            <div key={r.subject}>
              <div className={`${COLS} h-[38px] border-b border-[#f0f0f0] px-2 text-[14px] leading-[20px] text-[#0a0a0a] transition-colors duration-300`} style={{ background: polish && open ? '#f5f3ff' : 'transparent' }}>
                <p className={polish && open ? 'font-medium' : ''}>{r.subject}</p>
                <p>{r.demand[0]}</p>
                <p>{r.demand[1]}</p>
                <p>{r.demand[2]}</p>
                <p className="font-medium">{total}</p>
                <Coverage pct={pct} />
                <div className="flex justify-end">
                  <div
                    data-target={polish ? 'examiners' : undefined}
                    className="flex items-center gap-1 rounded-[6px] px-2 py-1 transition-colors duration-200"
                    style={{ background: polish && hot === 'examiners' ? '#ede9fe' : 'transparent' }}
                  >
                    <p className="text-[13px] font-medium leading-[18px] text-[#404040]">Egzaminatorzy</p>
                    <span className="transition-transform duration-300" style={{ transform: polish && open ? 'rotate(-90deg)' : 'none' }}>
                      <Ico size={14} color="#737373">
                        {X.chevLeft}
                      </Ico>
                    </span>
                  </div>
                </div>
              </div>
              {polish && (
                <div className="overflow-hidden" style={{ height: open ? POLISH_EXAMINERS.length * 38 : 0, transition: `height 500ms ${ease}` }}>
                  {POLISH_EXAMINERS.map((e) => {
                    const a = avail[e]
                    return (
                      <div key={e} className={`${COLS} h-[38px] border-b border-[#f0f0f0] bg-[#fcfbff] px-2 text-[14px] leading-[20px] text-[#404040]`}>
                        <p className="pl-6">{e}</p>
                        {[0, 1, 2].map((i) => (
                          <p key={i} style={{ color: a ? '#0a0a0a' : '#a3a3a3' }}>
                            <Num value={a ? a[i] : 0} />
                          </p>
                        ))}
                        <p style={{ color: a ? '#0a0a0a' : '#a3a3a3' }}>
                          <Num value={a ? a.reduce((x, y) => x + y, 0) : 0} />
                        </p>
                        <span />
                        <div className="flex justify-end">
                          <div
                            data-avail={e}
                            className="flex items-center gap-[6px] rounded-[6px] px-2 py-1 transition-colors duration-200"
                            style={{ background: hot === `avail-${e}` ? '#ede9fe' : 'transparent' }}
                          >
                            <p className="whitespace-nowrap text-[13px] font-medium leading-[18px]" style={{ color: a ? '#404040' : '#6d28d9' }}>
                              {a ? 'Edytuj dostępność' : 'Dodaj dostępność'}
                            </p>
                            <Ico size={14} color={a ? '#737373' : '#7c3aed'}>
                              {a ? X.pencil : X.calPlus}
                            </Ico>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
