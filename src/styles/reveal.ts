// Shared "welcome reveal" treatment: soft upward fade-in, small offset.
export function revealClass(visible: boolean) {
  return `transition-[opacity,transform] duration-700 ease-out ${
    visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
  }`
}
