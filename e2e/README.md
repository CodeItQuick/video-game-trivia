# End-to-end tests

Playwright, driving the real UI against the real API (QUIZ-052).

```bash
npm run e2e        # headless, all 16 tests, about a minute
npm run e2e:ui     # the Playwright UI, for writing or debugging a test
```

You do not need to start anything first. `playwright.config.ts` brings up both
dev servers itself: Fastify on 3000 and Vite on 5173, which is what `App.vue`
points at when `import.meta.env.DEV` is true.

**Port 3000 must be free.** The API server is deliberately *not* reused, because
it `require`s `server/src/domain/dist` at startup — a server left running from
an earlier session serves whatever the domain was when it booted. That is not
hypothetical: it made this suite pass eleven quizzes against a day-old build and
report the twelfth as a product bug. Vite is reused, because it compiles from
source on demand and is never behind the working tree.

If the run fails to start, something else is on 3000:

```bash
npx kill-port 3000        # or stop your own `npm run start:server`
```

## What is covered

| File | Covers |
|---|---|
| `lobby-smoke.spec.ts` | One case per registered quiz: start it, answer every question, and assert the Game Over screen belongs to *that* quiz |
| `journeys.spec.ts` | A tiered quiz's progress and MMR and its statistics modal; a Likert survey's personality result; a failing API |
| `quiz-catalog.ts` | Reads the quiz definitions off disk so the suite grows with the registry |

The smoke suite is the reason the ticket existed. A quiz can be registered with
no questioner behind it and nothing throws: `QuestionerFactory.create` falls
through to `new Questioner()`, and both results views resolve their definition
with `?? quizRegistry[0]!`. The result is a working lobby button that serves
developer questions under another quiz's name, which no unit test and no
static validator can see. Each smoke test asserts the quiz's own Game Over
sentence *and* the absence of the developer one.

## Adding a quiz

Nothing to do. `quiz-catalog.ts` reads `frontend/src/quizzes/*/*.definition.ts`
and each directory's `GameOver.vue`, so a new quiz gets a smoke test the moment
it is registered — and fails loudly here if its definition is incomplete.

It does not import `quiz-registry.ts` directly, because each definition imports
two `.vue` components, which only resolve inside Vite.

## Conventions

- Select by role or visible text, never by CSS class. A Tailwind change must not
  break a test.
- No `data-testid` unless there is no accessible selector. There are none today:
  the lobby CTA carries the quiz label in an `sr-only` span, and the answers sit
  in a `role="group"` named "Answer options", which `firstOption` in
  `support/candidate.ts` selects by. Reach for the group rather than the text:
  an option's name is its answer, so it changes with every question.
- Do not branch on what is on screen. `isVisible()` does not wait, so probing
  races the re-render. A quiz shows a reply after each answer (QUIZ-1401), so there is one
  path: click an option, click the button of the reply, then wait for the count to change.
