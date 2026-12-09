import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On GitHub Pages the site lives under /studylab/ (the repository name).
export default defineConfig(({ command }) => ({ plugins: [react()], base: command === 'build' ? '/studylab/' : '/' }))
