import type { ReactNode } from 'react'
import { sectionPadding } from '../styles/section'
import { useReveal } from '../hooks/useReveal'
import { revealClass, revealDelay } from '../styles/reveal'

type Step = { title: string; text: string }
// A figure without src renders as a captioned placeholder until the visual exists
// A figure with a node renders that instead (e.g. a live demo)
type Figure = { src?: string; node?: ReactNode; caption: string; note?: string }

type Props = {
  index?: string
  total?: string
  label?: string
  title: string
  // One string per paragraph; steps render between the first paragraph and the rest
  body: string | string[]
  steps?: Step[]
  images?: string[]
  figures?: Figure[]
  wide?: boolean
}

export default function CaseStudySection({
  index,
  total,
  label,
  title,
  body,
  steps = [],
  images = [],
  figures = [],
  wide,
}: Props) {
  const { ref, visible } = useReveal<HTMLElement>()
  const [lead, ...rest] = Array.isArray(body) ? body : [body]
  const allFigures: Figure[] = [...images.map((src) => ({ src, caption: '' })), ...figures]

  return (
    <section ref={ref} className={`flex w-full flex-col items-start gap-16 py-16 ${sectionPadding}`}>
      <div className={`flex w-full flex-col items-start gap-3 ${revealClass(visible)}`} style={revealDelay(0)}>
        {(index || label) && (
          <div className="flex items-baseline gap-1 text-sm uppercase">
            {index ? (
              <>
                <span className="text-black-200">{index}</span>
                <span className="text-gray-300">/ {total}</span>
              </>
            ) : (
              <span className="text-black-200">{label}</span>
            )}
          </div>
        )}
        <p className={`text-2xl font-medium text-text-primary ${wide ? 'max-w-[672px]' : ''}`}>{title}</p>
        <p className="w-full text-base text-text-secondary">{lead}</p>
        {steps.length > 0 && (
          <ol className="flex w-full flex-col gap-3 py-2">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4 text-base">
                <span className="w-6 shrink-0 text-gray-300">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-text-secondary">
                  <span className="font-medium text-text-primary">{step.title}</span> – {step.text}
                </span>
              </li>
            ))}
          </ol>
        )}
        {rest.map((paragraph) => (
          <p key={paragraph} className="w-full text-base text-text-secondary">
            {paragraph}
          </p>
        ))}
      </div>
      {allFigures.map((figure, i) => (
        <figure
          key={figure.src ?? figure.caption}
          className={`flex w-full flex-col gap-3 ${revealClass(visible)}`}
          style={revealDelay(i + 1)}
        >
          {figure.node ? (
            figure.node
          ) : figure.src ? (
            <div className="w-full overflow-hidden rounded-corner shadow-[0px_1px_18px_0px_rgba(0,0,0,0.09)]">
              <img src={figure.src} alt={figure.caption} loading="lazy" className="w-full" />
            </div>
          ) : (
            <div className="flex aspect-[16/9] w-full items-center justify-center rounded-corner border border-dashed border-gray-300 bg-gray-100 p-6">
              <div className="flex max-w-[520px] flex-col items-center gap-2 text-center">
                <p className="text-sm uppercase text-gray-300">Visual in progress</p>
                {figure.note && <p className="text-base text-text-secondary">{figure.note}</p>}
              </div>
            </div>
          )}
          {figure.caption && <figcaption className="text-sm text-gray-300">{figure.caption}</figcaption>}
        </figure>
      ))}
    </section>
  )
}
