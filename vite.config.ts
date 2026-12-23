import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relativní cesty: web funguje na GitHub Pages i na vlastní doméně
  base: './',
  plugins: [react(), tailwindcss()],
})
