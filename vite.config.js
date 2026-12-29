import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this repo from /portfolio/
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
})
