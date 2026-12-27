// Turns a case-study copy file (see content/orion.md for the format) into the data the page renders.
// Deliberately small: headings, paragraphs and "- " lists are all the format needs.

export type CaseCopy = {
  headline: string
  // "## Facts": the row under the title
  facts: { label: string; value: string }[]
  // "## Question" and "## Story": the large line and the text that lead into the first chapter
  question: string
  story: string[]
  // "## Status": the chip above the title, e.g. "Shipped"
  status: string[]
  chapters: {
    index: string
    title: string
    body: string[]
    // A screen can carry its own paragraphs: they replace the chapter body while that screen is shown
    screens: { id: string; caption: string; body: string[] }[]
    // "## Next" under a chapter: a short look ahead, shown under its text
    next: string[]
  }[]
  // "# Note": the small print, shown at the foot of the case study
  note: string[]
}

type Section = { heading: string; lines: string[]; subs: { heading: string; lines: string[] }[] }

function sections(src: string): Section[] {
  const text = src.replace(/<!--[\s\S]*?-->/g, '')
  const out: Section[] = []
  let cur: Section | null = null
  let sub: { heading: string; lines: string[] } | null = null
  for (const raw of text.split('\n')) {
    const line = raw.trimEnd()
    if (line.startsWith('# ')) {
      cur = { heading: line.slice(2).trim(), lines: [], subs: [] }
      sub = null
      out.push(cur)
    } else if (line.startsWith('## ') && cur) {
      sub = { heading: line.slice(3).trim(), lines: [] }
      cur.subs.push(sub)
    } else if (cur) {
      ;(sub ?? cur).lines.push(line)
    }
  }
  return out
}

// Blank lines separate paragraphs; lines within one paragraph are joined with a space
function paragraphs(lines: string[]): string[] {
  const out: string[] = []
  let buf: string[] = []
  const flush = () => {
    if (buf.length) out.push(buf.join(' '))
    buf = []
  }
  for (const l of lines) {
    if (l.trim() === '') flush()
    else buf.push(l.trim())
  }
  flush()
  return out
}

const items = (lines: string[]) => lines.filter((l) => l.trim().startsWith('- ')).map((l) => l.trim().slice(2).trim())

const screenId = (heading: string) => heading.split(':')[1].trim().toLowerCase()

const is = (heading: string, name: string) => heading.toLowerCase() === name.toLowerCase()

export function parseCase(src: string): CaseCopy {
  const all = sections(src)
  const copy: CaseCopy = { headline: '', facts: [], question: '', story: [], status: [], chapters: [], note: [] }

  for (const s of all) {
    const chapter = s.heading.match(/^(\d+)\s*[–-]\s*(.+)$/)

    if (is(s.heading, 'Opening')) {
      for (const sub of s.subs) {
        if (is(sub.heading, 'Headline')) copy.headline = paragraphs(sub.lines).join(' ')
        else if (is(sub.heading, 'Facts'))
          copy.facts = items(sub.lines).map((i) => {
            const [label, ...value] = i.split('|')
            return { label: label.trim(), value: value.join('|').trim() }
          })
        else if (is(sub.heading, 'Question')) copy.question = paragraphs(sub.lines).join(' ')
        else if (is(sub.heading, 'Story')) copy.story = paragraphs(sub.lines)
        else if (is(sub.heading, 'Status')) copy.status = items(sub.lines)
      }
    } else if (chapter) {
      copy.chapters.push({
        index: chapter[1].padStart(2, '0'),
        title: chapter[2].trim(),
        body: paragraphs(s.lines),
        next: paragraphs(s.subs.find((sub) => is(sub.heading, 'Next'))?.lines ?? []),
        screens: s.subs
          .filter((sub) => /^screen\s*:/i.test(sub.heading))
          .map((sub) => {
            // Screens carry no captions any more: text under a screen is that step's part of the chapter
            const body = paragraphs(sub.lines).filter((t) => !/^caption\s*:/i.test(t))
            return { id: screenId(sub.heading), caption: '', body }
          }),
      })
    } else if (is(s.heading, 'Note')) {
      copy.note = paragraphs(s.lines)
    }
  }
  return copy
}
