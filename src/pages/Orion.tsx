import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { OrionStory, TopBar, caps, type Chapter } from '../components/orion-identity/Scene'
import Footer from '../components/Footer'
import CaseEnd from '../components/CaseEnd'
import { parseCase } from '../content/parseCase'
// All of the page's words live in this file; edit it and the page updates
import source from '../../content/orion.md?raw'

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
      <div className="w-full rounded-corner bg-[#fafafa]/80" style={{ aspectRatio: ratio }} />
      <div className="h-5" />
    </div>
  )
}

const demo = (node: ReactNode, ratio?: string) => <Suspense fallback={<DemoFallback ratio={ratio} />}>{node}</Suspense>

// The screens a copy file can name with "## Screen: id"
const SCREENS: Record<string, { node: ReactNode; ratio?: number }> = {
  profile: { node: demo(<OrionLiveDemo />) },
  exam: { node: demo(<OrionExamDemo />) },
  manager: { node: demo(<OrionManagerDemo />) },
  booking: { node: demo(<OrionBookingDemo />) },
  assign: { node: demo(<OrionAssignDemo />, '1440 / 1024'), ratio: 1440 / 1024 },
}

const copy = parseCase(source)

const CHAPTERS: Chapter[] = copy.chapters.map((c, ci, all) => ({
  index: c.index,
  title: c.title,
  body: c.body,
  next: c.next,
  // The small print sits under the last chapter
  note: ci === all.length - 1 ? copy.note : [],
  figures: c.screens
    .filter((s) => SCREENS[s.id])
    .map((s) => ({ node: SCREENS[s.id].node, ratio: SCREENS[s.id].ratio, caption: s.caption, body: s.body })),
}))

// The same ground as the other case studies – a dark base with a glow – in Orion's violet
const GROUND = {
  image: 'radial-gradient(60% 45% at 50% 55%, rgba(124, 77, 255, 0.6), rgba(124, 77, 255, 0) 70%)',
  color: '#141313',
}

export default function Orion() {
  useEffect(() => {
    const prev = document.title
    document.title = 'Orion, a CRM and exam system – Jan Garstecki'
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <div className="oi min-h-svh w-full">
      <TopBar />
      <main>
        <OrionStory
          total={String(CHAPTERS.length).padStart(2, '0')}
          chapters={CHAPTERS}
          headline={copy.headline}
          stats={copy.stats}
          ground={GROUND}
          aside={{
            top: (
              <>
                {copy.blocks.map((b) => (
                  <div key={b.label} className="flex flex-col gap-[0.4em]">
                    <h2 className={caps}>{b.label}</h2>
                    {b.text.map((t, i) => (
                      <p key={i} className="text-base leading-[1.3]">
                        {t}
                      </p>
                    ))}
                  </div>
                ))}
              </>
            ),
            bottom: (
              <div className="flex flex-col gap-2">
                <h2 className={caps}>My part</h2>
                <ul className="flex flex-wrap gap-2">
                  {copy.part.map((p) => (
                    <li key={p} className="bg-[#f4f1f1] p-2 text-sm leading-[1.3] text-[#1b1b1b]">
                      {p}
                    </li>
                  ))}
                </ul>
                {copy.status.length > 0 && (
                  <ul className="flex flex-wrap gap-2">
                    {copy.status.map((p) => (
                      <li key={p} className="flex items-center gap-1.5 bg-[#f4f1f1] p-2 text-sm leading-[1.3] text-[#1b1b1b]">
                        <span className="size-1.5 rounded-full bg-[#2f9e5f]" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ),
          }}
        />

        {/* Everything after the story is one long snap area, so the page scrolls freely through it */}
        <div className="oi-after pb-[120px]">
          <CaseEnd slug="orion" ground={GROUND} />
        </div>
      </main>
      <div className="oi-end">
        <Footer />
      </div>
    </div>
  )
}
