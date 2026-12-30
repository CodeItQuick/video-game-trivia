import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// The build is committed and deployed, and without these it ships with no log in. QUIZ-940.
const requireAuth0Settings = (mode: string): void => {
  const settings = loadEnv(mode, __dirname, 'VITE_AUTH0_')
  const missing = ['VITE_AUTH0_DOMAIN', 'VITE_AUTH0_CLIENT_ID', 'VITE_AUTH0_AUDIENCE'].filter((name) => !settings[name]?.trim())
  if (missing.length > 0) {
    throw new Error(`The build would have no log in. Set ${missing.join(', ')} in frontend/.env.local. A new worktree does not have this file, so copy it from the main checkout.`)
  }
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  if (command === 'build') requireAuth0Settings(mode)

  return {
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
  }
})
