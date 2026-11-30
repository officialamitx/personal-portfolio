import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Editors write through temp dirs; watching them crashes Vite on Windows.
      ignored: [
        '**/.git/**',
        '**/node_modules/**',
        '**/.*.tmpdir/**',
        '**/*.tmp',
        '**/*.TMP',
        '**/*~RF*',
        '**/*.bak',
        '**/*.swp',
        '**/.chrome-qa/**',
        // WhatsApp keeps this portrait locked, which crashes the FS watcher on Windows.
        '**/public/images/WhatsApp Image*.jpeg',
      ],
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three'
          if (id.includes('node_modules/gsap')) return 'gsap'
          if (id.includes('node_modules/framer-motion')) return 'motion'
          if (id.includes('node_modules/react')) return 'react'
        },
      },
    },
  },
})
