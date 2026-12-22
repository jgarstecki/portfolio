/* DriftHub – picking a car (drifthub.net/pl/driftcary), as a visitor who isn't signed in.
   Layout, states and behaviour are taken from the live site at 1440 (measured and tried in the browser):
   - card hover: the card lightens to #1c1c1c, the photo drops its 20px inset to full bleed and a 4px red bar
     shows along the bottom; the title stays white
   - the price filter applies as you type; the max field turns white with a red underline, "Resetuj filtry" and
     "Śledź wyniki" appear and the count changes form (63 driftcary → 29 driftcarów, the live numbers at 20 000 zł)
   - a car page (Livewire, swapped in place): breadcrumbs, title and price, then spec sections on the left – each a
     bordered header with a 52px icon box and key/value rows split down the middle, 96px apart so the page grid shows
     through – and a sticky 4:3 photo with thumbnails and the guest buttons on the right (the disabled heart is
     #ededed at half opacity; hovering it shows "Zaloguj się, aby zapisać ulubione")
   - sections reveal once their top passes 85% of the viewport: they rise 48px and fade in over 0.7s, then the icon
     box opens 0→52px and the icon blinks (from the site's x-dh-reveal directive and CSS)
   The listings are fictional (the same cars as the panel demo), each with one photo – so the gallery shows one. */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { C, DemoStage, FrameLines, I, Ico, Photo, Swap, wide, type Api } from './kit'
import { MenuOverlay, NewHeader } from './Menu'
import carPurple from './assets/cars/e92-purple.webp'
import carM3 from './assets/cars/m3-yellow.webp'
import carBlue from './assets/cars/e46-blue.webp'
import carWhite from './assets/cars/e92-white.webp'
import carTouring from './assets/cars/e36-touring.webp'
import carGrey from './assets/cars/e46-grey.webp'
import carBlack from './assets/cars/e92-black.webp'
import evTeam from './assets/events/drift-team.webp'
import evEast from './assets/events/east-side.webp'
import evDs from './assets/events/ds-games.webp'
import evOpen from './assets/events/otwarcie.webp'
import evMaj from './assets/events/majowka.webp'
import evBmw from './assets/events/bmw-majowka.webp'

const LEGEND = ['Open the menu', 'Browse the list', 'Open a car', 'Back, set a price limit', 'Over to events']

const RAISED = '#1c1c1c'
const RULE = '#939393'
const SUBDUED = '#cfcfcf'
const DIM = 'rgba(250,250,250,0.7)'

export type Car = {
  id: string
  model: string
  year: string
  price: number
  meta: string[]
  state: string
  place: string
  img?: string
  body: string
  engine: string
  gearbox: string
  power: string
  km: string
  diff: string
  desc: string
  date: string
}

export const CARS: Car[] = [
  { id: 'purple', model: 'E92', year: '2008', price: 89000, meta: ['2008', '420 KM'], state: 'Dobry', place: 'Toruń, Polska', img: carPurple, body: 'Coupe', engine: '3.0L', gearbox: 'Manualna', power: '420 HP', km: '186 000 km', diff: 'LSD', desc: '', date: '28.11.2026' },
  { id: 'm3', model: 'M3 E92', year: '2009', price: 118000, meta: ['2009', 'S65B40', '420 KM'], state: 'Dobry', place: 'Łódź, Polska', img: carM3, body: 'Coupe', engine: '4.0L', gearbox: 'Manualna', power: '420 HP', km: '154 300 km', diff: 'LSD', desc: '', date: '01.12.2026' },
  { id: 'blue', model: 'E46', year: '2003', price: 18500, meta: ['2003', 'M54B30', '231 KM'], state: 'Dobry', place: 'Kraków, Polska', img: carBlue, body: 'Coupe', engine: '3.0L', gearbox: 'Manualna', power: '231 HP', km: '298 000 km', diff: 'Zaspawany', desc: '', date: '30.11.2026' },
  { id: 'white', model: 'E92', year: '2010', price: 41500, meta: ['2010', '306 KM'], state: 'Dobry', place: 'Poznań, Polska', img: carWhite, body: 'Coupe', engine: '3.0L', gearbox: 'Automatyczna', power: '306 HP', km: '201 500 km', diff: 'Seryjny', desc: '', date: '29.11.2026' },
  { id: 'touring', model: 'E36', year: '1997', price: 14900, meta: ['1997', 'M52B28', '193 KM'], state: 'Dobry', place: 'Wrocław, Polska', img: carTouring, body: 'Kombi', engine: '2.8L', gearbox: 'Manualna', power: '193 HP', km: '342 000 km', diff: 'Zaspawany', desc: 'Kombi gotowe na tor. Gwint, skręt, kubełek, hydro. Dyfer spawany, nowe sprzęgło. Jeździ co weekend.', date: '02.12.2026' },
  { id: 'grey', model: 'E46', year: '2001', price: 11000, meta: ['2001', '170 KM'], state: 'Dobry', place: 'Bytom, Polska', img: carGrey, body: 'Sedan', engine: '2.2L', gearbox: 'Manualna', power: '170 HP', km: '311 000 km', diff: 'Zaspawany', desc: '', date: '27.11.2026' },
  { id: 'black', model: 'E92', year: '2007', price: 52000, meta: ['2007', 'N54B30', '306 KM'], state: 'Dobry', place: 'Gdańsk, Polska', img: carBlack, body: 'Coupe', engine: '3.0L', gearbox: 'Manualna', power: '306 HP', km: '233 000 km', diff: 'LSD', desc: '', date: '26.11.2026' },
  { id: 'compact', model: 'E36', year: '1998', price: 9500, meta: ['1998'], state: 'Do remontu/skończenia', place: 'Lublin, Polska', body: 'Hatchback', engine: '1.9L', gearbox: 'Manualna', power: '140 HP', km: '287 000 km', diff: 'Seryjny', desc: '', date: '25.11.2026' },
]

