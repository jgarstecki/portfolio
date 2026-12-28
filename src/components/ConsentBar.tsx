import NavLabel from './NavLabel'
import { askAgain, reply, useAsking } from '../consent'

// The question about recording visits, at the bottom of the screen until it is answered. Yes and no weigh the same on purpose
export default function ConsentBar() {
  if (!useAsking()) return null
  return (
    <section aria-labelledby="consent-title" className="consent">
      <h2 id="consent-title" className="consent-title">May I record your visit?</h2>
      <p className="consent-text">
        It shows me how people move around this site, so I can make it better. It runs on Contentsquare and sets cookies for
        up to 13 months. You can change your mind under “Cookies” at the foot of the page.
      </p>
      <div className="consent-answers">
        <button type="button" className="nav-item" onClick={() => reply('no')}>
          <NavLabel>No, thanks</NavLabel>
        </button>
        <button type="button" className="nav-item" onClick={() => reply('yes')}>
          <NavLabel>Yes, go ahead</NavLabel>
        </button>
      </div>
    </section>
  )
}

// Brings the question back, from the foot of every page
export function CookiesLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={askAgain} className={className}>
      Cookies
    </button>
  )
}
