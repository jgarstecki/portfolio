import { useEffect, useState } from 'react'

// How softly the ruler trails the scroll, in ms: the time it takes to close about two thirds of the gap
const TRAIL = 110
// The share of the gap to close this frame. Goes by time, so it feels the same at 60 and 120 frames a second
export const follow = (ms: number, trail = TRAIL) => 1 - Math.exp(-ms / trail)

export function useWide() {
  const q = '(min-width: 768px)'
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide
}

// The ground a case study's screens sit on: any CSS image (a picture or a gradient) plus a colour under it
export type Ground = { image: string; color: string }

export const caps = 'text-base font-medium uppercase leading-[1.3] text-[#8a8a8a] md:text-[20px]'

export const display = 'max-w-[1100px] text-balance text-[36px] font-medium leading-[0.96] tracking-[-0.02em] text-[#1a1a1a] md:text-[clamp(44px,4.45vw,64px)]'
