import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import SiteHeader from '../components/site/SiteHeader'
import SiteContact from '../components/site/SiteContact'
import { frame } from '../components/site/frame'
import CaseRail, { type Chapter as ChapterRef } from '../components/case/CaseRail'
import Chapter from '../components/case/Chapter'
import { works } from '../data/works'

// The live demos are sizeable UI plus a font, so each loads as its own chunk, only on this page
const OrionLiveDemo = lazy(() => import('../components/orion-demo/OrionLiveDemo'))
const OrionExamDemo = lazy(() => import('../components/orion-exam-demo/OrionExamDemo'))
const OrionManagerDemo = lazy(() => import('../components/orion-manager-demo/OrionManagerDemo'))
const OrionBookingDemo = lazy(() => import('../components/orion-booking-demo/OrionBookingDemo'))
const OrionAssignDemo = lazy(() => import('../components/orion-assign-demo/OrionAssignDemo'))

function DemoFallback({ ratio = '1440 / 900' }: { ratio?: string }) {
  // Same footprint as the demo (stage + step labels), so nothing shifts when it arrives
  return (
    <div className="flex w-full flex-col gap-3" aria-hidden>
      <div className="w-full rounded-corner bg-paper-2" style={{ aspectRatio: ratio }} />
      <div className="h-5" />
    </div>
  )
}

const demo = (node: ReactNode, ratio?: string) => <Suspense fallback={<DemoFallback ratio={ratio} />}>{node}</Suspense>

const STATS = [
  { value: '300+', label: 'screens in the MVP' },
  { value: '6', unit: 'months', label: 'to design the MVP' },
  { value: '~170%', label: 'more students it is built to carry', note: 'about 300 today, about 800 planned' },
]

const CHAPTERS: ChapterRef[] = [
  { id: 'start', label: 'Where it started' },
  { id: 'friction', label: 'Friction where it costs money' },
  { id: 'cycle', label: 'The exam cycle' },
  { id: 'calendar', label: 'A calendar around the trip' },
  { id: 'batch', label: 'Assigning by the batch' },
  { id: 'retro', label: 'Looking back' },
]

const next = works.find((w) => w.slug === 'drifthub')!

