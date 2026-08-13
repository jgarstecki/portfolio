import WorkCard from './WorkCard'
import { otherWorks } from '../data/works'
import { sectionPadding } from '../styles/section'
import { useReveal } from '../hooks/useReveal'
import { revealClass, revealDelay } from '../styles/reveal'

export default function OtherWorksSection({ excludeSlug }: { excludeSlug: string }) {
  const items = otherWorks(excludeSlug, 2)
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section ref={ref} className={`flex w-full flex-col items-start gap-8 pb-16 pt-14 ${sectionPadding}`}>
      <p
        className={`text-[28px] leading-[1.2] text-text-primary md:text-[34px] ${revealClass(visible)}`}
        style={revealDelay(0)}
      >
        Other works
      </p>
      <div className="grid w-full grid-cols-1 gap-16 md:grid-cols-2">
        {items.map((item, i) => (
          <WorkCard key={item.slug} item={item} compact revealIndex={i + 1} />
        ))}
      </div>
    </section>
  )
}
