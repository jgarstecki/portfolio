// After `vite build`: give every case study a real page at its own URL.
// GitHub Pages serves only files, so /orion/ used to fall through to 404.html and redirect –
// a 404 status for crawlers, and the home page's link preview everywhere it was shared.
// This writes dist/<slug>/index.html (the same app shell) with the case's own title, description and preview image.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

// The address this build is for; the sources are written with the domain
const DOMAIN = 'https://jangarstecki.com/'
const SITE = (process.env.SITE_BASE ?? '/portfolio/') === '/' ? DOMAIN : 'https://jgarstecki.github.io/portfolio/'
for (const f of ['dist/index.html', 'dist/404.html']) writeFileSync(f, readFileSync(f, 'utf8').replaceAll(DOMAIN, SITE))
const CASES = [
  { slug: 'orion', title: 'Orion, a CRM and exam system – Jan Garstecki', alt: "Orion's student panel next to the spreadsheet it replaced" },
  { slug: 'drifthub', title: 'DriftHub, a drift-community marketplace – Jan Garstecki', alt: 'A featured car listing lifted out of the DriftHub marketplace grid' },
  { slug: 'change', title: 'Change, an English academy website – Jan Garstecki', alt: "The Change website's tiles of places nearby for a parent waiting during class" },
]

const shell = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const headline = (slug) => {
  const md = readFileSync(`content/${slug}.md`, 'utf8')
  const m = md.match(/^## Headline\s*\n+(.+)$/m)
  if (!m) throw new Error(`No "## Headline" in content/${slug}.md`)
  return m[1].trim()
}

function set(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`route-pages: ${pattern} not found in dist/index.html`)
  return html.replace(pattern, value)
}

for (const c of CASES) {
  const desc = esc(headline(c.slug))
  const url = `${SITE}${c.slug}/`
  const img = `${SITE}og-${c.slug}.jpg`
  let html = shell
  html = set(html, /<title>[^<]*<\/title>/, `<title>${esc(c.title)}</title>`)
  html = set(html, /(<meta\s+name="description"\s+content=")[^"]*"/, `$1${desc}"`)
  html = set(html, /(<meta property="og:type" content=")[^"]*"/, '$1article"')
  html = set(html, /(<meta property="og:title" content=")[^"]*"/, `$1${esc(c.title)}"`)
  html = set(html, /(<meta property="og:description" content=")[^"]*"/, `$1${desc}"`)
  html = set(html, /(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
  html = set(html, /(<meta property="og:image" content=")[^"]*"/, `$1${img}"`)
  html = set(html, /(<meta property="og:image:alt" content=")[^"]*"/, `$1${esc(c.alt)}"`)
  html = set(html, /(<meta name="twitter:image" content=")[^"]*"/, `$1${img}"`)
  mkdirSync(`dist/${c.slug}`, { recursive: true })
  writeFileSync(`dist/${c.slug}/index.html`, html)
  console.log(`route-pages: dist/${c.slug}/index.html`)
}
