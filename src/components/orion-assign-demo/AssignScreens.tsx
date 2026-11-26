/* Orion secretariat – assigning recruited students (ORION – Sekretariat, flow 40004209:189574).
   Hand-built and restyled to the Orion polish (violet, dark sidebar); data made consistent across the steps. */
import type { ReactNode } from 'react'
import logo from '../orion-exam-demo/assets/6693e.svg'
import iPanel from '../orion-exam-demo/assets/0d9f7.svg'
import iHouse from '../orion-exam-demo/assets/d2337.svg'
import iRecruit from '../orion-exam-demo/assets/9dd3b.svg'
import iChevLeft from '../orion-exam-demo/assets/686f1.svg'
import iChevDown from '../orion-exam-demo/assets/b05bc.svg'
import iExams from '../orion-exam-demo/assets/163c5.svg'
import iDocs from '../orion-exam-demo/assets/95aed.svg'
import iInfo from '../orion-exam-demo/assets/c57ca.svg'
import iSettings from '../orion-exam-demo/assets/49a7e.svg'
import iProfile from '../orion-exam-demo/assets/767b9.svg'
import iKs from '../orion-exam-demo/assets/997d4.svg'

export const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

/* ---------- Icons (lucide, as used across the Orion design system) ---------- */

export function Ico({ size = 16, color = '#0a0a0a', width = 1.6, children }: { size?: number; color?: string; width?: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" className="block shrink-0">
      {children}
    </svg>
  )
}
export const I = {
  check: <path d="M20 6 9 17l-5-5" />,
  right: (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
  left: (
    <>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </>
  ),
  down: <path d="m6 9 6 6 6-6" />,
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  filter: (
    <>
      <path d="M3 6h18" />
      <path d="M7 12h10" />
      <path d="M10 18h4" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  user: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  school: (
    <>
      <path d="M14 22v-4a2 2 0 1 0-4 0v4" />
      <path d="m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10" />
      <path d="M18 5v17" />
      <path d="m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6" />
      <path d="M6 5v17" />
      <circle cx="12" cy="9" r="2" />
    </>
  ),
  division: (
    <>
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </>
  ),
  form: (
    <>
      <path d="M12.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v9.5" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </>
  ),
  archive: (
    <>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </>
  ),
  office: (
    <>
      <path d="m16 6 4 14" />
      <path d="M12 6v14" />
      <path d="M8 8v12" />
      <path d="M4 4v16" />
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
  truck: (
    <>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </>
  ),
  feather: (
    <>
      <path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z" />
      <path d="M16 8 2 22" />
      <path d="M17.5 15H9" />
    </>
  ),
  done: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
}

function Img({ src, size = 16 }: { src: string; size?: number }) {
  return <img alt="" src={src} className="block shrink-0" style={{ width: size, height: size }} />
}

/* ---------- Data ---------- */

export type School = 'URS' | 'POL' | 'AND'
export const SCHOOLS: { id: School; name: string; taken: number; full?: boolean }[] = [
  { id: 'URS', name: 'SP Ursa (URS)', taken: 24 },
  { id: 'POL', name: 'SP Polaris (POL)', taken: 78 },
  { id: 'AND', name: 'SP Andromeda (AND)', taken: 96, full: true },
]
export const SCHOOL_CAP = 96

type Origin = 'Formularz' | 'Archiwum' | 'Sekretariat'
export type Student = { name: string; grade: number; ks: boolean; coop: string; origin: Origin }

// Alphabetical, surname first, as the product lists them
export const APPLICANTS: Student[] = [
  { name: 'Dąbrowski Igor', grade: 3, ks: false, coop: 'Nie', origin: 'Sekretariat' },
  { name: 'Kamiński Leon', grade: 7, ks: true, coop: 'Jelenie', origin: 'Formularz' },
  { name: 'Kowalczyk Ida', grade: 4, ks: false, coop: 'Misie', origin: 'Archiwum' },
  { name: 'Lewandowska Maja', grade: 2, ks: true, coop: 'Żabki', origin: 'Archiwum' },
  { name: 'Mazur Filip', grade: 5, ks: true, coop: 'Kapibary', origin: 'Formularz' },
  { name: 'Michalski Szymon', grade: 2, ks: true, coop: 'Nie', origin: 'Formularz' },
  { name: 'Nowak Zofia', grade: 1, ks: false, coop: 'Nie', origin: 'Formularz' },
  { name: 'Pawlak Olga', grade: 6, ks: false, coop: 'Nie', origin: 'Sekretariat' },
  { name: 'Rutkowski Tymon', grade: 3, ks: true, coop: 'Kapibary', origin: 'Formularz' },
  { name: 'Sikora Lena', grade: 4, ks: false, coop: 'Żabki', origin: 'Sekretariat' },
  { name: 'Wiśniewski Antoni', grade: 1, ks: false, coop: 'Misie', origin: 'Formularz' },
  { name: 'Wójcik Kuba', grade: 5, ks: false, coop: 'Nie', origin: 'Formularz' },
  { name: 'Zając Nina', grade: 8, ks: true, coop: 'Jelenie', origin: 'Archiwum' },
  { name: 'Zielińska Hanna', grade: 2, ks: true, coop: 'Nie', origin: 'Sekretariat' },
]

export type Div = 'A' | 'B' | 'C'
export const DIV_NAMES: Record<Div, string> = { A: 'Integracyjny', B: 'Zwykły', C: 'Specjalny' }
export const DIV_CAP = 12
// Places already taken in each school's grade, before this batch
export const DIV_TAKEN: Record<string, Record<Div, number>> = {
  'URS-1': { A: 6, B: 9, C: 12 },
  'URS-2': { A: 9, B: 10, C: 12 },
  'POL-1': { A: 10, B: 8, C: 11 },
  'POL-2': { A: 7, B: 11, C: 10 },
  'AND-1': { A: 12, B: 12, C: 12 },
  'AND-2': { A: 12, B: 12, C: 12 },
}
export const NO_DIV: Record<string, number> = { 'URS-1': 2, 'URS-2': 1, 'POL-1': 0, 'POL-2': 0, 'AND-1': 0, 'AND-2': 0 }

// A grade's divisions in one school, as options – also shown beside a school while choosing it
export function divOptions(key: string, add: Partial<Record<Div, number>> = {}): Option[] {
  const opts: Option[] = (['A', 'B', 'C'] as Div[]).map((d) => {
    const n = DIV_TAKEN[key][d] + (add[d] ?? 0)
    return { id: d, label: <DivLabel div={d} />, meta: n >= DIV_CAP ? 'Pełny' : `${n}/${DIV_CAP}`, disabled: n >= DIV_CAP }
  })
  opts.push({ id: '-', label: <DivLabel div="-" />, meta: String(NO_DIV[key]) })
  return opts
}

/* ---------- Shell ---------- */

function NavItem({ icon, label, trail, bold }: { icon: ReactNode; label: string; trail?: string; bold?: boolean }) {
  return (
    <div className="flex w-full items-center gap-2 rounded-[6px] px-3 py-2">
      {icon}
      <p className={`flex-1 truncate text-[14px] leading-[20px] ${bold ? 'font-medium text-[#fafafa]' : 'text-[#d4d4d4]'}`}>{label}</p>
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

const light = '#d4d4d4'

// `area` picks which section is open: assigning (Rekrutacja) or the exam year (Egzaminy)
export function Sidebar({ area = 'assign' }: { area?: 'assign' | 'exams' }) {
  const recruit = area === 'assign'
  return (
    <div className="flex h-full w-[272px] shrink-0 flex-col border-r border-[#404040] bg-[#1e1b4b]">
      <div className="flex h-14 items-center justify-between border-b border-[#404040] px-4 py-3">
        <img alt="" src={logo} className="ml-[9px] block h-[18.3px]" />
        <div className="flex size-9 items-center justify-center rounded-[8px]">
          <Img src={iPanel} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 px-4 py-5">
        <NavItem icon={<Img src={iHouse} />} label="Strona główna" />
        <NavItem icon={<Img src={iRecruit} />} label="Rekrutacja" trail={recruit ? iChevDown : iChevLeft} bold={recruit} />
        {recruit && (
          <div className="flex w-full flex-col">
            <SubItem label="Zgłoszenia" />
            <SubItem label="Lista rezerwowa" />
            <SubItem label="Przypisywanie" active />
            <SubItem label="Dodaj ucznia" />
          </div>
        )}
        <NavItem icon={<Ico color={light}>{I.grid}</Ico>} label="Zarządzanie" trail={iChevLeft} />
        <NavItem icon={<Img src={iExams} />} label="Egzaminy" trail={recruit ? iChevLeft : iChevDown} bold={!recruit} />
        {!recruit && (
          <div className="flex w-full flex-col">
            <SubItem label="Rok egzaminacyjny" active />
            <SubItem label="Egzaminatorzy" />
            <SubItem label="Uczniowie egzaminowani" />
          </div>
        )}
        <NavItem icon={<Img src={iDocs} />} label="Dokumenty" trail={iChevLeft} />
        <NavItem icon={<Ico color={light}>{I.truck}</Ico>} label="Wysyłki" />
        <NavItem icon={<Ico color={light}>{I.feather}</Ico>} label="SPE System" />
      </div>
      <div className="flex flex-col gap-1 border-t border-[#404040] px-4 py-3">
        <NavItem icon={<Img src={iInfo} />} label="Instrukcje użytkowania" />
        <NavItem icon={<Img src={iSettings} />} label="Ustawienia" />
        <NavItem icon={<Img src={iProfile} />} label="Profil" />
      </div>
    </div>
  )
}

export function PageHeader() {
  return (
    <div className="flex flex-col gap-1 whitespace-nowrap">
      <p className="text-[30px] font-semibold leading-[30px] tracking-[-1px] text-[#0a0a0a]">Przypisywanie</p>
      <p className="text-[16px] leading-[24px] text-[#737373]">Przydzielaj nowych uczniów do szkół i oddziałów</p>
    </div>
  )
}

const STEPS = [
  { label: 'Wybierz uczniów', icon: I.users },
  { label: 'Przypisz do szkół', icon: I.school },
  { label: 'Przypisz do oddziałów', icon: I.division },
]

export function Stepper({ active }: { active: number }) {
  return (
    <div className="flex w-full gap-2">
      {STEPS.map((s, i) => {
        const done = i < active
        const on = i === active
        return (
          <div key={s.label} className="flex flex-1 flex-col gap-2">
            <div className="relative flex size-9 items-center justify-center">
              <span className="absolute transition-opacity duration-500" style={{ opacity: done ? 1 : 0 }}>
                <Ico color="#7c3aed" width={2}>
                  {I.check}
                </Ico>
              </span>
              <span className="absolute transition-opacity duration-500" style={{ opacity: done ? 0 : 1 }}>
                <Ico color={on ? '#7c3aed' : '#a3a3a3'}>{s.icon}</Ico>
              </span>
            </div>
            <div className="flex flex-col gap-[14px]">
              <div className="relative h-[5px] overflow-hidden rounded-full bg-[#d4d4d4]">
                <span className="absolute inset-y-0 left-0 rounded-full bg-[#7c3aed]" style={{ width: done || on ? '100%' : '0%', transition: `width 700ms ${ease}` }} />
              </div>
              <div className="flex flex-col px-1 transition-[color,opacity] duration-500" style={{ color: on ? '#6d28d9' : '#0a0a0a', opacity: on ? 1 : 0.5 }}>
                <p className="text-[12px] leading-[16px]">KROK {i + 1}</p>
                <p className={`whitespace-nowrap text-[16px] leading-[24px] ${on ? 'font-semibold' : ''}`}>{s.label}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ---------- Pieces ---------- */

export function Btn({ kind, children, hot, target, icon, iconRight, disabled }: { kind: 'primary' | 'secondary' | 'outline'; children: ReactNode; hot?: boolean; target?: string; icon?: ReactNode; iconRight?: ReactNode; disabled?: boolean }) {
  const styles = {
    primary: { background: hot ? '#6d28d9' : '#7c3aed', color: '#fafafa', border: '1px solid transparent' },
    secondary: { background: hot ? '#e5e5e5' : '#f5f5f5', color: '#171717', border: '1px solid transparent' },
    outline: { background: hot ? '#f5f5f5' : '#ffffff', color: '#0a0a0a', border: '1px solid #d4d4d4' },
  }[kind]
  return (
    <div data-target={target} className="flex min-h-9 items-center gap-2 whitespace-nowrap rounded-[8px] px-4 py-2 transition-[background-color,opacity] duration-300" style={{ ...styles, opacity: disabled ? 0.5 : 1 }}>
      {icon}
      <p className="text-[14px] font-medium leading-[20px]">{children}</p>
      {iconRight}
    </div>
  )
}

function OriginBadge({ origin }: { origin: Origin }) {
  const icon = origin === 'Formularz' ? I.form : origin === 'Archiwum' ? I.archive : I.office
  return (
    <span className="flex w-fit items-center gap-1 rounded-[8px] bg-[#f5f5f5] px-2 py-[2px]">
      <Ico size={12} color="#171717" width={2}>
        {icon}
      </Ico>
      <span className="text-[12px] leading-[16px] text-[#171717]">{origin}</span>
    </span>
  )
}

function Checkbox({ on }: { on: boolean }) {
  return (
    <span
      className="flex size-4 items-center justify-center rounded-[4px] border transition-colors duration-200"
      style={{ background: on ? '#7c3aed' : '#fff', borderColor: on ? '#7c3aed' : '#d4d4d4' }}
    >
      <span className="transition-opacity duration-200" style={{ opacity: on ? 1 : 0 }}>
        <Ico size={12} color="#fff" width={3}>
          {I.check}
        </Ico>
      </span>
    </span>
  )
}

export function Select({ value, placeholder, open, hot, target }: { value?: ReactNode; placeholder: string; open?: boolean; hot?: boolean; target?: string }) {
  return (
    <div
      data-slot={target}
      className="flex h-8 w-full items-center gap-2 rounded-[8px] border bg-white py-1 pl-2 pr-2 transition-[border-color,box-shadow] duration-200"
      style={{
        borderColor: open ? '#a78bfa' : hot ? '#d4d4d4' : '#e5e5e5',
        boxShadow: open ? '0 0 0 3px rgba(124,58,237,0.15)' : '0 1px 2px rgba(0,0,0,0.05)',
      }}
    >
      <div className={`flex flex-1 items-center gap-2 truncate text-[14px] leading-[20px] ${value ? 'text-[#0a0a0a]' : 'text-[#737373]'}`}>{value ?? placeholder}</div>
      <Ico color="#737373">{I.down}</Ico>
    </div>
  )
}

export type Option = { id: string; label: ReactNode; meta: string; disabled?: boolean }

const ROW = 32

export function Popover({ options, hot, divider, aside }: { options: Option[]; hot: string | null; divider?: number; aside?: (id: string) => Option[] | null }) {
  const hotIndex = options.findIndex((o) => o.id === hot)
  const side = hot && aside ? aside(hot) : null
  return (
    <div className="orion-pop absolute left-0 right-0 top-[calc(100%+4px)] z-20 flex flex-col rounded-[8px] border border-[#e5e5e5] bg-white p-1 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]">
      {side && (
        // What the hovered school offers this student's grade
        <div key={hot} className="absolute right-[calc(100%+8px)] h-0 w-[210px]" style={{ top: hotIndex * ROW }}>
          <Popover options={side} hot={null} divider={3} />
        </div>
      )}
      {options.map((o, i) => (
        <div key={o.id}>
          {divider === i && <div className="-mx-1 my-1 h-px bg-[#e5e5e5]" />}
          <div
            data-option={o.id}
            className="flex items-center justify-between gap-3 rounded-[6px] px-2 py-[6px] transition-colors duration-150"
            style={{ background: hot === o.id && !o.disabled ? '#f5f5f5' : 'transparent', opacity: o.disabled ? 0.45 : 1 }}
          >
            <div className="flex items-center gap-2 whitespace-nowrap text-[14px] leading-[20px] text-[#0a0a0a]">{o.label}</div>
            <p className="whitespace-nowrap text-[14px] leading-[20px] text-[#737373]">{o.meta}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function DivLabel({ div }: { div: Div | '-' }) {
  return (
    <>
      <span className="flex size-5 items-center justify-center rounded-[4px] bg-[#f5f5f5] text-[10px] font-semibold leading-none text-[#404040]">{div === '-' ? '–' : div}</span>
      {div === '-' ? 'Bez oddziału' : DIV_NAMES[div]}
    </>
  )
}

// +n chips: all students, students without KS, students with KS
export function Counts({ all, plain, ks, muted }: { all: number; plain: number; ks: number; muted?: boolean }) {
  const chip = (n: number, icon: ReactNode) => (
    <span className={`flex items-center gap-1 rounded-[6px] px-[6px] py-[2px] text-[12px] font-medium leading-[16px] text-[#0a0a0a] ${muted ? 'bg-[#e5e5e5]' : 'bg-[#f5f5f5]'}`}>
      {n ? `+${n}` : '–'}
      {icon}
    </span>
  )
  return (
    <div className="flex items-center gap-[6px]">
      {chip(all, <Ico size={12} color="#525252" width={2}>{I.users}</Ico>)}
      {chip(plain, <Ico size={12} color="#525252" width={2}>{I.user}</Ico>)}
      {chip(ks, <img alt="" src={iKs} className="block size-3 grayscale" style={{ filter: 'grayscale(1) brightness(0.55)' }} />)}
    </div>
  )
}

/* ---------- Step 1 – pick students ---------- */

export function PickTable({ picked, hot }: { picked: Set<string>; hot: string | null }) {
  const cols = 'grid grid-cols-[32px_minmax(0,1.6fr)_minmax(0,0.9fr)_minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1fr)] items-center'
  return (
    <div className="flex h-full flex-col gap-4 rounded-[8px] border border-[#e5e5e5] bg-white p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-[274px] items-center gap-2 overflow-hidden rounded-[8px] border border-[#e5e5e5] px-3">
          <Ico color="#737373">{I.search}</Ico>
          <p className="shrink-0 whitespace-nowrap text-[14px] leading-[20px] text-[#737373]">Wpisz imię, nazwisko lub kod ucznia</p>
        </div>
        <span className="h-8 w-px bg-[#e5e5e5]" />
        <div className="flex h-8 items-center gap-2 rounded-[8px] border border-[#d4d4d4] px-3 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          <Ico>{I.filter}</Ico>
          <p className="text-[14px] font-medium leading-[20px] text-[#0a0a0a]">Filtry</p>
        </div>
      </div>
      <div className="flex flex-col">
        <div className={`${cols} h-9 border-b border-[#e5e5e5] text-[14px] leading-[20px] text-[#737373]`}>
          <span className="pl-2">
            <Checkbox on={false} />
          </span>
          <p>Nazwisko i imię</p>
          <p>Klasa</p>
          <p>KS</p>
          <p>Kooperatywy</p>
          <p>Pochodzenie</p>
        </div>
        {APPLICANTS.map((s) => {
          const on = picked.has(s.name)
          return (
            <div
              key={s.name}
              data-row={s.name}
              className={`${cols} h-[38px] border-b border-[#e5e5e5] text-[14px] leading-[20px] text-[#0a0a0a] transition-colors duration-200`}
              style={{ background: on ? '#f5f3ff' : hot === `row-${s.name}` ? '#fafafa' : 'transparent' }}
            >
              <span className="pl-2" data-check={s.name}>
                <Checkbox on={on} />
              </span>
              <p className="truncate">{s.name}</p>
              <p>{s.grade}</p>
              <p>{s.ks ? 'Tak' : 'Nie'}</p>
              <p>{s.coop}</p>
              <OriginBadge origin={s.origin} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- Step 2 – schools ---------- */

export function SchoolTable({
  students,
  schools,
  open,
  hot,
  hotOption,
  taken,
}: {
  students: Student[]
  schools: Record<string, School | undefined>
  open: string | null
  hot: string | null
  hotOption: string | null
  taken: Record<School, number>
}) {
  const cols = 'grid grid-cols-[minmax(0,1.6fr)_minmax(0,0.7fr)_minmax(0,0.7fr)_minmax(0,0.9fr)_210px] items-center gap-x-2'
  const options: Option[] = SCHOOLS.map((s) => ({
    id: s.id,
    label: s.name,
    meta: s.full ? 'Pełna' : `${taken[s.id]}/${SCHOOL_CAP}`,
    disabled: s.full,
  }))
  return (
    <div className="flex h-full flex-col rounded-[8px] border border-[#e5e5e5] bg-white p-4">
      <div className={`${cols} h-9 border-b border-[#e5e5e5] px-2 text-[14px] leading-[20px] text-[#737373]`}>
        <p>Nazwisko i imię</p>
        <p>Klasa</p>
        <p>KS</p>
        <p>Kooperatywy</p>
        <p>Szkoła</p>
      </div>
      {students.map((s) => {
        const v = schools[s.name]
        return (
          <div key={s.name} className={`${cols} h-[38px] border-b border-[#e5e5e5] px-2 text-[14px] leading-[20px] text-[#0a0a0a]`}>
            <p className="truncate">{s.name}</p>
            <p>{s.grade}</p>
            <p>{s.ks ? 'Tak' : 'Nie'}</p>
            <p>{s.coop}</p>
            <div className="relative">
              <Select value={v ? SCHOOLS.find((x) => x.id === v)!.name : undefined} placeholder="Wybierz szkołę" open={open === s.name} hot={hot === `slot-${s.name}`} target={`school:${s.name}`} />
              {open === s.name && <Popover options={options} hot={hotOption} aside={(id) => divOptions(`${id}-${s.grade}`)} />}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ---------- Step 3 – divisions ---------- */

export type Group = { school: School; grade: number; students: Student[] }

export function DivisionGroups({
  groups,
  divs,
  open,
  hot,
  hotOption,
}: {
  groups: Group[]
  divs: Record<string, Div | undefined>
  open: string | null
  hot: string | null
  hotOption: string | null
}) {
  const cols = 'grid grid-cols-[minmax(0,1.6fr)_minmax(0,0.8fr)_minmax(0,1fr)_280px] items-center gap-x-2'
  const bySchool = (['URS', 'POL'] as School[]).map((id) => ({ id, groups: groups.filter((g) => g.school === id) })).filter((x) => x.groups.length)
  const tally = (list: Student[]) => ({ all: list.length, plain: list.filter((s) => !s.ks).length, ks: list.filter((s) => s.ks).length })
  return (
    <div className="flex h-full flex-col gap-4 rounded-[8px] border border-[#e5e5e5] bg-white p-4">
      {bySchool.map(({ id, groups: gs }) => (
        <div key={id} className="flex flex-col gap-2">
          <div className="flex h-10 items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <Ico color="#525252">{I.down}</Ico>
              <p className="text-[14px] font-medium leading-[20px] text-[#0a0a0a]">{SCHOOLS.find((s) => s.id === id)!.name}</p>
            </div>
            <Counts {...tally(gs.flatMap((g) => g.students))} />
          </div>
          {gs.map((g) => {
            const key = `${g.school}-${g.grade}`
            const add: Partial<Record<Div, number>> = {}
            for (const st of g.students) {
              const d = divs[st.name]
              if (d) add[d] = (add[d] ?? 0) + 1
            }
            const options = divOptions(key, add)
            return (
              <div key={key} className="rounded-[8px] border border-[#e5e5e5]">
                <div className="flex h-10 items-center justify-between rounded-t-[8px] bg-[#f5f5f5] px-4">
                  <p className="text-[14px] font-semibold leading-[20px] text-[#0a0a0a]">Klasa {g.grade}</p>
                  <Counts {...tally(g.students)} muted />
                </div>
                <div className="px-2 pb-1">
                  <div className={`${cols} h-9 border-b border-[#e5e5e5] px-2 text-[14px] leading-[20px] text-[#737373]`}>
                    <p>Nazwisko i imię</p>
                    <p>KS</p>
                    <p>Kooperatywy</p>
                    <p>Oddział</p>
                  </div>
                  {g.students.map((s, i) => {
                    const v = divs[s.name]
                    return (
                      <div key={s.name} className={`${cols} h-[38px] px-2 text-[14px] leading-[20px] text-[#0a0a0a] ${i < g.students.length - 1 ? 'border-b border-[#e5e5e5]' : ''}`}>
                        <p className="truncate">{s.name}</p>
                        <p>{s.ks ? 'Tak' : 'Nie'}</p>
                        <p>{s.coop}</p>
                        <div className="relative">
                          <Select value={v ? <DivLabel div={v} /> : undefined} placeholder="Wybierz oddział" open={open === s.name} hot={hot === `slot-${s.name}`} target={`div:${s.name}`} />
                          {open === s.name && <Popover options={options} hot={hotOption} divider={3} />}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

/* ---------- Summary + done ---------- */

export function Summary({ groups, hot }: { groups: Group[]; hot: string | null }) {
  const tally = (list: Student[]) => ({ all: list.length, plain: list.filter((s) => !s.ks).length, ks: list.filter((s) => s.ks).length })
  const all = groups.flatMap((g) => g.students)
  return (
    <div className="flex w-[410px] flex-col rounded-[10px] border border-[#e5e5e5] bg-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
      <div className="flex gap-2 p-4">
        <div className="flex flex-1 flex-col gap-2">
          <p className="text-[20px] font-semibold leading-[24px] text-[#0a0a0a]">Podsumowanie</p>
          <p className="text-[14px] leading-[20px] text-[#737373]">Zobacz, jak zostaną przypisani uczniowie</p>
        </div>
        <Ico color="#525252">{I.x}</Ico>
      </div>
      <div className="flex flex-col gap-4 border-y border-[#e5e5e5] p-4">
        {(['POL', 'URS'] as School[]).map((id) => {
          const gs = groups.filter((g) => g.school === id)
          return (
            <div key={id} className="overflow-hidden rounded-[8px] border border-[#e5e5e5]">
              <div className="flex items-center justify-between bg-[#f5f5f5] px-4 py-2">
                <p className="text-[14px] font-medium leading-[20px] text-[#0a0a0a]">{SCHOOLS.find((s) => s.id === id)!.name}</p>
                <Counts {...tally(gs.flatMap((g) => g.students))} muted />
              </div>
              {gs.map((g, i) => (
                <div key={g.grade} className={`mx-2 flex items-center justify-between px-2 py-2 ${i < gs.length - 1 ? 'border-b border-[#e5e5e5]' : ''}`}>
                  <p className="text-[14px] leading-[20px] text-[#0a0a0a]">Klasa {g.grade}</p>
                  <Counts {...tally(g.students)} />
                </div>
              ))}
            </div>
          )
        })}
        <div className="flex items-center justify-between border-t border-[#e5e5e5] px-4 pt-4">
          <p className="text-[14px] font-medium leading-[20px] text-[#0a0a0a]">Łącznie:</p>
          <Counts {...tally(all)} />
        </div>
      </div>
      <div className="flex justify-end gap-2 p-4">
        <Btn kind="outline">Zmień</Btn>
        <Btn kind="primary" hot={hot === 'confirm'} target="confirm" iconRight={<Ico color="#fafafa">{I.check}</Ico>}>
          Potwierdź
        </Btn>
      </div>
    </div>
  )
}

export function AllDone() {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <Ico size={40} color="#7c3aed" width={1.6}>
        {I.done}
      </Ico>
      <p className="text-[20px] font-semibold leading-[28px] text-[#0a0a0a]">Jesteś na bieżąco</p>
      <p className="text-[14px] leading-[20px] text-[#737373]">
        Wszyscy uczniowie zostali przypisani do szkół.
        <br />
        Jeśli pojawią się nowi, zobaczysz ich tutaj.
      </p>
    </div>
  )
}

export const arrowRight = <Ico color="#fafafa">{I.right}</Ico>
export const arrowLeft = <Ico color="#171717">{I.left}</Ico>
export const checkWhite = <Ico color="#fafafa">{I.check}</Ico>
