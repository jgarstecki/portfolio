import { useEffect, useRef, useState } from 'react'
import NavLabel from './NavLabel'
import { countEvent } from '../visits'
import { sectionPadding } from '../styles/section'

const EMAIL = 'jasiek.garstecki@gmail.com'

const Icon = ({ d }: { d: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="shrink-0">
    <path d={d} />
  </svg>
)

// The footer's buttons share the menu's and the contact buttons' face (NavLabel.tsx), a size smaller (.ft-button in index.css)

// A way back up that doesn't mean scrolling the whole story again
export function BackToTop({ className = '' }: { className?: string }) {
  const top = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  return (
    <button type="button" onClick={top} className={`ft-button ft-button-line ${className}`}>
      <NavLabel>
        Back to top
        <Icon d="M12 19V5M5 12l7-7 7 7" />
      </NavLabel>
    </button>
  )
}

// The address in plain sight, copied on a click: "Send me an email" further up opens a mail program already, and not
// everyone writes from one
export function CopyEmail({ className = '' }: { className?: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = async () => {
    countEvent('copy-email')
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      window.location.href = `mailto:${EMAIL}`
      return
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2000)
  }
  return (
    <>
      <button type="button" onClick={copy} aria-label={`Copy email address ${EMAIL}`} className={`ft-button ${className}`}>
        <NavLabel>
          {/* Both texts in one place, so the button keeps its width */}
          <span className="grid *:col-start-1 *:row-start-1">
            <span className={copied ? 'invisible' : ''}>{EMAIL}</span>
            <span className={copied ? '' : 'invisible'}>Email copied</span>
          </span>
          <Icon d={copied ? 'M4 12.5l5.5 5.5L20 7' : 'M9 9h11v11H9zM15 9V4H4v11h5'} />
        </NavLabel>
      </button>
      <span role="status" className="sr-only">{copied ? 'Email copied' : ''}</span>
    </>
  )
}

export function DownloadCv({ className = '' }: { className?: string }) {
  return (
    <a href={`${import.meta.env.BASE_URL}Jan-Garstecki-CV.pdf`} download className={`ft-button ${className}`}>
      <NavLabel>
        Download CV
        <Icon d="M12 4v11M6.5 10l5.5 5.5 5.5-5.5M5 20h14" />
      </NavLabel>
    </a>
  )
}

// Said on every page, a step quieter than the line above it: what is counted, and with what (visits.ts, reading.ts)
export function Counting({ className = '' }: { className?: string }) {
  return (
    <p className={`text-[13px] leading-normal text-pretty ${className}`}>
      I count visits, reading time and clicks anonymously, without cookies, using{' '}
      <a href="https://www.goatcounter.com" target="_blank" rel="noreferrer" className="underline decoration-current/40 underline-offset-3 transition-colors duration-200 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">
        GoatCounter
      </a>
      .
    </p>
  )
}

export const copyright = `© Jan Garstecki ${new Date().getFullYear()}`

// The last line of a page without the invitation to get in touch (Engagement.tsx, which has a line like it of its own)
export default function Footer({ tone = 'transparent' }: { tone?: 'transparent' | 'gray' }) {
  const bg = tone === 'gray' ? 'bg-gray-100' : ''
  const text = tone === 'gray' ? 'text-text-secondary' : 'text-gray-300'

  return (
    <footer className={`w-full py-6 ${bg} ${sectionPadding}`}>
      <div className="flex items-center justify-between gap-4">
        <p className={`text-sm ${text}`}>{copyright}</p>
        <BackToTop />
      </div>
      <Counting className={`mt-3 ${text}`} />
    </footer>
  )
}
