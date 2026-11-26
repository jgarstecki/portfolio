import { useEffect, useState } from 'react'

export type Chapter = { id: string; label: string }
type Fact = { label: string; value: string }

type Props = {
  name: string
  what: string
  facts: Fact[]
  part: string[]
  chapters: Chapter[]
}

// Which chapter sits in the reading line (a band just above the middle of the screen)
function useActive(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

export default function CaseRail({ name, what, facts, part, chapters }: Props) {
  const ids = chapters.map((c) => c.id)
  const active = useActive(ids)
  const index = Math.max(0, ids.indexOf(active))

  return (
    <aside aria-label={`${name} – project details`} className="flex flex-col gap-6 lg:sticky lg:top-[88px] lg:max-h-[calc(100svh-104px)] lg:overflow-y-auto lg:pb-6 [scrollbar-width:none]">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <p className="font-serif text-[30px] leading-none tracking-[-0.02em]">{name}</p>
          <p className="text-[15px] leading-snug text-muted">{what}</p>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 lg:grid-cols-1 lg:gap-y-3">
        {facts.map((f) => (
          <div key={f.label} className="flex flex-col gap-0.5 lg:flex-row lg:justify-between lg:gap-4">
            <dt className="text-sm text-muted">{f.label}</dt>
            <dd className="text-sm text-ink lg:text-right">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-3 border-t border-line pt-5">
        <h2 className="text-sm text-muted">My part</h2>
        <ul className="flex flex-wrap gap-1.5">
          {part.map((p) => (
            <li key={p} className="rounded-full border border-line bg-paper-2 px-3 py-1 text-[13px] text-ink">
              {p}
            </li>
          ))}
        </ul>
      </div>

      <nav aria-label="Contents" className="hidden flex-col gap-3 border-t border-line pt-5 lg:flex">
        <h2 className="text-sm text-muted">Contents</h2>
        <ol className="relative flex flex-col">
          {/* the thread joining the chapters, and the marker riding it */}
          <span aria-hidden className="absolute bottom-3 left-[3px] top-3 w-px bg-line" />
          <span
            aria-hidden
            className="absolute left-0 top-0 h-[7px] w-[7px] rounded-full bg-indigo transition-transform duration-500 ease-[var(--ease-loom)]"
            style={{ transform: `translateY(${index * 30 + 11}px)` }}
          />
          {chapters.map((c) => (
            <li key={c.id} className="h-[30px]">
              <a
                href={`#${c.id}`}
                aria-current={c.id === active ? 'location' : undefined}
                className={`flex h-full items-center pl-5 text-sm transition-colors ${c.id === active ? 'text-ink' : 'text-muted hover:text-ink'}`}
              >
                <span className="truncate">{c.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  )
}
