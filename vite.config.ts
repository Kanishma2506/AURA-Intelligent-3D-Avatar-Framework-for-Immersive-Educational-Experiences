import { defineConfig } from 'vite'
import react     from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  optimizeDeps: {
    // Ensure Three.js addons are bundled correctly
    include: ['three', '@react-three/fiber', '@react-three/drei'],
  },
})
