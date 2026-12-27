import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The copy files (content/*.md) carry notes for whoever edits them; those never ship with the site
const dropNotes = {
  name: 'drop-copy-notes',
  transform: (code: string, id: string) => (/\.md\?raw$/.test(id) ? code.replace(/<!--[\s\S]*?-->/g, '') : undefined),
}

// https://vite.dev/config/
export default defineConfig({
  base: '/portfolio/',
  plugins: [dropNotes, react(), tailwindcss()],
})
