import Stamp from './Stamp'
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { caps, useWide, type Ground } from '../orion-identity/Scene'
import Ruler, { type RulerHandle } from './Ruler'
import { DemoPlay } from '../orion-identity/demoPlay'
import type { CaseCopy } from '../../content/parseCase'
import type { WorkItem } from '../../data/works'

// A case study as a reel, after shortscut.com's projects: a first screen with a very large title and the
// facts rising under it, a question with the story in one column, then the text pinned on the left while the examples pass on the right. The example nearest the
// middle of the screen is the active one; the others wait behind a fine dot screen, grey, faint and a touch smaller.
// The pinned text changes with the active example. On phones everything stacks: title, example, text.
// holds: a screen that arrives once and then stays as it is, also while it waits again after its turn
export type Screens = Record<string, { node: ReactNode; ratio?: number; holds?: boolean }>

const BAR = 50
// The closing note's title and the line under it, the same in every case study
const NOTE_TITLE = 'A note for the future'
const NOTE_LINE = 'Some lessons outgrow the project, and some decisions are made by its constraints.'

// What stands on the left. A chapter with several screens keeps its title and changes only the text under it
type Group = {
  key: string
  index?: string
  title: string
  texts: string[][]
}
// What passes on the right: g and v point at the text that goes with it
type Tile = { key: string; g: number; v: number; ratio?: number; holds?: boolean; node: ReactNode }

// Where each example stands on the ruler: the intro is 0, so the first chapter is 1 and the note comes after the last. A
// chapter's further screens stand between its number and the next: the second of two halfway
function rowsOf(groups: Group[], tiles: Tile[]) {
  const nums = tiles.map((t) => parseInt(groups[t.g].index ?? '1', 10))
  return nums.map((n, i) => n + (i - nums.indexOf(n)) / nums.filter((m) => m === n).length)
}

function build(copy: CaseCopy, screens: Screens): { groups: Group[]; tiles: Tile[] } {
  const groups: Group[] = []
  const tiles: Tile[] = []
  const total = String(copy.chapters.length).padStart(2, '0')

  copy.chapters.forEach((c) => {
    const shots = c.screens.filter((s) => screens[s.id])
    const g = groups.length
    const own = shots.some((s) => s.body.length)
    groups.push({
      key: c.index,
      index: `${c.index}/${total}`,
      title: c.title,
      texts: own ? shots.map((s) => (s.body.length ? s.body : c.body)) : [c.body],
    })
    shots.forEach((s, v) => tiles.push({ key: s.id, g, v: own ? v : 0, ratio: screens[s.id].ratio, holds: screens[s.id].holds, node: screens[s.id].node }))
  })
  return { groups, tiles }
}

// The very large name: its letters come in from the right one after another and close up on each other
function BigTitle({ text }: { text: string }) {
  return (
    <div className="cr-title">
      <h1 aria-label={text}>
        {[...text].map((ch, i) => (
          <span key={i} aria-hidden style={{ '--k': i } as CSSProperties}>
            {ch}
          </span>
        ))}
      </h1>
    </div>
  )
}

function Opening({ copy, work }: { copy: CaseCopy; work: WorkItem }) {
  const name = work.context?.split(' · ')[0] ?? work.title
  return (
    <header className="cr-opening">
      {!!copy.status.length && (
        <div className="cr-status">
          {copy.status.map((s) => (
            <p key={s} className="status-chip">{s}</p>
          ))}
        </div>
      )}
      <BigTitle text={name} />
      <p className="cr-lead">{copy.headline}</p>
    </header>
  )
}

const Paras = ({ text }: { text: string[] }) => (
  <>
    {text.map((t) => (
      <p key={t}>{t}</p>
    ))}
  </>
)

// The facts under the title: who did what, how much of it, and what came of it
const Facts = ({ facts }: { facts: CaseCopy['facts'] }) => (
  <dl className="cr-facts">
    {facts.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        <dd>{f.value}</dd>
      </div>
    ))}
  </dl>
)

