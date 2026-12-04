import { useContext, useEffect, useRef } from 'react'
import { DemoPlay } from './demoPlay'

// A recording of the live product for the story stage. Like the coded demos, it rides in on its first
// frame and starts playing once its sheet has arrived; it loops while on screen and rewinds when it leaves.
// Under reduced motion it stays on its first frame.
export default function Clip({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const play = useContext(DemoPlay)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && play && !reduced) {
          v.play().catch(() => {})
        } else {
          v.pause()
          if (!play) v.currentTime = 0
        }
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => {
      io.disconnect()
      v.pause()
    }
  }, [play])

  return (
    <video
      ref={ref}
      // "#t=0.01" makes browsers paint the first frame before playback
      src={`${src}#t=0.01`}
      className="block h-auto w-full"
      muted
      loop
      playsInline
      preload="auto"
      aria-label={label}
    />
  )
}
