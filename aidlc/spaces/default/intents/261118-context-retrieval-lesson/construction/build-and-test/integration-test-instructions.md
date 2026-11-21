# Integration Test Instructions

## Scope

The two units meet at three boundaries. Unit 1 wrote the lesson plan and the tickets. Unit 2 wrote the lessons from that plan.

1. The lesson data in `domain/src/lessons/context_retrieval.ts` must agree with the plan note `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`: 37 lessons in six groups.
2. The built domain output in `server/src/domain/dist` must serve the lessons through the server API, with the branch count and the boss fights.
3. The frontend must draw each lesson step from the API data.

## Framework and Setup

- Vitest in `domain/`, `server/` and `frontend/`. The frontend suite runs in jsdom.
- Playwright in `e2e/`, in Chromium.
- No mocks: the tests read the real lesson data and the real question bank.
- Build the domain package first, because the server and the frontend read its output.

## How to Run

1. Lesson data against the bank and the groups:

   ```
   npm --prefix domain test -- --run tests/lessons.test.ts tests/lesson-check.test.ts
   ```

2. The server boundary (the branch lesson count):

   ```
   npm --prefix server test -- --run tests/role-track.test.js
   ```

3. The frontend boundary (the step keys of every lesson, in jsdom):

   ```
   npm --prefix frontend test -- --run test/features/lessons
   ```

4. All four suites together, e2e included. Port 3000 must be free:

   ```
   npm test
   ```

## Expected Results

- `lessons.test.ts` pins the 37 ids in order, a boss fight of 5 questions for each lesson, and the six group titles.
- `lesson-check.test.ts` reports no problem for the shipped lessons.
- `role-track.test.js` gives the Context & Retrieval branch a lesson count of 37.
- The lesson-steps snapshot only adds lines for the new lessons.

## Coverage Target

There is no fixed floor. The line coverage of `npm --prefix domain run coverage` must not fall below the baseline before the epic, 97.4%.

## Checks Outside the Suites

- The lesson page at 1280 px and 375 px: walk each step of each lesson in Chromium, and check that no page scrolls sideways and that the console shows no error.
- No test pins the reading order inside a group (QUIZ-782). A check of the order is a read of `groups.ts` against the plan note.
