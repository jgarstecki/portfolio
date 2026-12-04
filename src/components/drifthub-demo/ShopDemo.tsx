/* DriftHub – the shop, from a product to a placed order. Designed for desktop, not live yet, so this is rebuilt from
   the Figma frames (Web design › group 4987:53296) rather than the site:
   - product page (STRONA PRODUKTU, 4212:54116): breadcrumbs, a 660px column with title, price and the colour, size
     and quantity pickers, and the photo column with thumbnails
   - adding opens "Twój koszyk" under the header instead of a modal, with the distance to free shipping (4218:57270)
   - the cart (4212:50779): line items, a discount code that confirms with a toast, the summary on the right
   - checkout as a guest (4238:50463 → 4244:120440): an email first, then the steps fold into one page – details,
     delivery, payment – with the summary always in view; an account is a checkbox, finished from a link after the
     order (4244:122017)
   The parcel-locker map in the Figma delivery step is InPost's own widget, so the demo picks the courier instead.
   People, addresses and the order are fictional. */
import { useState, type ReactNode } from 'react'
import { C, DemoStage, Photo, Swap, wide, type Api } from './kit'
import { NewHeader } from './Menu'
import logo from './assets/logo-white.svg'
import grid from './assets/menu/grid.svg'
import tshirt from './assets/shop/tshirt.webp'
import tshirtBack from './assets/shop/tshirt-back.webp'
import packageIco from './assets/shop/package.svg'
import deleteIco from './assets/shop/delete.svg'
import arrowLeftIco from './assets/shop/arrow-left.svg'
import closeIco from './assets/shop/close.svg'
import minusIco from './assets/shop/minus.svg'
import plusIco from './assets/shop/plus.svg'
import checkIco from './assets/shop/check.svg'
import checkboxIco from './assets/shop/checkbox.svg'
import checkboxOnIco from './assets/shop/checkbox-on.svg'
import radioIco from './assets/shop/radio.svg'
import radioOnIco from './assets/shop/radio-on.svg'
import backIco from './assets/shop/back.svg'
import cardIco from './assets/shop/card.svg'
import bagIco from './assets/shop/bag.svg'
import linkIco from './assets/shop/link.svg'
import checkCircleIco from './assets/shop/check-circle.svg'
import closeGreenIco from './assets/shop/close-green.svg'
import dpd from './assets/shop/dpd.webp'
import inpost from './assets/shop/inpost.webp'
import p24 from './assets/shop/przelewy24.webp'
import blik from './assets/shop/blik.webp'

const LEGEND = ['Add to cart', 'Apply a code', 'Check out as a guest', 'Delivery and payment', 'Order placed']

const EDGE = '#424242'
const TERTIARY = '#2b2b2b'
const SUBDUED_BG = '#1c1c1c'
const MUTED = '#939393'
const SUBDUED = '#cfcfcf'
const ON_RED = '#170301'
const SHADOW = 'drop-shadow(0 24px 12px #170301)'

const Img = ({ src, size = 16 }: { src: string; size?: number }) => <img src={src} alt="" width={size} height={size} className="block shrink-0" />

type Screen = 'product' | 'cart' | 'email' | 'checkout' | 'done'
type Form = Record<'name' | 'surname' | 'phone' | 'email' | 'street' | 'house' | 'flat' | 'zip' | 'city', string>
const EMPTY: Form = { name: '', surname: '', phone: '', email: '', street: '', house: '', flat: '', zip: '', city: '' }
const FILLED: Form = { name: 'Kacper', surname: 'Nowak', phone: '123 456 789', email: 'k.nowak@email.com', street: 'Chryzantem', house: '21', flat: '37', zip: '01-175', city: 'Warszawa' }

