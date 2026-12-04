/* DriftHub – selling a car (live sell flow, steps 1–2 of 5).
   Layout follows drifthub.net/pl/sprzedaj/driftcar at 1440; the car and its owner are fictional. */
import { useState } from 'react'
import { C, DemoStage, FrameLines, Header, I, Ico, Solid, ease, wide, type Api } from './kit'

const STEPS = ['Podstawowe informacje', 'Wybór pakietu', 'Szczegóły samochodu', 'Szczegóły ogłoszenia', 'Podsumowanie i płatność']
const LEGEND = ['Basic details', 'Compare the packages', 'Pick one', 'On to the car details']

type Pkg = 'gruz' | 'projekcik' | 'lalunia'
const PKGS: { id: Pkg; name: string; tag: string; price: string; was?: string; promo?: boolean; top?: boolean; items: string[]; social: string }[] = [
  {
    id: 'gruz',
    name: 'Gruz',
    tag: 'Może się sprzeda',
    price: '19 zł',
    was: '49 zł',
    promo: true,
    items: ['21 dni ważności ogłoszenia', 'Do 15 zdjęć', 'Standardowa pozycja w wynikach wyszukiwania'],
    social: 'Publikacja na Facebooku DriftHub',
  },
  {
    id: 'projekcik',
    name: 'Projekcik',
    tag: 'Normalne auto panie władzo',
    price: '89 zł',
    items: ['45 dni ważności ogłoszenia', 'Do 30 zdjęć', 'Wyróżnienie na stronie głównej przez 7 dni', 'Wyróżnienie w wynikach wyszukiwania'],
    social: 'Publikacja w grupach driftowych',
  },
  {
    id: 'lalunia',
    name: 'Lalunia',
    tag: 'Podnosi każdy bieg',
    price: '139 zł',
    top: true,
    items: ['69 dni ważności ogłoszenia', 'Do 60 zdjęć', 'Wyróżnienie na stronie głównej przez 14 dni', 'Wyróżnienie w wynikach wyszukiwania', 'Priorytetowe wsparcie klienta'],
    social: 'Publikacja w grupach driftowych',
  },
]

const MAKES = ['Audi', 'BMW', 'Mazda', 'Nissan', 'Toyota']
const MODELS = ['Seria 3 E36', 'Seria 3 E46', 'Seria 3 E92', 'M3 E46']

