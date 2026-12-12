import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Dev server: /api calls go to the PHP backend on XAMPP Apache
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true, // lets a phone on the same Wi-Fi open the dev site
    proxy: {
      '/api': {
        target: 'http://localhost',
        rewrite: (path) => path.replace(/^\/api/, '/vidhyodhaya-api'),
      },
      '/media': {
        target: 'http://localhost',
        rewrite: (path) => path.replace(/^\/media/, '/vidhyodhaya-media'),
      },
    },
  },
})
