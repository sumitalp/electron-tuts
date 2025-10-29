import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist-react',
    // assetsDir: 'assets',
    // sourcemap: true,
    // rollupOptions: {
    //   output: {
    //     entryFileNames: 'index.js',
    //   },
    // },
  },
  server: {
    port: 5173,
    strictPort: true,
  },
})
