import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  optimizeDeps: {
    include: ['reka-ui'],
  },
  // The parser of a setup is in the domain, and the dev server reads only `frontend/` by default.
  server: {
    fs: { allow: ['.', '../domain/src'] },
  },
  build: {
    outDir: '../server/public'
  }
  // test: {
  //   environment: 'jsdom',
  //   globals: true,
  //   include: ['tests/**/*.test.ts'],
  // },
})
