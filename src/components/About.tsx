import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import ContactLinks from './ContactLinks'
import source from '../../content/about.md?raw'
import photo from '../assets/images/profile.png'

const link = 'text-base font-medium leading-[0.96] text-[#1a1a1a] underline-offset-4 hover:underline md:text-[20px]'

// The bio lives in content/about.md: a "## " heading names each part, blank lines split its paragraphs
const bio = source
  .replace(/<!--[\s\S]*?-->/g, '')
  .split(/^## /m)
  .slice(1)
  .map((part) => {
    const [name, ...rest] = part.split('\n')
    return { name: name.trim(), paragraphs: rest.join('\n').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) }
  })

// Words in [square brackets] are the ones to underline, each meant to open an image on hover.
// Off until the images are ready: the words then read as plain text.
const UNDERLINES = false
const withUnderlines = (text: string) =>
  text.split(/\[([^\]]+)\]/).map((part, i) =>
    UNDERLINES && i % 2 ? (
      <span key={i} className="underline decoration-[#c4c4c4] decoration-1 underline-offset-4">
        {part}
      </span>
    ) : (
      part
    ),
  )

// "About" in the top bar of the home page. The panel opens out of the top-right corner, under the bar,
// and the page below it blurs. The bar stays put; About turns into × to close it. Esc or a click on the page closes it too.
export default function About() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('about-open', open)
    if (!open) return
    panel.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
        return
      }
      if (e.key !== 'Tab' || !panel.current || !toggle.current) return
      // Keep Tab between the × and the panel's links
      const stops = [toggle.current, ...panel.current.querySelectorAll<HTMLElement>('a[href], button')]
      const i = stops.indexOf(document.activeElement as HTMLElement)
      const next = e.shiftKey ? (i <= 0 ? stops.length - 1 : i - 1) : i === stops.length - 1 || i === -1 ? 0 : i + 1
      e.preventDefault()
      stops[next].focus()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('about-open')
    }
  }, [open])

  return (
    <>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="about-panel"
        aria-label={open ? 'Close About' : undefined}
        className={`${link} justify-self-end`}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <span className="inline-block w-[1em] text-center text-[1.3em] leading-[0.7]">×</span> : 'About'}
      </button>
      {createPortal(
        <div className="about" data-open={open || undefined} inert={!open}>
          <div className="about-veil" aria-hidden onClick={() => setOpen(false)} />
          <div
            ref={panel}
            id="about-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-title"
            tabIndex={-1}
            className="about-panel flex flex-col gap-8 bg-[#fbfafa] p-5 pb-8 text-[#1a1a1a] outline-none md:gap-8 md:p-8 md:pb-8"
          >
            <div className="about-item flex items-center gap-4 md:gap-5">
              <img src={photo} alt="Jan Garstecki" width={96} height={96} className="size-16 object-contain md:size-20" />
              <div className="flex flex-col gap-1">
                <h2 id="about-title" className="text-[28px] font-medium leading-[1.05] tracking-[-0.02em] md:text-[36px]">
                  Jan Garstecki
                </h2>
                <p className="text-base leading-[1.3] text-[#8a8a8a] md:text-lg">UX/UI designer</p>
              </div>
            </div>
            <div className="about-item flex flex-col gap-5 text-base leading-[1.45]">
              {bio.map(({ name, paragraphs }) => (
                <section key={name}>
                  <h3 className="mb-1 font-medium">{name}</h3>
                  {paragraphs.map((p) => (
                    <p key={p} className="mt-2 first-of-type:mt-0">
                      {withUnderlines(p)}
                    </p>
                  ))}
                </section>
              ))}
            </div>
            <ContactLinks cv className="about-item !flex-row !flex-wrap !items-start !gap-x-6 !gap-y-3" />
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
