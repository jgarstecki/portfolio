/* DriftHub – the design system on one sheet (chapter 02).
   Every piece is a live element built in the kit's tokens and type (no bitmaps), restyled after the DriftHub UI kit in
   Figma. They sit in three loose groups the way the site uses them: browsing and filters on the left, listings in the
   middle, scheduling, item actions and the sell form on the right. The data matches the other demos (BMW M3 E92,
   Trening z Drift Team on 18 April). The board is 1440×900 and scales with the page. */
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { C, I, Ico, Photo, Solid, sans, wide } from './kit'
import carM3 from './assets/cars/m3-yellow.webp'
import evTeam from './assets/events/drift-team.webp'

const W = 1440
const H = 900

const FIELD = '#262626'
const RULE = '#5c5c5c'

export default function KitShowcase() {
  const box = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(0)

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setK(e.contentRect.width / W))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div
      ref={box}
      role="img"
      aria-label="DriftHub design system on one sheet: search, dropdown, range slider, filter chips, checkboxes, radios and a switch; breadcrumbs, tabs, a car card and an event card with badges, buttons and pagination; a date picker, tooltip, icon buttons, context menu, a sell-form stepper, upload progress, a required checkbox and a success toast."
      className="relative w-full overflow-hidden rounded-corner"
      style={{ aspectRatio: `${W} / ${H}`, background: C.bg }}
    >
      <div
        className="absolute left-0 top-0 flex origin-top-left gap-[44px] px-[56px] py-[56px]"
        style={{ ...sans, width: W, height: H, transform: `scale(${k})`, color: C.text }}
      >
        {/* Browse and filter */}
        <div className="flex w-[290px] shrink-0 flex-col gap-6">
          <Search />
          <Dropdown />
          <Range />
          <Chips />
          <Filters />
        </div>

        {/* Listings */}
        <div className="flex w-[640px] shrink-0 flex-col">
          <Breadcrumbs />
          <Tabs />
          <div className="mt-6 grid grid-cols-2 gap-5">
            <CarCard />
            <EventCard />
          </div>
          <div className="mt-5 flex justify-center">
            <Pagination />
          </div>
          <div className="mt-7 flex flex-wrap gap-[10px]">
            <Btn kind="primary" icon={I.flag}>Skontaktuj się</Btn>
            <Btn kind="secondary" icon={I.eye}>Obserwuj</Btn>
            <Btn kind="tertiary" icon={I.share}>Udostępnij</Btn>
            <Btn kind="outline" icon={I.cal}>Zapisz się</Btn>
            <Btn kind="ghost" icon={I.warn}>Zgłoś</Btn>
            <Btn kind="danger" icon={trash}>Usuń ogłoszenie</Btn>
            <Btn kind="dangerGhost" icon={I.logout}>Wyloguj</Btn>
          </div>
        </div>

        {/* Schedule, item actions, sell form */}
        <div className="flex flex-1 flex-col gap-[18px]">
          <DatePicker />
          <div className="flex items-end justify-between">
            <ContextMenu />
            <IconButtons />
          </div>
          <Stepper />
          <Upload />
          <Terms />
          <Toast />
        </div>
      </div>
    </div>
  )
}

/* ---------- Glyphs the kit doesn't have ---------- */

const chevL = <path d="m15 18-6-6 6-6" />
const x = (
  <>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </>
)
const check = <path d="M20 6 9 17l-5-5" />
const trash = (
  <>
    <path d="M3 6h18" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </>
)
const image = (
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
  </>
)
const tag = (
  <>
    <path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z" />
    <circle cx="7.5" cy="7.5" r="1" />
  </>
)

/* ---------- Primitives ---------- */

function Label({ children, color = C.text }: { children: ReactNode; color?: string }) {
  return (
    <span className="mb-2 block text-[14px]" style={{ color }}>
      {children}
    </span>
  )
}

function Box({ edge = RULE, bg = FIELD, className = '', style, children }: { edge?: string; bg?: string; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={`flex h-[46px] items-center gap-3 border-b px-3 text-[16px] ${className}`} style={{ background: bg, borderColor: edge, ...style }}>
      {children}
    </div>
  )
}

