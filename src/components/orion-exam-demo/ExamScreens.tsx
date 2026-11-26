/* Orion parent view – exam planning (ORION – Logowanie 2260:2792, 2260:3547, 2259:33444).
   Hand-built from the Figma frames so the demo stays light; every visual value comes from the design. */
import type { CSSProperties, ReactNode } from 'react'
import logo from './assets/6693e.svg'
import iPanel from './assets/0d9f7.svg'
import iUserLight from './assets/9c426.svg'
import iHouse from './assets/d2337.svg'
import iRecruit from './assets/9dd3b.svg'
import iChevLeft from './assets/686f1.svg'
import iKids from './assets/08c71.svg'
import iExams from './assets/163c5.svg'
import iChevDown from './assets/b05bc.svg'
import iDocs from './assets/95aed.svg'
import iProfile from './assets/767b9.svg'
import iInfo from './assets/c57ca.svg'
import iSettings from './assets/49a7e.svg'
import iExternal from './assets/e5f5e.svg'
import iCheckViolet from './assets/0904c.svg'
import iCalViolet from './assets/c1dda.svg'
import iBookGrey from './assets/50766.svg'
import iCalGrey from './assets/92ea5.svg'
import iUser from './assets/67d97.svg'
import iKs from './assets/997d4.svg'
import iCalDays from './assets/45120.svg'
import iPencil from './assets/8314f.svg'
import iX from './assets/0463a.svg'
import iChevSelect from './assets/8255d.svg'
import iTrash from './assets/627b6.svg'
import iCheckWhite from './assets/a4c98.svg'

export const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

function Img({ src, size = 16, className = '' }: { src: string; size?: number; className?: string }) {
  return <img alt="" src={src} className={`block shrink-0 ${className}`} style={{ width: size, height: size }} />
}

/* ---------- Sidebar ---------- */

function NavItem({ icon, label, trail }: { icon: string; label: string; trail?: string }) {
  return (
    <div className="flex w-full items-center gap-2 rounded-[6px] px-3 py-2">
      <Img src={icon} />
      <p className="flex-1 truncate text-[14px] leading-[20px] text-[#d4d4d4]">{label}</p>
      {trail && <Img src={trail} />}
    </div>
  )
}

function SubItem({ label, active }: { label: string; active?: boolean }) {
  return (
    <div className="flex h-9 w-full items-center px-2">
      <div className="relative h-full w-5">
        <span className={`absolute inset-y-0 left-[10px] w-px ${active ? 'bg-[#737373]' : 'bg-[#262626]'}`} />
      </div>
      <div className={`flex flex-1 items-center rounded-[8px] p-2 ${active ? 'bg-[#7c3aed]' : ''}`}>
        <p className={`truncate text-[14px] leading-[20px] ${active ? 'text-[#f5f3ff]' : 'text-[#d4d4d4]'}`}>{label}</p>
      </div>
    </div>
  )
}

export function Sidebar() {
  return (
    <div className="flex h-full w-[272px] shrink-0 flex-col border-r border-[#404040] bg-[#1e1b4b]">
      <div className="flex h-14 items-center justify-between border-b border-[#404040] px-4 py-3">
        <img alt="" src={logo} className="ml-[9px] block h-[18.3px]" />
        <div className="flex size-9 items-center justify-center rounded-[8px]">
          <Img src={iPanel} />
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 rounded-[8px] border border-[#404040] bg-white/5 py-2 pl-2 pr-3 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          <div className="rounded-[6px] bg-[#171717] p-2">
            <Img src={iUserLight} size={24} />
          </div>
          <div className="flex flex-col whitespace-nowrap">
            <p className="text-[14px] leading-[20px] text-[#fafafa]">Wiesław Kowalski</p>
            <p className="text-[12px] leading-[16px] text-[#a3a3a3]">Rodzic</p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 px-4 pb-3">
        <NavItem icon={iHouse} label="Start" />
        <NavItem icon={iRecruit} label="Rekrutacja" trail={iChevLeft} />
        <NavItem icon={iKids} label="Moje dzieci" />
        <NavItem icon={iExams} label="Centrum egzaminacji" trail={iChevDown} />
        <div className="flex w-full flex-col">
          <SubItem label="Egzaminy i planer" active />
          <SubItem label="Zasady i wymagania" />
        </div>
        <NavItem icon={iDocs} label="Dokumenty szkolne" />
      </div>
      <div className="flex flex-col gap-1 border-t border-[#404040] px-4 py-3">
        <NavItem icon={iProfile} label="Mój profil" />
        <NavItem icon={iInfo} label="Instrukcje użytkowania" />
        <NavItem icon={iSettings} label="Ustawienia" />
      </div>
    </div>
  )
}

/* ---------- Header + stepper ---------- */

export function PageHeader() {
  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex flex-col gap-1 whitespace-nowrap">
        <p className="text-[30px] font-semibold leading-[30px] tracking-[-1px] text-[#0a0a0a]">Egzaminy</p>
        <p className="text-[16px] leading-[24px] text-[#737373]">Zaplanuj egzaminy swoich dzieci</p>
      </div>
      <div className="flex min-h-8 items-center gap-[6px] rounded-[8px] border border-[#d4d4d4] bg-white/10 px-3 py-[6px] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <Img src={iExternal} />
        <p className="whitespace-nowrap text-[14px] font-medium leading-[20px] text-[#0a0a0a]">Zasady i wymagania</p>
      </div>
    </div>
  )
}

