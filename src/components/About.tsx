import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import ContactLinks from './ContactLinks'
import photo from '../assets/images/profile.png'

const link = 'text-base font-medium leading-[0.96] text-[#1a1a1a] underline-offset-4 hover:underline md:text-[20px]'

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
            className="about-panel flex flex-col gap-8 bg-[#fbfafa] p-5 pb-8 text-[#1a1a1a] outline-none md:gap-10 md:p-8 md:pb-10"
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
            <div className="about-item flex flex-col gap-[0.9em] text-base leading-[1.45] md:text-lg">
              <p>
                I came to UX the long way round. Graphic design came first, then cinematography and photography at INTHESKY. Along the way I picked
                up 3D on my own time just to see how it&rsquo;s done, and lately I&rsquo;ve been drawn towards woodworking.
              </p>
              <p>
                It looks scattered, but it&rsquo;s one habit. In every craft I end up looking for the line through the system: where a photo leads
                the eye, what holds a model together, which joint carries the weight. In product design that line is the path a person takes
                through the product, and getting it right is the whole job. That&rsquo;s why UX/UI is where the rest led me.
              </p>
              <p>
                Since 2022 I&rsquo;ve designed a website for a leading hospital equipment manufacturer, pro bono parts of a patient-support
                platform, a marketplace for the drift community, and a student CRM and exam system for a network of schools. An MA in information
                architecture gave me words for what I was already doing.
              </p>
              <p>
                Away from the screen I boulder, get to the mountains when I can and usually have seventies music on. I follow F1 and WEC, made it
                to Le Mans once, and have a soft spot for old cars.
              </p>
            </div>
            <ContactLinks className="about-item !items-start" />
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
