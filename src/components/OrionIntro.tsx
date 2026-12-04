import { sectionPadding } from '../styles/section'
import { useReveal } from '../hooks/useReveal'
import { revealClass, revealDelay } from '../styles/reveal'

// Orion's opening: the stake first, then the setting, a few real numbers, my part and where it stands
const STATS = [
  { value: '300+', label: 'screens in the MVP' },
  { value: '6', unit: 'months', label: 'to design the MVP' },
  { value: '~170%', label: 'more students it is built to carry', note: 'about 300 today, about 800 planned' },
]

// One line a recruiter can scan; the sections below show the work itself
const PART = ['Discovery & workshops', 'Requirements & product logic', 'UX/UI design', 'Design system', 'QA & dev handoff']

function Label({ children }: { children: string }) {
  return <p className="text-sm uppercase text-gray-300">{children}</p>
}

export default function OrionIntro() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section ref={ref} className={`flex w-full flex-col gap-14 py-16 ${sectionPadding}`}>
      <h1 style={revealDelay(0, 220)} className={`max-w-[760px] text-[28px] font-medium leading-[1.25] tracking-[-0.01em] text-text-primary sm:text-[34px] ${revealClass(visible)}`}>
        Three schools where children only come in to sit exams – and a system where one wrong status quietly costs a subsidy.
      </h1>

      <div style={revealDelay(1, 220)} className={`grid w-full grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 ${revealClass(visible)}`}>
        <div className="flex flex-col gap-3">
          <Label>Where it started</Label>
          <p className="text-base text-text-secondary">
            Children learn at home and visit the school to be examined by contracted teachers. Statuses, cooperatives, exams and
            learning needs all feed the state subsidy – and all of it lived in spreadsheets kept by a few people.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Label>What made it hard</Label>
          <p className="text-base text-text-secondary">
            Nothing was written down, and answers changed between conversations. Part of the job was finding out what the client
            actually needed, then re-checking flows instead of signing them off once.
          </p>
        </div>
      </div>

      <div style={revealDelay(2, 220)} className={`grid w-full grid-cols-1 gap-x-6 gap-y-8 border-y border-gray-200 py-8 sm:grid-cols-3 ${revealClass(visible)}`}>
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col gap-2">
            <p className="whitespace-nowrap text-[40px] font-medium leading-none tracking-[-0.02em] text-[#6d28d9] sm:text-[40px] lg:text-[44px]">
              {s.value}
              {s.unit && <span className="ml-2 text-xl font-normal tracking-normal text-text-secondary">{s.unit}</span>}
            </p>
            <p className="text-sm text-text-secondary">{s.label}</p>
            {s.note && <p className="text-xs text-gray-300">{s.note}</p>}
          </div>
        ))}
      </div>

      <div style={revealDelay(3, 220)} className={`flex w-full flex-col gap-5 ${revealClass(visible)}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-sm uppercase text-gray-300">My part</span>
          {PART.map((p) => (
            <span key={p} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-text-primary">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
