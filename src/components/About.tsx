import NavLabel from './NavLabel'

// Where the grey frame's top edge arrives on the screen: a little below the menu
const TOP = 84

// Where the page has to be scrolled for the questions to stand right under the menu. Counted from the page's end, as the
// black card they lie in (Engagement.tsx) is held in place by the scroll until then and gives no true position before
const target = () => {
  const card = document.querySelector('.ct-card')
  const frame = document.getElementById('small-talk')
  if (!card || !frame) return null
  const fromEnd = card.getBoundingClientRect().bottom - frame.getBoundingClientRect().top
  // Not scrollHeight: the card, not yet moved into place, makes that a little too long
  const page = document.getElementById('contact')!.getBoundingClientRect().bottom + window.scrollY
  return Math.min(page - window.innerHeight, page - fromEnd - TOP)
}

// "About" in the menu: goes to the picture and the questions at the end of the same page (Qna.tsx)
export default function About() {
  const go = () => {
    const top = target()
    if (top === null) return
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    window.scrollTo({ top, behavior })
    // The keyboard goes along with the view
    document.getElementById('small-talk-title')?.focus({ preventScroll: true })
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
  return (
    <button type="button" onClick={go} className="nav-item">
      <NavLabel>About</NavLabel>
    </button>
  )
}
