import { Fragment, useEffect, useRef, useState, type CSSProperties, type ElementType } from 'react'

// A title and how it arrives. On a clock (the home page, About, the invitation to get in touch) it comes in as one
// piece: there at once, a little low, and quickly settling into place (.rv in index.css). Tied to scrolling (the case
// studies' chapters) it plays letter by letter instead, each one rising a little and fading in after the one before.
type Props = {
  text: string
  as?: ElementType
  className?: string
  id?: string
  // Extra wait before it sets off, in ms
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

const WORD_BREATH = 1.4 // a short lift of the hand between words, in letters

// Scrubbed: where in the scroll the first letter starts and the last one settles (0–1), and how much of
// that scroll one letter takes to settle – long enough that several letters are moving at once.
// The body under a sheet's title fades in over the same stretch (.oi-sheet-body in index.css)
const SCRUB_FROM = 0.4
const SCRUB_TO = 0.9
const SCRUB_KEY = 0.25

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
  const units = [...text.replace(/ /g, '')].length - 1 + (words.length - 1) * WORD_BREATH
  const start = (k: number, w: number) => {
    const u = k + w * WORD_BREATH + (k % 3 === 2 ? 0.3 : 0)
    return SCRUB_FROM + (units > 0 ? Math.min(1, u / units) : 0) * (SCRUB_TO - SCRUB_FROM - SCRUB_KEY)
  }

  if (!scrub) {
    return (
      <Tag ref={ref} id={id} className={className}>
        <span className="rv block" data-on={shown} style={{ '--rv-from': '48px', '--rv-at': `${delay}ms` } as CSSProperties}>
          {words.slice(0, muteFrom).join(' ')}
          {muteFrom < words.length && <span className="text-[#8a8a8a]"> {words.slice(muteFrom).join(' ')}</span>}
        </span>
      </Tag>
    )
  }

  return (
    <Tag ref={ref} id={id} aria-label={text} className={`cascade-scrub ${className}`}>
      {words.map((word, w) => (
        <Fragment key={w}>
          <span aria-hidden className={`inline-block whitespace-nowrap${w >= muteFrom ? ' text-[#8a8a8a]' : ''}`}>
            {[...word].map((ch, c) => {
              const s0 = start(i, w)
              i++
              return (
                <span
                  key={c}
                  className="cascade-key"
                  style={{ ['--s' as string]: s0.toFixed(3) }}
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
