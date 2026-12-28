import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import './index.css'
import App from './App.tsx'
import { start } from './visits'
import { startReading } from './reading'
import { moveHome } from './move'

// Counted where the visitor ends up, not on the way there
void moveHome().then((leaving) => {
  if (leaving) return
  start()
  startReading()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
