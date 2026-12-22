import { type CSSProperties, type ReactNode } from 'react'
import '../components/drifthub-demo/fonts/fonts.css'
// Orion: the student panel, placement history and operations log (ORION – Logowanie) and the exam-year KPIs
import { PanelHeader } from '../components/orion-demo/PanelParts'
import ProfileCards from '../components/orion-demo/ProfileCards'
import OpsLog, { polarisLog } from '../components/orion-demo/OpsLog'
import { Kpi, X, STUDENTS } from '../components/orion-manager-demo/ManagerScreens'
import { I as OI } from '../components/orion-assign-demo/AssignScreens'
// DriftHub: the kit's car card, filters and toast
import { C as D } from '../components/drifthub-demo/kit'
import { CarCard, Chips, Filters } from '../components/drifthub-demo/KitShowcase'
// Orion parent view: the session tabs and the children card from the booking demo
import { ChildrenCard, SessionTabs } from '../components/orion-booking-demo/BookingScreens'
// Orion: Hanna's finished declaration (exam demo) and the batch being assigned to schools (assign demo)
import { DeclarationDialog } from '../components/orion-exam-demo/ExamScreens'
import { FINAL, START } from '../components/orion-exam-demo/OrionExamDemo'
import { PickTable, SchoolTable, Summary, APPLICANTS } from '../components/orion-assign-demo/AssignScreens'
import { BASE_TAKEN, GROUPS, PICKED } from '../components/orion-assign-demo/OrionAssignDemo'
// Change: the site's tokens and icons; the course card, fact tiles and parent tiles are drawn as in the Change demos
import { C as CH, Svg } from '../components/change-demo/kit'
import { NEXT as NEXT_ARROW, PREV, type IconName } from '../components/change-demo/icons'
import relations from '../components/change-demo/assets/relations.webp'
import kids from '../components/change-demo/assets/kids.webp'
import teens from '../components/change-demo/assets/teens.webp'
import { GROUNDS } from '../styles/grounds'

/* Development only: cover proposals in the manner of floating product cards on a soft ground.
   Every card is a component from the case study's own demo code, with that demo's data, unchanged.
   /portfolio/covers?c=orion-a|orion-b|drifthub-a|drifthub-b|change-a|change-b, orion-c|drifthub-c|change-c, or ?c=next for all of them. */

const W = 1200
const H = 900

// The grounds the case study pages put behind their screens (styles/grounds)
type Ground = { image: string; color: string }

