import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';

const seedAnswers = path.resolve('e2e/support/seed-answers.cjs').replaceAll('\\', '/');

/**
 * End-to-end tests against the dev servers (QUIZ-052).
 *
 * Two servers, because that is how development runs: Vite serves the app on
 * 5173 and Fastify serves the API on 3000, which is what `App.vue` points at
 * when `import.meta.env.DEV` is true.
 *
 * `.github/workflows/checks.yml` runs these on each pull request (QUIZ-044).
 * Run them locally with `npm run e2e`.
 */
export default defineConfig({
    testDir: './e2e',
    // A full sitting is up to 99 questions, each one a round trip.
    timeout: 120_000,
    expect: { timeout: 10_000 },
    fullyParallel: false,
    workers: 1,
    reporter: [['list']],

    use: {
        baseURL: 'http://localhost:5173',
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
    },

    projects: [
        { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    ],

    webServer: [
        {
            // Never reused. The API server `require`s server/src/domain/dist at
            // startup, so a long-lived instance serves whatever the domain was
            // when it booted. A server left running from the previous day made
            // this suite pass eleven quizzes against a build that had no
            // leadership questioner, and report the twelfth as a product bug.
            // If the port is busy, that should fail loudly rather than silently
            // test something else.
            command: 'npm run start:server',
            // A set variable beats server/.env, so these keep billing off.
            // With the Stripe keys on, every paid branch locks (QUIZ-967).
            // With no database, the players of the specs stay in the memory of the
            // server, and `seed-answers.cjs` can give two of them a past.
            env: { STRIPE_SECRET_KEY: '', STRIPE_WEBHOOK_SECRET: '', STRIPE_PRICE_ID: '', DATABASE_URL: '', NODE_OPTIONS: `--require "${seedAnswers}"` },
            url: 'http://localhost:3000/api/',
            reuseExistingServer: false,
            timeout: 60_000,
            stdout: 'ignore',
            stderr: 'pipe',
        },
        {
            // Safe to reuse: Vite compiles from source on demand, so a running
            // dev server is never behind the working tree.
            command: 'npm run start:frontend',
            // A set variable beats frontend/.env.local, so the specs see the flag off.
            env: { VITE_FORWARD_DEPLOYMENT_ENGINEER: '' },
            url: 'http://localhost:5173',
            reuseExistingServer: true,
            timeout: 60_000,
            stdout: 'ignore',
            stderr: 'pipe',
        },
    ],
});
