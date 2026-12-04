/* DriftHub – the new header and full-screen menu (Figma: Web design › "Menu nav", 4315:124905, signed out).
   Not live yet; rebuilt from the Figma frame at 1440×900:
   - header: a 1fr / 660 / 1fr grid inside 60px margins, bottom border #424242. Four 165px tabs (the current one
     underlined 2px red, "Części" at 35% with a clock), then "Sprzedaj driftcar" (#2b2b2b), account, cart and the
     burger, 46px buttons
   - open, the tabs and buttons drop out under the header edge and the burger becomes a close button – the two
     variants of the Figma component, moved between here with a short slide (inferred from their positions)
   - the body: two grid lines at the header's column edges, a 46px bar with socials and language/currency, and the
     tile grid – Driftcary 880×392 and Sklep 880×262 with photos, four 220×196 text tiles, Zaloguj 440×262
   - the opening is the frame's own timeline (get_motion_context): the grid draws down over 400ms, then the tiles
     drop 25–38px into place one after another, Driftcary first and Zaloguj last
   - each tile's corner arrow has a red twin waiting below-left of it in the frame: on hover the red one slides in
     as the white one slides out */
import type { CSSProperties } from 'react'
import { C, Photo, wide } from './kit'
import logo from './assets/logo-white.svg'
import grid from './assets/menu/grid.svg'
import livery from './assets/menu/livery.webp'
import stickers from './assets/menu/stickers.webp'
import userIco from './assets/menu/user.svg'
import cartIco from './assets/menu/cart.svg'
import burgerIco from './assets/menu/burger.svg'
import closeIco from './assets/menu/close.svg'
import timeIco from './assets/menu/time.svg'
import arrowIco from './assets/menu/arrow.svg'
import arrowRedIco from './assets/menu/arrow-red.svg'
import fbIco from './assets/menu/facebook.svg'
import igIco from './assets/menu/instagram.svg'
import xIco from './assets/menu/x.svg'
import ytIco from './assets/menu/youtube.svg'
import caretIco from './assets/menu/caret.svg'

const EDGE = '#424242'
const TERTIARY = '#2b2b2b'
// Figma keyframe curves
const DROP = 'cubic-bezier(0.27, 0.01, 0.13, 1)'
const FADE = 'cubic-bezier(0.5, 0, 0.5, 1)'
const DRAW = 'cubic-bezier(0.914, 0, 0.58, 1)'
const SLIDE = 'cubic-bezier(0.22, 1, 0.36, 1)'

const Icon16 = ({ src }: { src: string }) => <img src={src} alt="" width={16} height={16} className="block" />

/* ---------- Header ---------- */

const TABS = ['Driftcary', 'Wydarzenia', 'Miejscówki']

export function NewHeader({ active, open = false, cart = 0, cartOpen = false }: { active?: string; open?: boolean; cart?: number; cartOpen?: boolean }) {
  // closed parts drop 80px down, under the header's edge, when the menu opens
  const drop = (delay = 0): CSSProperties => ({ transform: open ? 'translateY(80px)' : 'none', transition: `transform 320ms ${SLIDE} ${delay}ms` })
  return (
    <header className="absolute inset-x-0 top-0 z-30 h-20 overflow-hidden border-b" style={{ background: C.bg, borderColor: EDGE }}>
      <img src={grid} alt="" className="pointer-events-none absolute inset-0 h-20 w-full" />
      <div className="absolute left-[60px] top-0 flex h-20 items-center">
        <img src={logo} alt="" width={130} height={19} className="block" />
      </div>
      <nav className="absolute left-[390px] top-0 flex h-20 w-[660px]" style={drop()}>
        {TABS.map((t) => (
          <span key={t} data-t={`nav-${t}`} className="relative flex h-20 w-[165px] items-center justify-center px-5 text-[16px] font-medium leading-5" style={{ color: C.text }}>
            {t}
            {t === active && <span className="absolute inset-x-0 bottom-0 h-[2px]" style={{ background: C.red }} />}
          </span>
        ))}
        <span className="flex h-20 w-[165px] items-center justify-center gap-2 px-5 text-[16px] font-medium leading-5 opacity-35">
          <Icon16 src={timeIco} />
          Części
        </span>
      </nav>
      <div className="absolute left-[1050px] top-0 h-20 w-[330px]">
        <div className="absolute inset-0" style={drop(30)}>
          <span className="absolute left-[15px] top-[17px] flex h-[46px] items-center px-3 text-[16px] font-medium leading-5" style={{ background: TERTIARY }}>
            Sprzedaj driftcar
          </span>
          <span className="absolute left-[176px] top-[17px] flex size-[46px] items-center justify-center">
            <Icon16 src={userIco} />
          </span>
          {/* with something in it the cart shows its count; open, it sits on a #2b2b2b chip (Figma 4218:57270) */}
          <span data-t="cart" className="absolute left-[230px] top-[17px] flex h-[46px] min-w-[46px] items-center justify-center gap-2 px-3 text-[16px] font-medium leading-5" style={{ background: cartOpen ? TERTIARY : 'transparent' }}>
            <Icon16 src={cartIco} />
            {cart > 0 && cart}
          </span>
        </div>
        <span data-t="burger" className="absolute left-[284px] top-[17px] flex size-[46px] items-center justify-center">
          <span className="absolute transition-opacity duration-200" style={{ opacity: open ? 0 : 1 }}>
            <Icon16 src={burgerIco} />
          </span>
          <span className="absolute transition-opacity duration-200" style={{ opacity: open ? 1 : 0 }}>
            <Icon16 src={closeIco} />
          </span>
        </span>
      </div>
    </header>
  )
}