function Checkbox({ on, error }: { on?: boolean; error?: boolean }) {
  return (
    <span
      className="flex size-5 shrink-0 items-center justify-center"
      style={{ background: on ? C.red : 'transparent', border: on ? 'none' : `2px solid ${error ? C.red : C.text}` }}
    >
      {on && <Ico size={14} width={3}>{check}</Ico>}
    </span>
  )
}

function Radio({ on }: { on?: boolean }) {
  return (
    <span className="flex size-5 shrink-0 items-center justify-center rounded-full" style={{ border: `2px solid ${on ? C.red : C.text}` }}>
      {on && <span className="size-[10px] rounded-full" style={{ background: C.red }} />}
    </span>
  )
}

function Switch({ on }: { on?: boolean }) {
  return (
    <span className="relative flex h-5 w-10 shrink-0 items-center">
      <span className="h-2 w-full" style={{ background: on ? '#7e0e02' : C.line }} />
      <span className="absolute top-0 size-5" style={{ left: on ? 20 : 0, background: on ? C.red : '#8a8a8a' }} />
    </span>
  )
}

type Kind = 'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost' | 'danger' | 'dangerGhost'
const BTN: Record<Kind, CSSProperties> = {
  primary: { background: C.red, color: C.text },
  secondary: { background: C.text, color: C.bg },
  tertiary: { background: C.chip, color: C.text },
  outline: { boxShadow: `inset 0 0 0 1px ${RULE}`, color: C.text },
  ghost: { color: C.text },
  danger: { background: '#3a0904', color: C.red },
  dangerGhost: { color: C.red },
}
function Btn({ kind, icon, children }: { kind: Kind; icon: ReactNode; children: ReactNode }) {
  return (
    <span className="flex h-[46px] items-center gap-2 whitespace-nowrap px-4 text-[16px]" style={BTN[kind]}>
      <Ico size={17}>{icon}</Ico>
      {children}
    </span>
  )
}

/* ---------- Browse and filter ---------- */

function Search() {
  return (
    <div>
      <Label>Szukaj</Label>
      <Box>
        <Ico size={18} color={C.muted}>{I.search}</Ico>
        <span style={{ color: C.faint }}>Marka, model, miasto</span>
      </Box>
    </div>
  )
}

function Dropdown() {
  const opts = ['BMW', 'Nissan', 'Toyota', 'Mazda']
  return (
    <div className="relative">
      <Label>Marka</Label>
      <Box edge={C.red}>
        <span className="flex-1">BMW</span>
        <span className="rotate-180" style={{ color: C.muted }}>
          <Ico size={16}>{I.chevD}</Ico>
        </span>
      </Box>
      <div className="py-1" style={{ background: FIELD, boxShadow: '0 16px 32px rgba(23,3,1,0.7)' }}>
        {opts.map((o, i) => (
          <div key={o} className="flex h-[42px] items-center justify-between px-3 text-[16px]" style={{ background: i === 1 ? C.chip : 'transparent' }}>
            {o}
            {i === 0 && <Ico size={16} color={C.red} width={2.4}>{check}</Ico>}
          </div>
        ))}
      </div>
    </div>
  )
}

function Range() {
  return (
    <div>
      <Label>Moc (KM)</Label>
      <div className="relative mb-4 mt-1 h-3">
        <span className="absolute inset-x-0 top-[5px] h-[2px]" style={{ background: C.line }} />
        <span className="absolute top-[5px] h-[2px]" style={{ left: '22%', right: '38%', background: C.red }} />
        <span className="absolute top-0 size-3" style={{ left: 'calc(22% - 6px)', background: C.text }} />
        <span className="absolute top-0 size-3" style={{ left: 'calc(62% - 6px)', background: C.text }} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[
          ['od', '250'],
          ['do', '500'],
        ].map(([l, v]) => (
          <Box key={l} className="text-[15px]">
            <span className="border-r pr-2 text-[12px]" style={{ color: C.muted, borderColor: RULE }}>
              {l}
            </span>
            {v}
          </Box>
        ))}
      </div>
    </div>
  )
}

