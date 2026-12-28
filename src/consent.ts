import { useSyncExternalStore } from 'react'

// Visit recordings (Contentsquare, formerly Hotjar). Nothing of theirs is loaded, and no cookie set, until the visitor
// says yes in the bar at the bottom of the page (ConsentBar.tsx). The answer is kept in this browser only.
// Page changes need no call of our own: the tag's settings already follow the browser's history.
const TAG = 'https://t.contentsquare.net/uxa/7d8c52451dfee.js'
const LIVE = 'jangarstecki.com'
const KEY = 'visit-recording'

export type Answer = 'yes' | 'no' | null

const read = (): Answer => {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'yes' || v === 'no' ? v : null
  } catch {
    return null
  }
}

let answer = read()
// The bar, opened again from the page's foot
let asking = answer === null
const listeners = new Set<() => void>()
const tell = () => listeners.forEach((l) => l())
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => void listeners.delete(l)
}

export const useAsking = () => useSyncExternalStore(subscribe, () => asking)

export function askAgain() {
  asking = true
  tell()
}

// Only the live site is recorded, never a local copy
function load() {
  if (window.location.hostname !== LIVE || document.querySelector(`script[src="${TAG}"]`)) return
  const s = document.createElement('script')
  s.src = TAG
  s.async = true
  document.head.appendChild(s)
}

// Whatever the tag left behind in this browser (_cs_*), also on the parent domain
function clear() {
  for (const c of document.cookie.split('; ')) {
    const name = c.split('=')[0]
    if (!name.startsWith('_cs_')) continue
    for (const domain of ['', `; domain=${window.location.hostname}`, `; domain=.${window.location.hostname}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`
    }
  }
  try {
    for (const store of [localStorage, sessionStorage]) {
      Object.keys(store).filter((k) => k.startsWith('_cs_')).forEach((k) => store.removeItem(k))
    }
  } catch {
    // No storage, nothing left in it
  }
}

export function reply(next: 'yes' | 'no') {
  const before = answer
  answer = next
  asking = false
  try {
    localStorage.setItem(KEY, next)
  } catch {
    // Without storage the answer holds until the page is closed
  }
  tell()
  if (next === 'yes') load()
  // A running recording ends for good only with the page; start() then clears what it left
  else if (before === 'yes') window.location.reload()
}

export function start() {
  if (answer === 'yes') load()
  else clear()
}
