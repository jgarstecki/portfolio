// A small post stamp on the closing note: an open racing car on a coast road at sundown. Drawn from scratch, no lettering,
// printed in halftone: paler colours under a screen of dark dots (stampDots.ts). The car wears the case study's own colour (--accent)

import { useEffect, useRef, useState } from 'react'
import { DOTS } from './stampDots'

const W = 200
const H = 260
// The bites' radius, and how far apart they are
const BITE = 4.4
const PITCH = 20

// The paper's outline, with a round bite between every two teeth
function paper() {
  const side = (n: number, dx: number, dy: number) => {
    const gap = PITCH - BITE * 2
    const line = (l: number) => `l${dx * l} ${dy * l}`
    return Array.from({ length: n }, () => `${line(gap / 2)}a${BITE} ${BITE} 0 0 0 ${dx * BITE * 2} ${dy * BITE * 2}${line(gap / 2)}`).join('')
  }
  return `M0 0${side(W / PITCH, 1, 0)}${side(H / PITCH, 0, 1)}${side(W / PITCH, -1, 0)}${side(H / PITCH, 0, -1)}z`
}
const PAPER = paper()
const SPOKES = [0, 30, 60, 90, 120, 150]

const Wheel = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 40)`}>
    <circle r="14.5" fill="#1d1f24" />
    <circle r="9.6" fill="#c9c2b0" />
    <circle r="8.2" fill="#3a3b3f" />
    {SPOKES.map((a) => (
      <path key={a} d="M-8.4 0H8.4" transform={`rotate(${a})`} stroke="#e9e2cf" strokeWidth=".8" />
    ))}
    <circle r="2.4" fill="#e9e2cf" />
    <path d="M-11.6 -4.6A12.4 12.4 0 0 1 -2 -12.2" fill="none" stroke="#5b5d64" strokeWidth="1.4" strokeLinecap="round" />
  </g>
)

export default function Stamp() {
  const ref = useRef<HTMLDivElement>(null)
  const [stuck, setStuck] = useState(false)
  // Stuck on once, when its place on the note is well into view
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      setStuck(true)
      io.disconnect()
    }, { rootMargin: '0px 0px -30% 0px', threshold: 1 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className="cr-stamp" data-stuck={stuck} aria-hidden="true">
    <svg viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <clipPath id="stamp-pic"><rect x="17" y="17" width="166" height="226" /></clipPath>
      </defs>
      <path d={PAPER} fill="#fdfcf8" />
      <g clipPath="url(#stamp-pic)">
        {/* Sky, sun and sea */}
        <rect x="17" y="17" width="166" height="226" fill="#f3d9a4" />
        <rect x="17" y="66" width="166" height="70" fill="#efbf85" />
        <circle cx="128" cy="88" r="33" fill="#fbf1d6" />
        <rect x="17" y="112" width="166" height="50" fill="#5f8f93" />
        <path d="M98 118h60M106 124h44M112 130h32M118 136h20" stroke="#fbf1d6" strokeWidth="2.2" strokeLinecap="round" />
        {/* Headlands */}
        <path d="M17 82C34 78 44 90 58 94C72 98 78 110 96 113L17 130z" fill="#a8775c" />
        <path d="M17 98C30 98 40 108 52 113C62 118 66 126 78 130L17 160z" fill="#5a4a45" />
        {/* An umbrella pine */}
        <path d="M45 152C44 126 40 108 45 76M44 104C50 96 54 90 60 86M43 100C38 92 34 88 29 85" fill="none" stroke="#2b2a2b" strokeWidth="3" strokeLinecap="round" />
        <path d="M17 82C14 66 28 58 36 60C42 48 62 50 66 60C78 60 82 74 72 80C64 86 52 80 46 82C38 88 24 90 17 82z" fill="#2f4a40" />
        <path d="M24 70C30 64 36 65 40 67M46 60C52 56 59 58 62 63" fill="none" stroke="#5d7a62" strokeWidth="2.4" strokeLinecap="round" />
        {/* The road climbing to the right, its low wall and its light */}
        <path d="M17 160L183 126V243H17z" fill="#d9c39a" />
        <path d="M17 150L183 116V130L17 164z" fill="#f6ead0" />
        <path d="M17 160L183 126V130L17 164z" fill="#b79a72" />
        <path d="M17 184L183 150V214L17 243z" fill="#6d6462" />
        <path d="M17 243L183 214V243z" fill="#3d3a3c" />
        <path d="M20 200l44-9M17 214l30-6M66 226l70-13M24 232l34-6M120 176l63-12M134 220l49-9" stroke="#8d827b" strokeWidth="1.6" strokeLinecap="round" />
        {/* The car */}
        <g transform="translate(27 166) rotate(-11.5)">
          <path d="M8 55H140L128 61H-6z" fill="#262427" opacity=".75" />
          <path d="M-14 47h14M-20 40h16M-12 33h10" stroke="#f6ead0" strokeWidth="2" strokeLinecap="round" />
          {/* The driver, scarf in the wind */}
          <path d="M46 10C36 8 32 14 22 9C28 17 36 17 46 15z" fill="#f6ead0" />
          <path d="M42 26C41 16 46 12 52 12C59 13 62 19 63 26z" fill="#4b3b33" />
          <circle cx="52" cy="5" r="7.4" fill="#e0b48c" />
          <path d="M44.4 5.4C43.6 -5 60 -6.4 60 3.4L52 4.6L49 8.6z" fill="#f6ead0" />
          <path d="M53 3.2h7.4v4H54.6z" fill="#2b2a2b" />
          <path d="M57 20L69 17" stroke="#e0b48c" strokeWidth="3" strokeLinecap="round" />
          {/* Body: tail, cockpit, long bonnet, round nose */}
          <path id="stamp-body" d="M2 33C10 19 24 12 36 14C40 15 41 21 44 23H64L68 15C92 14 122 19 138 28C143 31 143 39 138 42C100 47 40 47 12 43C5 42 0 38 2 33z" fill="var(--accent, #a33a2a)" />
          <path d="M2 34C30 38 104 40 141 34C142 38 141 41 138 42C100 47 40 47 12 43C5 42 0 38 2 34z" fill="#1d1420" opacity=".34" />
          <path d="M10 26C18 18 27 15.5 35 16.5M72 18C94 17.5 116 21 130 27" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity=".62" />
          <path d="M66 15L72 7" stroke="#dfe9e6" strokeWidth="2" strokeLinecap="round" />
          <path d="M137 29C141 32 141 38 137 41" fill="none" stroke="#1d1f24" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M96 23l-2 6M101 23.6l-2 6M106 24.4l-2 6M111 25.3l-2 6" stroke="#1d1420" strokeWidth="1.5" strokeLinecap="round" opacity=".6" />
          <path d="M94 36H44C34 36 26 38 14 37" fill="none" stroke="#d8cfba" strokeWidth="3" strokeLinecap="round" />
          <circle cx="80" cy="26.5" r="7" fill="#fbf6e8" />
          <Wheel x={26} />
          <Wheel x={116} />
        </g>
        <rect x="17" y="17" width="166" height="226" fill="#fbf1d6" opacity=".16" />
        <g fill="none" stroke="#2a1a20" strokeLinecap="round" opacity=".62">
          {DOTS.map(([w, d]) => (
            <path key={w} d={d} strokeWidth={w} />
          ))}
        </g>
      </g>
      <rect x="13" y="13" width="174" height="234" fill="none" stroke="#c9bfa8" strokeWidth=".8" />
    </svg>
    </div>
  )
}
