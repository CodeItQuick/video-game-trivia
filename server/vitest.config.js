import { coverageConfigDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        environment: 'node',
        coverage: {
            // src/domain/dist is the domain package built into this one. It is
            // measured by domain's own suite, and counting it here made 92 of
            // the 104 files in this report someone else's code.
            exclude: [...coverageConfigDefaults.exclude, 'src/domain/dist/**'],
        },
        // Stryker copies the package into .stryker-tmp/ and leaves it behind
        // after a failed run. Without this, vitest collects the copy as well
        // and every test runs twice. QUIZ-056.
        exclude: ['**/node_modules/**', '**/dist/**', '**/.stryker-tmp/**'],
    },
});
