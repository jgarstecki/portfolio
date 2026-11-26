import { Suspense } from 'react'
import { Link } from 'react-router-dom'
import profile from '../assets/images/profile.png'
import SiteHeader from '../components/site/SiteHeader'
import SiteContact from '../components/site/SiteContact'
import { frame } from '../components/site/frame'
import { works, type WorkItem } from '../data/works'

const caseStudies = works.slice(0, 3)
// Unfinished presentations stay in the data but off the homepage until they're ready
const beyond = works.slice(3).filter((w) => !w.inProgress)

// "Orion · CRM for … · Web app" → name, what it is, what kind of thing
function parts(item: WorkItem) {
  const [name, what, kind] = (item.context ?? '').split(' · ')
  return { name, what, kind, tags: item.subtitle.split(' · ') }
}

// Lower-case the first letter mid-sentence, but leave acronyms like "CRM" alone
function sentenceMid(text = '') {
  return /^[A-Z][a-z]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text
}

// What a recruiter wants before scrolling: what I do now, what I focus on, where I am
const GLANCE = [
  { label: 'Currently', value: 'UX/UI lead on Orion, freelance' },
  { label: 'Focus', value: 'Product logic, UX/UI, design systems' },
  { label: 'Based in', value: 'Poland' },
]

function Cover({ item, eager }: { item: WorkItem; eager?: boolean }) {
  return (
    <div className="relative aspect-[628/406] w-full overflow-hidden rounded-[4px] bg-paper-2">
      <div className="size-full transition-transform duration-[900ms] ease-[var(--ease-loom)] group-hover:scale-[1.02]">
        {item.Cover ? (
          <div className="size-full bg-[#e6e1fa]" aria-hidden>
            <Suspense fallback={null}>
              <item.Cover />
            </Suspense>
          </div>
        ) : (
          <img src={item.image} alt="" loading={eager ? 'eager' : 'lazy'} className="size-full object-cover" />
        )}
      </div>
    </div>
  )
}

// Every case study reads in the same order: what the product is, the headline, my part, the way in
function CaseRow({ item, eager }: { item: WorkItem; eager?: boolean }) {
  const p = parts(item)
  return (
    <li className="border-t border-line">
      <Link to={item.href} className="group grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-14">
        <div className="flex flex-col gap-4 md:col-span-5 md:pr-4">
          <p className="text-[15px]">
            <span className="font-medium text-ink">{p.name}</span>
            <span className="text-muted">, {sentenceMid(p.what)}</span>
          </p>
          <h3 className="font-serif text-[28px] font-normal leading-[1.15] tracking-[-0.015em] md:text-[32px]">
            <span className="thread-link">{item.title}</span>
          </h3>
          <dl className="flex flex-col gap-1 text-[15px]">
            <dt className="sr-only">Type</dt>
            <dd className="text-muted">{p.kind}</dd>
            <dt className="sr-only">My part</dt>
            <dd className="text-ink">{p.tags.join(', ')}</dd>
          </dl>
          <span className="mt-2 inline-flex items-center gap-3 text-[15px] font-medium text-indigo">
            Read the case study
            <span aria-hidden className="h-px w-5 origin-left bg-current transition-transform duration-500 ease-[var(--ease-loom)] group-hover:scale-x-150" />
          </span>
        </div>
        <div className="md:col-span-7">
          <Cover item={item} eager={eager} />
        </div>
      </Link>
    </li>
  )
}

export default function Home() {
  return (
    <div className="loom-site min-h-screen bg-paper font-ui text-ink">
      <SiteHeader />
      <main id="main">
        {/* Intro: who, what, how to reach me */}
        <section className={`${frame} flex flex-col gap-10 pb-16 pt-14 md:pb-20 md:pt-24`}>
          <div className="flex max-w-[860px] flex-col gap-7">
            <p className="loom-rise flex items-center gap-3 text-[15px]">
              <img src={profile} alt="" className="size-12 rounded-full object-cover" width={48} height={48} />
              <span>
                <span className="block font-medium">Jan Garstecki</span>
                <span className="block text-muted">UX/UI designer</span>
              </span>
            </p>
            <h1 className="loom-rise font-serif text-[44px] font-normal leading-[1.02] tracking-[-0.03em] sm:text-[60px] lg:text-[76px]" style={{ animationDelay: '100ms' }}>
              I read systems and find the line through them.
            </h1>
            <p className="loom-rise max-w-[600px] text-lg leading-[1.6] text-ink/80" style={{ animationDelay: '200ms' }}>
              A UX/UI designer with multidisciplinary experience. Outside work, the same instinct takes me to rock faces and racing
              circuits.
            </p>
            <div className="loom-rise flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px]" style={{ animationDelay: '300ms' }}>
              <a href="#work" className="group inline-flex items-center gap-3 bg-ink px-5 py-3 font-medium text-paper transition-colors hover:bg-indigo">
                See case studies
                <span aria-hidden className="h-px w-5 origin-left bg-current transition-transform duration-500 ease-[var(--ease-loom)] group-hover:scale-x-150" />
              </a>
              <a href="#contact" className="thread-link font-medium">
                Get in touch
              </a>
            </div>
          </div>

          <dl className="loom-rise grid grid-cols-1 gap-5 border-t border-line pt-6 sm:grid-cols-3 sm:gap-8" style={{ animationDelay: '400ms' }}>
            {GLANCE.map((g) => (
              <div key={g.label} className="flex flex-col gap-1">
                <dt className="text-sm text-muted">{g.label}</dt>
                <dd className="text-[15px] text-ink">{g.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Case studies: one row each, same order every time */}
        <section id="work" aria-labelledby="work-title" className="scroll-mt-14">
          <div className={frame}>
            <div className="flex items-baseline justify-between gap-6 pb-6">
              <h2 id="work-title" className="font-serif text-[32px] font-normal tracking-[-0.02em] md:text-[40px]">
                Case studies
              </h2>
              <p className="text-sm text-muted">{caseStudies.length} projects</p>
            </div>
            <ol>
              {caseStudies.map((item, i) => (
                <CaseRow key={item.slug} item={item} eager={i === 0} />
              ))}
            </ol>
          </div>
        </section>

        {beyond.length > 0 && (
          <section aria-labelledby="beyond-title" className={`${frame} pb-24 pt-10`}>
            <h2 id="beyond-title" className="pb-4 font-serif text-2xl font-normal tracking-[-0.01em]">
              Beyond UX
            </h2>
            <ul className="border-t border-line">
              {beyond.map((item) => {
                const p = parts(item)
                return (
                  <li key={item.slug} className="border-b border-line">
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      className="group grid grid-cols-1 items-baseline gap-1 py-5 text-[15px] md:grid-cols-12 md:gap-8"
                    >
                      <span className="font-medium md:col-span-2">{p.name}</span>
                      <span className="md:col-span-5">
                        <span className="thread-link">{item.title}</span>
                      </span>
                      <span className="text-muted md:col-span-4">{p.tags.join(', ')}</span>
                      <span className="font-medium text-indigo md:col-span-1 md:text-right">
                        {item.external ? 'Watch' : 'Open'}
                        {item.external && <span className="sr-only"> on Vimeo (opens in a new tab)</span>}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </section>
        )}
      </main>
      <SiteContact />
    </div>
  )
}
