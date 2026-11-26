/* Orion parent view – booking exam dates (ORION – Rodzic, flow 1031:54484).
   Hand-built in the Orion polish; data follows the family used in the other Orion demos. */
import type { ReactNode } from 'react'
import iUser from '../orion-exam-demo/assets/67d97.svg'
import iKs from '../orion-exam-demo/assets/997d4.svg'
import iCalDays from '../orion-exam-demo/assets/45120.svg'

/* ---------- Icons (lucide) ---------- */

function Ico({ size = 16, color = '#0a0a0a', width = 1.8, children }: { size?: number; color?: string; width?: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" className="block shrink-0">
      {children}
    </svg>
  )
}
const I = {
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  right: (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  user: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  calX: (
    <>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
      <path d="m14 14-4 4" />
      <path d="m10 14 4 4" />
    </>
  ),
  calSearch: (
    <>
      <path d="M21 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.5" />
      <path d="M16 2v4" />
      <path d="M8 2v4" />
      <path d="M3 10h18" />
      <circle cx="18" cy="18" r="3" />
      <path d="m22 22-1.9-1.9" />
    </>
  ),
  done: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  pen: (
    <>
      <path d="M12 20h9" />
      <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
    </>
  ),
  speech: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  check: <path d="M20 6 9 17l-5-5" />,
  book: <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />,
}

const chip = (icon: ReactNode, label: string) => (
  <span className="flex w-fit items-center gap-1 rounded-[8px] bg-[#f5f5f5] px-2 py-[2px]">
    <Ico size={12} color="#525252" width={2}>
      {icon}
    </Ico>
    <span className="whitespace-nowrap text-[12px] leading-[16px] text-[#171717]">{label}</span>
  </span>
)

/* ---------- Data ---------- */

export type Subject = 'POL' | 'NIEM' | 'MAT' | 'BIO' | 'FIZ' | 'ANG' | 'HIST' | 'CHEM'
type Look = { name: string; short: string; line: string; tint: string; text: string }
const PINK = { line: '#ec4899', tint: '#fce7f3', text: '#be185d' }
const AMBER = { line: '#f59e0b', tint: '#fef3c7', text: '#b45309' }
// Subject colours: three hues far apart (warm yellow, pink, light blue) – none near violet (actions, selection) or green (done)
const SKY = { line: '#0ea5e9', tint: '#e0f2fe', text: '#0369a1' }
export const SUBJECT: Record<Subject, Look> = {
  POL: { name: 'Język Polski', short: 'J. Polski', ...PINK },
  NIEM: { name: 'Język Niemiecki', short: 'J. Niemiecki', ...AMBER },
  MAT: { name: 'Matematyka', short: 'Matematyka', ...PINK },
  BIO: { name: 'Biologia', short: 'Biologia', ...AMBER },
  FIZ: { name: 'Fizyka', short: 'Fizyka', ...SKY },
  ANG: { name: 'Język Angielski', short: 'J. Angielski', ...AMBER },
  HIST: { name: 'Historia', short: 'Historia', ...PINK },
  CHEM: { name: 'Chemia', short: 'Chemia', ...SKY },
}

// Hanna's declaration (see the declaration demo): December holds three exams
export const DEC_SUBJECTS: Subject[] = ['ANG', 'HIST', 'CHEM']
// Days the centre runs each December exam – the session ends on 15.12
const OFFERED: Record<number, Subject[]> = {
  1: ['ANG', 'CHEM'],
  2: ['HIST'],
  3: ['ANG', 'HIST', 'CHEM'],
  4: ['CHEM'],
  8: ['ANG', 'HIST'],
  9: ['ANG', 'HIST', 'CHEM'],
  10: ['HIST', 'CHEM'],
  11: ['ANG'],
  14: ['HIST', 'CHEM'],
  15: ['ANG', 'CHEM'],
}
// Already booked earlier in the session
export const EARLIER: { month: string; items: { day: string; subject: Subject }[] }[] = [
  { month: 'Październik', items: [{ day: '7.10 (śr)', subject: 'NIEM' }, { day: '8.10 (czw)', subject: 'POL' }] },
  { month: 'Listopad', items: [{ day: '17.11 (wt)', subject: 'MAT' }, { day: '18.11 (śr)', subject: 'BIO' }, { day: '19.11 (czw)', subject: 'FIZ' }] },
]
const WEEKDAY = ['pn', 'wt', 'śr', 'czw', 'pt', 'sb', 'nd']

type Grid = { rows: number[][]; first: number }
// October 2026 starts on a Thursday, December 2026 on a Tuesday
const OCT: Grid = { first: 3, rows: [[28, 29, 30, 1, 2, 3, 4], [5, 6, 7, 8, 9, 10, 11], [12, 13, 14, 15, 16, 17, 18], [19, 20, 21, 22, 23, 24, 25], [26, 27, 28, 29, 30, 31, 1]] }
const DEC: Grid = { first: 1, rows: [[30, 1, 2, 3, 4, 5, 6], [7, 8, 9, 10, 11, 12, 13], [14, 15, 16, 17, 18, 19, 20], [21, 22, 23, 24, 25, 26, 27], [28, 29, 30, 31, 1, 2, 3]] }
const isOutside = (r: number, d: number) => (r === 0 && d > 7) || (r === 4 && d < 7)
const weekdayOf = (d: number) => WEEKDAY[(DEC.first + d - 1) % 7]

export type Booked = Partial<Record<number, Subject>>

/* ---------- Page: children + family calendar ---------- */

function KsBadge() {
  return (
    <span className="flex items-center gap-1 rounded-[8px] bg-[#dbeafe] px-2 py-[2px]">
      <img alt="" src={iKs} className="block size-3" />
      <span className="text-[12px] leading-[16px] text-[#1d4ed8]">KS</span>
    </span>
  )
}

function SmallBtn({ kind, children, hot, target, icon }: { kind: 'primary' | 'secondary' | 'ghost'; children: ReactNode; hot?: boolean; target?: string; icon?: string }) {
  const bg = kind === 'primary' ? (hot ? '#6d28d9' : '#7c3aed') : kind === 'secondary' ? '#f5f5f5' : 'transparent'
  const fg = kind === 'primary' ? '#fafafa' : kind === 'secondary' ? '#171717' : '#404040'
  return (
    <div data-target={target} className="flex min-h-8 items-center gap-[6px] whitespace-nowrap rounded-[8px] px-3 py-[6px] transition-colors duration-200" style={{ background: bg }}>
      {icon && <img alt="" src={icon} className="block size-4" />}
      <p className="text-[14px] font-medium leading-[20px]" style={{ color: fg }}>
        {children}
      </p>
    </div>
  )
}

export function SessionTabs() {
  return (
    <div className="flex w-fit items-center rounded-[10px] bg-[#f5f5f5] p-[3px]">
      <div className="rounded-[10px] bg-white px-2 py-1 shadow-[0_1px_1.5px_rgba(0,0,0,0.1),0_1px_1px_rgba(0,0,0,0.1)]">
        <p className="text-[14px] font-medium leading-[20px] text-[#6d28d9]">Sesja jesienna</p>
      </div>
      <div className="px-2 py-1">
        <p className="text-[14px] font-medium leading-[20px] text-[#0a0a0a]">Sesja wiosenna</p>
      </div>
    </div>
  )
}

const KIDS = [
  { name: 'Jakub Kowalski', ks: true, grade: 'Klasa 2', exams: 2, booked: true },
  { name: 'Julia Kowalska', ks: true, grade: 'Klasa 2', exams: 2, booked: true },
  { name: 'Hanna Kowalska', ks: false, grade: 'Klasa 8', exams: 13, booked: false },
]

export function ChildrenCard({ hot, hannaDone }: { hot: string | null; hannaDone: boolean }) {
  return (
    <div className="flex h-full flex-col gap-[10px] overflow-hidden rounded-[8px] border border-[#e5e5e5] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)]">
      <div className="flex flex-col whitespace-nowrap">
        <p className="text-[18px] font-semibold leading-[27px] text-[#0a0a0a]">Dzieci zdające egzaminy w tej sesji</p>
        <p className="text-[16px] leading-[24px] text-[#737373]">Zarezerwuj terminy egzaminów</p>
      </div>
      {KIDS.map((k) => (
        <div key={k.name} className="flex items-center justify-between rounded-[8px] border border-[#e5e5e5] bg-white p-4">
          <div className="flex items-start gap-2">
            <div className="flex size-[42px] items-center rounded-[6px] bg-[#f5f5f5] p-2">
              <img alt="" src={iUser} className="block size-6" />
            </div>
            <div className="flex flex-col gap-[2px] whitespace-nowrap">
              <div className="flex items-center gap-2">
                <p className="text-[16px] font-medium leading-[24px] text-[#0a0a0a]">{k.name}</p>
                {k.ks && <KsBadge />}
              </div>
              <p className="text-[12px] leading-[16px] text-[#737373]">
                {k.grade} • Egzaminy: {k.exams}
              </p>
            </div>
          </div>
          <div className="flex gap-[10px]">
            <SmallBtn kind="ghost">Zobacz deklaracje</SmallBtn>
            {k.booked || hannaDone ? (
              <SmallBtn kind="secondary">Zobacz rezerwacje</SmallBtn>
            ) : (
              <SmallBtn kind="primary" icon={iCalDays} hot={hot === 'book-hanna'} target="book-hanna">
                Rezerwuj terminy
              </SmallBtn>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function FamilyBooking({ name, ks, subject, fresh }: { name: string; ks?: boolean; subject: string; fresh?: boolean }) {
  return (
    <div className={`flex items-center gap-4 rounded-[8px] border bg-white p-4 ${fresh ? 'orion-pick border-[#c4b5fd]' : 'border-[#e5e5e5]'}`}>
      <div className="flex flex-col items-center whitespace-nowrap">
        <p className="text-[16px] font-semibold leading-[24px] text-[#0a0a0a]">9:00</p>
        <p className="text-[12px] leading-[16px] text-[#737373]">60 min</p>
      </div>
      <span className="w-px self-stretch bg-[#e5e5e5]" />
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-center gap-[10px]">
          <p className="whitespace-nowrap text-[16px] font-medium leading-[24px] text-[#0a0a0a]">{name}</p>
          {ks && <KsBadge />}
        </div>
        <div className="flex flex-wrap gap-1">
          {chip(I.pen, 'Pisemny')}
          {chip(I.book, subject)}
          {chip(I.pin, 'ul. Gwiezdna 12')}
        </div>
      </div>
    </div>
  )
}

// The family calendar: every child's exams in one place
export function FamilyCalendar({ month, dec }: { month: 'oct' | 'dec'; dec: Booked }) {
  const grid = month === 'oct' ? OCT : DEC
  const marked = new Set(month === 'oct' ? [7, 8] : Object.keys(dec).map(Number))
  const selected = month === 'oct' ? 7 : 9
  return (
    <div className="flex h-full flex-col gap-4 overflow-hidden rounded-[8px] border border-[#e5e5e5] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)]">
      <div className="flex items-center justify-between">
        <p className="text-[20px] font-semibold leading-[24px] text-[#0a0a0a]">Kalendarz</p>
        <div className="flex items-center gap-[6px]">
          <span className="h-1 w-2 rounded-full bg-[#0a0a0a]" />
          <p className="whitespace-nowrap text-[14px] leading-[20px] text-[#0a0a0a]">zarezerwowany egzamin</p>
        </div>
      </div>
      <div className="flex h-9 gap-2">
        {['Październik', 'Listopad', 'Grudzień'].map((m, i) => {
          const on = (month === 'oct' && i === 0) || (month === 'dec' && i === 2)
          return (
            <div key={m} className="flex flex-1 items-center justify-center rounded-[8px] px-4 py-2 transition-colors duration-300" style={{ background: on ? '#ede9fe' : 'transparent' }}>
              <p className="text-[14px] font-medium leading-[20px] transition-colors duration-300" style={{ color: on ? '#6d28d9' : '#404040' }}>
                {m}
              </p>
            </div>
          )
        })}
      </div>
      <div key={month} className="orion-pick flex flex-col gap-px">
        <div className="flex">
          {['Pn', 'Wt', 'Śr', 'Czw', 'Pt', 'Sb', 'Nd'].map((d) => (
            <p key={d} className="flex h-8 flex-1 items-center justify-center text-[12px] leading-[16px] text-[#737373]">
              {d}
            </p>
          ))}
        </div>
        {grid.rows.map((row, r) => (
          <div key={r} className="flex gap-px">
            {row.map((d, c) => {
              const outside = isOutside(r, d)
              const sel = !outside && d === selected
              return (
                <div key={c} className="flex h-12 flex-1 items-center justify-center">
                  <div className={`relative flex size-12 items-center justify-center rounded-[8px] ${sel ? 'bg-[#ede9fe]' : ''}`} style={{ opacity: outside || c > 4 ? 0.5 : 1 }}>
                    <p className={`text-[14px] leading-[20px] ${sel ? 'text-[#6d28d9]' : 'text-[#0a0a0a]'}`}>{d}</p>
                    {!outside && marked.has(d) && <span className="absolute bottom-[5px] left-2 right-2 h-[3px] rounded-full bg-[#0a0a0a]" />}
                  </div>
                </div>
              )
            })}
          </div>
        ))}
      </div>
      <div key={`list-${month}`} className="flex flex-col gap-2">
        {month === 'oct' ? (
          <>
            <FamilyBooking name="Hanna Kowalska" subject="Język niemiecki" />
            <FamilyBooking name="Jakub Kowalski" ks subject="Język angielski" />
            <FamilyBooking name="Julia Kowalska" ks subject="Język angielski" />
          </>
        ) : (
          dec[9] && <FamilyBooking name="Hanna Kowalska" subject={SUBJECT[dec[9]].name} fresh />
        )}
      </div>
    </div>
  )
}

/* ---------- Booking dialog ---------- */

function MonthTabs({ count, summary }: { count: number; summary: boolean }) {
  const tabs = [
    { label: 'Październik (2/2)', done: true },
    { label: 'Listopad (3/3)', done: true },
    { label: `Grudzień (${count}/${DEC_SUBJECTS.length})`, done: count >= DEC_SUBJECTS.length },
    { label: 'Podsumowanie', done: false },
  ]
  const active = summary ? 3 : 2
  return (
    <div className="flex w-fit items-center rounded-[10px] bg-[#f5f5f5] p-[3px]">
      {tabs.map((t, i) => {
        const on = i === active
        const reachable = i <= 2 || count >= DEC_SUBJECTS.length
        return (
          <div
            key={i}
            data-tab={i}
            className="flex items-center gap-[6px] rounded-[10px] px-4 py-[6px] transition-[background-color,box-shadow] duration-300"
            style={{ background: on ? '#fff' : 'transparent', boxShadow: on ? '0 1px 1.5px rgba(0,0,0,0.1), 0 1px 1px rgba(0,0,0,0.1)' : 'none' }}
          >
            {t.done && i < 3 && (
              <Ico size={14} color={on ? '#6d28d9' : '#059669'} width={2.4}>
                {I.check}
              </Ico>
            )}
            <p className="whitespace-nowrap text-[14px] font-medium leading-[20px] transition-colors duration-300" style={{ color: on ? '#6d28d9' : reachable ? '#404040' : '#a3a3a3' }}>
              {t.label}
            </p>
          </div>
        )
      })}
    </div>
  )
}

function DayCell({ d, outside, weekend, booked, viewing, hot }: { d: number; outside: boolean; weekend: boolean; booked: Booked; viewing: number | null; hot: boolean }) {
  const mine = !outside ? booked[d] : undefined
  const taken = new Set(Object.values(booked))
  const lines = outside || mine ? [] : (OFFERED[d] ?? []).filter((s) => !taken.has(s))
  const view = !outside && viewing === d
  const s = mine ? SUBJECT[mine] : null
  return (
    <div className="flex min-h-0 flex-1 items-stretch p-[2px]">
      <div
        data-day={outside ? undefined : d}
        className="flex flex-1 flex-col items-center gap-2 rounded-[8px] border pt-[14px] transition-[background-color,border-color] duration-300"
        style={{
          background: s ? s.tint : view ? '#ede9fe' : hot ? '#f5f5f5' : 'transparent',
          borderColor: s && view ? s.line : view ? '#c4b5fd' : 'transparent',
        }}
      >
        <p className="text-[14px] leading-[20px]" style={{ color: s ? s.text : outside || weekend ? '#a3a3a3' : '#0a0a0a', fontWeight: s ? 600 : 400 }}>
          {d}
        </p>
        {s ? (
          <p className="orion-pick text-[12px] leading-[16px]" style={{ color: s.text }}>
            {s.short}
          </p>
        ) : (
          // Each subject keeps its own row, so a booked subject leaves a gap rather than shifting the others
          <div className="flex w-[72px] flex-col gap-1">
            {DEC_SUBJECTS.map((l) => (
              <span
                key={l}
                className="h-[3px] rounded-full transition-opacity duration-300"
                style={{ background: SUBJECT[l].line, opacity: !outside && lines.includes(l) ? 1 : 0 }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function SubjectCard({ subject, booked, hot }: { subject: Subject; booked: boolean; hot: string | null }) {
  const s = SUBJECT[subject]
  return (
    <div className="orion-pick flex items-center justify-between overflow-hidden rounded-[8px] border border-[#e5e5e5] bg-white py-3 pl-4 pr-4" style={{ boxShadow: `inset 4px 0 0 ${s.line}` }}>
      <div className="flex flex-col gap-[6px]">
        <p className="text-[16px] font-medium leading-[24px] text-[#0a0a0a]">{s.name}</p>
        <div className="flex flex-col gap-1">
          {chip(I.pin, 'ul. Gwiezdna 12')}
          {chip(I.user, 'K. Nowakowska')}
        </div>
      </div>
      {booked ? (
        <div className="flex items-center gap-[6px] px-3 py-2">
          <Ico color="#dc2626">{I.calX}</Ico>
          <p className="text-[14px] font-medium leading-[20px] text-[#dc2626]">Zrezygnuj</p>
        </div>
      ) : (
        <div data-book={subject} className="flex min-h-9 items-center rounded-[8px] px-4 py-2 transition-colors duration-200" style={{ background: hot === `book-${subject}` ? '#6d28d9' : '#7c3aed' }}>
          <p className="text-[14px] font-medium leading-[20px] text-[#fafafa]">Zarezerwuj</p>
        </div>
      )}
    </div>
  )
}

function DayPanel({ viewing, booked, hot }: { viewing: number | null; booked: Booked; hot: string | null }) {
  const count = Object.keys(booked).length
  const mine = viewing ? booked[viewing] : undefined
  const taken = new Set(Object.values(booked))
  const open = viewing && !mine ? (OFFERED[viewing] ?? []).filter((s) => !taken.has(s)) : []
  const empty = (icon: ReactNode, text: ReactNode) => (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <Ico size={28} color="#525252" width={1.6}>
        {icon}
      </Ico>
      <p className="text-[14px] leading-[20px] text-[#525252]">{text}</p>
    </div>
  )
  return (
    <div className="flex h-[420px] flex-col gap-3 rounded-[8px] border border-[#e5e5e5] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
      {viewing === null ? (
        empty(I.calSearch, 'Wybierz dzień z kalendarza, aby zobaczyć przedmioty możliwe do rezerwacji')
      ) : (
        <>
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <p className="text-[18px] font-semibold leading-[27px] text-[#0a0a0a]">Dzień egzaminacyjny</p>
              <p className="text-[14px] leading-[20px] text-[#737373]">Zarezerwuj termin lub z niego zrezygnuj</p>
            </div>
            <p className="text-[18px] font-semibold leading-[27px] text-[#737373]">{viewing}.12</p>
          </div>
          {mine ? (
            <SubjectCard key={`b-${viewing}`} subject={mine} booked hot={hot} />
          ) : count >= DEC_SUBJECTS.length ? (
            empty(I.done, (
              <>
                W tym miesiącu zarezerwowano
                <br />
                wszystkie egzaminy.
              </>
            ))
          ) : (
            open.map((s) => <SubjectCard key={`${viewing}-${s}`} subject={s} booked={false} hot={hot} />)
          )}
        </>
      )}
    </div>
  )
}

function SummaryView({ dec }: { dec: Booked }) {
  const december = Object.entries(dec)
    .map(([d, s]) => ({ day: `${d}.12 (${weekdayOf(Number(d))})`, subject: s as Subject, n: Number(d) }))
    .sort((a, b) => a.n - b.n)
  const months = [...EARLIER, { month: 'Grudzień', items: december }]
  return (
    <div className="orion-pick grid flex-1 grid-cols-3 gap-4">
      {months.map((m) => (
        <div key={m.month} className="flex flex-col gap-3 rounded-[8px] border border-[#e5e5e5] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
          <div className="flex items-center justify-between">
            <p className="text-[18px] font-semibold leading-[27px] text-[#0a0a0a]">{m.month}</p>
            <span className="flex items-center gap-1 rounded-[8px] bg-[#d1fae5] px-2 py-[2px]">
              <Ico size={12} color="#047857" width={2.4}>
                {I.check}
              </Ico>
              <span className="text-[12px] leading-[16px] text-[#047857]">
                {m.items.length}/{m.items.length}
              </span>
            </span>
          </div>
          {m.items.map((it) => {
            const s = SUBJECT[it.subject]
            return (
              <div key={it.day} className="flex flex-col gap-[6px] rounded-[8px] border border-[#e5e5e5] py-3 pl-4 pr-3" style={{ boxShadow: `inset 4px 0 0 ${s.line}` }}>
                <div className="flex items-center justify-between">
                  <p className="text-[16px] font-medium leading-[24px] text-[#0a0a0a]">{s.name}</p>
                  <p className="text-[14px] leading-[20px] text-[#737373]">{it.day}</p>
                </div>
                <div className="flex gap-1">
                  {chip(I.pen, 'Pisemny 9:00')}
                  {chip(I.pin, 'ul. Gwiezdna 12')}
                </div>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export function BookingDialog({ booked, viewing, hot, summary }: { booked: Booked; viewing: number | null; hot: string | null; summary: boolean }) {
  const count = Object.keys(booked).length
  const done = count >= DEC_SUBJECTS.length
  return (
    <div className="flex h-[780px] w-[1100px] flex-col rounded-[10px] border border-[#e5e5e5] bg-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
      <div className="flex items-center justify-between border-b border-[#e5e5e5] p-4">
        <p className="text-[20px] font-semibold leading-[24px] text-[#0a0a0a]">Rezerwacja terminów – sesja jesienna (01.10.2026 – 15.12.2026)</p>
        <Ico color="#525252">{I.x}</Ico>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-4 p-4">
        <MonthTabs count={count} summary={summary} />
        {summary ? (
          <SummaryView dec={booked} />
        ) : (
          <div className="flex min-h-0 flex-1 gap-4">
            <div className="flex flex-1 flex-col gap-3 rounded-[8px] border border-[#e5e5e5] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
              <div className="flex flex-col gap-1">
                <p className="text-[18px] font-semibold leading-[27px] text-[#0a0a0a]">Dni egzaminacyjne</p>
                <div className="flex items-center gap-3 text-[14px] leading-[20px]">
                  <p className="text-[#737373]">Zadeklarowane przedmioty:</p>
                  {DEC_SUBJECTS.map((s) => (
                    <span key={s} className="flex items-center gap-[6px] text-[#0a0a0a]">
                      <span className="h-1 w-2 rounded-full" style={{ background: SUBJECT[s].line }} />
                      {SUBJECT[s].name}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex">
                  {['Pn', 'Wt', 'Śr', 'Czw', 'Pt', 'Sb', 'Nd'].map((d) => (
                    <p key={d} className="flex h-7 flex-1 items-center justify-center text-[12px] leading-[16px] text-[#737373]">
                      {d}
                    </p>
                  ))}
                </div>
                {DEC.rows.map((row, r) => (
                  <div key={r} className="flex min-h-0 flex-1">
                    {row.map((d, c) => (
                      <DayCell key={c} d={d} outside={isOutside(r, d)} weekend={c > 4} booked={booked} viewing={viewing} hot={hot === `day-${d}`} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex w-[380px] flex-col gap-4">
              <DayPanel viewing={viewing} booked={booked} hot={hot} />
              <div className="flex flex-col gap-1 px-4 text-[12px] leading-[16px] text-[#525252]">
                <p className="pb-1 text-center text-[14px] font-medium leading-[20px] text-[#0a0a0a]">Zasady egzaminacji</p>
                <p>Dzień egzaminacyjny: 8:30–16:00</p>
                <p className="flex items-start gap-[6px]">
                  <Ico size={12} color="#525252" width={2}>
                    {I.pen}
                  </Ico>
                  Część pisemna: 9:00 (1 godz.) – dla wszystkich
                </p>
                <p className="flex items-start gap-[6px]">
                  <Ico size={12} color="#525252" width={2}>
                    {I.speech}
                  </Ico>
                  Część ustna: 11:00–16:00 (20 min) – przyznawana wg kolejności zapisów
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between border-t border-[#e5e5e5] p-4">
        <div className="flex min-h-9 items-center rounded-[8px] border border-[#d4d4d4] bg-white px-4 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          <p className="text-[14px] font-medium leading-[20px] text-[#0a0a0a]">{summary ? 'Wróć' : 'Anuluj'}</p>
        </div>
        <div
          data-target={summary ? 'confirm' : 'to-summary'}
          className="flex min-h-9 items-center gap-2 rounded-[8px] px-4 py-2 transition-[opacity,background-color] duration-300"
          style={{ background: hot === 'confirm' || hot === 'to-summary' ? '#6d28d9' : '#7c3aed', opacity: done ? 1 : 0.5 }}
        >
          <p className="text-[14px] font-medium leading-[20px] text-[#fafafa]">{summary ? 'Zatwierdź rezerwacje' : 'Przejdź do podsumowania'}</p>
          <Ico color="#fafafa">{summary ? I.check : I.right}</Ico>
        </div>
      </div>
    </div>
  )
}