const STEPS = [
  { date: 'do 1.09', label: 'Poznaj zasady', icon: iBookGrey },
  { date: '1-15.09', label: 'Zadeklaruj miesiące', icon: iCalGrey, iconOn: iCalViolet },
  { date: '23-30.09', label: 'Zarezerwuj terminy', icon: iCalGrey, iconOn: iCalViolet },
  { date: '1.10-15.12', label: 'Sesja jesienna', icon: iBookGrey },
  { date: '11-17.01', label: 'Zarezerwuj terminy', icon: iCalGrey },
  { date: '18.01-31.03', label: 'Sesja wiosenna', icon: iBookGrey },
]

// `active` is the index of the current stage; everything before it is complete
export function Stepper({ active }: { active: number }) {
  return (
    <div className="flex w-full gap-3">
      {STEPS.map((s, i) => {
        const done = i < active
        const on = i === active
        return (
          <div key={i} className="flex flex-1 flex-col gap-2">
            <div className="relative flex size-9 items-center justify-center">
              <img alt="" src={iCheckViolet} className="absolute size-4 transition-opacity duration-500" style={{ opacity: done ? 1 : 0 }} />
              <img alt="" src={s.icon} className="absolute size-4 transition-opacity duration-500" style={{ opacity: !done && !on ? 1 : 0 }} />
              {s.iconOn && (
                <img alt="" src={s.iconOn} className="absolute size-4 transition-opacity duration-500" style={{ opacity: on ? 1 : 0 }} />
              )}
            </div>
            <div className="flex flex-col gap-[14px]">
              <div className="relative h-[5px] overflow-hidden rounded-full bg-[#d4d4d4]">
                <span
                  className="absolute inset-y-0 left-0 rounded-full bg-[#7c3aed]"
                  style={{ width: done || on ? '100%' : '0%', transition: `width 700ms ${ease}` }}
                />
              </div>
              <div
                className="flex flex-col px-1 transition-[color,opacity] duration-500"
                style={{ color: on ? '#6d28d9' : '#0a0a0a', opacity: on ? 1 : 0.5 }}
              >
                <p className="text-[12px] leading-[16px]">{s.date}</p>
                <p className={`whitespace-nowrap text-[16px] leading-[24px] ${on ? 'font-semibold' : ''}`}>{s.label}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ---------- Buttons, badges ---------- */

type BtnKind = 'primary' | 'secondary' | 'ghost'

export function Btn({
  kind,
  icon,
  children,
  hot,
  target,
  className = '',
  style,
}: {
  kind: BtnKind
  icon?: string
  children: ReactNode
  hot?: boolean
  target?: string
  className?: string
  style?: CSSProperties
}) {
  const bg = kind === 'primary' ? (hot ? '#6d28d9' : '#7c3aed') : kind === 'secondary' ? (hot ? '#e5e5e5' : '#f5f5f5') : hot ? '#f5f5f5' : 'transparent'
  const fg = kind === 'primary' ? '#fafafa' : kind === 'secondary' ? '#171717' : '#404040'
  return (
    <div
      data-target={target}
      className={`flex min-h-8 items-center justify-center gap-[6px] whitespace-nowrap rounded-[8px] px-3 py-[6px] transition-colors duration-200 ${className}`}
      style={{ background: bg, ...style }}
    >
      {icon && <Img src={icon} />}
      <p className="text-[14px] font-medium leading-[20px]" style={{ color: fg }}>
        {children}
      </p>
    </div>
  )
}

function KsBadge() {
  return (
    <span className="flex items-center gap-1 rounded-[8px] bg-[#dbeafe] px-2 py-[2px]">
      <Img src={iKs} size={12} />
      <span className="text-[12px] leading-[16px] text-[#1d4ed8]">KS</span>
    </span>
  )
}

/* ---------- Children list ---------- */

type Child = { name: string; ks?: boolean; grade: string; exams: number; declared: boolean }

// Swap one set of row actions for another without the row changing size
function Swap({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <div
      className="col-start-1 row-start-1 flex justify-end gap-[10px] transition-opacity duration-300"
      style={{ opacity: show ? 1 : 0, pointerEvents: 'none' }}
    >
      {children}
    </div>
  )
}

function ChildRow({ child, hot }: { child: Child; hot: string | null }) {
  const key = child.name.split(' ')[0].toLowerCase()
  return (
    <div className="flex w-full items-center justify-between rounded-[8px] border border-[#e5e5e5] bg-white p-4">
      <div className="flex items-start gap-2">
        <div className="flex size-[42px] items-center rounded-[6px] bg-[#f5f5f5] p-2">
          <Img src={iUser} size={24} />
        </div>
        <div className="flex flex-col gap-[2px] whitespace-nowrap">
          <div className="flex items-center gap-2">
            <p className="text-[16px] font-medium leading-[24px] text-[#0a0a0a]">{child.name}</p>
            {child.ks && <KsBadge />}
          </div>
          <p className="text-[12px] leading-[16px] text-[#737373]">
            {child.grade} • Egzaminy: {child.exams}
          </p>
        </div>
      </div>
      <div className="grid">
        <Swap show={child.declared}>
          <Btn kind="secondary" icon={iPencil}>
            Edytuj deklaracje
          </Btn>
        </Swap>
        <Swap show={!child.declared}>
          <Btn kind="primary" icon={iCalDays} hot={hot === `declare-${key}`} target={`declare-${key}`}>
            Zadeklaruj egzaminy
          </Btn>
        </Swap>
      </div>
    </div>
  )
}

export function ChildrenCard({ hannaDeclared, hot }: { hannaDeclared: boolean; hot: string | null }) {
  const kids: Child[] = [
    { name: 'Jakub Kowalski', ks: true, grade: 'Klasa 2', exams: 2, declared: true },
    { name: 'Julia Kowalska', ks: true, grade: 'Klasa 2', exams: 2, declared: true },
    { name: 'Hanna Kowalska', grade: 'Klasa 8', exams: 13, declared: hannaDeclared },
  ]
  return (
    <div className="flex h-full flex-col gap-[10px] overflow-hidden rounded-[8px] border border-[#e5e5e5] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)]">
      <div className="flex flex-col whitespace-nowrap">
        <p className="text-[18px] font-semibold leading-[27px] text-[#0a0a0a]">Dzieci zdające egzaminy w tym roku</p>
        <p className="text-[16px] leading-[24px] text-[#737373]">Zadeklaruj, w których miesiącach dzieci zdają egzaminy</p>
      </div>
      {kids.map((k) => (
        <ChildRow key={k.name} child={k} hot={hot} />
      ))}
    </div>
  )
}

/* ---------- Declaration dialog ---------- */

export const AUTUMN = ['Październik', 'Listopad', 'Grudzień'] as const
export const SPRING = ['Styczeń', 'Luty', 'Marzec'] as const
export type Month = (typeof AUTUMN)[number] | (typeof SPRING)[number]
export type Declaration = Record<Month, string[]>

// The rules the parent flow encodes: 13 exams, at least 6 in autumn, up to 8 there, up to 3 a month
export const TOTAL = 13
export const AUTUMN_MIN = 6
export const AUTUMN_MAX = 8
const PER_MONTH = 3
const SUBJECTS = [
  'Język Polski',
  'Język Angielski',
  'Język Niemiecki',
  'Historia',
  'WOS',
  'Matematyka',
  'Biologia',
  'Chemia',
  'Fizyka',
  'Geografia',
  'Informatyka',
  'EDB',
  'Etyka',
]

const count = (d: Declaration, months: readonly Month[]) => months.reduce((n, m) => n + d[m].length, 0)

export function canAdd(d: Declaration, m: Month) {
  const total = count(d, [...AUTUMN, ...SPRING])
  const autumn = (AUTUMN as readonly Month[]).includes(m)
  const sessionFull = autumn ? count(d, AUTUMN) >= AUTUMN_MAX : count(d, SPRING) >= TOTAL - AUTUMN_MIN
  return total < TOTAL && d[m].length < PER_MONTH && !sessionFull
}

export const remaining = (d: Declaration) => SUBJECTS.filter((s) => !Object.values(d).some((list) => list.includes(s)))

function Select({ value, open, hot, target }: { value?: string; open?: boolean; hot?: boolean; target?: string }) {
  return (
    <div
      data-slot={target}
      className="flex min-h-9 flex-1 items-center gap-2 rounded-[8px] border bg-white py-2 pl-3 pr-2 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-[border-color,box-shadow] duration-200"
      style={{
        borderColor: open ? '#a78bfa' : hot ? '#d4d4d4' : '#e5e5e5',
        boxShadow: open ? '0 0 0 3px rgba(124,58,237,0.15)' : '0 1px 2px rgba(0,0,0,0.05)',
      }}
    >
      <p className={`flex-1 truncate text-[14px] leading-[20px] ${value ? 'text-[#0a0a0a]' : 'text-[#737373]'}`}>{value ?? 'Wybierz przedmiot'}</p>
      <Img src={iChevSelect} />
    </div>
  )
}

function Popover({ options, hot }: { options: string[]; hot: string | null }) {
  return (
    <div className="orion-pop absolute left-0 right-0 top-[calc(100%+4px)] z-20 flex flex-col rounded-[8px] border border-[#e5e5e5] bg-white p-1 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]">
      {options.map((o) => (
        <p
          key={o}
          data-option={o}
          className="rounded-[6px] px-2 py-[6px] text-[14px] leading-[20px] text-[#0a0a0a] transition-colors duration-150"
          style={{ background: hot === o ? '#f5f5f5' : 'transparent' }}
        >
          {o}
        </p>
      ))}
    </div>
  )
}

function MonthRow({ month, d, openMonth, hot, hotOption }: { month: Month; d: Declaration; openMonth: Month | null; hot: string | null; hotOption: string | null }) {
  const values = d[month]
  const showEmpty = canAdd(d, month)
  return (
    <>
      <p className="flex h-9 items-center text-[14px] font-medium leading-[20px] text-[#0a0a0a]">{month}</p>
      {[0, 1, 2].map((i) => {
        const v = values[i]
        if (v)
          return (
            <div key={i} className="orion-pick flex items-center gap-1">
              <Select value={v} />
              <div className="flex size-8 items-center justify-center rounded-[8px]">
                <Img src={iTrash} />
              </div>
            </div>
          )
        if (i === values.length && showEmpty)
          return (
            <div key={i} className="relative flex">
              <Select open={openMonth === month} hot={hot === `slot-${month}`} target={month} />
              {openMonth === month && <Popover options={remaining(d)} hot={hotOption} />}
            </div>
          )
        return <div key={i} />
      })}
    </>
  )
}

function Section({ title, dates, months, ...rest }: { title: string; dates: string; months: readonly Month[]; d: Declaration; openMonth: Month | null; hot: string | null; hotOption: string | null }) {
  return (
    <div className="flex flex-col gap-4 rounded-[8px] border border-[#e5e5e5] bg-white p-4">
      <div className="flex items-center justify-between">
        <p className="text-[18px] font-medium leading-[27px] text-[#0a0a0a]">{title}</p>
        <p className="text-[16px] leading-[24px] text-[#737373]">{dates}</p>
      </div>
      <div className="grid grid-cols-[80px_repeat(3,203px)] gap-x-4 gap-y-2">
        {months.map((m) => (
          <MonthRow key={m} month={m} {...rest} />
        ))}
      </div>
    </div>
  )
}

const SEG_GAP = 4
const GROUP_GAP = 8

function Progress({ d }: { d: Declaration }) {
  const autumn = count(d, AUTUMN)
  const total = count(d, [...AUTUMN, ...SPRING])
  const spring = total - autumn
  const autumnSlots = Math.min(AUTUMN_MAX, Math.max(AUTUMN_MIN, autumn))
  // 13 equal segments; the spring group starts after the autumn slots
  const seg = `((100% - ${12 * SEG_GAP + (GROUP_GAP - SEG_GAP)}px) / 13)`
  const left = (i: number) => `calc(${seg} * ${i} + ${i * SEG_GAP + (i >= autumnSlots ? GROUP_GAP - SEG_GAP : 0)}px)`
  const color = (i: number) => {
    if (i < autumnSlots) return i < autumn ? (autumn >= AUTUMN_MIN ? '#059669' : '#7c3aed') : '#d4d4d4'
    return i - autumnSlots < spring ? (total === TOTAL ? '#059669' : '#7c3aed') : '#d4d4d4'
  }
  const move = `left 450ms ${ease}, background-color 350ms ease`
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-[18px] font-medium leading-[27px] text-[#0a0a0a]">Łącznie zadeklarowano</p>
        <p className="text-[18px] font-medium leading-[27px] text-[#0a0a0a]">
          {total}/{TOTAL} egzaminów
        </p>
      </div>
      <div className="relative h-[29px]">
        {Array.from({ length: TOTAL }, (_, i) => (
          <span key={i} className="absolute top-0 h-[5px] rounded-full" style={{ left: left(i), width: `calc(${seg})`, background: color(i), transition: move }} />
        ))}
        <p className="absolute left-0 top-[9px] text-[14px] leading-[20px] text-[#0a0a0a]">Sesja jesienna</p>
        <div className="absolute top-[9px] flex items-start gap-1 pr-2" style={{ right: `calc(100% - ${left(AUTUMN_MIN - 1)} - ${seg})` }}>
          <p className="text-[12px] leading-[16px] text-[#737373]">co najmniej 6</p>
          <span className="h-[10px] w-[15px] border-r border-b border-[#d4d4d4]" />
        </div>
        <p className="absolute top-[9px] text-[14px] leading-[20px] text-[#0a0a0a]" style={{ left: left(autumnSlots), transition: `left 450ms ${ease}` }}>
          Sesja wiosenna
        </p>
      </div>
    </div>
  )
}

export function DeclarationDialog({
  d,
  openMonth,
  hot,
  hotOption,
}: {
  d: Declaration
  openMonth: Month | null
  hot: string | null
  hotOption: string | null
}) {
  const ready = count(d, [...AUTUMN, ...SPRING]) === TOTAL && count(d, AUTUMN) >= AUTUMN_MIN
  const shared = { d, openMonth, hot, hotOption }
  return (
    <div className="flex h-[760px] w-[800px] flex-col rounded-[10px] border border-[#e5e5e5] bg-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
      <div className="flex gap-2 p-4">
        <div className="flex flex-1 flex-col gap-2">
          <p className="text-[20px] font-semibold leading-[24px] text-[#0a0a0a]">Deklaracja terminów egzaminów: Hanna Kowalska</p>
          <p className="text-[14px] leading-[20px] text-[#737373]">Wskaż, w jakim miesiącu, które przedmioty dziecko będzie zdawać na egzaminie</p>
        </div>
        <Img src={iX} />
      </div>
      <div className="flex flex-1 flex-col gap-5 border-y border-[#e5e5e5] p-4">
        <Progress d={d} />
        <Section title="Sesja jesienna" dates="1.10.2026 – 15.12.2026" months={AUTUMN} {...shared} />
        <Section title="Sesja wiosenna" dates="18.01.2027 – 31.03.2027" months={SPRING} {...shared} />
      </div>
      <div className="flex justify-end gap-2 p-4">
        <div className="flex min-h-9 items-center rounded-[8px] border border-[#d4d4d4] bg-white/10 px-4 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          <p className="text-[14px] font-medium leading-[20px] text-[#0a0a0a]">Anuluj</p>
        </div>
        <div
          data-target="submit"
          className="flex min-h-9 items-center gap-2 rounded-[8px] px-4 py-2 transition-[opacity,background-color] duration-300"
          style={{ background: hot === 'submit' ? '#6d28d9' : '#7c3aed', opacity: ready ? 1 : 0.5 }}
        >
          <p className="text-[14px] font-medium leading-[20px] text-[#fafafa]">Prześlij deklarację</p>
          <Img src={iCheckWhite} />
        </div>
      </div>
    </div>
  )
}
