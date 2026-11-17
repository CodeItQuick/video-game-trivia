# Technology Stack

Versions are from the package.json files (skimmed).

| Layer | Technology | Version |
|---|---|---|
| Domain | TypeScript | ~5.9.3 |
| Domain tests | Vitest | 4.0.16 |
| Domain lint | ESLint with typescript-eslint | ^8.56.0 |
| Server | Node.js (CommonJS), Fastify | ^5.6.2 |
| Server storage | @neondatabase/serverless (Postgres) | ^1.1.0 |
| Server auth | jose (Auth0 tokens) | ^6.2.10 |
| Frontend | Vue | ^3.5.24 |
| Frontend build | Vite, vue-tsc | ^7.2.4, ^3.1.4 |
| Lesson graphics | mermaid (flow), chart.js with vue-chartjs (bars) | ^12.3.0, ^4.6.1 |
| Styling | Tailwind CSS | ^4.1.18 |
| E2E and screenshots | Playwright | ^1.62.1 |
| Mutation testing | Stryker | ^10.0.0 |

Lesson content is plain TypeScript data. No content management system or database holds lesson text.
