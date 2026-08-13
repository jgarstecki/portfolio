import { sectionPadding } from '../styles/section'
import { useReveal } from '../hooks/useReveal'
import { revealClass, revealDelay } from '../styles/reveal'

export default function RetroSection({ body }: { body: string }) {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section ref={ref} className={`w-full py-16 ${sectionPadding}`}>
      <div className="flex w-full flex-col items-start gap-3">
        <p className={`text-sm uppercase text-black-200 ${revealClass(visible)}`} style={revealDelay(0)}>
          Retro
        </p>
        <p
          className={`max-w-[672px] text-2xl font-medium text-text-primary ${revealClass(visible)}`}
          style={revealDelay(1)}
        >
          Looking back
        </p>
        <p className={`w-full text-base text-text-secondary ${revealClass(visible)}`} style={revealDelay(2)}>
          {body}
        </p>
      </div>
    </section>
  )
}
