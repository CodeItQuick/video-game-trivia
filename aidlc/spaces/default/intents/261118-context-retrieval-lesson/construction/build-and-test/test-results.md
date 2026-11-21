# Test Results

## How These Results Were Collected

The person asked for the documents of this stage, and asked that this stage run no build and no test (2026-11-21, message 6f1e12fd). So this stage executed no command. Every result below comes from a run that is already recorded on 2026-11-21, at HEAD `45af2ee8` or at the commit named in the row.

## Build Status

| Check | Command | Result | Evidence |
|-------|---------|--------|----------|
| Domain build | `npm --prefix domain run build` | Success, exit 0 | U2 checkpoint proof `3782db68`, 2026-11-21 12:59 to 13:03 UTC. Output: "7937 questions cited, generated file is up to date" and "context_retrieval: 0 claims have no lesson". |
| Domain lint | `npm run lint:domain` | Success, 0 errors | Same checkpoint proof. ESLint printed one module-type warning for `domain/eslint.config.js`. |

## Test Results

The U2 checkpoint ran `npm test && npm --prefix domain run build && npm run lint:domain` and exited 0 (proof `3782db68`, `.aidlc-construction-checkpoints/u2-context-retrieval-lessons/unit.json`).

| Suite | Runner | Where it ran | Total | Passed | Failed | Skipped |
|-------|--------|--------------|-------|--------|--------|---------|
| Domain | Vitest | Node | 779 | 779 | 0 | 0 |
| Server | Vitest | Node | 358 | 358 | 0 | 0 |
| Frontend | Vitest | jsdom | 1220 | 1220 | 0 | 0 |
| e2e | Playwright | Chromium | 46 | 46 | 0 | 0 |

The domain, server and frontend counts come from the full run at 08:20 local time on 2026-11-21, which the checkpoint repeated with the same files. The e2e count comes from that same run.

## Failure Details

Three failures came up earlier on 2026-11-21. All three are closed:

1. `domain/tests/lesson-check.test.ts`, "the shipped lessons have no problems". Two check statements had 22 and 36 words, and the limit is 20. Commit `5f0ddb3e` shortened both.
2. `e2e/accessibility.spec.ts`, "the background is inert while it is open". The test failed once with "Timeout 15000ms exceeded while waiting on the predicate" in `waitForNextQuestion`. It passed 27 of 27 runs on a rerun. QUIZ-109 already covers this flaky wait.
3. The first U2 checkpoint run. Playwright stopped with "http://localhost:3000/api/ is already used". Another server held the port. The person approved stopping it, and the second run passed.

## Coverage Report

| Command | Lines | Statements | Branches | Functions | Baseline (lines) |
|---------|-------|------------|----------|-----------|------------------|
| `npm --prefix domain run coverage` | 97.5% | 97.33% | 87.23% | 95.55% | 97.4% |

The coverage run was at commit `5f0ddb3e`. Commits `c8bfd4fc`, `931547e8`, `79b7eb53` and `45af2ee8` came after it. They change two lesson strings, `jira.md`, `NOW.md` and the AI-DLC record, and no code that coverage measures.

## Checks Outside the Suites

- **Lesson pages.** A Playwright script walked 664 step pages of the 37 lessons in Chromium, at 1280 px and at 375 px. No page scrolled sideways, and the console showed no error.
- **Commit notation.** All 60 commits from `b76999ff` to `45af2ee8` start with Arlo's Commit Notation.
- **Push state.** `git rev-list --count @{u}..HEAD` printed 60. No remote branch holds HEAD.
