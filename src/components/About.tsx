import NavLabel from './NavLabel'

// Where the grey frame's top edge arrives on the screen: a little below the menu
const TOP = 84

// Where the page has to be scrolled for the questions to stand right under the menu, counted from the page's end
const target = () => {
  const card = document.querySelector('.ct-card')
  const frame = document.getElementById('small-talk')
  if (!card || !frame) return null
  const fromEnd = card.getBoundingClientRect().bottom - frame.getBoundingClientRect().top
  const page = document.getElementById('contact')!.getBoundingClientRect().bottom + window.scrollY
  return Math.min(page - window.innerHeight, page - fromEnd - TOP)
}

// The very end of the page: the footer line with the email and the CV
const end = () => document.documentElement.scrollHeight - window.innerHeight

function travel(target: () => number | null, focus: string) {
  const top = target()
  if (top === null) return
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  window.scrollTo({ top, behavior })
  // The keyboard goes along with the view
  document.querySelector<HTMLElement>(focus)?.focus({ preventScroll: true })
  // Pictures loading on the way can make the page longer: set it right on arrival, unless the visitor has scrolled off
  window.addEventListener(
    'scrollend',
    () => {
      const now = target()
      if (now !== null && now !== top && Math.abs(window.scrollY - top) < 4) window.scrollTo({ top: now, behavior })
    },
    { once: true },
  )
}

// "About" in the menu: goes to the picture and the questions at the end of the same page (Qna.tsx)
export default function About() {
  return (
    <button type="button" onClick={() => travel(target, '#small-talk-title')} className="nav-item">
      <NavLabel>About</NavLabel>
    </button>
  )
}

// "Contact": simply all the way down
export function Contact() {
  return (
    <button type="button" onClick={() => travel(end, '#small-talk a[href^="mailto:"]')} className="nav-item">
      <NavLabel>Contact</NavLabel>
    </button>
  )
}
