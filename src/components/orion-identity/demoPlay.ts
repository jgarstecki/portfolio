import { createContext } from 'react'

// Whether a live demo may play. The story turns it on only once a demo's section has fully arrived,
// so a screen rides in still and starts moving after it settles. Outside the story it is always on.
export const DemoPlay = createContext(true)
