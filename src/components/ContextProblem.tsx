import { sectionPadding } from '../styles/section'

type Props = {
  context: string
  problem: string
  // Optional summary cards, so a reviewer gets role and outcome before any process
  did?: string
  outcome?: string
}

export default function ContextProblem({ context, problem, did, outcome }: Props) {
  const cards = [
    { label: 'Context', text: context },
    { label: 'Problem', text: problem },
    { label: 'What I did', text: did },
    { label: 'Outcome', text: outcome },
  ].filter((card): card is { label: string; text: string } => Boolean(card.text))

  return (
    <section className={`w-full py-16 ${sectionPadding}`}>
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
        {cards.map((card) => (
          <div key={card.label} className="flex flex-col items-start gap-4 rounded-corner bg-gray-100 p-6">
            <p className="text-2xl font-medium text-text-primary">{card.label}</p>
            <p className="text-base text-text-secondary">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
