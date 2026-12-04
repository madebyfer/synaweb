import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages publica en https://madebyfer.github.io/synaweb/ → base '/synaweb/' solo en build.
// En `npm run dev` la base sigue siendo '/' (localhost:5173).
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/synaweb/' : '/',
  plugins: [react()],
  server: { host: true },
  build: { target: 'es2022', cssCodeSplit: true },
}))
