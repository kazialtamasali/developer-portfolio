import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // react()       -> lets Vite understand JSX and enables fast refresh
  // tailwindcss() -> Tailwind v4 runs as a Vite plugin (no tailwind.config.js needed)
  plugins: [react(), tailwindcss()],
})