export default function ShopDemo() {
  const [step, setStep] = useState(0)
  const [screen, setScreen] = useState<Screen>('product')
  const [size, setSize] = useState('S')
  const [cart, setCart] = useState(1)
  const [mini, setMini] = useState(false)
  const [code, setCode] = useState('')
  const [codeOn, setCodeOn] = useState(false)
  const [applied, setApplied] = useState(false)
  const [toast, setToast] = useState(false)
  const [email, setEmail] = useState('')
  const [form, setForm] = useState<Form>(EMPTY)
  const [account, setAccount] = useState(false)
  const [stage, setStage] = useState(1) // the open checkout step: 1 details, 2 delivery, 3 payment
  const [ship, setShip] = useState<'' | 'dpd'>('')
  const [pay, setPay] = useState<'card' | 'blik'>('card')
  const [terms, setTerms] = useState(false)
  const [hot, setHot] = useState<string | null>(null)

  const reset = () => {
    setStep(0)
    setScreen('product')
    setSize('S')
    setCart(1)
    setMini(false)
    setCode('')
    setCodeOn(false)
    setApplied(false)
    setToast(false)
    setEmail('')
    setForm(EMPTY)
    setAccount(false)
    setStage(1)
    setShip('')
    setPay('card')
    setTerms(false)
    setHot(null)
  }
  const final = () => {
    reset()
    setCart(2)
    setApplied(true)
    setAccount(true)
    setScreen('done')
  }

  const go = async (a: Api, fn: () => void) => {
    await a.sleep(220)
    fn()
  }
  const run = async (a: Api) => {
    // 1 – pick a size, add to cart: the basket opens under the header
    setStep(0)
    await a.sleep(500)
    await a.press('size-M', 900)
    setSize('M')
    await a.sleep(400)
    await a.press('add', 800)
    setCart(2)
    setMini(true)
    await a.sleep(1400)

    // 2 – the cart, a discount code
    setStep(1)
    await a.press('mini-go', 900)
    await go(a, () => {
      setMini(false)
      setScreen('cart')
    })
    await a.sleep(700)
    await a.press('code', 900)
    setCodeOn(true)
    await a.type('DH2026', setCode, 90)
    await a.sleep(250)
    await a.press('apply', 600)
    setApplied(true)
    setCode('')
    setCodeOn(false)
    setToast(true)
    await a.sleep(1800)
    setToast(false)
    await a.sleep(300)

    // 3 – checkout: an email, carry on as a guest, details, an account for later
    setStep(2)
    await a.press('checkout', 800)
    await go(a, () => setScreen('email'))
    await a.sleep(600)
    await a.press('email', 700)
    setEmail('k.nowak@email.com')
    await a.sleep(500)
    await a.press('guest', 800)
    await go(a, () => {
      setForm({ ...EMPTY, email: 'k.nowak@email.com' })
      setScreen('checkout')
    })
    await a.sleep(500)
    // the details fill in at once – the typing isn't the point
    await a.move('f-street', 700, { dx: 120 })
    setForm(FILLED)
    await a.sleep(900)
    await a.press('account', 800)
    setAccount(true)
    await a.sleep(500)
    await a.press('next-1', 600)
    setStage(2)
    await a.sleep(700)

    // 4 – delivery and payment fold in under the steps already done
    setStep(3)
    await a.press('ship-dpd', 800)
    setShip('dpd')
    await a.sleep(400)
    await a.press('next-2', 700)
    setStage(3)
    await a.sleep(800)
    await a.press('pay-blik', 900)
    setPay('blik')
    await a.sleep(500)
    await a.press('terms', 900)
    setTerms(true)
    await a.sleep(400)
    await a.press('order', 700)

    // 5 – placed; the account link is on its way
    setStep(4)
    await go(a, () => setScreen('done'))
    await a.sleep(1200)
    const m = a.move('resend', 900)
    await a.sleep(600)
    setHot('resend')
    await m
    await a.sleep(2600)
  }

  const subtotal = cart * 123
  const total = subtotal + 8.99 - (applied ? 5 : 0)

  return (
    <DemoStage
      label="DriftHub shop, designed and not live yet: choosing a T-shirt size and adding it to the cart, which opens a small basket with the distance to free shipping; applying a discount code in the cart; checking out as a guest with an email first, filling in details and ticking an account for later; choosing a courier and BLIK; and the order confirmation with the account link sent by email."
      steps={LEGEND}
      step={step}
      home={{ x: 1000, y: 650 }}
      run={run}
      reset={reset}
      final={final}
    >
      {screen === 'product' || screen === 'cart' ? (
        <NewHeader active={undefined} cart={cart} cartOpen={mini} />
      ) : (
        <CheckoutHeader />
      )}
      <div className="absolute inset-x-0 bottom-0 top-20 overflow-hidden" style={{ background: C.bg }}>
        <img src={grid} alt="" className="pointer-events-none absolute inset-0 size-full" />
        <Swap id={screen}>
        {screen === 'product' && <ProductPage size={size} hot={hot} />}
        {screen === 'cart' && <CartPage subtotal={subtotal} total={total} code={code} codeOn={codeOn} applied={applied} toast={toast} />}
        {screen === 'email' && <EmailStep email={email} />}
        {screen === 'checkout' && <Checkout form={form} account={account} stage={stage} ship={ship} pay={pay} terms={terms} subtotal={subtotal} total={total} />}
        {screen === 'done' && <Done hot={hot} />}
        </Swap>
      </div>
      {mini && <MiniCart subtotal={subtotal} />}
    </DemoStage>
  )
}

