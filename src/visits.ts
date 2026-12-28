// Visit counts (GoatCounter): pages, where people came from, clicks on the CV, e-mail and LinkedIn, and opened questions.
// How far people read is in reading.ts.
// No cookies and nothing kept in the browser, so the page asks nobody for anything. Local copies are not counted
// (count.js skips localhost). To leave your own visits out, open jangarstecki.com/#toggle-goatcounter once per browser.
// A link with ?campaign=name, sent in an application, shows up under that name.
const SITE = 'jangarstecki'

type Hit = { path: string; title?: string; event?: boolean }
type Counter = { no_onload: boolean; endpoint: string; count?: (hit: Hit) => void }
declare global {
  interface Window { goatcounter?: Counter }
}

// Hits from before the script has arrived
let early: Hit[] = []

function send(hit: Hit) {
  const count = window.goatcounter?.count
  if (count) count(hit)
  else early.push(hit)
}

// /orion and /orion/ are one page
export function countPage(pathname: string) {
  // A moment later, when the page has set its own title
  window.setTimeout(() => send({ path: pathname.replace(/(.)\/+$/, '$1'), title: document.title }))
}

export const countEvent = (name: string) => send({ path: name, title: name, event: true })

function clicked(e: MouseEvent) {
  const el = e.target as Element | null
  // A question in the grey frame at the end, on its way open
  const question = el?.closest?.('.qa-list summary')
  if (question) {
    if (!question.closest('details')?.open) countEvent(`q&a: ${question.textContent?.trim()}`)
    return
  }
  const href = el?.closest?.('a')?.href
  if (!href) return
  const path = href.startsWith('mailto:') ? 'click-email' : href.endsWith('.pdf') ? 'click-cv' : href.includes('linkedin.com/') ? 'click-linkedin' : null
  if (path) countEvent(path)
}

export function start() {
  window.goatcounter = { no_onload: true, endpoint: `https://${SITE}.goatcounter.com/count` }
  const s = document.createElement('script')
  s.src = 'https://gc.zgo.at/count.js'
  s.async = true
  s.onload = () => {
    const hits = early
    early = []
    hits.forEach(send)
  }
  document.head.appendChild(s)
  document.addEventListener('click', clicked, true)
  document.addEventListener('auxclick', clicked, true)

  // Left over from the few hours when visits could be recorded (28 December 2026)
  try {
    localStorage.removeItem('visit-recording')
    for (const c of document.cookie.split('; ')) {
      const name = c.split('=')[0]
      if (name.startsWith('_cs_')) for (const d of ['', `; domain=.${window.location.hostname}`]) document.cookie = `${name}=; path=/; max-age=0${d}`
    }
  } catch {
    // Storage switched off, nothing left in it
  }
}
