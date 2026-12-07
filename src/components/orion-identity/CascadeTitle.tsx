import { Fragment, useEffect, useRef, useState, type ElementType } from 'react'

// A title that arrives letter by letter, like fingers running across piano keys:
// each letter rises a little, sharpens out of a soft blur and settles, slightly after the one before.
// The rhythm is not perfectly even – a small swing every few keys keeps it from feeling mechanical.
type Props = {
  text: string
  as?: ElementType
  className?: string
  id?: string
  // Extra wait before the first key, in ms
  delay?: number
  // When given, the parent decides when it plays (and it replays each time this turns true);
  // otherwise it plays once, on entering the upper half of the screen
  active?: boolean
  // Tie the letters to scrolling instead of a clock, so the reveal moves exactly as far as the page has:
  // 'sheet' – the stacked sheet around it sets --in (0 while it rises from the bottom, 1 docked);
  // 'self' – it measures its own way up the screen
  scrub?: 'sheet' | 'self'
  // The closing words of text to set in grey (must be the end of text)
  muted?: string
}

const STEP = 26 // ms between letters
const WORD_BREATH = 40 // a short lift of the hand between words

// Scrubbed: where in the scroll the first letter starts and the last one settles (0–1), and how much of
// that scroll one letter takes to settle – long enough that several letters are moving at once
const SCRUB_FROM = 0.1
const SCRUB_TO = 1
const SCRUB_KEY = 0.4

export default function CascadeTitle({ text, as: Tag = 'h2', className = '', id, delay = 0, active, scrub, muted }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [on, setOn] = useState(false)

  // Self-scrubbed: progress runs from the title entering low on the screen to it reaching the upper part
  useEffect(() => {
    if (scrub !== 'self') return
    const el = ref.current
    if (!el) return
    let raf = 0
    const draw = () => {
      raf = 0
      const vh = window.innerHeight
      const top = el.getBoundingClientRect().top
      const p = Math.min(1, Math.max(0, (vh * 0.95 - top) / (vh * 0.55)))
      el.style.setProperty('--in', p.toFixed(3))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    draw()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [scrub])

  useEffect(() => {
    if (active !== undefined || scrub) return
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true)
          io.disconnect()
        }
      },
      // Play once the title reaches the upper part of the screen, where the band holds it –
      // not while it is still rising behind the stage
      { threshold: 0.35, rootMargin: '0px 0px -50% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [active, scrub])

  const shown = active ?? on

  let i = 0
  const words = text.split(' ')
  const muteFrom = muted && text.endsWith(muted) ? words.length - muted.trim().split(' ').length : words.length
  // Scrubbed letters are spread over the scroll in the same rhythm, word breaths included
  const units = [...text.replace(/ /g, '')].length - 1 + (words.length - 1) * (WORD_BREATH / STEP)
  const start = (k: number, w: number) => {
    const u = k + w * (WORD_BREATH / STEP) + (k % 3 === 2 ? 0.3 : 0)
    return SCRUB_FROM + (units > 0 ? Math.min(1, u / units) : 0) * (SCRUB_TO - SCRUB_FROM - SCRUB_KEY)
  }

  return (
    <Tag ref={ref} id={id} aria-label={text} className={`cascade ${scrub ? 'cascade-scrub' : shown ? 'is-in' : ''} ${className}`}>
      {words.map((word, w) => (
        <Fragment key={w}>
          <span aria-hidden className={`inline-block whitespace-nowrap${w >= muteFrom ? ' text-[#8a8a8a]' : ''}`}>
            {[...word].map((ch, c) => {
              const d = delay + i * STEP + w * WORD_BREATH + (i % 3 === 2 ? 8 : 0)
              const s0 = start(i, w)
              i++
              return (
                <span
                  key={c}
                  className="cascade-key"
                  style={scrub ? { ['--s' as string]: s0.toFixed(3) } : { transitionDelay: `${d}ms` }}
                >
                  {ch}
                </span>
              )
            })}
          </span>
          {w < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}
