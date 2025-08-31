import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'  // KEEP THIS

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),  // KEEP THIS - IT'S CORRECT FOR YOUR SETUP
  ],
})