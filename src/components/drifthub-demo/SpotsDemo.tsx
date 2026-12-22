/* DriftHub – the spots map and a spot page (drifthub.net/pl/miejscowki), signed in, at 1440×900.
   Observed on the live site (Playwright at 1440 and a signed-in session, read-only):
   - The map page: a 270px title block, then a bordered grid of a 330px list column and a 988×819 Leaflet map, both
     calc(100svh − header) tall. The list is alphabetical for whatever the map shows: the default view (lat 52, lng 19,
     zoom 6) lists 66 spots from "ADAC … Berlin-Brandenburg"; one wheel notch at (520, 370) zooms to 7 in ~250ms and,
     250ms after the move ends, the list refetches to 29 spots from "Centrum bezpečné jízdy Libros".
   - Spot cards: photo 205 (pt-5 px-5, scanlines), 24px extended name, 16/22 rows in #cfcfcf, hover bg-base-200.
     Hovering a card adds .spot-pin--active to its pin: red underline (.16s) and a red arrow box opening 0→40 (.22s).
   - Pins carry the spot's name (40px, 16px extended, base-100, soft shadow) over an 8px red dot; clusters are a
     13px count over a 12px dot. Leaflet stacks lower pins in front. Clicking a pin is a full page load.
   - The spot page: bordered breadcrumbs; two 660 columns. Left: 60px name, then "Opis miejscówki" fading up
     (dh-reveal-solo). Right: a 520 photo with Zdjęcie / Mapa tabs that switch instantly (display toggle), the
     facts, three 46px buttons and the share row. Below, "Drift w okolicy" rises in (dh-reveal-shell) and its icon
     box opens 350ms later. The small map is zoom 8, centred on the spot, with a static pin.
   The maps are the live basemap captured without pins and controls; names, addresses and photos are the live
   content. */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { C, DemoStage, FrameLines, Photo, sans, wide, type Api, Swap } from './kit'
import { NewHeader } from './Menu'
import mapZ6 from './assets/map-z6.webp'
import mapZ7 from './assets/map-z7.webp'
import mapSpot from './assets/map-szulburgring-z8.webp'
import imgAdacBerlin from './assets/spots/adac-berlin.webp'
import imgAdacHannover from './assets/spots/adac-hannover.webp'
import imgLibros from './assets/spots/libros.webp'
import imgDekra from './assets/spots/dekra-lausitzring.webp'
import imgSzulburg from './assets/spots/szulburgring.webp'
import imgGolawin from './assets/spots/plac-golawin.webp'
import imgOrneta from './assets/spots/lotnisko-orneta.webp'
import imgTorun from './assets/spots/motopark-torun.webp'
import imgBialystok from './assets/spots/tor-wschodzacy-bialystok.webp'

const LEGEND = ['Browse the map', 'Zoom in', 'Open a spot', 'Photo or map', 'Spots nearby']

const SUBDUED = '#cfcfcf'
const NEUTRAL = '#898989'
const EASE = 'cubic-bezier(.22,1,.36,1)'

export type Spot = { id: string; name: string; addr: string; access: 'Publiczna' | 'Prywatna'; events?: string; img: string }

// The first cards of each list (alphabetical, as the signed-in list shows them)
const LIST_Z6: Spot[] = [
  { id: '44', name: 'ADAC Fahrsicherheitszentrum Berlin-Brandenburg', addr: 'Am Kalkberg 6, Linthe, Germany', access: 'Publiczna', img: imgAdacBerlin },
  { id: '43', name: 'ADAC Fahrsicherheitszentrum Hannover/Laatzen', addr: 'Hermann-Fulle-Straße 10, 30880 Laatzen, Germany', access: 'Publiczna', img: imgAdacHannover },
]
const LIST_Z7: Spot[] = [
  { id: '24', name: 'Centrum bezpečné jízdy Libros', addr: 'Palackého 1114, 702 00 Ostrava-Přívoz, Czechia', access: 'Publiczna', img: imgLibros },
  { id: '37', name: 'DEKRA Lausitzring', addr: 'Lausitzallee 1, 01998 Schipkau, Germany', access: 'Publiczna', img: imgDekra },
]

