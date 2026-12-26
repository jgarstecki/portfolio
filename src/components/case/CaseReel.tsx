import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { caps, useWide, type Ground } from '../orion-identity/Scene'
import { DemoPlay } from '../orion-identity/demoPlay'
import type { CaseCopy } from '../../content/parseCase'
import type { WorkItem } from '../../data/works'

// A case study as a reel, after shortscut.com's projects: a first screen with a very large title and the first picture
// rising under it, then the text pinned on the left while the examples pass on the right. The example nearest the
// middle of the screen is the active one; the others wait behind a fine dot screen, grey, faint and a touch smaller.
// The pinned text changes with the active example. On phones everything stacks: title, example, text.
// holds: a screen that arrives once and then stays as it is, also while it waits again after its turn
export type Screens = Record<string, { node: ReactNode; ratio?: number; holds?: boolean }>

const BAR = 50

// What stands on the left. A chapter with several screens keeps its title and changes only the text under it
type Group = {
  key: string
  index?: string
  title: string
  texts: string[][]
  stats?: CaseCopy['stats']
  note?: string[]
}
// What passes on the right: g and v point at the text that goes with it
type Tile = { key: string; g: number; v: number; kind: 'cover' | 'screen' | 'words'; ratio?: number; holds?: boolean; node: ReactNode }