export default function SellDemo() {
  const [screen, setScreen] = useState<'info' | 'pkg'>('info')
  const [done, setDone] = useState(0) // steps completed
  const [make, setMake] = useState('')
  const [model, setModel] = useState('')
  const [year, setYear] = useState('')
  const [open, setOpen] = useState<null | 'make' | 'model'>(null)
  const [opt, setOpt] = useState<string | null>(null)
  const [focus, setFocus] = useState<string | null>(null)
  const [pkg, setPkg] = useState<Pkg>('projekcik')
  const [hover, setHover] = useState<string | null>(null)
  const [fade, setFade] = useState(false)
  const [step, setStep] = useState(0)

  const reset = () => {
    setScreen('info')
    setDone(0)
    setMake('')
    setModel('')
    setYear('')
    setOpen(null)
    setOpt(null)
    setFocus(null)
    setPkg('projekcik')
    setHover(null)
    setFade(false)
    setStep(0)
  }
  const final = () => {
    reset()
    setScreen('pkg')
    setDone(1)
    setMake('BMW')
    setModel('Seria 3 E46')
    setYear('2003')
    setPkg('lalunia')
    setStep(2)
  }

  const pickFrom = async (a: Api, field: 'make' | 'model', list: string[], value: string, set: (v: string) => void) => {
    await a.press(field, 700)
    setFocus(field)
    setOpen(field)
    await a.sleep(350)
    for (const o of list.slice(0, list.indexOf(value) + 1)) {
      await a.move(`opt-${o}`, 260, { dx: 60 })
      setOpt(o)
    }
    await a.sleep(250)
    await a.click()
    set(value)
    setOpen(null)
    setOpt(null)
    setFocus(null)
    await a.sleep(350)
  }

  const run = async (a: Api) => {
    // 1 – the basics: make and model from lists, the year typed in
    setStep(0)
    await pickFrom(a, 'make', MAKES, 'BMW', setMake)
    await pickFrom(a, 'model', MODELS, 'Seria 3 E46', setModel)
    await a.press('year', 650, { dx: 40 })
    setFocus('year')
    await a.type('2003', setYear, 140)
    setFocus(null)
    await a.sleep(400)
    await a.press('next', 900, { dx: 150 })
    setFade(true)
    await a.sleep(260)
    setDone(1)
    setScreen('pkg')
    setFade(false)
    await a.sleep(700)

    // 2 – three packages side by side; the cursor reads them left to right
    setStep(1)
    await a.move('pkg-gruz', 900, { dy: 190 })
    setHover('gruz')
    await a.sleep(1100)
    await a.move('pkg-projekcik', 650, { dy: 230 })
    setHover('projekcik')
    await a.sleep(900)
    await a.move('pkg-lalunia', 650, { dy: 260 })
    setHover('lalunia')
    await a.sleep(1000)

    // 3 – picking one moves the selection
    setStep(2)
    await a.press('choose-lalunia', 600)
    setPkg('lalunia')
    await a.sleep(1300)

    // 4 – on to the next step
    setHover(null)
    setStep(3)
    await a.press('next', 900, { dx: 150 })
    setDone(2)
    setFade(true)
    await a.sleep(2200)
  }

  return (
    <DemoStage
      label="DriftHub sell flow: choosing the car's make and model, typing the year, then comparing the three listing packages and picking Lalunia before moving on to the car details."
      steps={LEGEND}
      step={step}
      home={{ x: 1100, y: 640 }}
      run={run}
      reset={reset}
      final={final}
    >
      <Header />
      <FrameLines />

      {/* Title row: the flow's name, its progress and the help flag */}
      <div className="absolute left-[60px] right-[60px] top-20 flex h-[52px] border-b" style={{ borderColor: C.line }}>
        <div className="flex w-[330px] items-center border-r pl-5 text-[22px]" style={{ ...wide, borderColor: C.line }}>
          Tworzenie ogłoszenia
        </div>
        <div className="flex flex-1 items-center px-5">
          <div className="h-[10px] w-full" style={{ background: C.chip }}>
            <div className="h-full" style={{ width: `${((done + 1) / 5) * 100}%`, background: C.red, transition: `width 700ms ${ease}` }} />
          </div>
        </div>
        <div className="flex w-[52px] items-center justify-center border-l" style={{ borderColor: C.line }}>
          <Ico size={20}>{I.flag}</Ico>
        </div>
      </div>

      {/* Steps */}
      <div className="absolute bottom-0 left-[60px] top-[132px] w-[330px] border-r" style={{ borderColor: C.line }}>
        {STEPS.map((s, i) => {
          const isDone = i < done
          const now = i === done
          return (
            <div key={s} className="relative flex h-20 items-center gap-5 pl-[22px] text-[16px]" style={{ opacity: isDone || now ? 1 : 0.4, transition: 'opacity 400ms' }}>
              <span className="absolute inset-y-0 left-0 w-[2px]" style={{ background: C.red, opacity: now ? 1 : 0, transition: 'opacity 400ms' }} />
              <span className="flex w-4 justify-center" style={{ color: C.muted }}>
                {isDone ? <Ico size={16} color={C.text}>{I.check}</Ico> : i + 1}
              </span>
              {s}
            </div>
          )
        })}
        <div className="absolute inset-x-0 bottom-[42px] flex flex-col items-center gap-3 text-center text-[16px] leading-[22px]" style={{ color: C.muted }}>
          <Ico size={22} color={C.text}>{I.cloud}</Ico>
          <span>
            Twoje postępy są automatycznie
            <br />
            zapisywane podczas wypełniania
          </span>
        </div>
      </div>

      {/* The step itself */}
      <div className="absolute bottom-0 left-[390px] right-[60px] top-[132px]" style={{ opacity: fade ? 0 : 1, transform: fade ? 'translateY(6px)' : 'none', transition: `opacity 250ms ease, transform 400ms ${ease}` }}>
        {screen === 'info' ? (
          <Info make={make} model={model} year={year} open={open} opt={opt} focus={focus} />
        ) : (
          <Packages pkg={pkg} hover={hover} />
        )}
      </div>
    </DemoStage>
  )
}