// Pins and clusters where the live map draws them (anchor = bottom of the dot, in map pixels); a number is a cluster
type Mark = [string | number, number, number, string?]
const PINS_Z6: Mark[] = [
  ['Tor Poznań', 394, 379], ['Port Kopytkowo', 477, 279], ['Tor Wschodzący Białystok', 683, 328], ['MotoPark Toruń', 473, 334],
  ['Nemuno žiedas – Drift Track', 708, 187], ['ZŠAM Celje – Center varne vožnje Ljubečna', 325, 810], ['Eventcenter Seelisberg', 18, 763], [4, 72, 769],
  ['Kopūstėlių raketinė bazė', 754, 166], ['Klaipėdos autodromas', 597, 131], ['KART3 autodromas', 676, 101], [2, 781, 219],
  ['Biķernieku trase', 732, 21], ['Sturup Raceway', 237, 137], ['Køreteknisk Anlæg Randers', 86, 61], ['Padborg Park', 51, 190],
  ['RabócsiRing', 631, 703], ['No Limit Drift Kunmadaras', 575, 734], ['Slovakia Ring – Centrum bezpečnej jazdy', 429, 689],
  ['Red Bull Ring Driving Center', 301, 746], ['ÖAMTC Fahrtechnik Zentrum Innsbruck', 148, 746], ['ÖAMTC Fahrtechnik Zentrum Saalfelden / Brandlhof', 213, 729],
  [2, 349, 687], ['Driving Center Groß Dölln', 246, 332], [2, 146, 432], ['Bilster Berg', 41, 425], [2, 203, 413],
  ['ADAC Fahrsicherheitszentrum Hannover/Laatzen', 77, 388, '43'], ['ADAC Fahrsicherheitszentrum Rhein-Main', 45, 538], ['DEKRA Lausitzring', 263, 444],
  ['Hockenheimring Drift Arena', 19, 602], ['Letiště Příbram', 271, 574], [4, 178, 512], ['RacePark Milovice', 305, 538], [3, 365, 575],
  ['Motodrom Łódź', 514, 426], [3, 572, 505], ['Lotnisko Orneta', 544, 249], [2, 701, 486], [2, 568, 354], [4, 478, 543], [3, 335, 445], [3, 414, 301],
]
const PINS_Z7: Mark[] = [
  ['Tor Poznań', 267, 387], ['Port Kopytkowo', 434, 187], ['Tor Wschodzący Białystok', 846, 285], ['MotoPark Toruń', 426, 297],
  ['Nemuno žiedas – Drift Track', 895, 3], ['DEKRA Lausitzring', 5, 517], ['Letiště Příbram', 21, 779], ['RacePark Milovice', 90, 705],
  ['Motodrom Łódź', 507, 482], ['Lotnisko Orneta', 568, 129], ['Szulburgring', 630, 291, '9'], ['Plac Goławin', 600, 384],
  ['Tor Dziki Wschód', 892, 573], ['Na Pełnej - Tor Samochodowy Horyszów Polski', 871, 631], ['Projekt Drift', 365, 685], ['Centrum bezpečné jízdy Libros', 398, 759],
  [2, 491, 711], ['Tor Kielce', 609, 602], [2, 630, 658], ['Polygon Hradec Králové', 180, 705], ['Dunghill Arena', 215, 784],
  ['Droga Dojazdowa U Kowala', 393, 255], ['Lotnisko Broczyno', 221, 221], ['Lotnisko Lipka-Dębrzno', 308, 221], ['Tor Krzywa', 169, 550], [2, 142, 506],
]
// Where the wheel turned (map pixels); Leaflet zooms around the cursor
const WHEEL = { x: 520, y: 370 }

export const NEAR: Spot[] = [
  { id: 'golawin', name: 'Plac Goławin', addr: 'Nowe Przybojewo 40B, 09-151 Czerwińsk nad Wisłą, Polska', access: 'Publiczna', img: imgGolawin },
  { id: 'orneta', name: 'Lotnisko Orneta', addr: 'Orneta, 11-130 Orneta, woj. warmińsko-mazurskie', access: 'Publiczna', img: imgOrneta },
  { id: 'torun', name: 'MotoPark Toruń', addr: 'ul. Ignacego Łukasiewicza 66, 87-100 Toruń', access: 'Publiczna', events: '1 aktywne wydarzenie', img: imgTorun },
  { id: 'bialystok', name: 'Tor Wschodzący Białystok', addr: 'ul. Konstantego Ciołkowskiego 2, 15-602 Białystok', access: 'Publiczna', events: '1 aktywne wydarzenie', img: imgBialystok },
]

