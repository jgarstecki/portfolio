import { useEffect, useRef, useState } from 'react'
import ContactLinks from './ContactLinks'
import CascadeTitle from './orion-identity/CascadeTitle'
import { display, type Ground } from './orion-identity/Scene'

const TITLE = 'Building something that has to hold up as it grows? Let’s talk.'
// How long the title takes to arrive letter by letter (CascadeTitle's rhythm: 26 ms a letter, 40 ms between
// words), plus the time the last letters, the lead and the links need to settle
const REVEAL_MS = [...TITLE.replace(/ /g, '')].length * 26 + (TITLE.split(' ').length - 1) * 40 + 900
const BAR = 50

// The invitation to get in touch: a big title in the top-left corner on a dark ground with a glow, a short lead
// and the ways to get in touch. It plays in once it arrives.
// With `stop` (the case studies, where it is a snap stop), on wider screens scrolling further down waits until it
// has fully arrived; elsewhere it simply plays in when it comes into view.
export default function Engagement({ ground, stop = false, className = '' }: { ground: Ground; stop?: boolean; className?: string }) {
  const sectionRef = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  // Arrival: on wide screens, when the section has docked under the bar; on phones (no snapping), when it is in view
  useEffect(() => {
    const sec = sectionRef.current
    if (!sec) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(true)
      return
    }
    if (!stop || !window.matchMedia('(min-width: 768px)').matches) {
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      }, { threshold: 0.4 })
      io.observe(sec)
      return () => io.disconnect()
    }

    let unlock: (() => void) | null = null
    const lock = () => {
      // Hold scrolling down (wheel, touch, keys) while the invitation arrives; scrolling up stays free
      const wheel = (e: WheelEvent) => {
        if (e.deltaY > 0) e.preventDefault()
      }
      const touch = (e: TouchEvent) => e.preventDefault()
      const keys = (e: KeyboardEvent) => {
        if ([' ', 'PageDown', 'ArrowDown', 'End'].includes(e.key)) e.preventDefault()
      }
      window.addEventListener('wheel', wheel, { passive: false })
      window.addEventListener('touchmove', touch, { passive: false })
      window.addEventListener('keydown', keys)
      const t = window.setTimeout(() => unlock?.(), REVEAL_MS)
      unlock = () => {
        window.clearTimeout(t)
        window.removeEventListener('wheel', wheel)
        window.removeEventListener('touchmove', touch)
        window.removeEventListener('keydown', keys)
        unlock = null
      }
    }
    let raf = 0
    const check = () => {
      raf = 0
      // Caught on the way in (its top past the middle of the screen, not yet past the bar), so a second flick
      // while the snap is still gliding it into place is held too
      const top = sec.getBoundingClientRect().top
      if (top > window.innerHeight * 0.6 || top < BAR - 6) return
      window.removeEventListener('scroll', onScroll)
      setShown(true)
      lock()
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
      unlock?.()
    }
  }, [stop])

  const rise = `transition-all duration-700 ease-out ${shown ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-title"
      className={`text-[#fbfafa] ${className}`}
      style={{ backgroundImage: ground.image.replace('at 50% 55%', 'at 30% 85%'), backgroundColor: ground.color, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="flex flex-col gap-8 p-5 md:p-8">
        <CascadeTitle as="h2" id="contact-title" text={TITLE} active={shown} className={`${display} !text-[#fbfafa]`} />
        <div className="flex max-w-[560px] flex-col gap-5">
          <p className={`text-lg leading-[1.35] md:text-xl ${rise}`} style={{ transitionDelay: shown ? '900ms' : '0ms' }}>
            I&rsquo;d be glad to help with your product.
          </p>
          <div className={rise} style={{ transitionDelay: shown ? '1300ms' : '0ms' }}>
            <ContactLinks light className="!items-start" />
          </div>
        </div>
      </div>
    </section>
  )
}