/* ---------- Shared pieces ---------- */

function Btn({ t, kind = 'ghost', w, h = 46, small, children, dim }: { t?: string; kind?: 'ghost' | 'tertiary' | 'primary' | 'outline'; w?: number | string; h?: number; small?: boolean; children: ReactNode; dim?: boolean }) {
  const bg = kind === 'primary' ? C.red : kind === 'tertiary' ? TERTIARY : 'transparent'
  return (
    <span
      data-t={t}
      className={`flex shrink-0 items-center justify-center gap-2 px-3 font-medium ${small ? 'text-[14px] leading-[18px]' : 'text-[16px] leading-5'}`}
      style={{ width: w, height: h, minWidth: h, background: bg, color: kind === 'primary' ? ON_RED : C.text, border: kind === 'outline' ? `1px solid ${EDGE}` : undefined, opacity: dim ? 0.5 : 1, transition: 'opacity 200ms' }}
    >
      {children}
    </span>
  )
}

function Row({ label, value, muted, extra }: { label: ReactNode; value: string; muted?: boolean; extra?: ReactNode }) {
  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex flex-col gap-[2px]">
        <span className="text-[16px] leading-[22px]" style={{ color: muted ? MUTED : C.text }}>
          {label}
        </span>
        {extra}
      </div>
      <span className="text-[16px] leading-none" style={{ ...wide, color: muted ? MUTED : C.text }}>
        {value}
      </span>
    </div>
  )
}

const zl = (n: number) => `${n.toFixed(2).replace('.', ',')} zł`

function Totals({ subtotal, total, applied, removable, children }: { subtotal: number; total: number; applied: boolean; removable?: boolean; children?: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex w-full flex-col gap-3">
        <div className="flex flex-col gap-[2px]">
          <Row label="Suma częściowa" value={zl(subtotal)} />
          <Row label="w tym VAT (23%)" value={zl(subtotal * 0.23)} muted />
        </div>
        {applied && (
          <Row
            label="Kod rabatowy"
            value="- 5,00 zł"
            extra={
              <span className="flex items-center gap-2 text-[16px] leading-[22px]" style={{ color: MUTED }}>
                DH2026
                {removable && <Img src={closeIco} />}
              </span>
            }
          />
        )}
        <Row label="Wysyłka" value="od 8,99 zł" />
        {children}
      </div>
      <span className="h-px w-full" style={{ background: EDGE }} />
      <div className="flex w-full items-center justify-between text-[20px] font-bold leading-none" style={wide}>
        <span>Łącznie</span>
        <span>{zl(total)}</span>
      </div>
    </div>
  )
}

/* ---------- Product page ---------- */

const COLOURS: [string, string][] = [
  ['Czarny', C.bg],
  ['Ciemnoszary', MUTED],
  ['Biały', '#fff'],
  ['Pomarańczowy', C.red],
  ['Oliwkowy', '#668c13'],
  ['Granatowy', '#3060ad'],
  ['Fioletowy', '#653cec'],
]
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