const LIMIT = 20000
const zl = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} zł`

// Live list geometry (page y minus the 80px header)
const CARDS_TOP = 630

export default function BrowseDemo() {
  const [screen, setScreen] = useState<'list' | 'car' | 'events'>('list')
  const [car, setCar] = useState('m3')
  const [hot, setHot] = useState<string | null>(null)
  const [max, setMax] = useState('378 261')
  const [focus, setFocus] = useState(false)
  const [filtered, setFiltered] = useState(false)
  const [step, setStep] = useState(0)
  const [menu, setMenu] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [leaving, setLeaving] = useState(false)

  const reset = () => {
    setMenu(false)
    setPressed(false)
    setLeaving(false)
    setScreen('list')
    setCar('m3')
    setHot(null)
    setMax('378 261')
    setFocus(false)
    setFiltered(false)
    setStep(0)
  }
  const final = () => {
    reset()
    setMax('20 000')
    setFiltered(true)
    setScreen('events')
  }

  // A page load: Livewire swaps the page in place with no transition, a beat after the click
  const open = async (a: Api, fn: () => void) => {
    await a.sleep(220)
    fn()
  }
  // Hover starts as the cursor crosses into the target, not when it stops
  const hover = async (a: Api, to: string, ms: number, key: string, at?: { dx?: number; dy?: number }) => {
    const m = a.move(to, ms, at)
    await a.sleep(ms * 0.7)
    setHot(key)
    await m
  }
  const onCard = { dx: 165, dy: 110 }

  const run = async (a: Api) => {
    // 0 – the menu: open it from the burger, let the tiles land, pick Driftcary
    setStep(0)
    await a.sleep(500)
    await a.press('burger', 900)
    setMenu(true)
    await a.sleep(1100)
    await hover(a, 'menu-shop', 650, 'shop', { dx: 560, dy: 150 })
    await a.sleep(450)
    await hover(a, 'menu-events', 550, 'events', { dx: 110, dy: 100 })
    await a.sleep(400)
    await hover(a, 'menu-spots', 450, 'spots', { dx: 110, dy: 100 })
    await a.sleep(350)
    await hover(a, 'menu-cars', 650, 'cars', { dx: 520, dy: 220 })
    await a.sleep(600)
    setPressed(true)
    await a.click()
    setPressed(false)
    setLeaving(true)
    await a.sleep(480)
    setHot(null)
    setMenu(false)
    setLeaving(false)

    // 1 – the list
    setStep(1)
    await a.sleep(400)
    await a.move({ x: 900, y: 600 }, 600)
    await a.scroll('list', CARDS_TOP - 40, 1100)
    await hover(a, 'card-purple', 600, 'purple', onCard)
    await a.sleep(450)
    await hover(a, 'card-m3', 500, 'm3', onCard)
    await a.sleep(500)

    // 2 – the car page; its spec sections rise in
    setStep(2)
    await a.click()
    await open(a, () => {
      setHot(null)
      setCar('m3')
      setScreen('car')
    })
    await a.sleep(900)
    await hover(a, 'car-fav', 800, 'fav')
    await a.sleep(1300)
    setHot(null)

    // 3 – back to the list from the breadcrumbs, then a price limit
    setStep(3)
    await a.press('crumb-list', 800)
    await open(a, () => setScreen('list'))
    await a.sleep(300)
    await a.press('max-input', 800)
    setFocus(true)
    setMax('')
    await a.sleep(150)
    await a.type('20 000', setMax, 110)
    await a.sleep(250)
    setFiltered(true)
    await a.sleep(700)
    await a.scroll('list', 300, 900)

    // 4 – over to events from the header, a look at what's coming up
    setStep(4)
    await a.press('nav-Wydarzenia', 900)
    await open(a, () => {
      setFocus(false)
      setScreen('events')
    })
    await a.sleep(900)
    await a.move({ x: 700, y: 640 }, 500)
    await a.scroll('events', 640, 1500)
    await a.sleep(300)
    await hover(a, 'ev-0', 700, 'ev-0', onCard)
    await a.sleep(700)
    await hover(a, 'ev-2', 700, 'ev-2', onCard)
    await a.sleep(2400)
  }

  const shown = filtered ? CARS.filter((c) => c.price <= LIMIT) : CARS
  const the = CARS.find((c) => c.id === car)!

  return (
    <DemoStage
      label="DriftHub as a visitor: opening the full-screen menu and choosing Driftcary, then scrolling past the filters to the listings, opening a BMW M3 E92, going back through the breadcrumbs, typing a 20 000 zł price limit that narrows 63 cars to 29, then switching to the events page and looking through upcoming events."
      steps={LEGEND}
      step={step}
      home={{ x: 1100, y: 700 }}
      run={run}
      reset={reset}
      final={final}
    >
      <NewHeader active={menu ? undefined : screen === 'events' ? 'Wydarzenia' : 'Driftcary'} open={menu && !leaving} />
      {menu && <MenuOverlay hot={hot} pressed={pressed} leaving={leaving} />}
      <FrameLines />
      <div className="absolute inset-x-0 bottom-0 top-20">
        <Swap id={screen === 'car' ? the.id : screen}>
          {screen === 'list' ? <ListPage cars={shown} filtered={filtered} hot={hot} max={max} focus={focus} /> : screen === 'events' ? <EventsPage hot={hot} /> : <CarPage key={the.id} car={the} hot={hot} />}
        </Swap>
      </div>
    </DemoStage>
  )
}

/* ---------- Events (drifthub.net/pl/wydarzenia, measured at 1440) ----------
   Breadcrumbs, a 60px title with a 34px muted line and "+ Utwórz własne wydarzenie", the filters (location with a
   radius, type, organiser; spot, upcoming / past / all, search) and a four-column grid of cards: a 20px-inset photo,
   a 24/32 title, date, place and type. The hover is the list card's. The events are fictional. */

export const EVENTS = [
  { title: 'Zimowy trening driftu – MotoPark Toruń', img: evTeam, date: '13 gru 2026', place: 'MotoPark Toruń', kind: 'Trening' },
  { title: 'East Side Drift – runda finałowa', img: evEast, date: '19 gru 2026', extra: '(2 dni)', place: 'Autodrom Słomczyn', kind: 'Zawody' },
  { title: 'Drift Strefa X – DS Games', img: evDs, date: '9 sty 2027', place: 'ODTJ Tomaszowo', kind: 'Zawody' },
  { title: 'Otwarcie sezonu 2027', img: evOpen, date: '13 mar 2027', place: 'Tor Poznań', kind: 'Spotkanie' },
  { title: 'Majówka na torze', img: evMaj, date: '1 maj 2027', extra: '(3 dni)', place: 'Tor Kielce', kind: 'Trening' },
  { title: 'BMW Majówka Drift Day', img: evBmw, date: '2 maj 2027', place: 'Autodrom Pomorze', kind: 'Trening' },
]

function EventsPage({ hot }: { hot: string | null }) {
  return (
    <div data-scroll="events" className="absolute inset-0 overflow-hidden">
      <div className="relative" style={{ height: 1700 }}>
        <div className="absolute inset-x-[61px] top-[1px] flex h-[52px] items-center gap-2 px-5 text-[14px]">
          <span style={{ color: DIM }}>Strona główna</span>
          <Ico size={14}>{I.chevR}</Ico>
          <span className="font-semibold">Wydarzenia</span>
        </div>
        <h1 className="absolute left-[80px] top-[134px] text-[60px] font-semibold leading-none" style={wide}>
          Odkryj Wydarzenia
        </h1>
        <p className="absolute left-[80px] top-[210px] text-[34px] leading-none" style={{ color: DIM }}>
          Znajdź wydarzenia driftowe w pobliżu i dołącz do społeczności
        </p>
        <span className="absolute left-[80px] top-[268px] flex h-[46px] items-center px-3 text-[16px] font-medium" style={{ background: C.red, color: '#170301' }}>
          + Utwórz własne wydarzenie
        </span>

        <div className="absolute inset-x-[60px] top-[394px] border-y" style={{ borderColor: C.line, background: C.bg }}>
          <div className="flex h-[52px] items-center border-b" style={{ borderColor: C.line }}>
            <span className="flex h-full w-[53px] items-center justify-center border-r" style={{ borderColor: C.line }}>
              <Ico size={18}>{sliders}</Ico>
            </span>
            <span className="pl-5 text-[20px]" style={wide}>
              Filtry
            </span>
          </div>
          <div className="grid grid-cols-3 gap-x-[42px] gap-y-[24px] px-5 pb-6 pt-[22px]">
            <Field label="Lokalizacja" value="Lokalizacja" pin />
            <Field label="Typ Wydarzenia" value="Wszystkie Typy" chev />
            <Field label="Organizator" value="Szukaj organizatora..." />
            <Field label="Miejscówka" value="Dowolna miejscówka" chev />
            <div>
              <span className="mb-2 block text-[14px]">Filtr Daty</span>
              <div className="grid h-[46px] grid-cols-3 text-[16px]">
                {['Nadchodzące', 'Minione', 'Wszystkie'].map((d, i) => (
                  <span key={d} className="flex items-center justify-center" style={{ background: i === 0 ? '#2b2b2b' : RAISED }}>
                    {d}
                  </span>
                ))}
              </div>
            </div>
            <Field label="Szukaj" value="Szukaj wydarzeń..." />
          </div>
        </div>
        <span className="absolute right-[80px] top-[716px] flex items-center gap-2 text-[16px] font-medium">
          <Ico size={15}>{I.sort}</Ico> Najwcześniejsze <Ico size={14}>{I.chevD}</Ico>
        </span>

        <div className="absolute inset-x-[61px] top-[761px] grid grid-cols-4">
          {EVENTS.map((e, i) => (
            <EventCard key={e.title} e={e} t={`ev-${i}`} hot={hot === `ev-${i}`} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function EventCard({ e, t, hot }: { e: (typeof EVENTS)[number]; t: string; hot: boolean }) {
  const tr = 'all 250ms ease'
  return (
    <div data-t={t} className="relative -mb-px -mr-px flex h-[392px] flex-col border" style={{ borderColor: C.line, background: hot ? RAISED : C.bg, transition: tr }}>
      <div className="relative aspect-[330/173] w-full shrink-0 overflow-hidden">
        <div className="size-full" style={{ padding: hot ? 0 : '20px 20px 0', transition: tr }}>
          <Photo src={e.img} className="size-full" />
        </div>
      </div>
      <div className="flex flex-col gap-4 px-5 pt-4">
        <span className="line-clamp-2 min-h-[64px] text-[24px] leading-8" style={wide}>
          {e.title}
        </span>
        <div className="flex flex-col gap-3 text-[16px] leading-[22px]" style={{ color: SUBDUED }}>
          <span className="flex items-center gap-2">
            <Ico size={16}>{I.cal}</Ico>
            <span style={{ color: C.text }}>{e.date}</span>
            {e.extra && <span className="text-[12px]" style={{ color: 'rgba(250,250,250,0.6)' }}>{e.extra}</span>}
          </span>
          <span className="flex items-center gap-2">
            <Ico size={16}>{I.pin}</Ico>
            {e.place}
          </span>
          <span className="flex items-center gap-2">
            <Ico size={16}>
              <path d="M3 12.6 11.4 21a1.4 1.4 0 0 0 2 0l7.6-7.6V3h-10.4z" />
              <circle cx="16" cy="8" r="1" />
            </Ico>
            {e.kind}
          </span>
        </div>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-1" style={{ background: C.red, opacity: hot ? 1 : 0, transition: tr }} />
    </div>
  )
}

/* ---------- The list ---------- */

const TABS = ['Wszystkie', 'Podstawowe', 'Specyfikacja', 'Silnik i napęd', 'Nadwozie', 'Legalizacja']
const sliders = (
  <>
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
    <circle cx="15" cy="7" r="2" />
    <circle cx="9" cy="17" r="2" />
  </>
)

function ListPage({ cars, filtered, hot, max, focus }: { cars: Car[]; filtered: boolean; hot: string | null; max: string; focus: boolean }) {
  const n = Number(max.replace(/\s/g, ''))
  const pct = filtered && n ? Math.max(0, Math.min(1, (n - 2000) / (378261 - 2000))) : 1
  return (
    <div data-scroll="list" className="absolute inset-0 overflow-hidden">
      <div className="relative" style={{ height: 1800 }}>
        <h1 className="absolute left-[80px] top-[80px] text-[60px] font-semibold leading-none" style={wide}>
          Driftcary
        </h1>
        <p className="absolute left-[80px] top-[156px] text-[34px] leading-none" style={{ color: DIM }}>
          Przeglądaj wszystkie
        </p>

        {/* Filters */}
        <div className="absolute inset-x-[60px] top-[267px] border-y" style={{ borderColor: C.line }}>
          <div className="flex h-[53px] border-b" style={{ borderColor: C.line }}>
            <div className="flex w-[308px] items-center border-r" style={{ borderColor: C.line }}>
              <span className="flex h-full w-[53px] items-center justify-center border-r" style={{ borderColor: C.line }}>
                <Ico size={18}>{sliders}</Ico>
              </span>
              <span className="pl-5 text-[20px]" style={wide}>
                Filtry
              </span>
            </div>
            {TABS.map((t) => (
              <span key={t} className="relative flex flex-1 items-center justify-center text-[16px]" style={{ fontWeight: t === 'Podstawowe' ? 500 : 400 }}>
                {t}
                {t === 'Podstawowe' && <span className="absolute inset-x-0 bottom-[4px] h-[2px]" style={{ background: C.red }} />}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-x-[42px] px-5 pb-[11px] pt-[22px]">
            <Field label="Marka" value="Wszystkie marki" chev />
            <Field label="Model" value="Wszystkie modele" chev dim />
            <Field label="Lokalizacja" value="Lokalizacja" pin />
            <div className="mt-[10px]">
              <span className="mb-2 block text-[14px]">Zakres cen</span>
              <div className="grid grid-cols-2 gap-[18px]">
                <Price label="min" value="2000" />
                <Price label="max" value={max} on={focus || filtered} t="max-input" caret={focus} />
              </div>
              <div className="relative mt-[3px] h-6">
                <span className="absolute inset-x-3 top-[11px] h-[2px]" style={{ background: C.line }} />
                <span className="absolute left-3 top-[11px] h-[2px]" style={{ width: `calc(${pct} * (100% - 24px))`, background: SUBDUED }} />
                <span className="absolute top-0 size-6" style={{ left: 0, background: RULE, border: `4px solid ${C.bg}` }} />
                <span className="absolute top-0 size-6" style={{ left: `calc(${pct} * (100% - 24px))`, background: RULE, border: `4px solid ${C.bg}` }} />
              </div>
            </div>
            <div className="mt-[10px]">
              <span className="mb-2 block text-[14px]">Szukaj</span>
              <Box>
                <Ico size={16} color={C.muted}>{I.search}</Ico>
                <span style={{ color: 'rgba(250,250,250,0.4)' }}>Szukaj w opisach i modyfikacjach...</span>
              </Box>
            </div>
          </div>
          <div className="flex h-[50px] items-center gap-6 border-t px-5 text-[16px] font-medium" style={{ borderColor: C.line }}>
            {filtered && (
              <span className="flex items-center gap-2">
                <Ico size={15}>
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </Ico>
                Resetuj filtry
              </span>
            )}
            <span className="ml-auto flex items-center gap-6">
              {filtered && (
                <span className="flex items-center gap-2" style={{ color: 'rgba(250,250,250,0.4)' }}>
                  <Ico size={15}>{I.bell}</Ico>
                  Śledź wyniki
                </span>
              )}
              <span className="flex items-center gap-2">
                <Ico size={15}>{I.sort}</Ico> Najnowsze <Ico size={14}>{I.chevD}</Ico>
              </span>
            </span>
          </div>
        </div>

        <p className="absolute left-[77px] top-[597px] text-[16px]" style={{ color: DIM }}>
          {filtered ? 'Znaleziono 29 driftcarów' : 'Znaleziono 63 driftcary'}
        </p>

        <div className="absolute inset-x-[61px] grid grid-cols-4" style={{ top: CARDS_TOP }}>
          {cars.map((c) => (
            <Card key={c.id} c={c} hot={hot === c.id} />
          ))}
        </div>
      </div>
    </div>
  )
}

function Box({ edge = RULE, children }: { edge?: string; children: ReactNode }) {
  return (
    <div className="flex h-[46px] items-center gap-3 border-b px-3 text-[16px]" style={{ background: RAISED, borderColor: edge }}>
      {children}
    </div>
  )
}

function Field({ label, value, chev, dim, pin }: { label: string; value: string; chev?: boolean; dim?: boolean; pin?: boolean }) {
  return (
    <div>
      <span className="mb-2 block text-[14px]">{label}</span>
      <Box edge={dim ? C.line : RULE}>
        {pin && <Ico size={16} color={C.text}>{I.pin}</Ico>}
        <span className="flex-1" style={{ color: dim ? 'rgba(250,250,250,0.25)' : 'rgba(250,250,250,0.4)' }}>
          {value}
        </span>
        {pin && <span style={{ color: C.muted }}>∞</span>}
        {(chev || pin) && <Ico size={16} color={dim ? 'rgba(250,250,250,0.25)' : C.text}>{I.chevD}</Ico>}
      </Box>
    </div>
  )
}

function Price({ label, value, on, t, caret }: { label: string; value: string; on?: boolean; t?: string; caret?: boolean }) {
  return (
    <div data-t={t}>
      <Box edge={on ? C.red : RULE}>
        <span className="border-r pr-2 text-[12px]" style={{ color: C.muted, borderColor: C.line }}>
          {label}
        </span>
        <span className="flex-1 text-center" style={{ color: on ? C.text : RULE }}>
          {value}
          {caret && <span className="ml-px inline-block h-[18px] w-px translate-y-[3px] animate-pulse" style={{ background: C.text }} />}
        </span>
        <span className="border-l pl-2 text-[12px]" style={{ color: C.muted, borderColor: C.line }}>
          zł
        </span>
      </Box>
    </div>
  )
}

const heartLine = <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />

export function Card({ c, hot }: { c: Car; hot: boolean }) {
  const t = 'all 250ms ease'
  return (
    <div data-t={`card-${c.id}`} className="relative -mb-px -mr-px flex h-[507px] flex-col border" style={{ borderColor: C.line, background: hot ? RAISED : C.bg, transition: t }}>
      <div className="relative aspect-[330/205] w-full shrink-0 overflow-hidden">
        <div className="size-full" style={{ padding: hot ? 0 : '20px 20px 0', transition: t }}>
          {c.img ? (
            <Photo src={c.img} className="size-full" />
          ) : (
            <div className="flex size-full items-center justify-center" style={{ color: '#5c5c5c' }}>
              <Ico size={54} width={1.2}>
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <circle cx="9" cy="9" r="2" />
                <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
              </Ico>
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-6 px-5 pb-8 pt-4">
        <div className="flex items-start gap-2">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="text-[24px] font-bold leading-[32px]" style={wide}>
              {zl(c.price)}
            </span>
            <span className="min-h-[64px] text-[24px] leading-[32px]" style={wide}>
              BMW {c.model}
            </span>
          </div>
          <span className="flex size-[46px] shrink-0 items-center justify-center">
            <Ico size={16}>{heartLine}</Ico>
          </span>
        </div>
        <div className="flex flex-col items-start gap-2">
          <span className="min-h-[44px] text-[16px] leading-[22px]" style={{ color: SUBDUED }}>
            {c.meta.join(' ⋅ ')}
          </span>
          <span className="px-2 py-1 text-[14px]" style={{ background: C.chip, color: SUBDUED }}>
            {c.state}
          </span>
        </div>
        <span className="mt-auto flex items-center gap-1 text-[16px] leading-[22px]" style={{ color: SUBDUED }}>
          <Ico size={16}>{I.pin}</Ico>
          {c.place}
        </span>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-1" style={{ background: C.red, opacity: hot ? 1 : 0, transition: t }} />
    </div>
  )
}

/* ---------- A car ---------- */

// Section icons from the live page (filled, 24 grid, drawn at 20px)
const SECTION_ICON = {
  info: 'M12 23c6.075 0 11-4.925 11-11S18.075 1 12 1S1 5.925 1 12s4.925 11 11 11M10.996 8.5V6.496H13V8.5zM13 10v7.5h-2V10z',
  engine: 'M7 4v2h3v2H7l-2 2v3H3v-3H1v8h2v-3h2v3h3l2 2h8v-4h2v3h3V9h-3v3h-2V8h-6V6h3V4z',
  more: 'M11 2H2v9h9zm11 0h-9v9h9zM11 13H2v9h9zm7.5 0h-2v3.5H13v2h3.5V22h2v-3.5H22v-2h-3.5z',
  text: 'M21.5 2h-19v20h19zM17 7v2H7V7zm0 4v2H7v-2zm-3 6H7v-2h7z',
  person: 'M7 7a5 5 0 1 1 10 0A5 5 0 0 1 7 7M3.5 19a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5v2h-17z',
}
const EASE = 'cubic-bezier(.22,1,.36,1)'
// The live page reveals a section once its top passes 85% of the viewport (IntersectionObserver, rootMargin -15%)
const REVEAL_LINE = 900 * 0.85 - 80

/* One spec section, as x-dh-reveal on the live page: the shell rises 48px and fades in over 0.7s, then 350ms later
   the icon box opens from 0 to 52px (0.35s) and the icon blinks */
function Section({ icon, title, shown, first, children }: { icon: string; title: string; shown: boolean; first?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!shown) return
    const t = setTimeout(() => setOpen(true), 350)
    return () => clearTimeout(t)
  }, [shown])
  return (
    <div
      data-reveal
      className={first ? '' : 'mt-24'}
      style={{ background: C.bg, transform: shown ? 'none' : 'translateY(48px)', transition: `transform 0.7s ${EASE}` }}
    >
      <div style={{ opacity: shown ? 1 : 0, transition: `opacity 0.7s ${EASE}` }}>
        <div className="flex border border-r-0" style={{ borderColor: C.line, background: C.bg }}>
          <div
            className="flex h-[52px] shrink-0 items-center justify-center overflow-hidden border-r"
            style={{ width: open ? 52 : 0, borderColor: C.line, background: RAISED, transition: `width 0.35s ${EASE}` }}
          >
            <svg width={20} height={20} viewBox="0 0 24 24" className={open ? 'dh-blink block shrink-0' : 'block shrink-0'}>
              <path fill="currentColor" d={icon} />
            </svg>
          </div>
          <div className="flex h-[52px] flex-1 items-center px-5">
            <h3 className="text-[20px]" style={wide}>
              {title}
            </h3>
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

const rowLine = { borderColor: C.line, background: C.bg }
function Rows({ kv }: { kv: [string, ReactNode][] }) {
  return (
    <>
      {kv.map(([k, v]) => (
        <div key={k} className="flex min-h-[54px] border-b border-l" style={rowLine}>
          <div className="flex w-1/2 items-center border-r px-5 py-3 text-[16px]" style={{ ...wide, color: C.muted, borderColor: C.line }}>
            {k}
          </div>
          <div className="flex w-1/2 items-center justify-center px-5 py-3 text-[16px]">{v}</div>
        </div>
      ))}
    </>
  )
}

function CarPage({ car, hot }: { car: Car; hot: string | null }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)
  // Reveal what has crossed the line on arrival and while scrolling, once each, in order
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const check = () => {
      const all = [...el.querySelectorAll<HTMLElement>('[data-reveal]')]
      const n = all.filter((s) => s.offsetTop - el.scrollTop < REVEAL_LINE).length
      setShown((p) => Math.max(p, n))
    }
    const raf = requestAnimationFrame(check)
    el.addEventListener('scroll', check)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('scroll', check)
    }
  }, [car.id])
  const chev = <Ico size={16} color={C.text}>{I.chevR}</Ico>
  const line = { borderColor: C.line }
  const red = { color: C.red }
  return (
    <div className="absolute inset-0">
      <style>{`@keyframes dh-blink{0%{opacity:1}20%{opacity:0}40%{opacity:1}60%{opacity:0}80%{opacity:1}to{opacity:1}}.dh-blink{animation:dh-blink .5s step-end forwards}@media (prefers-reduced-motion: reduce){.dh-blink{animation:none}}`}</style>
      {/* the fixed structural grid shows wherever the page leaves a gap */}
      {[390, 720, 1049].map((x) => (
        <span key={x} className="pointer-events-none absolute inset-y-0 w-px" style={{ left: x, background: C.line }} />
      ))}
      <div ref={ref} data-scroll="car" className="absolute inset-0 overflow-hidden">
        <div className="relative mx-[60px] pb-32">
          <nav className="flex h-[54px] items-center gap-2 border px-4 text-[14px]" style={{ ...line, background: C.bg }}>
            <span>Strona główna</span>
            {chev}
            <span data-t="crumb-list">Driftcary</span>
            {chev}
            <span>BMW</span>
            {chev}
            <span>{car.model}</span>
            {chev}
            <span className="font-bold">{car.year}</span>
          </nav>

          <div className="-mt-px grid grid-cols-2 items-start">
            <div>
              <div className="border border-r-0 p-6 pb-5" style={{ ...line, background: C.bg }}>
                <h2 className="mb-5 text-[60px] leading-[1.1]" style={wide}>
                  BMW {car.model} {car.year}
                </h2>
                <div className="text-[40px]" style={wide}>
                  {zl(car.price)}
                </div>
              </div>
              <div className="-mt-px">
                <Section first icon={SECTION_ICON.info} title="Podstawowe informacje" shown={shown > 0}>
                  <Rows kv={[['Rocznik', car.year], ['Typ nadwozia', car.body], ['Stan', car.state]]} />
                </Section>
                <Section icon={SECTION_ICON.engine} title="Mechanika" shown={shown > 1}>
                  <Rows kv={[['Pojemność silnika', car.engine], ['Rodzaj paliwa', 'Benzyna'], ['Skrzynia biegów', car.gearbox], ['Moc', car.power]]} />
                </Section>
                <Section icon={SECTION_ICON.more} title="Dodatkowe informacje" shown={shown > 2}>
                  <Rows kv={[['Przebieg', car.km], ['Dyferencjał', car.diff], ['Kierownica', 'Po lewej (LHD)']]} />
                </Section>
                {car.desc && (
                  <Section icon={SECTION_ICON.text} title="Opis" shown={shown > 3}>
                    <p className="border-b border-l px-5 py-4 text-[16px]" style={rowLine}>
                      {car.desc}
                    </p>
                  </Section>
                )}
                <Section icon={SECTION_ICON.person} title="Informacje o sprzedającym" shown={shown > (car.desc ? 4 : 3)}>
                  <div className="flex min-h-[54px] flex-wrap items-center justify-center gap-x-3 border-b border-l px-5 py-3 text-[16px]" style={rowLine}>
                    <span className="flex items-center gap-2" style={{ color: C.muted }}>
                      <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={C.red} strokeWidth={2} strokeLinecap="square" className="shrink-0">
                        <path d="M4.5 11h15v10h-15zM7 7a5 5 0 0 1 10 0v4H7zm3 9h4" />
                      </svg>
                      Aby zobaczyć dane sprzedającego
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="font-medium" style={red}>
                        Zaloguj się
                      </span>
                      <span style={{ color: C.muted }}>lub</span>
                      <span className="font-medium" style={red}>
                        Zarejestruj się
                      </span>
                    </span>
                  </div>
                  <Rows kv={[['Lokalizacja', car.place], ['Opublikowano', car.date]]} />
                </Section>
              </div>
            </div>

            {/* the gallery column is sticky on the live page, so it stays while the details scroll */}
            <div className="sticky top-0 border-l" style={line}>
              <div className="border-y border-r" style={line}>
                <div className="relative aspect-[4/3] overflow-hidden border" style={{ ...line, background: RAISED }}>
                  {car.img && <Photo src={car.img} className="size-full" />}
                </div>
                <div className="flex border-x border-b" style={{ ...line, background: C.line }}>
                  <div className="h-[54px] w-[72px] overflow-hidden border-r" style={{ ...line, opacity: 0.8 }}>
                    {car.img && <img src={car.img} alt="" className="block size-full object-cover" />}
                  </div>
                </div>
              </div>
              <div className="relative grid grid-cols-2 border-b border-r" style={{ ...line, background: C.bg }}>
                <span className="flex h-[46px] items-center justify-center gap-2 border-r text-[16px] font-medium" style={{ ...line, background: C.red, color: C.redDark }}>
                  <Ico size={16}>
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </Ico>
                  Zaloguj się, aby się skontaktować
                </span>
                {/* a guest's heart button is disabled: #ededed at half opacity */}
                <span data-t="car-fav" className="flex h-[46px] items-center justify-center gap-2 text-[16px] font-medium" style={{ background: '#ededed', color: C.redDark, opacity: 0.5 }}>
                  <Ico size={16}>{heartLine}</Ico>
                  Dodaj do ulubionych
                </span>
                <span
                  className="pointer-events-none absolute -top-[44px] right-[60px] whitespace-nowrap px-3 py-2 text-[14px]"
                  style={{ background: C.text, color: C.bg, opacity: hot === 'fav' ? 1 : 0, transition: 'opacity 150ms' }}
                >
                  Zaloguj się, aby zapisać ulubione
                  <span className="absolute -bottom-[5px] left-1/2 size-[10px] -translate-x-1/2 rotate-45" style={{ background: C.text }} />
                </span>
              </div>
              <div className="flex h-[47px] items-center justify-center border-b border-r text-[16px] font-medium" style={{ ...line, background: C.bg }}>
                Zgłoś ogłoszenie
              </div>
              <div className="grid grid-cols-4 border-b border-r" style={{ ...line, background: C.bg }}>
                <div />
                <div className="col-span-2 flex items-center justify-center gap-[10px] border-x py-6" style={line}>
                  {[
                    <Ico key="f" size={16}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></Ico>,
                    <Ico key="x" size={16}><path d="M4 4l16 16M20 4 4 20" /></Ico>,
                    <Ico key="l" size={16}>{I.link}</Ico>,
                  ].map((ic, i) => (
                    <span key={i} className="flex size-[46px] items-center justify-center" style={{ background: RAISED }}>
                      {ic}
                    </span>
                  ))}
                </div>
                <div />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