function Stage({ ground, children }: { ground: Ground; children: ReactNode }) {
  return (
    <div className="relative overflow-hidden" style={{ width: W, height: H, backgroundImage: ground.image, backgroundColor: ground.color, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      {children}
    </div>
  )
}

// Places a component at its own size, scaled about its top-left corner
function At({ x, y, s = 1, w, style, children }: { x: number; y: number; s?: number; w?: number; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className="absolute origin-top-left" style={{ left: x, top: y, width: w, transform: `scale(${s})`, ...style }}>
      {children}
    </div>
  )
}

// The frosted tray the cards sit in; its corner is the cards' corner plus the padding, so the two stay concentric
function Tray({ radius, pad = 10, gap = 10, dark, style, children }: { radius: number; pad?: number; gap?: number; dark?: boolean; style?: CSSProperties; children: ReactNode }) {
  return (
    <div
      className="flex flex-col"
      style={{
        padding: pad,
        gap,
        borderRadius: radius ? radius + pad : 0,
        background: dark ? 'rgba(18,18,18,0.45)' : 'rgba(255,255,255,0.14)',
        border: `1px solid ${dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.28)'}`,
        backdropFilter: 'blur(22px) saturate(1.2)',
        WebkitBackdropFilter: 'blur(22px) saturate(1.2)',
        boxShadow: '0 40px 90px -30px rgba(0,0,0,0.75)',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/* ---------- Orion ---------- */


// A · One student's move between schools: the panel header, the three placements and the logged transfer
function OrionA() {
  return (
    <Stage ground={GROUNDS.orion}>
      <At x={110} y={100} s={1.45}>
        <Tray radius={8}>
          <div className="orion-demo flex flex-col gap-[10px]">
            <div className="w-[652px] rounded-[8px] border border-[#e5e5e5] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <PanelHeader />
            </div>
            <div className="[&>div]:gap-[10px]">
              <ProfileCards />
            </div>
            <OpsLog entries={[polarisLog[3]]} />
          </div>
        </Tray>
      </At>
    </Stage>
  )
}

// B · The exam year at a glance: the declarations KPI large, the stage's other KPIs beside it
function OrionB() {
  return (
    <Stage ground={GROUNDS.orion}>
      <div className="orion-demo">
        {/* left, running off the edge */}
        <At x={-150} y={250} s={1.6} style={{ opacity: 0.75 }}>
          <Tray radius={10}>
            <div className="flex w-[230px]">
              <Kpi title="Uczniowie" icon={OI.users} value={STUDENTS} caption="Podchodzący do egzaminów w szkole" />
            </div>
          </Tray>
        </At>
        {/* the main card */}
        <At x={250} y={250} s={2.1}>
          <Tray radius={10}>
            <div className="flex w-[290px]">
              <Kpi title="Uczniowie z deklaracjami" icon={X.fileCheck} value="389" unit={`/${STUDENTS}`} caption="Uczniów złożyło deklarację" />
            </div>
          </Tray>
        </At>
        {/* right column */}
        <At x={935} y={218} s={1.35}>
          <div className="flex flex-col gap-[14px]">
            <Tray radius={10} style={{ opacity: 0.92 }}>
              <div className="flex w-[230px]">
                <Kpi title="Ramy czasowe" icon={X.calendar} value="1–15.09" caption="Zakres dat wybranego etapu" />
              </div>
            </Tray>
            <Tray radius={10} style={{ opacity: 0.92 }}>
              <div className="flex w-[230px]">
                <Kpi title="Pozostało" icon={X.timer} value="3" unit="dni" caption="Do końca wybranego etapu" />
              </div>
            </Tray>
          </div>
        </At>
      </div>
    </Stage>
  )
}

/* ---------- DriftHub ---------- */

// A · The buyer's filters and the alert for new listings, and the car that matches them (BMW, 420 KM, Łódź)
function DrifthubA() {
  return (
    <Stage ground={GROUNDS.drifthub}>
      <div className="text-[#fafafa]" style={{ fontFamily: "'New Science', system-ui, sans-serif" }}>
        <At x={560} y={70} s={1.55}>
          <Tray radius={0} pad={12} dark>
            <div className="w-[330px]" style={{ background: D.bg }}>
              <CarCard />
            </div>
          </Tray>
        </At>
        <At x={110} y={250} s={1.5}>
          <Tray radius={0} pad={12} dark>
            <div className="flex w-[300px] flex-col gap-5 p-5" style={{ background: D.bg, border: `1px solid ${D.line}` }}>
              <Chips />
              <Filters />
            </div>
          </Tray>
        </At>
      </div>
    </Stage>
  )
}


const dhFont: CSSProperties = { fontFamily: "'New Science', system-ui, sans-serif" }
const filtersBox = (w: number, children: ReactNode) => (
  <div className="flex flex-col gap-5 p-5" style={{ width: w, background: D.bg, border: `1px solid ${D.line}` }}>
    {children}
  </div>
)

// A2 · A, balanced: the pair centred on the glow, the filters tucked under the card's lower left corner
function DrifthubA2() {
  return (
    <Stage ground={GROUNDS.drifthub}>
      <div className="text-[#fafafa]" style={dhFont}>
        <At x={560} y={118} s={1.5}>
          <Tray radius={0} pad={12} dark>
            <div className="w-[330px]" style={{ background: D.bg }}>
              <CarCard />
            </div>
          </Tray>
        </At>
        <At x={120} y={235} s={1.45}>
          <Tray radius={0} pad={12} dark>
            {filtersBox(300, <><Chips /><Filters /></>)}
          </Tray>
        </At>
      </div>
    </Stage>
  )
}

// A3 · A as a cascade: what the buyer set (over the photo), the car it found (centre), the alert that keeps watching (bottom right)
function DrifthubA3() {
  return (
    <Stage ground={GROUNDS.drifthub}>
      <div className="text-[#fafafa]" style={dhFont}>
        <At x={334} y={118} s={1.5}>
          <Tray radius={0} pad={12} dark>
            <div className="w-[330px]" style={{ background: D.bg }}>
              <CarCard />
            </div>
          </Tray>
        </At>
        <At x={70} y={218} s={1.45}>
          <Tray radius={0} pad={12} dark>
            {filtersBox(330, <Chips />)}
          </Tray>
        </At>
        <At x={750} y={470} s={1.45}>
          <Tray radius={0} pad={12} dark>
            {filtersBox(250, <Filters />)}
          </Tray>
        </At>
      </div>
    </Stage>
  )
}

/* ---------- Change ---------- */

const manrope: CSSProperties = { fontFamily: "'Manrope', system-ui, sans-serif", color: CH.text }

// The course card from the home page (ValuesDemo)
function Course({ img, grade, name, text }: { img: string; grade: string; name: string; text: string }) {
  return (
    <div className="relative h-[697px] w-[512px] overflow-hidden rounded-[29px]" style={{ background: CH.white3 }}>
      <img src={img} alt="" className="h-[340px] w-full object-cover" />
      <div className="px-[39px] pt-[22px]">
        <span className="block text-[13px] leading-none" style={{ color: CH.text }}>
          {grade}
        </span>
        <h3 className="mt-[10px] text-[47px] font-medium leading-[1.1]" style={{ color: CH.primary }}>
          {name}
        </h3>
        <p className="mt-[14px] text-[18.5px] leading-[1.49]" style={{ color: CH.text }}>
          {text}
        </p>
      </div>
      <span className="absolute bottom-[40px] right-[40px] flex size-[64px] items-center justify-center rounded-full" style={{ border: `2px solid ${CH.primary}` }}>
        <Svg name="arrow" size={24} color={CH.text} />
      </span>
    </div>
  )
}

// A fact tile from the Brainy Kids course page (CourseDemo)
function Fact({ icon, title, value }: { icon: IconName; title: string; value: string }) {
  return (
    <div className="flex h-[205px] w-[355px] flex-col rounded-[29px] px-[39px] pt-[44px]" style={{ background: CH.white3, boxShadow: '0 20px 40px -18px rgba(83,94,107,0.22)' }}>
      <Svg name={icon} size={44} />
      <span className="mt-[22px] text-[20px] leading-[1.2]" style={{ color: CH.black }}>
        {title}
      </span>
      <span className="mt-[6px] text-[13.5px]" style={{ color: CH.text }}>
        {value}
      </span>
    </div>
  )
}

// A tile from "Coś dla rodzica…" (ParentDemo)
function ParentTile({ icon, label }: { icon: IconName; label: string }) {
  return (
    <div className="flex h-[145px] w-[368px] items-center justify-center gap-[14px] rounded-[29px]" style={{ background: CH.white3, boxShadow: '0 20px 40px -18px rgba(83,94,107,0.22)' }}>
      <Svg name={icon} size={44} />
      <span className="text-[20px]" style={{ color: CH.text }}>
        {label}
      </span>
    </div>
  )
}

// A · Brainy Kids: the course card, what a parent needs to know beside it, the next course running off the edge
function ChangeA() {
  return (
    <Stage ground={GROUNDS.change}>
      <div style={manrope}>
        <At x={-380} y={150} s={0.92} style={{ opacity: 0.7 }}>
          <Tray radius={29} pad={12}>
            <Course
              img={teens}
              grade="KLASY IV-VII SP"
              name="Brainy Teens"
              text="Kto powiedział, że zabawy nie można łączyć z ciężką nauką? A tak właśnie uczymy się najskuteczniej."
            />
          </Tray>
        </At>
        <At x={215} y={70} s={1.05}>
          <Tray radius={29} pad={12}>
            <Course
              img={kids}
              grade="KLASY II-III SP"
              name="Brainy Kids"
              text="Raj dla najmłodszych. Tutaj uczymy się podstaw angielskiego jednocześnie inspirując się codziennymi zachwytami."
            />
          </Tray>
        </At>
        <At x={815} y={163} s={0.82}>
          <div className="flex flex-col gap-[16px]">
            {(
              [
                ['age', 'Przedział wiekowy', 'klasy II-III SP'],
                ['time', 'Czas trwania', '60 min raz w tygodniu'],
                ['group', 'Ilość osób w grupie', 'od 3 do 6'],
              ] as [IconName, string, string][]
            ).map(([icon, title, value]) => (
              <Tray key={title} radius={29} pad={10}>
                <Fact icon={icon} title={title} value={value} />
              </Tray>
            ))}
          </div>
        </At>
      </div>
    </Stage>
  )
}

// B · The hour a parent waits outside: the neighbourhood tiles, on the school's own photo blurred to colour
function ChangeB() {
  return (
    <Stage ground={GROUNDS.change}>
      <div style={manrope}>
        <At x={145} y={175} s={1.15}>
          <Tray radius={29} pad={14} gap={14}>
            <div className="grid grid-cols-2 gap-[14px]">
              <ParentTile icon="cafe" label="Kawiarnie" />
              <ParentTile icon="gym" label="Siłownie" />
              <ParentTile icon="bakery" label="Piekarnie" />
              <ParentTile icon="park" label="Park miejski" />
            </div>
          </Tray>
        </At>
      </div>
    </Stage>
  )
}

/* ---------- D–F versions ---------- */


// Orion D · B's look, A's story: the logged transfer large, the student and his placements running off the edges
function OrionD() {
  return (
    <Stage ground={GROUNDS.orion}>
      <div className="orion-demo">
        <At x={-30} y={-8} s={1.3} style={{ opacity: 0.72 }}>
          <Tray radius={8}>
            <div className="w-[652px] rounded-[8px] border border-[#e5e5e5] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <PanelHeader />
            </div>
          </Tray>
        </At>
        <At x={430} y={640} s={1.3} style={{ opacity: 0.72 }}>
          <Tray radius={8}>
            <div className="[&>div]:gap-[10px]">
              <ProfileCards />
            </div>
          </Tray>
        </At>
        <At x={110} y={330} s={1.45}>
          <Tray radius={8}>
            <OpsLog entries={[polarisLog[3]]} />
          </Tray>
        </At>
      </div>
    </Stage>
  )
}

// Orion E · The exam rules at work: Hanna's declaration, all 13 exams placed within the session limits
function OrionE() {
  return (
    <Stage ground={GROUNDS.orion}>
      <div className="orion-demo">
        <At x={86} y={120} s={1.25}>
          <Tray radius={10}>
            <DeclarationDialog d={FINAL} openMonth={null} hot={null} hotOption={null} />
          </Tray>
        </At>
      </div>
    </Stage>
  )
}

// Orion F · Assigning a batch of new students: the summary large, the picked list running off the left edge
function OrionF() {
  return (
    <Stage ground={GROUNDS.orion}>
      <div className="orion-demo">
        <At x={-330} y={150} s={1.25} style={{ opacity: 0.72 }}>
          <Tray radius={10}>
            <div className="w-[640px] rounded-[10px] border border-[#e5e5e5] bg-white">
              <PickTable picked={new Set(PICKED.map((p) => p.name))} hot={null} />
            </div>
          </Tray>
        </At>
        <At x={455} y={95} s={1.5}>
          <Tray radius={10}>
            <Summary groups={GROUPS} hot={null} />
          </Tray>
        </At>
      </div>
    </Stage>
  )
}





// G · One decision, all the rules: choosing a school for Michalski Szymon (kl. 2, KS) – each school shows its free places,
// a full one can't be picked, and the hovered school opens its grade-2 divisions with their own limits (assign demo data)
function OrionG() {
  const student = APPLICANTS.find((a) => a.name === 'Michalski Szymon')!
  return (
    <Stage ground={GROUNDS.orion}>
      <div className="orion-demo">
        <At x={95} y={250} s={1.55}>
          <Tray radius={8}>
            <div className="h-[124px] w-[640px]">
              <SchoolTable students={[student]} schools={{}} open={student.name} hot={null} hotOption="POL" taken={BASE_TAKEN} />
            </div>
          </Tray>
        </At>
      </div>
    </Stage>
  )
}

// H · The exam rules mid-decision: Hanna's declaration at 8 of 13, autumn one short of its minimum of 6,
// picking October's second subject from what's left (the exam demo's starting state)
function OrionH() {
  return (
    <Stage ground={GROUNDS.orion}>
      <div className="orion-demo">
        <At x={127} y={70} s={1.15}>
          <Tray radius={10}>
            <DeclarationDialog d={START} openMonth="Październik" hot={null} hotOption="Język Niemiecki" />
          </Tray>
        </At>
      </div>
    </Stage>
  )
}

/* ---------- C versions ---------- */

// Orion C · The parent's side: which children sit exams this session, and Hanna still to book (the booking demo's opening state)
function OrionC() {
  return (
    <Stage ground={GROUNDS.orion}>
      <div className="orion-demo">
        <At x={130} y={150} s={1.42}>
          <Tray radius={8}>
            <div className="flex w-[640px] flex-col gap-[10px]">
              <div className="flex rounded-[8px] border border-[#e5e5e5] bg-white p-3">
                <SessionTabs />
              </div>
              <ChildrenCard hot={null} hannaDone={false} />
            </div>
          </Tray>
        </At>
      </div>
    </Stage>
  )
}


// Change C · The values carousel from the home page: the Relacje card and its pagination, as in ValuesDemo
function ChangeC() {
  return (
    <Stage ground={GROUNDS.change}>
      <div style={manrope}>
        <At x={60} y={170} s={0.88}>
          <Tray radius={29} pad={14}>
            <div className="flex h-[423px] w-[1186px] items-center gap-[52px] overflow-hidden rounded-[29px] px-[42px]" style={{ background: CH.white3 }}>
              <img src={relations} alt="" className="h-[290px] w-[380px] shrink-0 object-contain" />
              <div className="flex flex-col">
                <h3 className="text-[47px] font-medium leading-[1.15]" style={{ color: CH.primary }}>
                  Relacje
                </h3>
                <span className="text-[20px] leading-[1.3]" style={{ color: CH.textSecondary }}>
                  relationships [rɪˈleɪ.ʃən.ʃɪp]
                </span>
                <p className="mt-[22px] text-[18.5px] leading-[1.49]" style={{ color: CH.text }}>
                  Nasza szkoła tworzy osobistą relację z uczniami, otwierając się na ich świat i pomagając w realizacji celów językowych. Minimalizujemy stres, pokazując, że błędy są wartościowe i zachęcając do wykorzystania zasobów.
                  Budujemy relacje zarówno w grupie, jak i z rodzicami, oparte na zaufaniu i sympatii. Zapewniamy komfortowe, domowe wnętrza dla przyjaznej atmosfery nauki.
                </p>
              </div>
            </div>
          </Tray>
        </At>
        <At x={560} y={600} s={1.1}>
          <Tray radius={24} pad={10} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <span className="flex h-[48px] items-center gap-[12px] rounded-full px-[19px]" style={{ background: CH.white2 }}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <span key={i} className="block rounded-full" style={{ width: i === 1 ? 29 : 5, height: i === 1 ? 10 : 5, background: i === 1 ? CH.primary : CH.text }} />
              ))}
            </span>
            <span className="w-[14px]" />
            {[PREV, NEXT_ARROW].map((d) => (
              <span key={d} className="flex size-[48px] items-center justify-center rounded-full" style={{ background: CH.white2 }}>
                <svg width="48" height="48" viewBox="0 0 40 40" fill="none">
                  <path d={d} fill={CH.text} />
                </svg>
              </span>
            ))}
          </Tray>
        </At>
      </div>
    </Stage>
  )
}

export const NEXT: Record<string, () => ReactNode> = {
  'orion-a': OrionA,
  'orion-b': OrionB,
  'orion-c': OrionC,
  'orion-d': OrionD,
  'orion-e': OrionE,
  'orion-f': OrionF,
  'orion-g': OrionG,
  'orion-h': OrionH,
  'drifthub-a': DrifthubA,
  'drifthub-a2': DrifthubA2,
  'drifthub-a3': DrifthubA3,
  'change-a': ChangeA,
  'change-b': ChangeB,
  'change-c': ChangeC,
}

// All of them at half size, one case study per row, for comparing
export function AllNext({ only }: { only?: string | null }) {
  return (
    <div className="grid grid-cols-3 gap-6 bg-[#f4f4f4] p-6" style={{ width: (W / 2) * 3 + 24 * 4 }}>
      {Object.entries(NEXT)
        .filter(([k]) => !only || k.startsWith(only))
        .map(([k, Cover]) => (
        <div key={k} className="flex flex-col gap-2">
          <p className="text-sm font-medium uppercase text-[#8a8a8a]">{k}</p>
          <div className="overflow-hidden rounded-[12px]" style={{ width: W / 2, height: H / 2 }}>
            <div className="origin-top-left" style={{ transform: 'scale(0.5)' }}>
              <Cover />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
