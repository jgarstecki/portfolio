// Shared "welcome reveal" treatment: a soft, gentle upward drift + fade.
// A slow, quint-out ease (long, even deceleration) instead of Tailwind's
// default ease-out (which front-loads the motion in the first few frames
// and reads as an abrupt snap rather than a float).
export function revealClass(visible: boolean) {
  return `transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
    visible ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
  }`
}

// Staggers a section's children so they cascade in top to bottom instead of
// all appearing at once. `index` is the child's order within the group.
export function revealDelay(index: number, stepMs = 180) {
  return { transitionDelay: `${index * stepMs}ms` }
}