function Field({ t, label, value, placeholder, req, focus, select, hint }: { t: string; label: string; value: string; placeholder: string; req?: boolean; focus?: boolean; select?: boolean; hint?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[14px]" style={{ color: C.muted }}>
        {label}
        {req && <span style={{ color: C.red }}> *</span>}
      </span>
      <div
        data-t={t}
        className="flex h-[46px] items-center justify-between border-b px-3 text-[16px]"
        style={{ background: C.raised, borderColor: focus ? C.text : '#5c5c5c', transition: 'border-color 200ms' }}
      >
        <span style={{ color: value ? C.text : C.faint }}>
          {value || placeholder}
          {focus && !select && <span className="ml-px inline-block h-[18px] w-px translate-y-[3px] animate-pulse" style={{ background: C.text }} />}
        </span>
        {select && <Ico size={16} color={C.muted}>{I.chevD}</Ico>}
      </div>
      {hint && (
        <span className="text-[12px]" style={{ color: C.faint }}>
          {hint}
        </span>
      )}
    </div>
  )
}

function Menu({ list, opt, top, left }: { list: string[]; opt: string | null; top: number; left: number }) {
  return (
    <div className="absolute z-10 w-[460px] border py-1" style={{ top, left, background: '#1a1a1a', borderColor: C.line, boxShadow: '0 12px 30px rgba(23,3,1,0.6)' }}>
      {list.map((o) => (
        <div key={o} data-t={`opt-${o}`} className="flex h-10 items-center px-3 text-[16px]" style={{ background: opt === o ? C.chip : 'transparent' }}>
          {o}
        </div>
      ))}
    </div>
  )
}

function Info({ make, model, year, open, opt, focus }: { make: string; model: string; year: string; open: string | null; opt: string | null; focus: string | null }) {
  return (
    <div className="relative h-full">
      <div className="px-5 pt-[34px]">
        <h3 className="text-[34px] font-semibold leading-[41px]" style={wide}>
          Podstawowe informacje
        </h3>
        <p className="mt-2 text-[16px]" style={{ color: C.muted }}>
          Uzupełnij podstawowe dane na temat twojego pojazdu
        </p>
      </div>
      <div className="grid grid-cols-2 gap-x-[30px] gap-y-7 px-5 pt-10">
        <Field t="make" label="Marka" value={make} placeholder="Wybierz markę" req select focus={focus === 'make'} />
        <Field t="model" label="Model" value={model} placeholder="Wybierz model" req select focus={focus === 'model'} />
        <Field t="year" label="Rocznik" value={year} placeholder="np. 2004" req focus={focus === 'year'} />
        <Field t="vin" label="Numer VIN" value="" placeholder="6-17 znaków" hint="Samochody z numerem VIN zwykle otrzymują więcej zapytań" />
        <Field t="mail" label="Email" value="kierowca@poczta.pl" placeholder="" req hint="Na podany adres e-mail zostanie wysłany link, którym potwierdzisz szybkie logowanie i wrócisz do tworzenia ogłoszenia." />
      </div>
      <p className="px-5 pt-7 text-[12px]" style={{ color: C.faint }}>
        <span style={{ color: C.red }}>*</span> – pola obowiązkowe
      </p>
      {open === 'make' && <Menu list={MAKES} opt={opt} top={224} left={20} />}
      {open === 'model' && <Menu list={MODELS} opt={opt} top={224} left={510} />}

      <div className="absolute inset-x-0 bottom-0 flex h-[87px] items-center justify-end border-t px-5" style={{ borderColor: C.line }}>
        <span data-t="next" className="flex h-[46px] w-[303px] items-center justify-center gap-2 text-[16px] font-medium" style={{ background: C.red, color: C.redDark }}>
          Wybór pakietu <Ico size={16}>{I.arrowR}</Ico>
        </span>
      </div>
    </div>
  )
}

