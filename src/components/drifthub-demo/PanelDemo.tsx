/* DriftHub – an event's organiser page (Moje wydarzenia › one event you run), signed in, at 1440×900.
   The one part of the panel the developer built on his own, straight from the kit. It is behind an approved event,
   so it is rebuilt from Jan's screenshot of the live page rather than observed:
   - the panel's sidebar with "Moje wydarzenia" current; a back link, the event title (34 extended), its date and
     head count, then Skopiuj link / Ustawienia (light), "+ Nowe ogłoszenie" (red) and "Odwołaj wydarzenie" (red text)
   - four counters in a bordered row: Potwierdzeni (of the places), Opłacone (with the sum collected), Obecność,
     Czekają (to accept / on the reserve list)
   - tabs Lista / Do akceptacji / Lista rezerwowa with counts, a search, Filtry and Alfabetycznie, then the table:
     avatar and name, phone, sign-up time, "U ciebie" (first time or a regular), Opłacone and Obecność checkboxes
     and a row menu
   Inferred, not in the screenshot: ticking a box updates its counter at once; the search filters as you type; the
   "Do akceptacji" tab uses the same table with Akceptuj / Odrzuć in place of the checkboxes. People, numbers and the
   event are fictional. */
import { useState, type ReactNode } from 'react'
import { C, DemoStage, FrameLines, wide, type Api } from './kit'
import { NewHeader } from './Menu'

const LEGEND = ['The event at a glance', 'Mark who paid', 'Check people in', 'Find someone', 'Accept sign-ups']

const MUTED = 'rgba(250,250,250,0.6)'
const HOVER = '#2b2b2b'
const line = { borderColor: C.line }