/* ---------- Menu ---------- */

/* On top of the Figma timeline, for a livelier, more physical feel (added here, not in the Figma):
   - each tile wipes up from its bottom edge as it drops, its photo settles from a 1.18 zoom, and its text follows
     a beat later
   - hover: the photo pushes in, the shade lifts, a red bar runs along the bottom (the card hover of the live list)
     and the arrows swap
   - press: the tile gives a little; leaving, the tiles fall away in reverse order before the page swaps in */

// One element's entrance from the Figma timeline: fade from `at`, drop `dy` px into place, wipe up
const enter = (at: number, dy: number, fade = 200, drop = 420): CSSProperties => ({
  animation: `dh-menu-fade ${fade}ms ${FADE} ${at}ms both, dh-menu-drop ${drop + 160}ms ${DROP} ${at}ms both, dh-menu-wipe ${drop + 80}ms ${DROP} ${at}ms both`,
  ['--dy' as string]: `${-dy * 1.6}px`,
})
const leave = (i: number): CSSProperties => ({ animation: `dh-menu-leave 260ms cubic-bezier(0.5, 0, 0.75, 0) ${i * 28}ms both` })

function Arrow({ hot }: { hot: boolean }) {
  const t = `transform 300ms ${SLIDE}`
  return (
    <span className="absolute right-2 top-2 size-6 overflow-hidden">
      <img src={arrowRedIco} alt="" width={24} height={24} className="absolute left-0 top-0 block" style={{ transform: hot ? 'none' : 'translate(-24px, 24px)', transition: t }} />
      <img src={arrowIco} alt="" width={24} height={24} className="absolute left-0 top-0 block" style={{ transform: hot ? 'translate(24px, -24px)' : 'none', transition: t }} />
    </span>
  )
}

function Tile({ t, hot, pressed, x, y, w, h, at, style, img, title, sub, small, button }: {
  t: string
  hot: string | null
  pressed: boolean
  x: number
  y: number
  w: number
  h: number
  at: number
  style: CSSProperties
  img?: string
  title: string
  sub?: string
  small?: boolean
  button?: string
}) {
  const on = hot === t
  return (
    <div data-t={`menu-${t}`} className="absolute" style={{ left: x, top: y, width: w, height: h, ...style }}>
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ background: on && !img ? '#1c1c1c' : C.bg, transform: on && pressed ? 'scale(0.975)' : 'none', transition: `transform 140ms ${SLIDE}, background 200ms` }}
      >
        {img && (
          <>
            <div className="absolute inset-0" style={{ animation: `dh-menu-settle 1100ms ${DROP} ${at}ms both` }}>
              <div className="size-full" style={{ transform: on ? 'scale(1.07)' : 'none', transition: `transform 700ms ${SLIDE}` }}>
                <Photo src={img} className="size-full" />
              </div>
            </div>
            <span
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: 'linear-gradient(180deg, rgba(18,18,18,0) 0%, rgba(18,18,18,0.9) 100%), linear-gradient(90deg, rgba(18,18,18,0.6) 0%, rgba(18,18,18,0.6) 100%)',
                opacity: on ? 0.7 : 1,
                transition: 'opacity 400ms',
              }}
            />
          </>
        )}
        <Arrow hot={on} />
        <div className="absolute inset-x-0 bottom-0 flex items-end gap-2 p-5" style={{ color: C.text, animation: `dh-menu-text 520ms ${DROP} ${at + 160}ms both` }}>
          <div className="flex min-w-0 flex-1 flex-col" style={{ transform: on ? 'translateX(6px)' : 'none', transition: `transform 300ms ${SLIDE}` }}>
            <span className={small ? 'text-[20px] font-normal leading-none' : 'text-[34px] font-semibold leading-normal'} style={wide}>
              {title}
            </span>
            {sub && <span className="text-[16px] leading-[22px]">{sub}</span>}
          </div>
          {button && (
            <span className="flex h-8 w-[140px] shrink-0 items-center justify-center text-[14px] font-medium leading-[18px]" style={{ background: TERTIARY }}>
              {button}
            </span>
          )}
        </div>
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left" style={{ background: C.red, transform: on ? 'scaleX(1)' : 'scaleX(0)', transition: `transform 380ms ${SLIDE}` }} />
        <span className="pointer-events-none absolute inset-0 border" style={{ borderColor: EDGE }} />
      </div>
    </div>
  )
}

