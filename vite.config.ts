import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    minify: 'esbuild'
  },
  server: {
    port: 5173,
    strictPort: false,
  },
  optimizeDeps: {
    include: ['y-prosemirror']
  },
  ssr: {
    noExternal: ['y-prosemirror', 'yjs', 'y-websocket']
  }
})
