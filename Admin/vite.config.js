import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: '@frontend',
        replacement: path.resolve(__dirname, '../frontend/src')
      }
    ]
  },
  server: {
    port: 5173,
    fs: {
      allow: [
        path.resolve(__dirname),
        path.resolve(__dirname, '../frontend/src')
      ]
    }
  }
})
