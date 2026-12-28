import { sectionPadding } from '../styles/section'

// A way back up that doesn't mean scrolling the whole story again. color: its text's and its focus ring's
export function BackToTop({ color = 'text-[#1a1a1a] focus-visible:outline-[#1a1a1a]' }: { color?: string }) {
  const top = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  return (
    <button
      type="button"
      onClick={top}
      className={`group flex shrink-0 items-center gap-2 whitespace-nowrap text-base font-medium leading-none focus-visible:outline-2 focus-visible:outline-offset-4 md:text-[20px] ${color}`}
    >
      Back to top
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  )
}

// Said on every page: how visits are counted (visits.ts)
export const counting = 'I count visits anonymously, without cookies.'

export const copyright = `© Jan Garstecki ${new Date().getFullYear()}`

// The last line of a page without the invitation to get in touch (Engagement.tsx, which has a line like it of its own)
export default function Footer({ tone = 'transparent' }: { tone?: 'transparent' | 'gray' }) {
  const bg = tone === 'gray' ? 'bg-gray-100' : ''
  const text = tone === 'gray' ? 'text-text-secondary' : 'text-gray-300'

  return (
    <footer className={`flex w-full items-center justify-between gap-4 py-6 ${bg} ${sectionPadding}`}>
      <p className={`flex flex-wrap gap-x-6 gap-y-1 text-sm ${text}`}>
        <span>{copyright}</span>
        <span>{counting}</span>
      </p>
      <BackToTop />
    </footer>
  )
}
