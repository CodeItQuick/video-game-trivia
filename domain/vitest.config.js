import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        environment: 'node',
        // Stryker copies the package into .stryker-tmp/ and leaves it behind
        // after a failed run. Without this, vitest collects the copy as well
        // and every test runs twice. QUIZ-056.
        exclude: ['**/node_modules/**', '**/dist/**', '**/.stryker-tmp/**'],
        // A test that runs no assertion fails. QUIZ-930.
        expect: { requireAssertions: true },
    },
});
