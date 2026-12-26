import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import ContactLinks from './ContactLinks'
import CascadeTitle from './orion-identity/CascadeTitle'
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
      <span key={i} className="underline decoration-[#6a6a6a] decoration-1 underline-offset-4">
        {part}
      </span>
    ) : (
      part
    ),
  )

// An item's place in the line of arriving texts
const at = (i: number, from = 20) => ({ '--i': i, '--rv-from': `${from}px` }) as CSSProperties

// "About" in the top bar. The page slides left and uncovers the panel, a black layer that seems to lie behind it;
// the texts then arrive one after another (index.css, "About panel"). The bar stays put; About turns into × to close.
// Esc or a click on the page closes it too.
export default function About() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  // Before paint, so the page starts moving in the same frame as the panel
  useLayoutEffect(() => {
    const root = document.documentElement.classList
    root.toggle('about-open', open)
    if (open) {
      root.add('about-live')
      return
    }
    // Closing: the page stays shiftable until the panel has finished its way back
    let current = true
    Promise.allSettled((panel.current?.getAnimations() ?? []).map((a) => a.finished)).then(() => {
      if (current) root.remove('about-live')
    })
    return () => {
      current = false
    }
  }, [open])
  useEffect(() => () => document.documentElement.classList.remove('about-open', 'about-live'), [])

  useEffect(() => {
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
    return () => document.removeEventListener('keydown', onKey)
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
            className="about-panel flex flex-col gap-8 p-5 pb-8 outline-none md:gap-8 md:p-8 md:pb-8"
          >
            <div className="flex items-center gap-4 md:gap-5">
              <img src={photo} alt="Jan Garstecki" width={96} height={96} className="about-item size-16 object-contain md:size-20" />
              <div className="flex flex-col gap-1">
                <CascadeTitle
                  id="about-title"
                  text="Jan Garstecki"
                  active={open}
                  delay={300}
                  className="text-[28px] font-medium leading-[1.05] tracking-[-0.02em] md:text-[36px]"
                />
                <p className="about-item text-base leading-[1.3] text-[#8a8a8a] md:text-lg" style={at(2)}>UX/UI designer</p>
              </div>
            </div>
            <div className="flex flex-col gap-5 text-base leading-[1.45]">
              {bio.map(({ name, paragraphs }, n) => (
                <section key={name}>
                  <h3 className="about-item mb-1 font-medium" style={at(3 + n * 2)}>{name}</h3>
                  {paragraphs.map((p) => (
                    <p key={p} className="about-item mt-2 text-[#c9c7c7] first-of-type:mt-0" style={at(4 + n * 2, 32)}>
                      {withUnderlines(p)}
                    </p>
                  ))}
                </section>
              ))}
            </div>
            <div className="about-item" style={at(3 + bio.length * 2)}>
              <ContactLinks cv light className="!flex-row !flex-wrap !items-start !gap-x-6 !gap-y-3" />
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
