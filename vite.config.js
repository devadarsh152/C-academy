import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/cpp-unreal-academy/',

  plugins: [react()],

  server: {
    proxy: {
      '/compile': 'http://127.0.0.1:3001'
    }
  }
})