// Icons from the live pages (24 grid)
const P = {
  pin: 'M10.115 21.811c.606.5 1.238.957 1.885 1.403a27 27 0 0 0 1.885-1.403a28 28 0 0 0 2.853-2.699C18.782 16.877 21 13.637 21 10a9 9 0 1 0-18 0c0 3.637 2.218 6.876 4.262 9.112a28 28 0 0 0 2.853 2.7M12 13.25a3.25 3.25 0 1 1 0-6.5a3.25 3.25 0 0 1 0 6.5',
  enter: 'M10.5 7.5L15 12l-4.5 4.5m3.25-4.5H4m11-8.5h5v17h-5',
  cal: 'M8 4h8V1h2v3h4v5H2V4h4V1h2zm14 7v11H2V11zm-3.5 3.5h-4v4h4z',
  arrow: 'm13 17.5l5.5-5.5L13 6.5m4.25 5.5h-13',
  text: 'M21.5 2h-19v20h19zM17 7v2H7V7zm0 4v2H7v-2zm-3 6H7v-2h7z',
  area: 'M20 10c0 6.5-8 12-8 12s-8-5.5-8-12a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0a3 3 0 0 1 6 0Z',
  ext: 'M9 4H4v16h16v-5m-.75-10.25L12 12m2-8h6v6',
  bell: 'M5 8v5l-2 3v3h18v-3l-2-3V8A7 7 0 1 0 5 8Zm3.5 11h7a3.5 3.5 0 1 1-7 0Z',
  nav: 'm12 4l8 16l-8-2.5L4 20z',
  warn: 'm12 3l10.22 17.7H1.78z M12 10.5V14m0 3.5h.004v.004H12z',
  share:
    'm7.599 13.501l7.794 4.5m-7.794-7.502l7.794-4.5m0 0a3 3 0 1 1 5.196-3a3 3 0 0 1-5.196 3Zm0 12.002a3 3 0 1 1 5.196 3a3 3 0 0 1-5.196-3Zm-7.794-7.503a3 3 0 1 1-5.197 3a3 3 0 0 1 5.197-3Zm0 3.002a3 3 0 1 1-5.197-3a3 3 0 0 1 5.197 3Z',
  x: 'M14.234 10.162L22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299l-.929-1.329L3.076 1.56h3.182l5.965 8.532l.929 1.329l7.754 11.09h-3.182z',
  link: 'M11.676 6.99L14 4.667A3.771 3.771 0 1 1 19.333 10l-2.323 2.324m-10.02-.647L4.666 14A3.771 3.771 0 1 0 10 19.334l2.323-2.324M13.998 10l-4 4',
  chev: 'M6 12L10 8L6 4',
}
const Fill = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className="block shrink-0">
    <path fill="currentColor" d={d} />
  </svg>
)
const Line = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className="block shrink-0">
    <path fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="square" d={d} />
  </svg>
)

