// Shared "welcome reveal" treatment: a soft, gentle upward drift + fade.
// A steep expo-out ease (fast start, long soft settle) instead of Tailwind's
// default ease-out (which front-loads the motion in the first few frames
// and reads as an abrupt snap rather than a float).
// Note: Tailwind v4's translate-y-* utilities animate the native CSS
// `translate` property, not `transform` - it has to be named explicitly
// here or the movement applies instantly while opacity still eases.
export function revealClass(visible: boolean) {
  return `transition-[opacity,translate] duration-[1600ms] ease-[cubic-bezier(0.19,1,0.22,1)] ${
    visible ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
  }`
}

// Staggers a section's children so they cascade in top to bottom instead of
// all appearing at once. `index` is the child's order within the group.
export function revealDelay(index: number, stepMs = 320) {
  return { transitionDelay: `${index * stepMs}ms` }
}