export function Chips() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[14px]">
      {['BMW', '250–500 KM', 'Łódź'].map((c) => (
        <span key={c} className="flex h-8 items-center gap-2 pl-3 pr-2" style={{ background: C.chip }}>
          {c}
          <Ico size={14} color={C.muted}>{x}</Ico>
        </span>
      ))}
      <span className="px-1 underline underline-offset-4" style={{ color: C.muted }}>
        Wyczyść
      </span>
    </div>
  )
}

export function Filters() {
  const row = (ctl: ReactNode, t: string) => (
    <span className="flex items-center gap-3 text-[15px]">
      {ctl}
      {t}
    </span>
  )
  return (
    <div className="flex flex-col gap-[14px]">
      <div className="flex gap-6">
        {row(<Radio on />, 'Używany')}
        {row(<Radio />, 'Nowy')}
      </div>
      {row(<Checkbox on />, 'Tylko ze zdjęciami')}
      {row(<Checkbox />, 'Gotowy do jazdy')}
      <span className="flex items-center justify-between text-[15px]">
        Powiadom o nowych
        <Switch on />
      </span>
    </div>
  )
}

/* ---------- Listings ---------- */

function Breadcrumbs() {
  return (
    <nav className="flex items-center gap-2 text-[14px]">
      <span style={{ color: C.muted }}>Strona główna</span>
      <Ico size={13} color={C.faint}>{I.chevR}</Ico>
      <span style={{ color: C.muted }}>Driftcary</span>
      <Ico size={13} color={C.faint}>{I.chevR}</Ico>
      <span>BMW</span>
    </nav>
  )
}

function Tabs() {
  const tabs = [
    { t: 'Driftcary', n: 128, on: true },
    { t: 'Wydarzenia', n: 24 },
    { t: 'Miejscówki', n: 37 },
  ]
  return (
    <div className="mt-4 flex h-[50px] items-stretch border-b" style={{ borderColor: C.line }}>
      {tabs.map((tab) => (
        <span key={tab.t} className="relative mr-8 flex items-center gap-2 text-[16px]" style={{ color: tab.on ? C.text : C.muted }}>
          {tab.t}
          <span className="flex h-5 items-center px-[6px] text-[12px]" style={{ background: tab.on ? C.red : C.chip, color: C.text }}>
            {tab.n}
          </span>
          {tab.on && <span className="absolute inset-x-0 -bottom-px h-[2px]" style={{ background: C.red }} />}
        </span>
      ))}
      <span className="ml-auto flex items-center gap-2 text-[15px]" style={{ color: C.muted }}>
        <Ico size={15}>{I.sort}</Ico> Najnowsze <Ico size={14}>{I.chevD}</Ico>
      </span>
    </div>
  )
}

function Badge({ bg, color = C.text, border, children }: { bg?: string; color?: string; border?: string; children: ReactNode }) {
  return (
    <span className="flex h-[26px] items-center gap-[6px] px-[9px] text-[13px]" style={{ background: bg, color, border }}>
      {children}
    </span>
  )
}

export function CarCard() {
  return (
    <div className="border p-[14px]" style={{ borderColor: C.red }}>
      <div className="relative">
        <Photo src={carM3} className="h-[172px] w-full" />
        <span className="absolute left-2 top-2 flex gap-[6px]">
          <Badge bg={C.bg} color={C.red} border={`1px solid ${C.red}`}>
            {Solid.flame}
            Wyróżnione
          </Badge>
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between">
        <span className="text-[25px] font-bold leading-none" style={wide}>
          118 000 zł
        </span>
        <span style={{ color: C.red }}>{Solid.heart}</span>
      </div>
      <div className="mt-3 text-[22px] leading-[1.15]" style={wide}>
        BMW M3 E92
      </div>
      <div className="mt-3 text-[15px]" style={{ color: C.muted }}>
        2009 · 420 KM · 400 Nm
      </div>
      <div className="mt-2 flex gap-[6px]">
        <Badge bg={C.chip}>Dobry</Badge>
        <Badge bg="#16803c">Aktywne</Badge>
      </div>
      <div className="mt-4 flex items-center gap-2 text-[15px]">
        <Ico size={16} color={C.text}>{I.pin}</Ico>
        Łódź · 120 km stąd
      </div>
    </div>
  )
}

