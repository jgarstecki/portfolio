import { Fragment, useLayoutEffect, useRef } from 'react'
import { display } from '../orion-identity/Scene'

// The home page's title arrives the way a case study's opening does (.cr-title and .cr-lead): the letters of the name
// come in from the right one after another and close up on each other, and the grey line under it rises as one piece.
// Where the first part wraps (phones), each of its lines runs on its own, the next one right behind (.hm-word in index.css).
export default function HeroTitle({ text, muted }: { text: string; muted: string }) {
  const ref = useRef<HTMLHeadingElement>(null)

  // Where each letter stands in its line, read from how the words have wrapped, before the first frame is drawn
  useLayoutEffect(() => {
    let line = -1
    let top = -Infinity
    let k = 0
    ref.current?.querySelectorAll<HTMLElement>('.hm-word').forEach((word) => {
      if (word.offsetTop > top + 4) {
        line++
        k = 0
        top = word.offsetTop
      }
      ;[...word.children].forEach((ch) => {
        ;(ch as HTMLElement).style.setProperty('--k', String(k++))
        ;(ch as HTMLElement).style.setProperty('--l', String(line))
      })
      k++
    })
  }, [])

  const words = text.split(' ')
  return (
    <h1 ref={ref} aria-label={`${text} ${muted}`} className={display}>
      <span aria-hidden className="block">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="hm-word">
              {[...w].map((ch, c) => (
                <span key={c}>{ch}</span>
              ))}
            </span>
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
      <span aria-hidden className="hm-muted block text-[#8a8a8a]">
        {muted}
      </span>
    </h1>
  )
}