// Icons from the live panel
const P = {
  grid: 'M2 2h9v7H2zm11 0h9v11h-9zM2 11h9v11H2zm11 4h9v7h-9z',
  car: 'm5 11l1.5-4.5h11L19 11m-1.5 5a1.5 1.5 0 0 1-1.5-1.5a1.5 1.5 0 0 1 1.5-1.5a1.5 1.5 0 0 1 1.5 1.5a1.5 1.5 0 0 1-1.5 1.5m-11 0A1.5 1.5 0 0 1 5 14.5A1.5 1.5 0 0 1 6.5 13A1.5 1.5 0 0 1 8 14.5A1.5 1.5 0 0 1 6.5 16M18.92 6c-.2-.58-.76-1-1.42-1h-11c-.66 0-1.22.42-1.42 1L3 12v8a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-8z',
  cal: 'M6 1.5V4H2v5h20V4h-4V1.5h-2V4H8V1.5zM22 22V11H2v11z',
  heart: 'M12.002 4.818a6.228 6.228 0 0 1 8.51 9.087l-5.225 5.225L12 22.415l-7.28-7.279l-1.23-1.232a6.228 6.228 0 0 1 8.511-9.086',
  gear: 'M14.82 1H9.18l-.647 3.237a8.5 8.5 0 0 0-1.52.88l-3.13-1.059l-2.819 4.884l2.481 2.18a8.6 8.6 0 0 0 0 1.756l-2.481 2.18l2.82 4.884l3.129-1.058c.472.342.98.638 1.52.879L9.18 23h5.64l.647-3.237a8.5 8.5 0 0 0 1.52-.88l3.13 1.059l2.82-4.884l-2.482-2.18a8.6 8.6 0 0 0 0-1.756l2.481-2.18l-2.82-4.884l-3.128 1.058a8.5 8.5 0 0 0-1.52-.879zM12 16a4 4 0 1 1 0-8a4 4 0 0 1 0 8',
  logout: 'M15.5 16.5L20 12l-4.5-4.5m3.25 4.5H9m0 8.5H4v-17h5',
  eye: 'M12 4C6.869 4 2.523 7.36 1.042 12c1.48 4.64 5.827 8 10.958 8c5.13 0 9.477-3.36 10.957-8C21.477 7.36 17.131 4 12 4Z M16 12a4 4 0 1 1-8 0a4 4 0 0 1 8 0Z',
  pen: 'm14.105 6.004l-9.318 9.318L3.998 20l4.679-.79l9.317-9.317m-3.89-3.889l3.89 3.89m-3.89-3.89l3.058-3.057l3.889 3.89l-3.057 3.056',
  plus: 'M12 7.5V12m0 0v4.5m0-4.5h4.5M12 12H7.5',
  ext: 'M9 4H4v16h16v-5m-.75-10.25L12 12m2-8h6v6',
  search: 'm15.803 15.804l5.303 5.303m-5.303-5.304A7.5 7.5 0 1 1 5.197 5.197a7.5 7.5 0 0 1 10.606 10.606Z',
  trash: 'M7.5 3h9V1h-9zM22 6V4H2v2h2.029l.5 17h14.942l.5-17zm-5.757 4.672L13.415 13.5l2.828 2.828l-1.414 1.415L12 14.914l-2.829 2.829l-1.414-1.415l2.828-2.828l-2.828-2.828l1.414-1.415L12 12.086l2.828-2.829z',
  evCal: 'M8 4h8V1h2v3h4v5H2V4h4V1h2zm14 7v11H2V11zm-3.5 3.5h-4v4h4z',
  pin: 'M10.115 21.811c.606.5 1.238.957 1.885 1.403a27 27 0 0 0 1.885-1.403a28 28 0 0 0 2.853-2.699C18.782 16.877 21 13.637 21 10a9 9 0 1 0-18 0c0 3.637 2.218 6.876 4.262 9.112a28 28 0 0 0 2.853 2.7M12 13.25a3.25 3.25 0 1 1 0-6.5a3.25 3.25 0 0 1 0 6.5',
  caret: 'm12 15l5.5-5.5h-11z',
}
const WATCH_A =
  'M7.97168 1.70224C9.13103 1.58773 10.301 1.76122 11.3774 2.2068C12.4537 2.65235 13.4036 3.35646 14.1427 4.25677C14.8819 5.15719 15.3883 6.22619 15.6157 7.36875C15.8431 8.51137 15.7846 9.69302 15.4465 10.8079C15.1893 11.6554 14.7759 12.4444 14.2306 13.1362L18.6862 17.5909L17.5078 18.7693L13.0514 14.3137C12.5424 14.7155 11.9806 15.0476 11.3791 15.2968L10.6092 15.6158L9.972 14.0761L10.7419 13.7571C11.3986 13.485 11.9951 13.086 12.4972 12.5828L12.498 12.582C13.128 11.952 13.5928 11.1762 13.8514 10.3237C14.11 9.47113 14.1547 8.56803 13.9808 7.69427C13.8069 6.82063 13.4204 6.00324 12.8553 5.31471C12.29 4.62614 11.5634 4.08727 10.7402 3.74651C9.91715 3.40578 9.02258 3.27324 8.13607 3.36077C7.24948 3.44834 6.39781 3.75342 5.65723 4.24863C4.91669 4.74384 4.31008 5.41429 3.89046 6.20013C3.47084 6.98596 3.25123 7.863 3.25163 8.75384V9.58717L1.58496 9.58799V8.75465C1.58443 7.58968 1.87118 6.44245 2.41992 5.41481C2.96867 4.38717 3.76271 3.51111 4.73112 2.86354C5.69948 2.21602 6.81242 1.8168 7.97168 1.70224Z'
const WATCH_B =
  'M4.73332 11.4756C5.25029 11.0342 5.92361 10.8057 6.61084 10.8383C7.29807 10.8709 7.9453 11.162 8.41562 11.6502C8.88593 12.1383 9.14245 12.7851 9.13088 13.4538C9.11932 14.1225 8.84059 14.7605 8.35366 15.233L4.73247 18.7519L1.11212 15.2326C0.625345 14.76 0.346772 14.122 0.335328 13.4533C0.323884 12.7847 0.580467 12.138 1.0508 11.65C1.52114 11.1619 2.16835 10.8708 2.85553 10.8383C3.5427 10.8057 4.21639 11.0343 4.73332 11.4756Z'

