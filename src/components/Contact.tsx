import ContactLinks from './ContactLinks'
import { sectionPadding } from '../styles/section'
import { useReveal } from '../hooks/useReveal'
import { revealClass } from '../styles/reveal'

export default function Contact({ tone = 'light' }: { tone?: 'light' | 'gray' }) {
  const bg = tone === 'gray' ? 'bg-gray-200' : 'bg-gray-100'
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section ref={ref} className={`w-full ${bg} py-16 ${sectionPadding} ${revealClass(visible)}`}>
      <div className="mx-auto flex max-w-[1320px] flex-col items-center gap-[18px]">
        <h2 className="w-full text-center font-sans text-[40px] font-semibold leading-[1.2] tracking-[-0.02em] text-black-200 md:text-[56px]">
          Let&rsquo;s get in touch
        </h2>
        <ContactLinks visible={visible} />
      </div>
    </section>
  )
}
