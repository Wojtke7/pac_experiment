import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Na GitHub Pages aplikacja stoi pod /<repo>/ (BASE_PATH ustawia workflow).
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
})