const Fill = ({ d, size = 16, box = 24 }: { d: string; size?: number; box?: number }) => (
  <svg width={size} height={size} viewBox={`0 0 ${box} ${box}`} className="block shrink-0">
    <path fill="currentColor" d={d} />
  </svg>
)
const Line = ({ d, size = 16, box = 24 }: { d: string; size?: number; box?: number }) => (
  <svg width={size} height={size} viewBox={`0 0 ${box} ${box}`} className="block shrink-0">
    <path fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="square" d={d} />
  </svg>
)
const Watch = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" className="block shrink-0">
    <path fill="currentColor" d={WATCH_A} />
    <path fill="currentColor" d={WATCH_B} />
  </svg>
)
const X = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" className="block shrink-0" fill="none" stroke="currentColor" strokeWidth={2}>
    <circle cx="12" cy="12" r="9" />
    <path d="m9 9 6 6m0-6-6 6" />
  </svg>
)
const Link = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" className="block shrink-0" fill="none" stroke="currentColor" strokeWidth={2}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </svg>
)
const Sliders = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" className="block shrink-0" fill="none" stroke="currentColor" strokeWidth={2}>
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
    <circle cx="15" cy="7" r="2" />
    <circle cx="9" cy="17" r="2" />
  </svg>
)
const Sort = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" className="block shrink-0">
    <path
      fill="currentColor"
      d="M10.3335 3H11.6668V11.0573L13.3335 9.39062L14.2762 10.3333L11.0002 13.6094L7.72412 10.3333L8.66683 9.39062L10.3335 11.0573V3ZM4.3335 4.94271L2.66683 6.60938L1.72412 5.66667L5.00016 2.39062L8.2762 5.66667L7.3335 6.60938L5.66683 4.94271V13H4.3335V4.94271Z"
    />
  </svg>
)
const Kebab = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" className="block shrink-0" fill="currentColor">
    <circle cx="12" cy="5" r="1.6" />
    <circle cx="12" cy="12" r="1.6" />
    <circle cx="12" cy="19" r="1.6" />
  </svg>
)

const SIDE: { id: string; label: string; icon: ReactNode }[] = [
  { id: 'overview', label: 'Przegląd', icon: <Fill d={P.grid} /> },
  { id: 'cars', label: 'Moje driftcary', icon: <Fill d={P.car} size={20} /> },
  { id: 'events', label: 'Moje wydarzenia', icon: <Fill d={P.cal} /> },
  { id: 'watched', label: 'Obserwowane driftcary', icon: <Fill d={P.heart} /> },
  { id: 'searches', label: 'Śledzone wyszukiwania', icon: <Watch size={20} /> },
  { id: 'settings', label: 'Ustawienia', icon: <Fill d={P.gear} /> },
]

type Person = { id: string; name: string; phone: string; when: string; regular?: boolean; paid: boolean }
const LIST: Person[] = [
  { id: 'p1', name: 'Adam Wiśniewski', phone: '+48 500 100 201', when: '3 dni temu', paid: true },
  { id: 'p2', name: 'Bartosz Kmieć', phone: '+48 500 100 202', when: '4 dni temu', regular: true, paid: false },
  { id: 'p3', name: 'Dawid Lis', phone: '+48 500 100 203', when: '5 dni temu', paid: true },
  { id: 'p4', name: 'Ewa Malinowska', phone: '+48 500 100 204', when: '5 dni temu', paid: false },
  { id: 'p5', name: 'Filip Zawada', phone: '+48 500 100 205', when: '6 dni temu', regular: true, paid: true },
  { id: 'p6', name: 'Gabriela Nowicka', phone: '+48 500 100 206', when: '1 tydzień temu', paid: false },
  { id: 'p7', name: 'Hubert Kowal', phone: '+48 500 100 207', when: '1 tydzień temu', paid: true },
  { id: 'p8', name: 'Igor Pawlak', phone: '+48 500 100 208', when: '1 tydzień temu', paid: false },
]
const PENDING: Person[] = [
  { id: 'q1', name: 'Jakub Sowa', phone: '+48 500 100 301', when: '2 godz. temu', paid: false },
  { id: 'q2', name: 'Kamil Dudziak', phone: '+48 500 100 302', when: 'wczoraj', regular: true, paid: false },
  { id: 'q3', name: 'Lena Wrona', phone: '+48 500 100 303', when: '2 dni temu', paid: false },
]
const FEE = 500

