import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Builds ONLY the landing page into one self-contained HTML file: npm run build:landing
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: { outDir: 'dist-landing', emptyOutDir: true, rollupOptions: { input: 'landing.html' } },
})
