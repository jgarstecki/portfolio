import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { copyright, BackToTop, Counting } from './Footer'
import photo from '../assets/images/profile.png'
import source from '../../content/smalltalk.md?raw'

// The grey frame at the very end of the page (Engagement.tsx), where About in the menu leads: a picture, small talk
// as questions that open, and the footer's line under them. The copy is content/smalltalk.md
const [top, ...rest] = source.replace(/<!--[\s\S]*?-->/g, '').split(/^## /m)
const [title, ...line] = top.trim().replace(/^# /, '').split('\n')
const items = rest.map((r) => {
  const [q, ...a] = r.trim().split('\n')
  return { q, a: a.join('\n').trim().split(/\n\s*\n/) }
})

// True from the moment the element's top is `margin` of the screen above its bottom edge (or was passed already)
function useSeen<T extends HTMLElement>(margin: string) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return
        setSeen(true)
        io.disconnect()
      },
      { rootMargin: `0px 0px -${margin} 0px` },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [margin])
  return [ref, seen] as const
}
// How a piece comes in: from how far below, and how long after the first
const rise = (from: number, at = 0) => ({ '--rv-from': `${from}px`, '--rv-at': `${at}ms` }) as CSSProperties

// It arrives in the manner of the rest of the site: the frame's edge first, then the picture, the texts and the questions
// come up into place one right behind the other (.rv in index.css)
export default function Qna() {
  const [introRef, intro] = useSeen<HTMLDivElement>('18%')
  const [listRef, list] = useSeen<HTMLDivElement>('18%')
  const [endRef, end] = useSeen<HTMLDivElement>('0%')
  const link = 'text-[#fbfafa]/65 transition-colors duration-200 hover:text-[#fbfafa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbfafa]'
  return (
    <div id="small-talk" className="qa">
      <div className="grid gap-10 pb-14 md:grid-cols-2 md:gap-8 md:pb-24">
        <div ref={introRef}>
          <img src={photo} alt="Jan Garstecki" width={96} height={96} data-on={intro} style={rise(48)} className="rv mb-6 size-24" />
          <h2 id="small-talk-title" tabIndex={-1} data-on={intro} style={rise(48, 45)} className="rv outline-none text-[28px] font-medium leading-none tracking-[-0.02em] md:text-[36px]">{title}</h2>
          <p data-on={intro} style={rise(32, 90)} className="rv mt-3 text-[17px] leading-[1.45] text-[#fbfafa]/65">{line.join(' ').trim()}</p>
        </div>
        <div ref={listRef} className="qa-list">
          {items.map((it, i) => (
            <details key={it.q} name="qna" open={i === 0} className="rv" data-on={list} style={rise(48, i * 45)}>
              <summary>
                {it.q}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M0 8h16" />
                  <path className="qa-bar" d="M8 0v16" />
                </svg>
              </summary>
              <div className="qa-a">
                {it.a.map((p) =>
                  p.startsWith('- ') ? (
                    <ul key={p} className="grid gap-1.5">
                      {p.split('\n').map((l) => (
                        <li key={l} className="relative pl-5 before:absolute before:left-0 before:content-['–']">{l.slice(2)}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={p}>{p}</p>
                  ),
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
      {/* Two levels: who and how to reach me, then the small print. On a phone the first is two rows with both edges in line */}
      <div ref={endRef} className="border-t border-[#fbfafa]/15 pt-3 md:pt-5">
        <div className="grid grid-cols-[1fr_auto] items-center text-sm md:flex md:gap-x-6">
          <p data-on={end} style={rise(20)} className="rv text-[#fbfafa]/65 md:mr-2">{copyright}</p>
          <p data-on={end} style={rise(20, 45)} className="rv col-span-2 flex justify-between md:gap-x-6">
            <a href="mailto:jasiek.garstecki@gmail.com" className={`py-2 md:py-0 ${link}`}>jasiek.garstecki@gmail.com</a>
            <a href={`${import.meta.env.BASE_URL}Jan-Garstecki-CV.pdf`} target="_blank" rel="noreferrer" className={`py-2 md:py-0 ${link}`}>CV (PDF)</a>
          </p>
          <div data-on={end} style={rise(20, 90)} className="rv col-start-2 row-start-1 flex py-2 md:ml-auto md:py-0">
            <BackToTop color="text-[#fbfafa] focus-visible:outline-[#fbfafa]" />
          </div>
        </div>
        <div data-on={end} style={rise(20, 135)} className="rv mt-3 md:mt-4">
          <Counting className="text-[#fbfafa]/40" />
        </div>
      </div>
    </div>
  )
}