export default function SpotsDemo() {
  const [screen, setScreen] = useState<'map' | 'spot'>('map')
  const [zoom, setZoom] = useState<6 | 7>(6)
  const [zooming, setZooming] = useState(false)
  const [list, setList] = useState<6 | 7>(6)
  const [card, setCard] = useState<string | null>(null)
  const [pin, setPin] = useState<string | null>(null)
  const [tab, setTab] = useState<'photo' | 'map'>('photo')
  const [near, setNear] = useState<string | null>(null)
  const [step, setStep] = useState(0)

  const reset = () => {
    setScreen('map')
    setZoom(6)
    setZooming(false)
    setList(6)
    setCard(null)
    setPin(null)
    setTab('photo')
    setNear(null)
    setStep(0)
  }

  const run = async (a: Api) => {
    // 1 – the list sits beside the map; a card lights its pin
    setStep(0)
    await a.sleep(500)
    await a.scroll('page', 270, 1100)
    await a.move('card-43', 900, { dx: 165, dy: 120 })
    setCard('43')
    setPin('43')
    await a.sleep(1600)

    // 2 – one wheel notch over Poland: zoom 7 around the cursor, then the list refetches
    setStep(1)
    setCard(null)
    setPin(null)
    await a.move({ x: 391 + WHEEL.x, y: 81 + WHEEL.y }, 900)
    await a.sleep(250)
    setZooming(true)
    await a.sleep(260)
    setZoom(7)
    setZooming(false)
    await a.sleep(250)
    setList(7)
    await a.sleep(900)

    // 3 – a pin opens its spot (full page load)
    setStep(2)
    await a.move('pin-9', 800)
    setPin('9')
    await a.sleep(700)
    await a.click()
    await a.sleep(220)
    setScreen('spot')
    await a.sleep(1400)

    // 4 – the satellite photo or the map, switched instantly
    setStep(3)
    await a.press('tab-map', 800)
    setTab('map')
    await a.sleep(1800)
    await a.press('tab-photo', 500)
    setTab('photo')
    await a.sleep(800)

    // 5 – further down: what else is close
    setStep(4)
    await a.move({ x: 1000, y: 640 }, 500)
    await a.scroll('spot', 900, 1800)
    await a.sleep(500)
    await a.move('near-torun', 800, { dx: 160, dy: 150 })
    setNear('torun')
    await a.sleep(2200)
  }

  return (
    <DemoStage
      label="DriftHub spots: hovering a spot in the list lights its pin on the map; one scroll-wheel notch zooms the map in and the list reloads; opening Szulburgring from its pin, switching its photo to the map, then scrolling to the spots nearby."
      steps={LEGEND}
      step={step}
      home={{ x: 1120, y: 700 }}
      run={run}
      reset={reset}
      final={reset}
    >
      <NewHeader active="Miejscówki" />
      <FrameLines />
      <div className="absolute inset-x-0 bottom-0 top-20">
        <Swap id={screen}>{screen === 'map' ? <MapPage zoom={zoom} zooming={zooming} list={list} card={card} pin={pin} /> : <SpotPage tab={tab} near={near} />}</Swap>
      </div>
    </DemoStage>
  )
}

/* ---------- The map page ---------- */

function MapPage({ zoom, zooming, list, card, pin }: { zoom: 6 | 7; zooming: boolean; list: 6 | 7; card: string | null; pin: string | null }) {
  const line = { borderColor: C.line }
  const cards = list === 6 ? LIST_Z6 : LIST_Z7
  return (
    <div data-scroll="page" className="absolute inset-0 overflow-hidden">
      <div className="relative h-[1091px]">
        <div className="absolute left-[60px] right-[60px] top-0 flex h-[270px] flex-col gap-4 pl-5 pt-20">
          <h1 className="text-[60px] font-semibold leading-none" style={wide}>
            Miejscówki do driftu
          </h1>
          <p className="text-[34px] leading-none" style={{ color: 'rgba(250,250,250,0.7)' }}>
            Wszystkie pod ręką, na jednej mapie
          </p>
        </div>

        <div className="absolute left-[60px] right-[60px] top-[270px] flex h-[821px] border-l border-t" style={line}>
          {/* The list */}
          <div className="flex h-[820px] w-[330px] shrink-0 flex-col border-b border-r" style={{ ...line, background: C.bg }}>
            <div className="border-b p-5" style={line}>
              <div className="flex h-[46px] items-center gap-2 border-b px-3 text-[16px]" style={{ background: C.raised, borderColor: '#939393', color: NEUTRAL }}>
                <svg width={16} height={16} viewBox="0 0 24 24" className="block shrink-0">
                  <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth={2} />
                  <path d="m20 20-4-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="square" />
                </svg>
                Szukaj po nazwie
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">
              {cards.map((s) => (
                <SpotCard key={s.id} s={s} t={`card-${s.id}`} hover={card === s.id} />
              ))}
            </div>
            <div className="border-t p-5 text-[14px] leading-5" style={{ ...line, color: NEUTRAL }}>
              {list === 6 ? '66 wyników' : '29 wyników'}
            </div>
          </div>

          {/* The map */}
          <div className="relative h-[820px] flex-1 overflow-hidden border-b" style={{ ...line, background: C.bg }}>
            <MapLayer key={zoom} zoom={zoom} zooming={zooming} pin={pin} />
            <ZoomControl />
            <Attribution />
          </div>
        </div>
      </div>
    </div>
  )
}

