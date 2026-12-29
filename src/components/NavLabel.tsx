import type { PointerEvent, ReactNode } from 'react'

// The face of a link in the menu and of the contact buttons (.ct-button): under the mouse a circle in the opposite colours opens from the very point where
// the pointer came in, until it fills the link's own shape; it closes towards the point where the pointer leaves. The filling layer
// carries the label a second time, so the letters turn exactly along the circle's edge (.nav-* in index.css)
export default function NavLabel({ children }: { children: ReactNode }) {
  const place = (e: PointerEvent<HTMLElement>, on: boolean) => {
    if (e.pointerType === 'touch') return
    const el = e.currentTarget
    const fill = el.lastElementChild as HTMLElement
    const box = el.getBoundingClientRect()
    // Closed all the way, the circle jumps to the new point unseen; caught on the way, it turns back smoothly
    const closed = on && getComputedStyle(fill).clipPath.startsWith('circle(0px')
    if (closed) fill.style.transition = 'none'
    // A quick mouse is already past the edge when it is noticed: the nearest point on the button stands for it
    const within = (v: number, max: number) => `${Math.min(max, Math.max(0, v)).toFixed(1)}px`
    el.style.setProperty('--x', within(e.clientX - box.left, box.width))
    el.style.setProperty('--y', within(e.clientY - box.top, box.height))
    // As far as from corner to corner: enough from any point
    el.style.setProperty('--reach', `${Math.ceil(Math.hypot(box.width, box.height))}px`)
    if (closed) {
      void getComputedStyle(fill).clipPath
      fill.style.transition = ''
    }
    el.toggleAttribute('data-on', on)
  }
  return (
    <span className="nav-label" onPointerEnter={(e) => place(e, true)} onPointerLeave={(e) => place(e, false)}>
      {children}
      <span aria-hidden className="nav-fill">
        {children}
      </span>
    </span>
  )
}