function Packages({ pkg, hover }: { pkg: Pkg; hover: string | null }) {
  return (
    <div className="relative h-full">
      <div className="px-5 pt-[34px]">
        <h3 className="text-[34px] font-semibold leading-[41px]" style={wide}>
          Wybór pakietu
        </h3>
        <p className="mt-2 text-[16px]">Zwiększ szanse na sprzedaż wybierając najlepszy plan na promowanie Twojego ogłoszenia.</p>
      </div>
      <div className="absolute inset-x-5 top-[168px] grid h-[495px] grid-cols-3">
        {PKGS.map((p) => {
          const on = pkg === p.id
          const hot = hover === p.id && !on
          return (
            <div key={p.id} data-t={`pkg-${p.id}`} className="relative flex flex-col items-center pt-[42px]" style={{ background: on ? C.chip : hot ? C.raised : 'transparent', transition: 'background-color 350ms' }}>
              {p.top && (
                <span className="absolute -top-3 flex items-center gap-1 px-[10px] py-[6px] text-[14px]" style={{ background: C.red, color: C.redDark }}>
                  {Solid.flame} Najpopularniejszy
                </span>
              )}
              <span className="text-[34px] font-semibold leading-none" style={wide}>
                {p.name}
              </span>
              <span className="mt-[10px] text-[14px]" style={{ color: C.muted }}>
                {p.tag}
              </span>
              <div className="mt-4 flex h-[60px] flex-col items-center justify-center">
                {p.was && (
                  <span className="text-[12px] line-through" style={{ color: C.faint }}>
                    {p.was}
                  </span>
                )}
                <span className="text-[34px] font-semibold leading-none" style={{ ...wide, color: C.red }}>
                  {p.price}
                </span>
                {p.promo && (
                  <span className="mt-[6px] px-[6px] py-px text-[12px]" style={{ background: C.greenBg, color: C.text }}>
                    Cena promocyjna
                  </span>
                )}
              </div>
              <ul className="mt-4 flex w-full flex-col gap-[12px] px-[30px] text-[15px] leading-[21px]">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-[10px]">
                    <Ico size={18} color={C.green}>
                      {I.checkCircle}
                    </Ico>
                    {it}
                  </li>
                ))}
                <li className="flex gap-[10px] font-semibold">
                  {Solid.fb}
                  {p.social}
                </li>
              </ul>
              <span data-t={`choose-${p.id}`} className="absolute bottom-[28px] flex items-center gap-2 px-4 py-2 text-[16px]" style={{ color: on ? C.red : C.text, transition: 'color 300ms' }}>
                {on ? (
                  <>
                    Wybrano <Ico size={14}>{I.check}</Ico>
                  </>
                ) : (
                  'Wybierz pakiet'
                )}
              </span>
              <span className="absolute bottom-0 left-0 h-1" style={{ background: C.red, width: on ? '100%' : '0%', transition: `width 500ms ${ease}` }} />
            </div>
          )
        })}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-[87px] items-center justify-between border-t px-5" style={{ borderColor: C.line }}>
        <span className="flex h-[46px] w-[303px] items-center justify-center gap-2 text-[16px]" style={{ background: C.chip }}>
          <Ico size={16}>{I.arrowL}</Ico> Podstawowe informacje
        </span>
        <span data-t="next" className="flex h-[46px] w-[303px] items-center justify-center gap-2 text-[16px] font-medium" style={{ background: C.red, color: C.redDark }}>
          Szczegóły samochodu <Ico size={16}>{I.arrowR}</Ico>
        </span>
      </div>
    </div>
  )
}