// The basemap and its markers at one zoom; while zooming, everything scales 2× around the wheel point (Leaflet's 0.25s zoom)
export function MapLayer({ zoom, zooming, pin }: { zoom: 6 | 7; zooming: boolean; pin: string | null }) {
  const anim = { transition: zooming ? 'transform 250ms cubic-bezier(0,0,0.25,1)' : 'none' }
  return (
    <div className="absolute inset-0">
      <img
        src={zoom === 6 ? mapZ6 : mapZ7}
        alt=""
        className="absolute left-0 top-0 block h-[819px] w-[988px] max-w-none"
        style={{ ...anim, transformOrigin: `${WHEEL.x}px ${WHEEL.y}px`, transform: zooming ? 'scale(2)' : 'none' }}
      />
      {(zoom === 6 ? PINS_Z6 : PINS_Z7).map(([n, x, y, id], i) => (
        <div
          key={i}
          className="absolute"
          style={{ left: x, top: y, zIndex: y, ...anim, transform: zooming ? `translate(${x - WHEEL.x}px, ${y - WHEEL.y}px)` : 'none' }}
        >
          {typeof n === 'number' ? <Cluster n={n} /> : <Pin name={n} t={id ? `pin-${id}` : undefined} active={!!id && pin === id} />}
        </div>
      ))}
    </div>
  )
}

const SHADOW = '0 5px 7.8px #17030159'

function Pin({ name, t, active, still }: { name: string; t?: string; active?: boolean; still?: boolean }) {
  return (
    <div className="inline-flex flex-col items-center" style={{ transform: 'translate(-50%, -100%)' }}>
      <div className="relative flex items-stretch">
        <span
          data-t={t}
          className="flex h-10 items-center whitespace-nowrap px-[14px] text-[16px] leading-none"
          style={{ ...wide, background: C.bg, borderBottom: `1px solid ${active ? C.red : 'transparent'}`, boxShadow: SHADOW, transition: 'border-bottom-color .16s' }}
        >
          {name}
        </span>
        {!still && (
          <span
            className="absolute left-full top-0 flex h-10 items-center justify-center overflow-hidden"
            style={{ width: active ? 40 : 0, background: C.red, color: C.redDark, boxShadow: SHADOW, transition: 'width .22s cubic-bezier(.4,0,.2,1)' }}
          >
            <span style={{ opacity: active ? 1 : 0, transition: 'opacity .16s 80ms' }}>
              <Line d={P.arrow} size={18} />
            </span>
          </span>
        )}
      </div>
      <span className="block size-2" style={{ background: C.red }} />
    </div>
  )
}

function Cluster({ n }: { n: number }) {
  return (
    <div className="inline-flex flex-col items-center" style={{ transform: 'translate(-50%, -100%)' }}>
      <span className="block min-w-8 whitespace-nowrap px-[14px] py-2 text-center text-[13px] leading-[1.2]" style={{ ...wide, background: C.bg, boxShadow: '0 2px 8px #00000073' }}>
        {n}
      </span>
      <span className="block size-3" style={{ background: C.red }} />
    </div>
  )
}

// Leaflet's own zoom buttons and attribution
function ZoomControl() {
  return (
    <div className="absolute left-[10px] top-[10px] z-[1000] overflow-hidden rounded-[4px] border-2 bg-clip-padding" style={{ borderColor: 'rgba(0,0,0,0.2)' }}>
      {['+', '−'].map((s, i) => (
        <span key={s} className="flex size-[30px] items-center justify-center bg-white text-[22px] leading-[30px]" style={{ color: '#000', borderBottom: i === 0 ? '1px solid #ccc' : undefined, fontFamily: 'Helvetica, Arial, sans-serif' }}>
          {s}
        </span>
      ))}
    </div>
  )
}

function Attribution() {
  return (
    <span className="absolute bottom-0 right-0 z-[1000] flex items-center gap-1 px-[5px] text-[12px] leading-[1.4]" style={{ color: 'rgba(250,250,250,0.6)', fontFamily: 'Helvetica, Arial, sans-serif' }}>
      <span className="inline-flex h-2 w-3 flex-col">
        <span className="h-1" style={{ background: '#4C7BE1' }} />
        <span className="h-1" style={{ background: '#FFD500' }} />
      </span>
      Leaflet | OpenFreeMap © OpenMapTiles Data from OpenStreetMap
    </span>
  )
}

