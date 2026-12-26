import { useEffect } from 'react'
import { TopBar, type Ground } from '../components/orion-identity/Scene'
import CaseReel, { type Screens } from '../components/case/CaseReel'
import Clip from '../components/orion-identity/Clip'
import Footer from '../components/Footer'
import CaseEnd from '../components/CaseEnd'
import { parseCase } from '../content/parseCase'
import { caseStudies } from '../data/works'

// A case study, built from a copy file (content/<slug>.md) and the screens it names
export type { Screens }

// A still screen for the stage: the picture at its own proportions, fitted by the stage.
// alt says in English what the (Polish) screen shows
export const still = (src: string, w: number, h: number, alt: string) => ({
  node: <img src={src} alt={alt} className="block h-auto w-full" />,
  ratio: w / h,
})

// A recording of the live product, playing once its turn has come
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
  accent,
}: {
  slug: string
  docTitle: string
  source: string
  screens: Screens
  ground: Ground
  // The case study's colour, for its figures
  accent: string
}) {
  const work = caseStudies.find((w) => w.slug === slug)!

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
        <CaseReel copy={parseCase(source)} screens={screens} work={work} ground={ground} accent={accent} />

        {/* What follows the story: the invitation lies behind the last example, then the other projects slide over it */}
        <div className="oi-after pb-[120px]">
          <CaseEnd slug={slug} />
        </div>
      </main>
      <div className="oi-end">
        <Footer />
      </div>
    </div>
  )
}
