import { sectionPadding } from '../styles/section'
import { useReveal } from '../hooks/useReveal'
import { revealClass, revealDelay } from '../styles/reveal'

type Props = {
  context: string
  problem: string
  // Lets the hero text (which uses indices 0-2) finish its own cascade
  // before this one starts, in case both sit in view together on load.
  revealOffset?: number
}

export default function ContextProblem({ context, problem, revealOffset = 0 }: Props) {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section ref={ref} className={`w-full py-16 ${sectionPadding}`}>
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
        <div
          className={`flex flex-col items-start gap-4 rounded-corner bg-gray-100 p-6 ${revealClass(visible)}`}
          style={revealDelay(revealOffset)}
        >
          <p className="text-2xl font-medium text-text-primary">Context</p>
          <p className="text-base text-text-secondary">{context}</p>
        </div>
        <div
          className={`flex flex-col items-start gap-4 rounded-corner bg-gray-100 p-6 ${revealClass(visible)}`}
          style={revealDelay(revealOffset + 1)}
        >
          <p className="text-2xl font-medium text-text-primary">Problem</p>
          <p className="text-base text-text-secondary">{problem}</p>
        </div>
      </div>
    </section>
  )
}
