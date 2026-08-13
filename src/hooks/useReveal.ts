import { useEffect, useRef, useState } from 'react'

// Fires once, the moment the element enters (or already sits in) the
// viewport - used to drive the soft upward fade-in on content sections.
// A generous rootMargin keeps a fast scroll (flick, Page Down, scrollbar
// drag) from jumping clean over a section before it ever gets observed.
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0, rootMargin: '20% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}
