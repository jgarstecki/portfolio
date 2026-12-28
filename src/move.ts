// The site has two addresses: jangarstecki.com and jgarstecki.github.io/portfolio, which went out in applications first.
// Some company networks block a domain in its first weeks, so until FROM the GitHub address simply opens. After that it
// sends visitors on to the domain, but only once their browser has really reached it; where it is blocked, they stay here.
const OLD = 'jgarstecki.github.io'
const HOME = 'https://jangarstecki.com/'
const FROM = Date.UTC(2027, 0, 29)

// True when the visitor is on the way to the domain
export async function moveHome(): Promise<boolean> {
  if (window.location.hostname !== OLD || Date.now() < FROM) return false
  try {
    // A filter's own "blocked" page would answer too, so the file's words are checked, not only that something came back
    const answer = await fetch(`${HOME}here.txt`, { cache: 'no-store', signal: AbortSignal.timeout(3000) })
    if (!answer.ok || (await answer.text()).trim() !== 'jangarstecki.com is open') return false
  } catch {
    return false
  }
  const { pathname, search, hash } = window.location
  window.location.replace(HOME + pathname.slice(import.meta.env.BASE_URL.length) + search + hash)
  return true
}
