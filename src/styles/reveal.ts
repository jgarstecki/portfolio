// Shared "welcome reveal" treatment: soft upward fade-in, small offset.
export function revealClass(visible: boolean) {
  return `transition-[opacity,transform] duration-700 ease-out ${
    visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
  }`
}

// Staggers a section's children so they cascade in top to bottom instead of
// all appearing at once. `index` is the child's order within the group.
export function revealDelay(index: number, stepMs = 100) {
  return { transitionDelay: `${index * stepMs}ms` }
}
