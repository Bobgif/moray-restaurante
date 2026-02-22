import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),         // <--- ¡Esto es vital para que Vite entienda tus archivos .jsx!
    tailwindcss(),
  ],
  base: './',        // <--- Y esto es vital para que AWS S3 encuentre tus estilos y fotos.
})