// A headline and a text in one column to read, its words darkening as it travels up the screen: the question with its
// story before the chapters, the note for the future after them
function Story({ id, title, line, text, stamp }: { id: string; title: string; line?: string; text: string[]; stamp?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const draw = () => {
      raf = 0
      const box = el.getBoundingClientRect()
      const vh = window.innerHeight
      // From its first line in the lower part of the screen to its last line a little under the middle
      el.style.setProperty('--read', Math.min(1, Math.max(0, (vh * 0.82 - box.top) / (box.height + vh * 0.2))).toFixed(4))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    draw()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  const total = text.reduce((n, p) => n + p.split(' ').length, 0)
  let at = 0
  return (
    <section className="cr-story" data-stamp={stamp} aria-labelledby={id}>
      {stamp && <Stamp />}
      <h2 id={id}>{title}</h2>
      {line && <p className="cr-story-line">{line}</p>}
      <div ref={ref}>
        {text.map((p) => (
          <p key={p}>
            {p.split(' ').map((w, i) => (
              <span key={i} style={{ '--w': (at++ / total).toFixed(3) } as CSSProperties}>{w} </span>
            ))}
          </p>
        ))}
      </div>
    </section>
  )
}

// The small print on the pictures and names: a line at the very foot of the case study, apart from its texts
const Note = ({ text }: { text: string[] }) => (text.length ? <div className="cr-note"><Paras text={text} /></div> : null)

export default function CaseReel({ copy, screens, work, ground, accent }: { copy: CaseCopy; screens: Screens; work: WorkItem; ground: Ground; accent: string }) {
  const wide = useWide()
  const { groups, tiles } = build(copy, screens)
  const rows = rowsOf(groups, tiles)
  const rowsRef = useRef(rows)
  rowsRef.current = rows
  const reelRef = useRef<HTMLDivElement>(null)
  const rulerRef = useRef<RulerHandle>(null)
  // -1: still above the examples, nothing is active yet
  const [now, setNow] = useState({ cur: -1, prev: -1 })
  // The closing note is in view, past the last example
  const [atNote, setAtNote] = useState(false)
  const [playing, setPlaying] = useState(-1)
  const [played, setPlayed] = useState<number[]>([])

  // Everything under the title waits below the screen and rises once the title has come in; there at once when arriving
  // mid-page
  const [rise, setRise] = useState<'below' | 'rise' | 'there'>('below')
  useEffect(() => {
    const id = requestAnimationFrame(() => setRise(window.scrollY > 50 ? 'there' : 'rise'))
    return () => cancelAnimationFrame(id)
  }, [])

  // A screen starts playing a moment after it becomes the active one, once its text is in place
  useEffect(() => {
    setPlaying(-1)
    const t = window.setTimeout(() => {
      setPlaying(now.cur)
      setPlayed((p) => (p.includes(now.cur) ? p : [...p, now.cur]))
    }, 350)
    return () => window.clearTimeout(t)
  }, [now.cur])

  useLayoutEffect(() => {
    const reel = reelRef.current
    if (!reel || !wide) return
    let raf = 0
    const draw = () => {
      raf = 0
      const vh = window.innerHeight
      // From the layout, not from where they are drawn: waiting tiles are scaled, and it may all still be rising
      const rise = reel.parentElement!
      const top = rise.parentElement!.getBoundingClientRect().top + rise.offsetTop + reel.offsetTop
      const mid = BAR + (vh - BAR) / 2 - top
      let best = 0
      let near = Infinity
      const mids: number[] = []
      reel.querySelectorAll<HTMLElement>('.cr-tile').forEach((el, i) => {
        mids.push(el.offsetTop + el.offsetHeight / 2)
        const d = Math.abs(mids[i] - mid)
        if (d < near) {
          near = d
          best = i
        }
      })
      // The ruler travels with the whole page: from the title past the question to the first chapter, from one chapter to
      // the next while the screens between them pass, and on to the note
      const row = rowsRef.current
      const centre = (el: HTMLElement) => el.offsetTop + el.offsetHeight / 2 - reel.offsetTop
      const [question, note] = rise.querySelectorAll<HTMLElement>(':scope > .cr-story')
      const stops = [
        { at: 0, y: mid - window.scrollY },
        { at: 0.5, y: centre(question) },
        ...mids.map((y, i) => ({ at: row[i], y })),
        ...(note ? [{ at: Math.floor(row[row.length - 1]) + 1, y: centre(note) }] : []),
      ]
      const next = stops.findIndex((s) => s.y > mid)
      const a = stops[next - 1]
      const b = stops[next]
      rulerRef.current?.to(next === 0 ? 0 : next < 0 ? stops[stops.length - 1].at : a.at + ((b.at - a.at) * (mid - a.y)) / (b.y - a.y))
      setAtNote(!!note && mid > (mids[mids.length - 1] + centre(note)) / 2)
      // The first example and its text come in together, once it is well into view
      if (top > vh * 0.7) best = -1
      setNow((n) => (n.cur === best ? n : { cur: best, prev: n.cur }))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    draw()
    const ro = new ResizeObserver(on)
    ro.observe(reel)
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [wide])

  const ahead = copy.chapters.flatMap((c) => c.next)
  const closing = !!ahead.length && <Story id="cr-ahead" title={NOTE_TITLE} line={NOTE_LINE} text={ahead} stamp />

  const vars = { '--accent': accent } as CSSProperties
  const face: CSSProperties = { backgroundImage: ground.image, backgroundColor: ground.color }
  const body = (t: Tile, on: boolean) => (
    <div className="cr-fit oi-hide-steps" style={{ '--ratio': t.ratio ?? 1.6 } as CSSProperties}>
      <DemoPlay.Provider value={on}>{t.node}</DemoPlay.Provider>
    </div>
  )

  if (!wide) {
    return (
      <div className="relative cr cr-stack" style={vars}>
        <Opening copy={copy} work={work} />
        <Facts facts={copy.facts} />
        <Story id="cr-question" title={copy.question} text={copy.story} />
        {groups.map((g, gi) => {
          const own = tiles.filter((t) => t.g === gi)
          return (
            <section key={g.key} aria-labelledby={`cr-${g.key}`}>
              <div className="cr-head">
                {g.index && <p className={caps}>{g.index}</p>}
                <h2 id={`cr-${g.key}`} className="cr-h">{g.title}</h2>
              </div>
              {own.map((t, ti) => (
                <div key={t.key}>
                  <div className="cr-tile" data-on="true" style={face}>{body(t, true)}</div>
                  {(ti === own.length - 1 || g.texts.length > 1) && !!g.texts[t.v]?.length && (
                    <div className="cr-text"><Paras text={g.texts[t.v]} /></div>
                  )}
                </div>
              ))}
              {!own.length && <div className="cr-text"><Paras text={g.texts[0]} /></div>}
            </section>
          )
        })}
        {closing}
        <Note text={copy.note} />
      </div>
    )
  }

  const cur = tiles[now.cur]
  const prev = tiles[now.prev]
  // on: the text in view; out: the one just leaving; idle: any other, out of sight
  const groupState = (g: number) => (cur?.g === g ? 'on' : prev?.g === g ? 'out' : 'idle')
  const textState = (g: number, v: number) => (cur?.g === g && cur.v === v ? 'on' : prev?.g === g && prev.v === v ? 'out' : 'idle')

  // The ruler's directories: the intro, the chapters and the note
  const marks = [
    { label: 'Intro', title: copy.question },
    ...copy.chapters.map((c) => ({ label: c.index, title: c.title })),
    ...(closing ? [{ label: 'Note', title: NOTE_TITLE }] : []),
  ]
  const last = marks.length - 1

  // To the top, to the note, or to a chapter's first example, in the middle of the screen
  const goTo = (i: number) => {
    const reel = reelRef.current
    if (!reel) return
    const el =
      i === 0 ? null : closing && i === last ? reel.parentElement!.querySelector<HTMLElement>(':scope > .cr-reel ~ .cr-story') : reel.querySelectorAll<HTMLElement>('.cr-tile')[rows.indexOf(i)]
    if (i > 0 && !el) return
    // From the layout: a waiting tile is drawn smaller than it is
    const from = el && (el.classList.contains('cr-tile') ? reel.getBoundingClientRect().top + el.offsetTop : el.getBoundingClientRect().top)
    const top = el ? from! + window.scrollY + el.offsetHeight / 2 - BAR - (window.innerHeight - BAR) / 2 : 0
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return (
    <div className="relative oi-story cr" style={vars}>
      <Opening copy={copy} work={work} />
      <div className="cr-rise" data-on={rise}>
        <Facts facts={copy.facts} />
        <Story id="cr-question" title={copy.question} text={copy.story} />
        <div ref={reelRef} className="cr-reel">
          <div className="cr-side">
            <div className="cr-pin">
              {groups.map((g, gi) => (
                <section key={g.key} aria-labelledby={`cr-${g.key}`} className="cr-group" data-state={groupState(gi)}>
                  <h2 id={`cr-${g.key}`} className="cr-in cr-h" style={{ '--from': '48px' } as CSSProperties}>
                    {g.title}
                  </h2>
                  <div className="cr-texts">
                    {g.texts.map((t, v) => (
                      <div key={v} className="cr-in cr-text" data-state={textState(gi, v)} style={{ '--from': '32px', '--at': '60ms' } as CSSProperties}>
                        <Paras text={t} />
                      </div>
                    ))}
                  </div>
              </section>
            ))}
            </div>
          </div>
          <div className="cr-tiles">
            {tiles.map((t, i) => (
              <div key={t.key} className="cr-tile" data-on={i === now.cur} style={face}>
                {body(t, playing === i || (!!t.holds && played.includes(i)))}
                <div aria-hidden className="cr-dots" />
              </div>
            ))}
          </div>
        </div>
        {closing}
      </div>
      <Note text={copy.note} />
      <div className="cr-rail">
        <div>
          <Ruler
            ref={rulerRef}
            marks={marks}
            active={atNote ? last : now.cur < 0 ? 0 : Math.floor(rows[now.cur])}
            stops={[0.5, ...rows]}
            arrive={rise}
            onPick={goTo}
          />
        </div>
      </div>
    </div>
  )
}
