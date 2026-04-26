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
  // build: {
  //   outDir: '../server/public'
  // }
  // test: {
  //   environment: 'jsdom',
  //   globals: true,
  //   include: ['tests/**/*.test.ts'],
  // },
})