export function SpotCard({ s, t, hover }: { s: Spot; t?: string; hover?: boolean }) {
  const row = 'flex items-center gap-2 text-[16px] leading-[22px]'
  return (
    <div data-t={t} className="flex flex-col gap-4" style={{ background: hover ? C.raised : 'transparent', transition: 'background-color 150ms cubic-bezier(.4,0,.2,1)' }}>
      <div className="h-[205px] px-5 pt-5">
        <Photo src={s.img} className="size-full" style={{ background: C.line }} />
      </div>
      <h3 className="truncate px-5 text-[24px] leading-none" style={wide}>
        {s.name}
      </h3>
      <div className="flex flex-col gap-3 px-5 pb-8" style={{ color: SUBDUED }}>
        <p className={row}>
          <Fill d={P.pin} />
          <span className="truncate">{s.addr}</span>
        </p>
        <p className={row}>
          <Line d={P.enter} />
          {s.access}
        </p>
        {s.events && (
          <p className={row}>
            <Fill d={P.cal} />
            {s.events}
          </p>
        )}
      </div>
    </div>
  )
}

/* ---------- A spot page ---------- */

// x-dh-reveal: a section reveals once its top passes 85% of the viewport
const REVEAL_LINE = 900 * 0.85 - 80

function IconBox({ d, open, line }: { d: ReactNode; open: boolean; line?: boolean }) {
  return (
    <div
      className="flex h-[52px] shrink-0 items-center justify-center overflow-hidden border-r"
      style={{ width: open ? 52 : 0, borderColor: C.line, background: C.raised, transition: `width 0.35s ${EASE}` }}
    >
      <span className={open ? 'dh-blink block' : 'block'}>{line ? <Line d={d as string} size={20} /> : <Fill d={d as string} size={20} />}</span>
    </div>
  )
}

function useOpen(shown: boolean) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!shown) return
    const t = setTimeout(() => setOpen(true), 350)
    return () => clearTimeout(t)
  }, [shown])
  return open
}