function ProductPage({ size }: { size: string; hot: string | null }) {
  return (
    <>
      {/* breadcrumbs */}
      <div className="absolute inset-x-[60px] top-0 flex h-[52px] items-center gap-2 border-b px-5 text-[14px] leading-5" style={{ borderColor: EDGE, background: C.bg }}>
        {['Strona główna', 'Sklep', 'Odzież'].map((c) => (
          <span key={c} className="flex items-center gap-2">
            {c}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="block">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </span>
        ))}
        <span className="font-semibold">Koszulka Męska DriftHub</span>
      </div>

      {/* left: title, price, pickers */}
      <div className="absolute left-[60px] top-[52px] flex h-[674px] w-[660px] flex-col gap-6 border px-5 pb-6 pt-7" style={{ borderColor: EDGE, background: C.bg }}>
        <div className="flex flex-col gap-2">
          <span className="text-[34px] leading-none" style={wide}>
            Koszulka Męska DriftHub
          </span>
          <div className="flex flex-col">
            <span className="text-[34px] font-bold leading-[41px]">123,00 zł</span>
            <span className="text-[16px] leading-[22px]" style={{ color: MUTED }}>
              W magazynie
            </span>
          </div>
        </div>
        <p className="text-[16px] leading-[22px]">Ta koszulka nie jest dla każdego. Jest dla tych, którzy wiedzą, że drift to nie hobby na sezon, tylko styl życia. Jeśli to Ty, właśnie znalazłeś swój kawałek ekipy.</p>
        <div className="flex flex-1 flex-col justify-end gap-12">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-[20px] leading-none" style={wide}>
                Kolor
              </span>
              <div className="flex flex-wrap">
                {COLOURS.map(([n, c], i) => (
                  <span key={n} className="flex h-[46px] w-[155px] items-center gap-2 border px-3 text-[14px] font-medium leading-[18px]" style={{ borderColor: EDGE, background: i === 0 ? TERTIARY : 'transparent' }}>
                    <span className="size-3" style={{ background: c }} />
                    {n}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[20px] leading-none" style={wide}>
                  Rozmiar
                </span>
                <span className="border-b text-[14px] leading-[19.6px]" style={{ borderColor: C.text }}>
                  Tabela rozmiarów
                </span>
              </div>
              <div className="flex">
                {SIZES.map((s) => (
                  <span key={s} data-t={`size-${s}`} className="flex h-[46px] flex-1 items-center justify-center border text-[16px] font-medium leading-5" style={{ borderColor: EDGE, background: s === size ? TERTIARY : 'transparent' }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-[1fr_2fr] gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-[20px] leading-none" style={wide}>
                Ilość
              </span>
              <Qty />
            </div>
            <span className="self-end">
              <Btn t="add" kind="primary" w="100%">
                Dodaj do koszyka – 123,00 zł
              </Btn>
            </span>
          </div>
        </div>
      </div>

      {/* right: the photo and its thumbnails */}
      <div className="absolute left-[720px] top-[52px] w-[660px]">
        <Photo src={tshirt} style={{ width: 660, height: 674 }} />
        <div className="flex">
          {[tshirt, tshirtBack, tshirt, tshirtBack, tshirt].map((s, i) => (
            <span key={i} className="relative size-[94.3px] border" style={{ borderColor: i === 0 ? C.text : EDGE }}>
              <img src={s} alt="" className="block size-full object-cover" />
            </span>
          ))}
          {[0, 1].map((i) => (
            <span key={`e${i}`} className="relative size-[94.3px] border" style={{ borderColor: EDGE }}>
              <svg className="absolute inset-0 size-full" viewBox="0 0 94 94" preserveAspectRatio="none">
                <path d="M0 0 94 94M94 0 0 94" stroke={EDGE} />
              </svg>
            </span>
          ))}
        </div>
      </div>

      {/* delivery facts under the pickers */}
      <div className="absolute left-[60px] top-[726px] flex h-[94px] w-[660px]">
        {[
          ['Koszt dostawy', 'od 6,99 zł'],
          ['Wysyłka w ciągu', '72 godzin'],
        ].map(([a, b]) => (
          <div key={a} className="flex flex-1 items-center justify-center gap-3 border text-[14px] leading-[19px]" style={{ borderColor: EDGE }}>
            <Img src={packageIco} size={32} />
            <span>
              {a}
              <br />
              {b}
            </span>
          </div>
        ))}
      </div>
    </>
  )
}

function Qty({ w }: { w?: number }) {
  return (
    <div className="flex h-[46px]" style={{ width: w }}>
      <span className="flex size-[46px] items-center justify-center border" style={{ borderColor: EDGE }}>
        <Img src={minusIco} />
      </span>
      <span className="flex flex-1 items-center justify-center border text-[16px] font-medium" style={{ borderColor: EDGE }}>
        1
      </span>
      <span className="flex size-[46px] items-center justify-center border" style={{ borderColor: EDGE }}>
        <Img src={plusIco} />
      </span>
    </div>
  )
}

function MiniCart({ subtotal }: { subtotal: number }) {
  const left = 300 - subtotal
  return (
    <div className="absolute left-[1050px] top-20 z-30 w-[390px]" style={{ filter: SHADOW, animation: 'dh-mini 260ms cubic-bezier(0.22,1,0.36,1) both' }}>
      <style>{'@keyframes dh-mini { from { opacity: 0; transform: translateY(-8px) } to { opacity: 1; transform: none } }'}</style>
      <div className="flex h-[51px] items-center border px-5 text-[20px] leading-none" style={{ ...wide, borderColor: EDGE, background: C.bg }}>
        Twój koszyk
      </div>
      <div className="flex flex-col gap-4 border p-5" style={{ borderColor: EDGE, background: C.bg }}>
        <div className="flex justify-between text-[16px] leading-[22px]">
          <span>{subtotal === 246 ? '2 produkty' : '1 produkt'}</span>
          <span>{zl(subtotal)}</span>
        </div>
        <div className="flex flex-col gap-2 p-3" style={{ background: SUBDUED_BG }}>
          <div className="flex items-center justify-between text-[14px] leading-[19.6px]">
            <span className="flex items-center gap-2">
              <Img src={packageIco} />
              Darmowa wysyłka
            </span>
            <span>Jeszcze {zl(left)}</span>
          </div>
          <div className="grid h-1 grid-cols-5" style={{ background: C.bg }}>
            <span className="col-span-3" style={{ background: C.red }} />
            <span className="col-span-2" style={{ background: EDGE }} />
          </div>
        </div>
      </div>
      <div className="border px-5 py-5" style={{ borderColor: EDGE, background: C.bg }}>
        <Btn t="mini-go" kind="primary" w="100%">
          Przejdź do koszyka
        </Btn>
      </div>
    </div>
  )
}

/* ---------- Cart ---------- */

function CartLine({ size }: { size: string }) {
  return (
    <div className="flex w-full border" style={{ borderColor: EDGE }}>
      <span className="size-[164px] shrink-0 border" style={{ borderColor: EDGE }}>
        <img src={tshirt} alt="" className="block size-full object-cover" />
      </span>
      <div className="flex flex-1 flex-col gap-[25px] border p-4" style={{ borderColor: EDGE }}>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-[16px] leading-none" style={wide}>
            <span>Koszulka Męska DriftHub</span>
            <span>123,00 zł</span>
          </div>
          <div className="grid w-[139px] grid-cols-2 gap-y-[2px] text-[14px] leading-[17px]">
            <span style={{ color: MUTED }}>Kolor:</span>
            <span style={{ color: SUBDUED }}>Czarny</span>
            <span style={{ color: MUTED }}>Rozmiar:</span>
            <span style={{ color: SUBDUED }}>{size}</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Qty w={170} />
          <span className="flex h-[46px] items-center gap-2 px-3 text-[16px] font-medium" style={{ color: '#fe3f34' }}>
            <Img src={deleteIco} />
            Usuń
          </span>
        </div>
      </div>
    </div>
  )
}

function CartPage({ subtotal, total, code, codeOn, applied, toast }: { subtotal: number; total: number; code: string; codeOn: boolean; applied: boolean; toast: boolean }) {
  return (
    <div className="absolute inset-0 grid grid-cols-[5fr_3fr] px-[60px]">
      <div className="flex flex-col">
        <div className="flex flex-1 flex-col gap-8 border px-5 pb-8 pt-8" style={{ borderColor: EDGE, background: C.bg }}>
          <div className="flex items-center gap-3">
            <span className="text-[34px] font-semibold leading-none" style={wide}>
              Koszyk
            </span>
            <span className="flex size-6 items-center justify-center text-[16px] font-medium" style={{ background: C.red, color: ON_RED }}>
              2
            </span>
          </div>
          <div className="flex flex-col gap-5">
            <CartLine size="S" />
            <CartLine size="M" />
          </div>
        </div>
        <div className="flex border" style={{ borderColor: EDGE, background: C.bg }}>
          <Btn>
            <Img src={arrowLeftIco} />
            Kontynuuj zakupy
          </Btn>
        </div>
      </div>
      <div className="flex flex-col self-start border" style={{ borderColor: EDGE, background: C.bg }}>
        <div className="flex h-[52px] items-center border pl-5 text-[20px] leading-none" style={{ ...wide, borderColor: EDGE }}>
          Podsumowanie
        </div>
        <div className="flex flex-col gap-6 border px-5 py-5" style={{ borderColor: EDGE }}>
          <div className="flex flex-col gap-8">
            <div className="flex items-end gap-4">
              <span data-t="code" className="flex flex-1 items-center border-b p-3 text-[16px] leading-[22px]" style={{ background: SUBDUED_BG, borderColor: codeOn ? C.red : MUTED, color: code ? C.text : MUTED }}>
                {code || 'Kod rabatowy'}
                {codeOn && <span className="ml-px inline-block h-5 w-px animate-pulse" style={{ background: C.text }} />}
              </span>
              <Btn t="apply" kind="outline">
                Zastosuj
              </Btn>
            </div>
            <Totals subtotal={subtotal} total={total} applied={applied} removable>
              <div className="flex items-center gap-4 p-3" style={{ background: SUBDUED_BG }}>
                <span className="flex flex-1 items-center gap-2 text-[14px] leading-[19.6px]">
                  <Img src={packageIco} />
                  Darmowa wysyłka od 300,00 zł
                </span>
                <Btn kind="outline" h={32} small>
                  Kontynuuj zakupy
                </Btn>
              </div>
            </Totals>
          </div>
          <Btn t="checkout" kind="primary" w="100%">
            Przejdź do wysyłki i płatności
          </Btn>
        </div>
      </div>
      {toast && (
        <div className="absolute left-[408px] top-[370px] z-20 flex items-center gap-5 border-2 p-5" style={{ background: '#01210b', borderColor: '#26e675', filter: SHADOW, animation: 'dh-mini 260ms cubic-bezier(0.22,1,0.36,1) both' }}>
          <style>{'@keyframes dh-mini { from { opacity: 0; transform: translateY(-8px) } to { opacity: 1; transform: none } }'}</style>
          <Img src={checkCircleIco} size={24} />
          <span className="text-[16px] leading-[22px]" style={{ color: '#6afe99' }}>
            Dodano kod rabatowy: DH2026
          </span>
          <span className="flex size-[46px] items-center justify-center">
            <Img src={closeGreenIco} />
          </span>
        </div>
      )}
    </div>
  )
}

/* ---------- Checkout ---------- */

function CheckoutHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 h-20 border-b" style={{ background: C.bg, borderColor: EDGE }}>
      <img src={grid} alt="" className="pointer-events-none absolute inset-0 h-20 w-full" />
      <div className="absolute left-[60px] top-0 flex h-20 items-center gap-4">
        <span className="flex size-[46px] items-center justify-center">
          <Img src={backIco} />
        </span>
        <img src={logo} alt="" width={130} height={19} className="block" />
      </div>
    </header>
  )
}

function Field({ k, label, value, place, w, req = true, prefix }: { k?: string; label: string; value?: string; place: string; w?: number | string; req?: boolean; prefix?: boolean }) {
  return (
    <div className="flex flex-col gap-2" style={{ width: w }}>
      <span className="text-[12px] leading-none">
        {label}
        {req && <span style={{ color: C.red }}> *</span>}
      </span>
      <div className="flex gap-[2px]">
        {prefix && (
          <span className="flex h-[46px] items-center gap-2 border-b px-3 text-[16px]" style={{ background: SUBDUED_BG, borderColor: MUTED }}>
            +48
            <svg width="8" height="5" viewBox="0 0 11 5.5" className="block">
              <path d="M5.5 5.5 11 0H0z" fill={C.text} />
            </svg>
          </span>
        )}
        <span data-t={k ? `f-${k}` : undefined} className="flex h-[46px] flex-1 items-center border-b px-3 text-[16px] leading-[22px]" style={{ background: SUBDUED_BG, borderColor: MUTED, color: value ? C.text : MUTED }}>
          {value || place}
        </span>
      </div>
    </div>
  )
}

function Check({ t, on, label, note }: { t?: string; on: boolean; label: ReactNode; note?: string }) {
  return (
    <div data-t={t} className="flex flex-col gap-1">
      <span className="flex items-center gap-2 text-[14px] leading-[19.6px]">
        <Img src={on ? checkboxOnIco : checkboxIco} size={on ? 20 : 17} />
        <span>{label}</span>
      </span>
      {note && (
        <span className="pl-7 text-[12px] leading-none" style={{ color: SUBDUED }}>
          {note}
        </span>
      )}
    </div>
  )
}

function Step({ n, title, done, open, summary, children }: { n: number; title: string; done: boolean; open: boolean; summary?: string[]; children?: ReactNode }) {
  return (
    <div className="border-b" style={{ borderColor: EDGE }}>
      <div className="relative flex h-[60px] items-center gap-4 px-5" style={{ borderBottom: open ? `1px solid ${EDGE}` : undefined }}>
        {open && <span className="absolute inset-y-0 left-0 w-[2px]" style={{ background: C.red }} />}
        <span className="flex w-3 justify-center text-[16px]" style={{ color: done || open ? C.text : MUTED }}>
          {done ? <Img src={checkIco} size={13} /> : n}
        </span>
        <span className="text-[18px] leading-none" style={{ ...wide, color: done || open ? C.text : MUTED }}>
          {title}
        </span>
        {done && <span className="ml-auto text-[14px] font-medium">Zmień</span>}
      </div>
      {done && summary && (
        <div className="-mt-2 flex flex-col pb-4 pl-[52px] text-[12px] leading-[16px]" style={{ color: SUBDUED }}>
          {summary.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      )}
      {open && <div style={{ animation: 'dh-unfold 380ms cubic-bezier(0.22,1,0.36,1) both', transformOrigin: 'top' }}>{children}</div>}
      <style>{'@keyframes dh-unfold { from { opacity: 0; transform: translateY(-8px) } to { opacity: 1; transform: none } }'}</style>
    </div>
  )
}

function Option({ t, on, logo, label, wide: big }: { t?: string; on: boolean; logo: ReactNode; label: string; wide?: boolean }) {
  return (
    <div data-t={t} className="flex h-[56px] items-center gap-5 border-b px-5" style={{ borderColor: EDGE, background: on && big ? TERTIARY : 'transparent' }}>
      <Img src={on ? radioOnIco : radioIco} size={21} />
      {logo}
      <span className="text-[16px]">{label}</span>
    </div>
  )
}

const Logo = ({ src }: { src: string }) => <img src={src} alt="" className="block h-[26px] w-[36px] object-contain" style={{ background: '#fff' }} />

function Checkout({ form, account, stage, ship, pay, terms, subtotal, total }: { form: Form; account: boolean; stage: number; ship: string; pay: string; terms: boolean; subtotal: number; total: number }) {
  return (
    <div className="absolute inset-0 grid grid-cols-[5fr_3fr] items-start px-[60px]">
      <div className="border" style={{ borderColor: EDGE, background: C.bg }}>
        <div className="flex h-[52px] items-center border-b px-5 text-[20px] leading-none" style={{ ...wide, borderColor: EDGE }}>
          Finalizacja zamówienia
        </div>
        <Step n={1} title="Dane klienta" open={stage === 1} done={stage > 1} summary={[form.email, `+48 ${form.phone}`, `${form.name} ${form.surname}`, `${form.street} ${form.house}/${form.flat}, ${form.zip} ${form.city}`]}>
          <div className="flex flex-col gap-4 p-5">
            <div className="grid grid-cols-2 gap-x-4 gap-y-4">
              <Field k="name" label="Imię" value={form.name} place="Np. Jan" />
              <Field k="surname" label="Nazwisko" value={form.surname} place="Np. Kowalski" />
              <Field k="phone" label="Nr telefonu" value={form.phone} place="Np. 123 456 789" prefix />
              <Field k="email" label="Adres e-mail" value={form.email} place="Np. jkowalski@email.com" />
            </div>
            <Field k="street" label="Ulica" value={form.street} place="Np. Chryzantem" />
            <div className="grid grid-cols-2 gap-4">
              <Field k="house" label="Nr domu" value={form.house} place="Np. 21" />
              <Field k="flat" label="Nr lokalu" value={form.flat} place="Np. 37" req={false} />
            </div>
            <div className="flex gap-4">
              <Field k="zip" label="Kod pocztowy" value={form.zip} place="Np. 01-175" w={184} />
              <div className="flex-1">
                <Field k="city" label="Miasto" value={form.city} place="Np. Warszawa" />
              </div>
            </div>
            <Check t="account" on={account} label="Chcę założyć konto" note="Po zakupie wyślemy Ci e-mail z linkiem do dokończenia rejestracji" />
            <span className="self-start">
              <Btn t="next-1" kind="tertiary">
                Kontynuuj
              </Btn>
            </span>
          </div>
        </Step>
        <Step n={2} title="Dostawa" open={stage === 2} done={stage > 2} summary={['Kurier DPD', `${form.street} ${form.house}/${form.flat}`, `${form.zip} ${form.city}`]}>
          <Option t="ship-dpd" on={ship === 'dpd'} logo={<Logo src={dpd} />} label="Kurier DPD" />
          <Option on={false} logo={<Logo src={inpost} />} label="Paczkomat InPost 24/7" />
          <div className="p-5">
            <span className="inline-block">
              <Btn t="next-2" kind="tertiary" dim={!ship}>
                Kontynuuj
              </Btn>
            </span>
          </div>
        </Step>
        <Step n={3} title="Płatność" open={stage === 3} done={false}>
          <div className="flex flex-col">
            <Option on={pay === 'card'} logo={<Img src={cardIco} size={20} />} label="Karta" wide />
            {pay === 'card' && (
              <div className="flex flex-col gap-4 px-5 pb-5 pt-4">
                <Field label="Numer karty" place="1234 5678 1234 5678" />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Data ważności" place="MM / YY" />
                  <Field label="Kod CVC" place="CVC" />
                </div>
              </div>
            )}
            <Option on={false} logo={<Logo src={p24} />} label="Przelewy24" />
            <Option t="pay-blik" on={pay === 'blik'} logo={<Logo src={blik} />} label="Blik" wide />
          </div>
        </Step>
      </div>
      <div className="flex flex-col border" style={{ borderColor: EDGE, background: C.bg }}>
        <div className="flex h-[52px] items-center justify-between border-b px-5" style={{ borderColor: EDGE }}>
          <span className="text-[20px] leading-none" style={wide}>
            Podsumowanie
          </span>
          <span className="text-[14px] font-medium">Edytuj w koszyku</span>
        </div>
        <div className="flex flex-col gap-6 px-5 py-5">
          <Totals subtotal={subtotal} total={total} applied>
            {null}
          </Totals>
          <Check
            t="terms"
            on={terms}
            label={
              <>
                Przeczytałem/am i akceptuję <span className="border-b">Regulamin serwisu internetowego</span>
                <span style={{ color: C.red }}>*</span>
              </>
            }
          />
          <Btn t="order" kind="primary" w="100%" dim={!terms}>
            Zamawiam i płacę
          </Btn>
        </div>
      </div>
    </div>
  )
}

function EmailStep({ email }: { email: string }) {
  return (
    <div className="absolute left-[390px] top-[190px] flex w-[660px] flex-col gap-10 border p-5 pt-8" style={{ borderColor: EDGE, background: C.bg }}>
      <div className="flex flex-col gap-3">
        <span className="text-[34px] font-semibold leading-none" style={wide}>
          Podaj adres e-mail
        </span>
        <p className="text-[14px] leading-[19.6px]">Użyjemy go do obsługi zamówienia. Jeśli chcesz się zalogować lub utworzyć konto – wyślemy na niego link do potwierdzenia.</p>
        <span data-t="email" className="mt-3 flex h-[46px] items-center border-b px-3 text-[16px]" style={{ background: SUBDUED_BG, borderColor: email ? C.red : MUTED, color: email ? C.text : MUTED }}>
          {email || 'Np. jkowalski@email.com'}
        </span>
      </div>
      <div className="mt-16 flex items-center gap-2">
        <Btn>Anuluj</Btn>
        <span className="ml-auto" />
        <Btn t="guest" kind="tertiary">
          Kontynuuj jako gość
        </Btn>
        <Btn kind="primary">Zaloguj / zarejestruj</Btn>
      </div>
    </div>
  )
}

function Done({ hot }: { hot: string | null }) {
  return (
    <div className="absolute inset-0 grid grid-cols-4 items-center px-[60px]">
      <div className="col-span-2 col-start-2 flex flex-col gap-12 border p-24" style={{ borderColor: EDGE, background: C.bg }}>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-center gap-4">
            <Img src={bagIco} size={48} />
            <div className="flex flex-col items-center gap-1">
              <span className="text-[34px] font-semibold leading-none" style={wide}>
                Zamówienie złożone
              </span>
              <span className="text-[16px] leading-[22px]">Dziękujemy! Twoje zamówienie zostało przyjęte do realizacji.</span>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2 p-3 text-[14px] leading-[19.6px]" style={{ background: SUBDUED_BG }}>
              <div className="flex justify-between">
                <span>Numer zamówienia:</span>
                <span style={{ color: C.red }}>#20261204</span>
              </div>
              <span className="h-px" style={{ background: EDGE }} />
              <div className="flex justify-between">
                <span>Spodziewana dostawa:</span>
                <span>do 9 grudnia</span>
              </div>
            </div>
            <p className="text-[14px] leading-[19.6px]" style={{ color: SUBDUED }}>
              Wysłaliśmy potwierdzenie na Twój adres e-mail – znajdziesz tam wszystkie szczegóły i link do śledzenia przesyłki.
            </p>
          </div>
          <div className="flex items-center gap-3 border p-3" style={{ borderColor: EDGE }}>
            <Img src={linkIco} size={20} />
            <span className="flex-1 text-[12px] leading-[15px]" style={{ color: SUBDUED }}>
              Poprosiłeś/aś o założenie konta.
              <br />
              Wysłaliśmy Ci maila z linkiem do dokończenia rejestracji.
            </span>
            <span data-t="resend" className="flex h-8 w-[140px] items-center justify-center text-[14px] font-medium" style={{ background: hot === 'resend' ? TERTIARY : 'transparent', transition: 'background 160ms' }}>
              Wyślij ponownie
            </span>
          </div>
        </div>
        <Btn kind="primary" w="100%">
          Strona główna
        </Btn>
      </div>
    </div>
  )
}