export function EventCard() {
  return (
    <div className="p-[14px]">
      <div className="relative">
        <Photo src={evTeam} className="h-[172px] w-full" />
        <span className="absolute left-2 top-2">
          <Badge bg="#185fa8">4 wolne miejsca</Badge>
        </span>
      </div>
      <div className="mt-4 text-[22px] leading-[1.15]" style={wide}>
        Trening z Drift Team
      </div>
      <div className="mt-4 flex flex-col gap-[10px] text-[15px]">
        <span className="flex items-center gap-2">
          {Solid.cal}
          18.04.2026
        </span>
        <span className="flex items-center gap-2">
          <Ico size={17}>{I.pin}</Ico>
          Tor Poznań, Przeźmierowo
        </span>
        <span className="flex items-center gap-2">
          <Ico size={17}>{tag}</Ico>
          Trening · 350 zł
        </span>
      </div>
    </div>
  )
}

function Pagination() {
  const items = ['1', '2', '3', '…', '11']
  return (
    <div className="flex items-center">
      <span className="flex size-[46px] items-center justify-center" style={{ color: C.faint }}>
        <Ico size={18}>{chevL}</Ico>
      </span>
      {items.map((p) => (
        <span key={p} className="flex size-[46px] items-center justify-center text-[16px]" style={{ background: p === '1' ? C.chip : 'transparent' }}>
          {p}
        </span>
      ))}
      <span className="flex size-[46px] items-center justify-center">
        <Ico size={18}>{I.chevR}</Ico>
      </span>
    </div>
  )
}

/* ---------- Schedule, item actions, sell form ---------- */

function DatePicker() {
  // The kit's _Date picker, day view: square, lowercase names, today in bold, the neighbouring months greyed.
  // April 2026 starts on a Wednesday, so March 30–31 lead and May 1–3 trail.
  const days = [
    { d: 30, out: true },
    { d: 31, out: true },
    ...Array.from({ length: 30 }, (_, i) => ({ d: i + 1, out: false })),
    { d: 1, out: true },
    { d: 2, out: true },
    { d: 3, out: true },
  ]
  const today = 18
  return (
    <div className="flex aspect-square flex-col px-4 pb-4 pt-5" style={{ background: C.chip, boxShadow: '0 16px 32px rgba(23,3,1,0.7)' }}>
      <div className="flex h-[30px] shrink-0 items-center justify-between px-2">
        <Ico size={16}>{chevL}</Ico>
        <span className="text-[17px]" style={wide}>
          kwi 2026
        </span>
        <Ico size={16}>{I.chevR}</Ico>
      </div>
      <div className="mt-2 grid flex-1 grid-cols-7 text-center text-[16px]" style={{ gridAutoRows: '1fr' }}>
        {['pn', 'wt', 'śr', 'czw', 'pt', 'sb', 'nd'].map((d) => (
          <span key={d} className="flex items-center justify-center text-[12px]" style={{ color: C.muted }}>
            {d}
          </span>
        ))}
        {days.map((x, i) => (
          <span
            key={i}
            className="flex items-center justify-center"
            style={{ color: x.out ? C.faint : C.text, fontWeight: !x.out && x.d === today ? 700 : 400 }}
          >
            {x.d}
          </span>
        ))}
      </div>
    </div>
  )
}

function ContextMenu() {
  const items = [
    { t: 'Edytuj ogłoszenie', i: I.pen, hover: true },
    { t: 'Promuj', raw: Solid.flame },
    { t: 'Wstrzymaj', i: I.pause },
    { t: 'Usuń', i: trash, danger: true },
  ]
  return (
    <div className="w-[200px] py-1 text-[14px]" style={{ background: FIELD, boxShadow: '0 16px 32px rgba(23,3,1,0.7)' }}>
      {items.map((it) => (
        <span
          key={it.t}
          className={`flex h-[36px] items-center gap-3 px-3 ${it.danger ? 'mt-1 border-t' : ''}`}
          style={{ background: it.hover ? C.chip : 'transparent', color: it.danger ? C.red : C.text, borderColor: C.line }}
        >
          <span className="flex w-4 justify-center">
            {'raw' in it ? it.raw : <Ico size={16}>{it.i}</Ico>}
          </span>
          {it.t}
        </span>
      ))}
    </div>
  )
}