function build(copy: CaseCopy, screens: Screens, work: WorkItem): { groups: Group[]; tiles: Tile[] } {
  const groups: Group[] = []
  const tiles: Tile[] = []
  const total = String(copy.chapters.length).padStart(2, '0')

  // The intro, for now: the picture from the home page with the context, then my part with what made it hard
  const [context, ...rest] = copy.blocks
  if (context) {
    groups.push({ key: 'context', title: context.label, texts: [context.text], stats: copy.stats })
    tiles.push({ key: 'cover', g: groups.length - 1, v: 0, kind: 'cover', node: <img src={work.image} alt={work.alt ?? ''} /> })
  }
  rest.forEach((b, i) => {
    groups.push({ key: b.label, title: b.label, texts: [b.text] })
    if (i === 0 && copy.part.length)
      tiles.push({
        key: 'part',
        g: groups.length - 1,
        v: 0,
        kind: 'words',
        node: (
          <>
            <h3 className="cr-words-label">My part</h3>
            <ul className="cr-words-list">
              {copy.part.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </>
        ),
      })
  })

  copy.chapters.forEach((c, ci) => {
    const shots = c.screens.filter((s) => screens[s.id])
    const last = ci === copy.chapters.length - 1
    const g = groups.length
    const own = shots.some((s) => s.body.length)
    groups.push({
      key: c.index,
      index: `${c.index}/${total}`,
      title: c.title,
      texts: own ? shots.map((s) => (s.body.length ? s.body : c.body)) : [c.body],
      note: last && !c.next.length ? copy.note : undefined,
    })
    shots.forEach((s, v) => tiles.push({ key: s.id, g, v: own ? v : 0, kind: 'screen', ratio: screens[s.id].ratio, holds: screens[s.id].holds, node: screens[s.id].node }))
    // The look back closes the reel on a tile of its own
    if (c.next.length) {
      groups.push({ key: `${c.index}-next`, title: 'Looking back', texts: [copy.note] })
      tiles.push({
        key: `${c.index}-next`,
        g: g + 1,
        v: 0,
        kind: 'words',
        node: (
          <div className="cr-words-text">
            {c.next.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        ),
      })
    }
  })
  return { groups, tiles }
}

// The very large name: its letters come in from the right one after another and close up on each other
function BigTitle({ text, count }: { text: string; count: number }) {
  return (
    <div className="cr-title">
      <h1 aria-label={text}>
        {[...text].map((ch, i) => (
          <span key={i} aria-hidden style={{ '--k': i } as CSSProperties}>
            {ch}
          </span>
        ))}
      </h1>
      <p className="cr-count" aria-label={`${count} chapters`}>
        ({String(count).padStart(2, '0')})
      </p>
    </div>
  )
}

function Opening({ copy, work }: { copy: CaseCopy; work: WorkItem }) {
  const name = work.context?.split(' · ')[0] ?? work.title
  return (
    <header className="cr-opening">
      <p className="cr-pill">
        <span>Case study</span>
        {copy.status.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </p>
      <BigTitle text={name} count={copy.chapters.length} />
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

const Stats = ({ stats }: { stats: CaseCopy['stats'] }) => (
  <dl className="cr-stats">
    {stats.map((s, i) => (
      <div key={s.label} className="cr-in" style={{ '--from': '20px', '--at': `${120 + i * 50}ms` } as CSSProperties}>
        <dt>{s.label}</dt>
        <dd>{s.value}</dd>
      </div>
    ))}
  </dl>
)

export default function CaseReel({ copy, screens, work, ground, accent }: { copy: CaseCopy; screens: Screens; work: WorkItem; ground: Ground; accent: string }) {
  const wide = useWide()
  const { groups, tiles } = build(copy, screens, work)
  const reelRef = useRef<HTMLDivElement>(null)
  const [now, setNow] = useState({ cur: 0, prev: -1 })
  const [playing, setPlaying] = useState(-1)
  const [played, setPlayed] = useState<number[]>([])
  // The first picture waits under the screen and rises once the title has come in; there at once when arriving mid-page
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
      const box = reel.getBoundingClientRect()
      // The pinned text fades in as the first picture comes up beside it, clear of the big title's texts
      reel.style.setProperty('--text', Math.min(1, Math.max(0, (vh * 0.62 - box.top) / (vh * 0.2))).toFixed(3))
      // From the layout, not from where they are drawn: waiting tiles are scaled, and the list may still be rising
      const mid = BAR + (vh - BAR) / 2 - box.top
      let best = 0
      let near = Infinity
      reel.querySelectorAll<HTMLElement>('.cr-tile').forEach((el, i) => {
        const d = Math.abs(el.offsetTop + el.offsetHeight / 2 - mid)
        if (d < near) {
          near = d
          best = i
        }
      })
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

  const vars = { '--accent': accent } as CSSProperties
  const face: CSSProperties = { backgroundImage: ground.image, backgroundColor: ground.color }
  const body = (t: Tile, on: boolean) =>
    t.kind === 'screen' ? (
      <div className="cr-fit oi-hide-steps" style={{ '--ratio': t.ratio ?? 1.6 } as CSSProperties}>
        <DemoPlay.Provider value={on}>{t.node}</DemoPlay.Provider>
      </div>
    ) : (
      t.node
    )

  if (!wide) {
    return (
      <div className="cr cr-stack" style={vars}>
        <Opening copy={copy} work={work} />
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
                  <div className="cr-tile" data-kind={t.kind} data-on="true" style={face}>{body(t, true)}</div>
                  {(ti === own.length - 1 || g.texts.length > 1) && !!g.texts[t.v]?.length && (
                    <div className="cr-text"><Paras text={g.texts[t.v]} /></div>
                  )}
                </div>
              ))}
              {!own.length && <div className="cr-text"><Paras text={g.texts[0]} /></div>}
              {!!g.stats?.length && <Stats stats={g.stats} />}
              {!!g.note?.length && <div className="cr-note"><Paras text={g.note} /></div>}
            </section>
          )
        })}
      </div>
    )
  }

  const cur = tiles[now.cur]
  const prev = tiles[now.prev]
  // on: the text in view; out: the one just leaving; idle: any other, out of sight
  const groupState = (g: number) => (cur?.g === g ? 'on' : prev?.g === g ? 'out' : 'idle')
  const textState = (g: number, v: number) => (cur?.g === g && cur.v === v ? 'on' : prev?.g === g && prev.v === v ? 'out' : 'idle')

  return (
    <div className="oi-story cr" style={vars}>
      <Opening copy={copy} work={work} />
      <div ref={reelRef} className="cr-reel">
        <div className="cr-side">
          <div className="cr-pin">
            {groups.map((g, gi) => (
              <section key={g.key} aria-labelledby={`cr-${g.key}`} className="cr-group" data-state={groupState(gi)}>
                {g.index && <p className={`cr-in ${caps}`} style={{ '--from': '48px' } as CSSProperties}>{g.index}</p>}
                <h2 id={`cr-${g.key}`} className="cr-in cr-h" style={{ '--from': '48px', '--at': g.index ? '40ms' : '0ms' } as CSSProperties}>
                  {g.title}
                </h2>
                <div className="cr-texts">
                  {g.texts.map((t, v) => (
                    <div key={v} className="cr-in cr-text" data-state={textState(gi, v)} style={{ '--from': '32px', '--at': '60ms' } as CSSProperties}>
                      <Paras text={t} />
                    </div>
                  ))}
                </div>
                {!!g.note?.length && (
                  <div className="cr-in cr-note" style={{ '--from': '20px', '--at': '120ms' } as CSSProperties}>
                    <Paras text={g.note} />
                  </div>
                )}
                {!!g.stats?.length && <Stats stats={g.stats} />}
              </section>
            ))}
          </div>
        </div>
        <div className="cr-tiles" data-on={rise}>
          {tiles.map((t, i) => (
            <div key={t.key} className="cr-tile" data-kind={t.kind} data-on={i === now.cur} style={face}>
              {body(t, playing === i || (!!t.holds && played.includes(i)))}
              <div aria-hidden className="cr-dots" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