export default function PanelDemo() {
  const [paid, setPaid] = useState<Record<string, boolean>>({})
  const [here, setHere] = useState<Record<string, boolean>>({})
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<'list' | 'pending' | 'reserve'>('list')
  const [accepted, setAccepted] = useState<string[]>([])
  const [hot, setHot] = useState<string | null>(null)
  const [step, setStep] = useState(0)

  const reset = () => {
    setPaid({})
    setHere({})
    setQuery('')
    setTab('list')
    setAccepted([])
    setHot(null)
    setStep(0)
  }
  const final = () => {
    reset()
    setPaid({ p2: true })
    setHere({ p1: true, p3: true })
    setTab('pending')
    setAccepted(['q2'])
    setStep(4)
  }

  const over = async (a: Api, t: string, ms: number, at?: { dx?: number; dy?: number }) => {
    await a.move(t, ms, at)
    setHot(t)
  }
  const press = async (a: Api, t: string, ms: number, at?: { dx?: number; dy?: number }) => {
    await over(a, t, ms, at)
    await a.sleep(140)
    await a.click()
  }

  const run = async (a: Api) => {
    // 1 – the event at a glance: places, payments, presence, sign-ups waiting
    setStep(0)
    await a.move({ x: 700, y: 400 }, 900)
    await a.sleep(500)
    await over(a, 'stat-paid', 700, { dx: 60, dy: 40 })
    await a.sleep(900)

    // 2 – a payment came in
    setStep(1)
    await press(a, 'paid-p2', 900)
    setPaid((p) => ({ ...p, p2: true }))
    await a.sleep(1000)

    // 3 – the day itself: people check in
    setStep(2)
    await press(a, 'here-p1', 700)
    setHere((h) => ({ ...h, p1: true }))
    await a.sleep(350)
    await press(a, 'here-p3', 600)
    setHere((h) => ({ ...h, p3: true }))
    await a.sleep(900)

    // 4 – find someone by name
    setStep(3)
    await press(a, 'search', 800, { dx: -180 })
    await a.type('Ewa', setQuery, 140)
    await a.sleep(1200)
    await a.type('', setQuery, 0)
    setQuery('')
    await a.sleep(300)

    // 5 – sign-ups waiting for a yes
    setStep(4)
    await press(a, 'tab-pending', 800)
    setTab('pending')
    setHot(null)
    await a.sleep(800)
    await press(a, 'accept-q2', 900)
    setAccepted(['q2'])
    await a.sleep(2400)
  }

  const nPaid = 4 + Object.values(paid).filter(Boolean).length
  const nHere = Object.values(here).filter(Boolean).length
  const waiting = 3 - accepted.length
  const confirmed = 11 + accepted.length
  const rows = tab === 'list' ? LIST.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())) : PENDING.filter((p) => !accepted.includes(p.id))

  return (
    <DemoStage
      label="DriftHub organiser page for a fictional winter drift training: counters for confirmed places, payments, presence and sign-ups waiting; marking a payment, checking two people in, searching the list by name and accepting a waiting sign-up."
      steps={LEGEND}
      step={step}
      home={{ x: 1000, y: 700 }}
      run={run}
      reset={reset}
      final={final}
    >
      <NewHeader active="Wydarzenia" />
      <FrameLines />

      <aside className="absolute bottom-0 left-[60px] top-20 w-[330px] border-r" style={line}>
        {SIDE.map((s) => (
          <div key={s.id} className="flex h-20 items-center gap-[18px] border-l-2 pl-5 text-[16px]" style={{ borderColor: s.id === 'events' ? C.red : 'transparent' }}>
            <span className="flex w-5 justify-center">{s.icon}</span>
            {s.label}
          </div>
        ))}
      </aside>

      <main className="absolute bottom-0 left-[391px] right-[60px] top-20 overflow-hidden">
        {/* title and actions */}
        <div className="px-5 pt-8">
          <span className="flex items-center gap-1 text-[14px]" style={{ color: MUTED }}>
            <svg width={14} height={14} viewBox="0 0 24 24" className="block" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="m15 18-6-6 6-6" />
            </svg>
            Moje wydarzenia
          </span>
          <h1 className="mt-4 text-[34px] font-semibold leading-[41px]" style={wide}>
            Zimowy trening driftu – MotoPark Toruń
          </h1>
          <p className="mt-1 text-[16px] leading-6" style={{ color: MUTED }}>
            13 grudnia 2026 · {confirmed} uczestników
          </p>
          <div className="mt-6 flex items-center gap-2">
            <Btn light icon={<Link />}>Skopiuj link</Btn>
            <Btn light icon={<Line d={P.gear} />}>Ustawienia</Btn>
            <Btn red icon={<Line d={P.plus} />}>Nowe ogłoszenie</Btn>
            <span className="flex h-[46px] items-center gap-2 px-3 text-[16px] font-medium" style={{ color: C.red }}>
              <X />
              Odwołaj wydarzenie
            </span>
          </div>
        </div>

        {/* counters */}
        <div className="mt-8 grid grid-cols-4 border-y" style={line}>
          <Stat t="stat-ok" label="Potwierdzeni" big={String(confirmed)} side="/ 12 miejsc" />
          <Stat t="stat-paid" label="Opłacone" big={String(nPaid)} sub={[`zebrano ${String(nPaid * FEE).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} zł`]} hot={hot === 'stat-paid'} />
          <Stat t="stat-here" label="Obecność" big={String(nHere)} />
          <Stat t="stat-wait" label="Czekają" big={String(waiting + 6)} sub={[`do akceptacji: ${waiting}`, 'rezerwa: 6']} last />
        </div>

        {/* tabs */}
        <div className="flex h-[53px] border-b" style={line}>
          {(
            [
              ['list', 'Lista', confirmed],
              ['pending', 'Do akceptacji', waiting],
              ['reserve', 'Lista rezerwowa', 6],
            ] as const
          ).map(([id, label, n]) => (
            <span
              key={id}
              data-t={`tab-${id}`}
              className="flex h-[52px] items-center gap-2 border-b-2 px-5 text-[16px] font-medium"
              style={{ borderColor: tab === id ? C.red : 'transparent', background: hot === `tab-${id}` && tab !== id ? HOVER : 'transparent', transition: 'background-color 150ms' }}
            >
              {label}
              <span className="px-[5px] text-[12px] leading-4" style={{ background: HOVER }}>
                {n}
              </span>
            </span>
          ))}
        </div>

        {/* search, filters, sort */}
        <div className="flex h-[49px] border-b" style={line}>
          <span data-t="search" className="flex flex-1 items-center gap-3 px-5 text-[16px]" style={{ color: query ? C.text : 'rgba(250,250,250,0.4)' }}>
            <Line d={P.search} />
            {query || 'Imię i nazwisko uczestnika'}
            {hot === 'search' && <span className="-ml-2 h-5 w-px animate-pulse" style={{ background: C.text }} />}
          </span>
          <span className="flex w-[180px] items-center justify-center gap-2 border-l text-[16px]" style={line}>
            <Sliders />
            Filtry
            <Fill d={P.caret} />
          </span>
          <span className="flex w-[184px] items-center justify-center gap-2 border-l text-[16px]" style={line}>
            <Sort />
            Alfabetycznie
            <Fill d={P.caret} />
          </span>
        </div>

        {/* the table */}
        <div className="grid h-[36px] grid-cols-[256px_188px_155px_126px_96px_96px_1fr] items-center border-b pl-5 text-[14px]" style={{ ...line, color: MUTED }}>
          <span>Uczestnik</span>
          <span>Telefon</span>
          <span>Zapis</span>
          <span>U ciebie</span>
          <span className="-ml-px h-full border-l pl-4 leading-[36px]" style={line}>
            {tab === 'list' ? 'Opłacone' : 'Decyzja'}
          </span>
          <span className="-ml-px h-full border-l pl-4 leading-[36px]" style={line}>
            {tab === 'list' ? 'Obecność' : ''}
          </span>
          <span className="h-full border-l" style={line} />
        </div>
        {rows.map((p) => (
          <div key={p.id} className="grid h-[53px] grid-cols-[256px_188px_155px_126px_96px_96px_1fr] items-center border-b pl-5 text-[16px]" style={{ ...line, animation: 'dh-row 260ms ease both' }}>
            <span className="flex items-center gap-3">
              <span className="flex size-[30px] items-center justify-center rounded-full text-[12px]" style={{ background: C.red }}>
                {p.name[0]}
              </span>
              {p.name}
            </span>
            <span className="underline underline-offset-4">{p.phone}</span>
            <span className="underline decoration-dotted underline-offset-4" style={{ color: MUTED }}>
              {p.when}
            </span>
            <span style={{ color: MUTED }}>{p.regular ? 'Stały bywalec' : 'Pierwszy raz'}</span>
            {tab === 'list' ? (
              <>
                <Cell>
                  <Box t={`paid-${p.id}`} on={p.paid || !!paid[p.id]} />
                </Cell>
                <Cell>
                  <Box t={`here-${p.id}`} on={!!here[p.id]} />
                </Cell>
              </>
            ) : (
              <span className="col-span-2 -ml-px flex h-full items-center gap-2 border-l px-3" style={line}>
                <span data-t={`accept-${p.id}`} className="flex h-8 items-center px-3 text-[14px] font-medium" style={{ background: hot === `accept-${p.id}` ? '#ff6a5d' : C.red, color: C.redDark }}>
                  Akceptuj
                </span>
                <span className="flex h-8 items-center px-3 text-[14px] font-medium" style={{ background: HOVER }}>
                  Odrzuć
                </span>
              </span>
            )}
            <span className="flex h-full items-center justify-center border-l" style={line}>
              <Kebab />
            </span>
          </div>
        ))}
        <style>{'@keyframes dh-row { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }'}</style>
      </main>
    </DemoStage>
  )
}

