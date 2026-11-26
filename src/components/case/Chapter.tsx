import type { ReactNode } from 'react'

type Figure = { node: ReactNode; caption: string }
type Step = { title: string; text: string }

type Props = {
  id: string
  n: number
  total: number
  title: string
  // One string per paragraph; steps sit between the first paragraph and the rest
  body: string[]
  steps?: Step[]
  figures: Figure[]
}

// One reading column: label, heading, text and steps share a left edge and a measure;
// only the figures go full width
export default function Chapter({ id, n, total, title, body, steps, figures }: Props) {
  const [lead, ...rest] = body
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-line pt-10 md:pt-12">
      <div className="flex max-w-[680px] flex-col gap-5">
        <p className="text-sm text-muted">
          Part {n} of {total}
        </p>
        <h2 id={`${id}-title`} className="font-serif text-[30px] font-normal leading-[1.12] tracking-[-0.02em] md:text-[38px]">
          {title}
        </h2>
        <p className="text-[17px] leading-[1.65] text-ink/85">{lead}</p>

        {steps && steps.length > 0 && (
          <ol className="my-2 flex flex-col border-l border-line">
            {steps.map((s, i) => (
              <li key={s.title} className="relative grid grid-cols-1 gap-1 py-3 pl-6 sm:grid-cols-[88px_1fr] sm:gap-4">
                <span aria-hidden className="absolute -left-[5px] top-[19px] size-[9px] rounded-full border border-indigo bg-paper" />
                <span className="text-[15px] font-medium text-ink">
                  <span className="mr-1.5 text-muted">{i + 1}</span>
                  {s.title}
                </span>
                <span className="text-[15px] leading-[1.55] text-muted">{s.text.charAt(0).toUpperCase() + s.text.slice(1)}</span>
              </li>
            ))}
          </ol>
        )}

        {rest.map((p) => (
          <p key={p} className="text-[17px] leading-[1.65] text-ink/85">
            {p}
          </p>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-12">
        {figures.map((f) => (
          <figure key={f.caption} className="flex flex-col gap-1">
            {f.node}
            <figcaption className="max-w-[680px] text-sm leading-[1.5] text-muted">{f.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