function IconButtons() {
  const sq = 'flex size-10 items-center justify-center'
  return (
    <div className="relative flex flex-col items-end gap-2 pt-[50px]">
      <span className="absolute right-0 top-0 whitespace-nowrap px-3 py-2 text-[13px]" style={{ background: C.text, color: C.bg }}>
        Obserwuj
        <span className="absolute -bottom-[5px] right-[15px] size-[10px] rotate-45" style={{ background: C.text }} />
      </span>
      <div className="flex gap-2">
        <span className={sq} style={{ boxShadow: `inset 0 0 0 1px ${RULE}` }}>
          <Ico size={18}>{I.share}</Ico>
        </span>
        <span className={sq} style={{ background: C.red }}>
          {Solid.heart}
        </span>
      </div>
      <div className="flex gap-2">
        <span className={sq} style={{ boxShadow: `inset 0 0 0 1px ${RULE}`, color: C.faint }}>
          <Ico size={18}>{I.link}</Ico>
        </span>
        <span className={sq} style={{ boxShadow: `inset 0 0 0 1px ${RULE}` }}>
          <Ico size={18}>{I.copy}</Ico>
        </span>
      </div>
    </div>
  )
}

function Stepper() {
  const steps = [
    { t: 'Auto', s: 'done' },
    { t: 'Zdjęcia', s: 'now' },
    { t: 'Pakiet', s: 'next' },
  ] as const
  return (
    <div className="flex items-center">
      {steps.map((st, i) => (
        <div key={st.t} className="flex flex-1 items-center gap-2 last:flex-none">
          <span
            className="flex size-[26px] shrink-0 items-center justify-center text-[13px]"
            style={{
              ...wide,
              background: st.s === 'done' ? C.text : st.s === 'now' ? C.red : 'transparent',
              color: st.s === 'done' ? C.bg : st.s === 'now' ? C.text : C.muted,
              boxShadow: st.s === 'next' ? `inset 0 0 0 1px ${RULE}` : 'none',
            }}
          >
            {st.s === 'done' ? <Ico size={14} width={2.6}>{check}</Ico> : i + 1}
          </span>
          <span className="text-[14px]" style={{ color: st.s === 'next' ? C.muted : C.text }}>
            {st.t}
          </span>
          {i < steps.length - 1 && <span className="mx-2 h-px flex-1" style={{ background: st.s === 'done' ? C.text : C.line }} />}
        </div>
      ))}
    </div>
  )
}

function Upload() {
  return (
    <div className="flex items-center gap-3 px-3 py-[10px]" style={{ background: FIELD }}>
      <span className="flex size-9 shrink-0 items-center justify-center" style={{ background: C.chip }}>
        <Ico size={18} color={C.muted}>{image}</Ico>
      </span>
      <div className="flex flex-1 flex-col gap-[7px]">
        <div className="flex justify-between text-[13px]">
          <span>m3-bok.jpg</span>
          <span style={{ color: C.muted }}>68%</span>
        </div>
        <span className="relative block h-[3px]" style={{ background: C.line }}>
          <span className="absolute inset-y-0 left-0 w-[68%]" style={{ background: C.red }} />
        </span>
      </div>
      <Ico size={16} color={C.muted}>{x}</Ico>
    </div>
  )
}

function Terms() {
  return (
    <div className="flex flex-col gap-[6px]">
      <span className="flex items-center gap-3 text-[15px]">
        <Checkbox error />
        Akceptuję regulamin
      </span>
      <span className="flex items-center gap-[6px] pl-8 text-[13px]" style={{ color: C.red }}>
        <Ico size={14}>{I.warn}</Ico>
        To pole jest wymagane
      </span>
    </div>
  )
}

export function Toast() {
  return (
    <div className="flex items-start gap-3 border px-4 py-[14px] text-[14px] leading-[1.4]" style={{ background: '#05250f', borderColor: C.green, color: C.green }}>
      <span className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full" style={{ background: C.green, color: '#05250f' }}>
        <Ico size={13} width={3}>{check}</Ico>
      </span>
      <span className="flex-1">Ogłoszenie opublikowane. Znajdziesz je w panelu, w zakładce Moje auta.</span>
      <Ico size={16}>{x}</Ico>
    </div>
  )
}
