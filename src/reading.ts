import { countEvent } from './visits'

// How far people read, as anonymous totals next to the page counts (visits.ts). Kept in memory only, gone with the page.
// Once a second it looks at where the visitor is, and counts:
//   orion: part 1 of 4 … read all   a quarter of the case study counts after PART seconds in it, so a jump to the foot
//                                   of the page (Contact does that) is not taken for reading
//   orion: 1 min, site: 1 min       active time in one case study and on the whole site
//   q&a: seen                       QNA seconds with the questions on screen; opened questions are counted on click
//   q&a: Do you code? – 5 s         QNA seconds with that answer open and on screen (the first one is open from the start)
// Time stands still while the tab is hidden, or after IDLE seconds without a sign of life.
const PART = 5
const QNA = 5
const IDLE = 30
const TIMES: [number, string][] = [[30, '30 s'], [60, '1 min'], [180, '3 min'], [300, '5 min'], [600, '10 min']]

export function startReading() {
  const seconds: Record<string, number> = {}
  const sent = new Set<string>()
  let quiet = 0

  const add = (key: string) => (seconds[key] = (seconds[key] ?? 0) + 1)
  const once = (name: string) => {
    if (sent.has(name)) return
    sent.add(name)
    countEvent(name)
  }
  const time = (key: string) => {
    const s = add(key)
    const t = TIMES.find(([at]) => at === s)
    if (t) once(`${key}: ${t[1]}`)
  }

  const alive = () => void (quiet = 0)
  for (const type of ['scroll', 'pointermove', 'pointerdown', 'keydown', 'touchmove']) window.addEventListener(type, alive, { passive: true })

  window.setInterval(() => {
    if (document.hidden || ++quiet > IDLE) return
    time('site')
    const middle = window.innerHeight / 2

    const text = document.querySelector('.cr')?.getBoundingClientRect()
    const slug = window.location.pathname.slice(import.meta.env.BASE_URL.length).split('/')[0]
    if (text && text.top <= middle && text.bottom >= middle) {
      time(slug)
      const part = Math.min(4, Math.floor(((middle - text.top) / text.height) * 4) + 1)
      if (add(`${slug} ${part}`) === PART) once(`${slug}: part ${part} of 4`)
      if ([1, 2, 3, 4].every((p) => seconds[`${slug} ${p}`] >= PART)) once(`${slug}: read all`)
    }

    const questions = document.querySelector('.qa-list')?.getBoundingClientRect()
    if (questions && questions.top < middle && questions.bottom > middle && add('q&a') === QNA) once('q&a: seen')

    const open = document.querySelector('.qa-list details[open]')
    const answer = open?.querySelector('.qa-a')?.getBoundingClientRect()
    if (open && answer) {
      const at = (answer.top + answer.bottom) / 2
      const name = `q&a: ${open.querySelector('summary')?.textContent?.trim()} – ${QNA} s`
      if (at > 0 && at < window.innerHeight && add(name) === QNA) once(name)
    }
  }, 1000)
}