export default function Orion() {
  useEffect(() => {
    document.title = 'Orion, a CRM and exam system – Jan Garstecki'
    return () => {
      document.title = 'Jan Garstecki – UX/UI designer'
    }
  }, [])

  return (
    <div className="loom-site min-h-screen bg-paper font-ui text-ink">
      <SiteHeader />
      <main id="main" className={`${frame} grid grid-cols-1 gap-12 pb-24 pt-10 lg:grid-cols-12 lg:gap-6 lg:pt-14`}>
        <div className="lg:col-span-3 lg:pr-6">
          <CaseRail
            name="Orion"
            what="A CRM and exam system for a network of homeschooling schools"
            facts={[
              { label: 'Role', value: 'UX/UI lead, freelance' },
              { label: 'Team', value: '2 designers, 1 developer' },
              { label: 'Time', value: '11 months, ongoing' },
              { label: 'Platform', value: 'Web app, 5 user roles' },
            ]}
            part={['Discovery & workshops', 'Requirements & product logic', 'UX/UI design', 'Design system', 'QA & dev handoff']}
            chapters={CHAPTERS}
          />
        </div>

        <article className="flex flex-col gap-20 lg:col-span-9 md:gap-24">
          {/* Opening: the stake, the setting, a few real numbers */}
          <header id="start" className="flex scroll-mt-24 flex-col gap-12">
            <h1 className="loom-rise max-w-[920px] font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.025em] sm:text-[48px] xl:text-[60px]">
              Three schools where children only come in to sit exams – and a system where one wrong status quietly costs a subsidy.
            </h1>

            <div className="loom-rise grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10" style={{ animationDelay: '160ms' }}>
              <div className="flex flex-col gap-2">
                <h2 className="text-sm text-muted">Where it started</h2>
                <p className="text-[17px] leading-[1.6] text-ink/85">
                  Children learn at home and visit the school to be examined by contracted teachers. Statuses, cooperatives, exams and
                  learning needs all feed the state subsidy – and all of it lived in spreadsheets kept by a few people.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="text-sm text-muted">What made it hard</h2>
                <p className="text-[17px] leading-[1.6] text-ink/85">
                  Nothing was written down, and answers changed between conversations. Part of the job was finding out what the client
                  actually needed, then re-checking flows instead of signing them off once.
                </p>
              </div>
            </div>

            <dl className="loom-rise grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-3" style={{ animationDelay: '280ms' }}>
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col gap-2 border-t border-ink pt-4">
                  <dt className="order-2 text-[15px] text-ink">{s.label}</dt>
                  <dd className="order-1 whitespace-nowrap font-serif text-[52px] leading-none tracking-[-0.03em] text-indigo lg:text-[64px]">
                    {s.value}
                    {s.unit && <span className="ml-2 font-ui text-lg tracking-normal text-muted">{s.unit}</span>}
                  </dd>
                  {s.note && <dd className="order-3 text-sm text-muted">{s.note}</dd>}
                </div>
              ))}
            </dl>
          </header>

          <Chapter
            id="friction"
            n={1}
            total={4}
            title="Friction where a mistake costs money"
            body={[
              "A student can be active in one branch and archived in another, and moving a child between branches changes what the school reports to the government. So the profile shows both at once – the status here, and whether the student is active anywhere else – and changing a school is deliberately slower: you edit the whole placement. Every change, by a person or by the system, lands in the profile's log with who made it.",
              "That log isn't hypothetical. While we were designing it, the client found students who had been misregistered for a long time, unnoticed, because the record lived in a spreadsheet.",
              'The trade-off is more clicks on what used to be a single cell edit. Here, that is the point.',
            ]}
            figures={[
              {
                node: demo(<OrionLiveDemo />),
                caption:
                  'From the class list to one student – where they study now, their profile from a previous school, and every change made to it, by a person or by the system.',
              },
            ]}
          />

          <Chapter
            id="cycle"
            n={2}
            total={4}
            title="An exam cycle where each stage fills the next"
            body={[
              "A homeschooled child can take the whole year's exams in the first month or leave them all to the last, and examiners are contracted for exam periods rather than employed. Nothing can be booked until someone knows how many examiner hours to buy. So I designed the exam cycle as a chain, where each stage produces what the next one needs:",
              'The trade-off: parents commit three months ahead, which is a lot to ask. In return, nobody contracts examiners on a guess, and nobody books a slot without an examiner behind it.',
            ]}
            steps={[
              { title: 'Declare', text: 'at the start of a three-month session, parents declare which month each of their children will take which subject.' },
              { title: 'Count', text: "the exam manager watches declarations come in per subject and month, and sees which families haven't declared yet." },
              { title: 'Contract', text: 'declarations add up to a basket of hours per subject and month, and the manager contracts examiners to fill exactly those.' },
              { title: 'Book', text: "parents book actual slots within what they declared, what's been contracted and what the centre can hold." },
              { title: 'Examine', text: 'examiners enter protocols and grades in their own view, parents and the school office see the results, and the next session starts the cycle again.' },
            ]}
            figures={[
              {
                node: demo(<OrionExamDemo />),
                caption: "A parent's declaration – subjects placed into months, with a running count that turns green as each session's rule is met.",
              },
              {
                node: demo(<OrionManagerDemo />),
                caption: "The exam manager's side – declarations arriving month by month, then turned into demand per subject that examiners are contracted to cover.",
              },
            ]}
          />

          <Chapter
            id="calendar"
            n={3}
            total={4}
            title="A calendar built around the trip"
            body={[
              "Stage four, from the parent's side. Exams can't be taken remotely, many families live far from the exam centre, and many send more than one child. The business set a fixed rule of one exam a day, so the calendar works with it: consecutive days are easy to pick, so a family travels to Warsaw once instead of three times, and every child's exams sit in one calendar. Each month counts how many declared exams are booked, so nothing slips past the session.",
            ]}
            figures={[
              {
                node: demo(<OrionBookingDemo />),
                caption: "Booking within a session – exam days, the subjects available on each, and progress against what was declared. Afterwards, every child's exams sit in one family calendar.",
              },
            ]}
          />

          <Chapter
            id="batch"
            n={4}
            total={4}
            title="Assigning students by the batch – and winning the argument for how"
            body={[
              'Recruitment brings students in by the batch, and the network was growing from about 300 to about 800. So assigning them is a guided sequence: pick the students, choose a school for each, then a division – integrated, regular or special – with capacity in view at the moment of choosing. It is slower than editing one row, on purpose: a full division or a wrong school shows up before saving rather than months later in a subsidy report.',
              "The team didn't agree on this flow at first. I built both versions as working prototypes with Claude Code, with a timer and a click counter, so the discussion could be about something you can use rather than imagine. After clicking through both, mine was the one that shipped. It was never a user test – just a better argument than a static frame.",
            ]}
            figures={[
              {
                node: demo(<OrionAssignDemo />, '1440 / 1024'),
                caption: 'Assigning a batch of students – school and division capacity visible at the moment of choosing.',
              },
            ]}
          />

          {/* Looking back: a reflection, set apart from the chapters */}
          <section id="retro" aria-labelledby="retro-title" className="scroll-mt-24 border-t border-line pt-10 md:pt-12">
            <h2 id="retro-title" className="mb-5 font-serif text-[30px] font-normal leading-[1.12] tracking-[-0.02em] md:text-[38px]">
              Looking back
            </h2>
            <p className="max-w-[680px] text-[19px] leading-[1.6] text-ink md:text-xl">
              Most of the design debt traces back to requirements that kept moving. I tried to give the work some structure – a board, a
              requirements list – but it couldn&rsquo;t hold without someone whose job that was. Some simplifications were deliberate, the MVP
              of the MVP, to make the deadlines. Now there&rsquo;s a project manager, and the next module starts on firmer ground: before
              design began, I estimated six months against an expected two, and spent the month after the workshops checking answers that
              didn&rsquo;t add up.
            </p>
            <p className="mt-8 max-w-[680px] text-[13px] text-muted">
              All student names and records shown are fictional. The profile photo is AI-generated. Prototypes were built with Claude Code
              from my designs.
            </p>
          </section>

          {/* Next case study */}
          <Link to={next.href} className="group grid grid-cols-1 items-end gap-6 border-t border-ink pt-6 md:grid-cols-9">
            <div className="flex flex-col gap-3 md:col-span-4">
              <p className="text-sm text-muted">Next case study</p>
              <p className="font-serif text-[30px] leading-[1.1] tracking-[-0.02em] md:text-[38px]">
                <span className="thread-link">{next.title}</span>
              </p>
              <p className="text-sm text-muted">DriftHub, a marketplace for the drift-car community</p>
            </div>
            <div className="overflow-hidden rounded-[2px] md:col-span-5">
              <img
                src={next.image}
                alt=""
                loading="lazy"
                className="aspect-[628/406] w-full object-cover transition-transform duration-[900ms] ease-[var(--ease-loom)] group-hover:scale-[1.025]"
              />
            </div>
          </Link>
        </article>
      </main>
      <SiteContact />
    </div>
  )
}
