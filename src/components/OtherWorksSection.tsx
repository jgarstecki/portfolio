import WorkCard from './WorkCard'
import { otherWorks } from '../data/works'
import { sectionPadding } from '../styles/section'
import { useReveal } from '../hooks/useReveal'
import { revealClass, revealDelay } from '../styles/reveal'

export default function OtherWorksSection({ excludeSlug }: { excludeSlug: string }) {
  const items = otherWorks(excludeSlug, 2)
  const { ref: headingRef, visible: headingVisible } = useReveal<HTMLParagraphElement>()
  const { ref: gridRef, visible: gridVisible } = useReveal<HTMLDivElement>()

  return (
    <section className={`flex w-full flex-col items-start gap-8 pb-16 pt-14 ${sectionPadding}`}>
      <p
        ref={headingRef}
        className={`text-[28px] leading-[1.2] text-text-primary md:text-[34px] ${revealClass(headingVisible)}`}
      >
        Other works
      </p>
      <div
        ref={gridRef}
        className={`grid w-full grid-cols-1 gap-16 md:grid-cols-2 ${revealClass(gridVisible)}`}
        style={revealDelay(1)}
      >
        {items.map((item) => (
          <WorkCard key={item.slug} item={item} compact />
        ))}
      </div>
    </section>
  )
}
