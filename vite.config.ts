import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' — относительные пути, чтобы собранный сайт работал и на GitHub Pages
// (в подпапке /<имя-репозитория>/), и при открытии папки dist напрямую.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1200,
  },
})
