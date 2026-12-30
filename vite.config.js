import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: la carpeta dist funciona en cualquier hosting, también en un subdirectorio
export default defineConfig({ base: './', plugins: [react()], build: { target: 'safari15' } })
