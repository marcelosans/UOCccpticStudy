import react from '@vitejs/plugin-react'
import { defineConfig, } from 'vite'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // "/" para Vercel; GitHub Pages usa --base en el script predeploy
  base: "/"
})