function Btn({ light, red, icon, children }: { light?: boolean; red?: boolean; icon: ReactNode; children: ReactNode }) {
  return (
    <span className="flex h-[46px] items-center gap-2 px-3 text-[16px] font-medium" style={{ background: red ? C.red : light ? '#ededed' : HOVER, color: red ? C.redDark : light ? '#121212' : C.text }}>
      {icon}
      {children}
    </span>
  )
}

export function Stat({ t, label, big, side, sub, hot, last }: { t: string; label: string; big: string; side?: string; sub?: string[]; hot?: boolean; last?: boolean }) {
  return (
    <div data-t={t} className={`flex h-[127px] flex-col px-5 pt-5 ${last ? '' : 'border-r'}`} style={{ ...line, background: hot ? C.raised : 'transparent', transition: 'background-color 200ms' }}>
      <span className="text-[14px]" style={{ color: MUTED }}>
        {label}
      </span>
      <span className="mt-1 flex items-baseline gap-2">
        <span key={big} className="text-[34px] font-semibold leading-[41px]" style={{ ...wide, animation: 'dh-tick 320ms cubic-bezier(0.22,1,0.36,1) both' }}>
          {big}
        </span>
        {side && (
          <span className="text-[14px]" style={{ color: MUTED }}>
            {side}
          </span>
        )}
      </span>
      {sub?.map((s) => (
        <span key={s} className="text-[14px] leading-5" style={{ color: MUTED }}>
          {s}
        </span>
      ))}
      <style>{'@keyframes dh-tick { from { opacity: 0; transform: translateY(-10px) } to { opacity: 1; transform: none } }'}</style>
    </div>
  )
}

function Cell({ children }: { children: ReactNode }) {
  return (
    <span className="-ml-px flex h-full items-center justify-center border-l" style={line}>
      {children}
    </span>
  )
}

function Box({ t, on }: { t: string; on: boolean }) {
  return (
    <span data-t={t} className="flex size-[18px] items-center justify-center border-2" style={{ borderColor: on ? C.red : C.text, background: on ? C.red : 'transparent', transition: 'all 150ms' }}>
      {on && (
        <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3.5} className="block">
          <path d="m5 12 5 5 9-10" />
        </svg>
      )}
    </span>
  )
}
