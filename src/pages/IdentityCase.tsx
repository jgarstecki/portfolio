import { useEffect, type ReactNode } from 'react'
import { OrionStory, TopBar, caps, type Chapter, type Ground } from '../components/orion-identity/Scene'
import Clip from '../components/orion-identity/Clip'
import Footer from '../components/Footer'
import CaseEnd from '../components/CaseEnd'
import { parseCase } from '../content/parseCase'

// A case study on the Orion layout, built from a copy file (content/<slug>.md) and the screens it names.
// Orion has its own page for its live demos; the other case studies use this one with still images.
export type Screens = Record<string, { node: ReactNode; ratio?: number }>

// A still screen for the stage: the picture at its own proportions, fitted by the stage.
// alt says in English what the (Polish) screen shows
export const still = (src: string, w: number, h: number, alt: string) => ({
  node: <img src={src} alt={alt} className="block h-auto w-full" />,
  ratio: w / h,
})

// A recording of the live product, playing once its sheet has arrived
export const clip = (src: string, w: number, h: number, label: string) => ({
  node: <Clip src={src} label={label} />,
  ratio: w / h,
})

export default function IdentityCase({
  slug,
  docTitle,
  source,
  screens,
  ground,
}: {
  slug: string
  docTitle: string
  source: string
  screens: Screens
  ground: Ground
}) {
  const copy = parseCase(source)
  const chapters: Chapter[] = copy.chapters.map((c, ci, all) => ({
    index: c.index,
    title: c.title,
    body: c.body,
    next: c.next,
    // The small print sits under the last chapter
    note: ci === all.length - 1 ? copy.note : [],
    figures: c.screens
      .filter((s) => screens[s.id])
      .map((s) => ({ node: screens[s.id].node, ratio: screens[s.id].ratio, caption: s.caption, body: s.body })),
  }))

  useEffect(() => {
    const prev = document.title
    document.title = docTitle
    return () => {
      document.title = prev
    }
  }, [docTitle])

  return (
    <div className="oi min-h-svh w-full">
      <TopBar />
      <main>
        <OrionStory
          total={String(chapters.length).padStart(2, '0')}
          chapters={chapters}
          headline={copy.headline}
          stats={copy.stats}
          ground={ground}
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
          <CaseEnd slug={slug} ground={ground} />
        </div>
      </main>
      <div className="oi-end">
        <Footer />
      </div>
    </div>
  )
}