const TILES = [
  { t: 'cars', x: 0, y: 0, w: 880, h: 392.4, img: livery, title: 'Driftcary', sub: 'Przeglądaj, obserwuj i kupuj samochody do driftu', button: 'Sprzedaj driftcar', at: 40, dy: 25.2, fade: 200, drop: 420 },
  { t: 'spots', x: 880, y: 0, w: 220, h: 196.2, small: true, title: 'Miejscówki', at: 180, dy: 29.1, fade: 134, drop: 322 },
  { t: 'events', x: 1100, y: 0, w: 220, h: 196.2, small: true, title: 'Wydarzenia', at: 240, dy: 29.1, fade: 134, drop: 322 },
  { t: 'comps', x: 880, y: 196.2, w: 220, h: 196.2, small: true, title: 'Zawody', at: 313, dy: 29.1, fade: 134, drop: 322 },
  { t: 'blog', x: 1100, y: 196.2, w: 220, h: 196.2, small: true, title: 'Blog', at: 391, dy: 29.1, fade: 134, drop: 322 },
  { t: 'shop', x: 0, y: 392.4, w: 880, h: 261.6, img: stickers, title: 'Sklep', sub: 'Wlepy, oklejenia samochodu, gadżety', button: 'Koszyk: 0', at: 142, dy: 26.2, fade: 211, drop: 419 },
  { t: 'login', x: 880, y: 392, w: 440, h: 261.6, title: 'Zaloguj', sub: 'Zaloguj lub utwórz konto do panelu Mój Hub', at: 431, dy: 38.4, fade: 150, drop: 322 },
]

export function MenuOverlay({ hot, pressed = false, leaving = false }: { hot: string | null; pressed?: boolean; leaving?: boolean }) {
  const W2 = 1321
  return (
    <div className="absolute inset-x-0 bottom-0 top-20 z-20 border" style={{ background: C.bg, borderColor: EDGE, ...(leaving ? { animation: `dh-menu-fade 200ms ${FADE} 260ms reverse both` } : {}) }}>
      <style>{`
        @keyframes dh-menu-fade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes dh-menu-drop { from { transform: translateY(var(--dy)) } to { transform: none } }
        @keyframes dh-menu-wipe { from { clip-path: inset(100% 0 0 0) } to { clip-path: inset(0 0 0 0) } }
        @keyframes dh-menu-settle { from { transform: scale(1.18) } to { transform: none } }
        @keyframes dh-menu-text { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }
        @keyframes dh-menu-leave { to { opacity: 0; transform: translateY(24px) } }
        @keyframes dh-menu-grid { from { clip-path: inset(0 0 100% 0); opacity: 0 } 40% { opacity: 1 } to { clip-path: inset(0 0 0 0); opacity: 1 } }
      `}</style>
      {/* the grid draws down from the header */}
      <img src={grid} alt="" className="pointer-events-none absolute inset-0 size-full" style={{ animation: `dh-menu-grid 400ms ${DRAW} both` }} />

      {/* socials, language and currency */}
      <div style={leaving ? leave(7) : undefined} className="absolute left-[59.5px] top-[59.5px]">
        <div className="flex h-[46px] items-center justify-between border" style={{ width: W2, background: C.bg, borderColor: EDGE, ...enter(140, 0, 210) }}>
          <div className="flex h-full">
            {[fbIco, igIco, xIco, ytIco].map((s) => (
              <span key={s} className="-m-px flex size-[46px] items-center justify-center border" style={{ borderColor: EDGE }}>
                <Icon16 src={s} />
              </span>
            ))}
          </div>
          <div className="flex">
            {['Język: Polski', 'Waluta: PLN'].map((s) => (
              <span key={s} className="flex h-[46px] items-center gap-2 px-3 text-[16px] font-medium leading-5">
                {s}
                <Icon16 src={caretIco} />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* the tiles */}
      <div className="absolute left-[59.5px] top-[105.5px] h-[654px]" style={{ width: W2 }}>
        {TILES.map(({ at, dy, fade, drop, ...tile }, i) => (
          <div key={tile.t} className="absolute inset-0" style={leaving ? leave(TILES.length - i) : undefined}>
            <Tile {...tile} at={at} hot={hot} pressed={pressed} style={enter(at, dy, fade, drop)} />
          </div>
        ))}
      </div>
    </div>
  )
}