function SpotPage({ tab, near }: { tab: 'photo' | 'map'; near: string | null }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)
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
  }, [])
  const descOpen = useOpen(shown > 0)
  const nearOpen = useOpen(shown > 1)
  const line = { borderColor: C.line }
  const cell = 'flex border-b'

  return (
    <div ref={ref} data-scroll="spot" className="absolute inset-0 overflow-hidden">
      <style>{`@keyframes dh-blink{0%{opacity:1}20%{opacity:0}40%{opacity:1}60%{opacity:0}80%{opacity:1}to{opacity:1}}.dh-blink{animation:dh-blink .5s step-end forwards}@media (prefers-reduced-motion: reduce){.dh-blink{animation:none}}`}</style>
      <div className="relative mx-[60px] pb-[200px]">
        <nav className="flex h-[54px] items-center gap-2 border px-4 text-[14px] leading-[19.6px]" style={{ ...line, background: C.bg }}>
          Strona główna
          <Chev />
          Miejscówki
          <Chev />
          <span className="font-bold">Szulburgring</span>
        </nav>

        <div className="grid grid-cols-2 border-l" style={line}>
          {/* Left: the name, then the description */}
          <div className="border-b border-r" style={line}>
            <h1 className="px-5 pb-16 pt-24 text-[60px] leading-none" style={wide}>
              Szulburgring
            </h1>
            <div
              data-reveal
              className="border-t pb-4"
              style={{ ...line, opacity: shown > 0 ? 1 : 0, transform: shown > 0 ? 'none' : 'translateY(48px)', transition: `opacity 0.7s ${EASE}, transform 0.7s ${EASE}` }}
            >
              <div className="flex border-b" style={line}>
                <IconBox d={P.text} open={descOpen} />
                <h2 className="flex items-center px-5 text-[20px] leading-7" style={wide}>
                  Opis miejscówki
                </h2>
              </div>
              <div className="flex flex-col gap-[22px] px-5 pt-4 text-[16px] leading-[22px]">
                <p>
                  Szulburgring w Czernicach Borowych to utwardzony plac, który Krzysztof "Dokurviator" zbudował sam. Między driftem, time attackiem, wrak race'ami i skokami
                  zrobiło się z niego jedno z bardziej rozpoznawalnych grassroots miejsc w Polsce.
                </p>
                <p>
                  Powierzchnia nierówna, layout krótki, nie pro — operator sam to przyznaje: "tu jest pro na luzie". Otwarte w weekendy (sobota–niedziela, 9:00–17:00). Bez
                  ciśnienia, bez transmisji, bez kombinezonów — przyjeżdżasz, jeździsz, gadasz z kimś, kto przyjechał z drugiego końca województwa po to samo.
                </p>
                <p>
                  Cult status sięgnął sim racingu — Szulburgring ma swoje mody do Assetto Corsy, BeamNG i CarX Drift Racing. Ktoś musiał ten plac zeskanować i odbudować w
                  grze. Komuś się chciało.
                </p>
              </div>
            </div>
          </div>

          {/* Right: the photo or map, then the facts */}
          <div>
            <div className="relative h-[520px] border-b border-r" style={{ ...line, background: C.raised }}>
              {tab === 'photo' ? (
                <img src={imgSzulburg} alt="" className="absolute inset-0 block size-full object-cover" />
              ) : (
                <div className="absolute inset-0 overflow-hidden">
                  <img src={mapSpot} alt="" className="absolute inset-0 block size-full object-cover" />
                  <div className="absolute" style={{ left: 330, top: 260 }}>
                    <Pin name="Szulburgring" still />
                  </div>
                  <ZoomControl />
                  <Attribution />
                </div>
              )}
              <div className="absolute right-0 top-0 z-[1001] flex w-[290px] border-b border-l" style={{ ...line, background: C.bg }}>
                {(
                  [
                    ['photo', 'Zdjęcie'],
                    ['map', 'Mapa'],
                  ] as const
                ).map(([k, l], i) => (
                  <span
                    key={k}
                    data-t={`tab-${k}`}
                    className={`flex h-[46px] flex-1 items-center justify-center px-3 text-[16px] font-medium leading-[22px] ${i ? 'border-l' : ''}`}
                    style={{ ...line, background: tab === k ? C.line : 'transparent' }}
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-r" style={line}>
              <Fact label="Lokalizacja">
                <span className="flex items-center justify-center gap-2 text-center">
                  <span>
                    <span className="block">Węgra 17</span>
                    <span className="block">06-415 Czernice Borowe, woj. mazowieckie, Polska</span>
                  </span>
                  <Line d={P.ext} />
                </span>
              </Fact>
              <Fact label="Wstęp do obiektu">Prywatna</Fact>
              <Fact label="Godziny otwarcia">
                <span className="text-center">
                  <span className="block">Sobota–niedziela</span>
                  <span className="block">9:00–17:00</span>
                </span>
              </Fact>
              <div className={`${cell} min-h-[55px]`} style={line}>
                <span className="flex w-1/2 items-center border-r px-5 py-[15px] text-[16px]" style={line}>
                  Social media
                </span>
                <span className="flex w-1/4 items-center justify-center"><Fill d={FB} size={20} /></span>
                <span className="flex w-1/4 items-center justify-center border-l" style={line}>
                  <Fill d={IG} size={20} />
                </span>
              </div>
            </div>

            <div className="border-b border-r" style={line}>
              <div className="flex h-[46px] items-center justify-center gap-2 border-b text-[16px] font-medium" style={{ ...line, background: C.red, color: C.redDark }}>
                <Line d={P.bell} /> Obserwuj wydarzenia
              </div>
              <div className="flex h-[46px] items-center justify-center gap-2 text-[16px]">
                <Line d={P.nav} /> Nawiguj
              </div>
              <div className="flex h-[46px] items-center justify-center gap-2 text-[16px]">
                <Line d={P.warn} /> Zgłoś problem
              </div>
            </div>

            <div className="grid h-[130px] grid-cols-4 border-b border-r" style={line}>
              <span className="border-r" style={line} />
              <span className="col-span-2 flex items-center justify-center gap-[10px] border-r p-[10px]" style={line}>
                {[<Line key="s" d={P.share} />, <Fill key="f" d={FB} />, <Fill key="x" d={P.x} />, <Line key="l" d={P.link} />].map((ic, i) => (
                  <span key={i} className="flex size-[46px] items-center justify-center" style={{ background: C.line }}>
                    {ic}
                  </span>
                ))}
              </span>
              <span />
            </div>
          </div>
        </div>

        {/* Nearby */}
        <div
          data-reveal
          className="mt-12 border-l"
          style={{ ...line, background: C.bg, transform: shown > 1 ? 'none' : 'translateY(48px)', transition: `transform 0.7s ${EASE}` }}
        >
          <div style={{ opacity: shown > 1 ? 1 : 0, transition: `opacity 0.7s ${EASE}` }}>
            <div className="flex border-b" style={line}>
              <IconBox d={P.area} open={nearOpen} line />
              <h2 className="flex items-center px-5 text-[20px] leading-7" style={wide}>
                Drift w okolicy
              </h2>
            </div>
            <div className="grid grid-cols-4">
              {NEAR.map((s) => (
                <div key={s.id} className="border-b border-r" style={line}>
                  <SpotCard s={s} t={`near-${s.id}`} hover={near === s.id} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const IG = 'M7.03.084c-1.277.06-2.149.264-2.91.563a5.9 5.9 0 0 0-2.124 1.388a5.9 5.9 0 0 0-1.38 2.127C.321 4.926.12 5.8.064 7.076s-.069 1.688-.063 4.947s.021 3.667.083 4.947c.061 1.277.264 2.149.563 2.911c.308.789.72 1.457 1.388 2.123a5.9 5.9 0 0 0 2.129 1.38c.763.295 1.636.496 2.913.552c1.278.056 1.689.069 4.947.063s3.668-.021 4.947-.082c1.28-.06 2.147-.265 2.91-.563a5.9 5.9 0 0 0 2.123-1.388a5.9 5.9 0 0 0 1.38-2.129c.295-.763.496-1.636.551-2.912c.056-1.28.07-1.69.063-4.948c-.006-3.258-.02-3.667-.081-4.947c-.06-1.28-.264-2.148-.564-2.911a5.9 5.9 0 0 0-1.387-2.123a5.9 5.9 0 0 0-2.128-1.38c-.764-.294-1.636-.496-2.914-.55C15.647.009 15.236-.006 11.977 0S8.31.021 7.03.084m.14 21.693c-1.17-.05-1.805-.245-2.228-.408a3.7 3.7 0 0 1-1.382-.895a3.7 3.7 0 0 1-.9-1.378c-.165-.423-.363-1.058-.417-2.228c-.06-1.264-.072-1.644-.08-4.848c-.006-3.204.006-3.583.061-4.848c.05-1.169.246-1.805.408-2.228c.216-.561.477-.96.895-1.382a3.7 3.7 0 0 1 1.379-.9c.423-.165 1.057-.361 2.227-.417c1.265-.06 1.644-.072 4.848-.08c3.203-.006 3.583.006 4.85.062c1.168.05 1.804.244 2.227.408c.56.216.96.475 1.382.895s.681.817.9 1.378c.165.422.362 1.056.417 2.227c.06 1.265.074 1.645.08 4.848c.005 3.203-.006 3.583-.061 4.848c-.051 1.17-.245 1.805-.408 2.23c-.216.56-.477.96-.896 1.38a3.7 3.7 0 0 1-1.378.9c-.422.165-1.058.362-2.226.418c-1.266.06-1.645.072-4.85.079s-3.582-.006-4.848-.06m9.783-16.192a1.44 1.44 0 1 0 1.437-1.442a1.44 1.44 0 0 0-1.437 1.442M5.839 12.012a6.161 6.161 0 1 0 12.323-.024a6.162 6.162 0 0 0-12.323.024M8 12.008A4 4 0 1 1 12.008 16A4 4 0 0 1 8 12.008'
const FB =
  'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978c.401 0 .955.042 1.468.103a9 9 0 0 1 1.141.195v3.325a9 9 0 0 0-.653-.036a27 27 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.7 1.7 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103l-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647'

function Chev() {
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" className="block shrink-0">
      <path d={P.chev} fill="none" stroke="currentColor" strokeWidth={1.5} />
    </svg>
  )
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  const line = { borderColor: C.line }
  return (
    <div className="flex border-b text-[16px]" style={line}>
      <span className="flex w-1/2 items-center border-r px-5 py-[15px]" style={line}>
        {label}
      </span>
      <span className="flex w-1/2 items-center justify-center px-5 py-[15px]" style={sans}>
        {children}
      </span>
    </div>
  )
}
