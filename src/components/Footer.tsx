import { sectionPadding } from '../styles/section'

// The last line of every page: the copyright, and a way back up that doesn't mean scrolling the whole story again
export default function Footer({ tone = 'transparent' }: { tone?: 'transparent' | 'gray' }) {
  const bg = tone === 'gray' ? 'bg-gray-100' : ''
  const text = tone === 'gray' ? 'text-text-secondary' : 'text-gray-300'
  const top = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

  return (
    <footer className={`flex w-full items-center justify-between gap-4 py-6 ${bg} ${sectionPadding}`}>
      <p className={`text-sm ${text}`}>&copy; Jan Garstecki {new Date().getFullYear()}</p>
      <button
        type="button"
        onClick={top}
        className="group flex items-center gap-2 text-base font-medium leading-none text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a1a1a] md:text-[20px]"
      >
        Back to top
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </footer>
  )
}
