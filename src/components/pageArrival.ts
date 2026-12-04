// A page transition has to wait until the next page is really on screen: the router renders a navigation as a
// React transition, so it lands a moment after navigate() returns. SheetLink waits here; ScrollToTop calls
// arrived() once the new page is committed and scrolled to its top.
let pending: (() => void) | null = null

export function waitForArrival(timeout = 1000): Promise<void> {
  pending?.()
  return new Promise((resolve) => {
    const done = () => {
      if (pending === done) pending = null
      window.clearTimeout(t)
      resolve()
    }
    const t = window.setTimeout(done, timeout)
    pending = done
  })
}

export function arrived() {
  pending?.()
}
