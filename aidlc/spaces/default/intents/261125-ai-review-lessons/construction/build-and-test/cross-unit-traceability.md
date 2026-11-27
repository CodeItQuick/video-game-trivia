# Cross-Unit Traceability: Reviewing AI-Generated Code Lessons

**Verdict:** FAIL. Two requirements have no build: FR6.2 and FR6.3. Both wait for the user to read the lessons. This express intent has no Units, so each requirement traces to the stage-level Code Generation.

Source: `aidlc engine sensor-traceability --stage build-and-test`.

| ID | Covered | Owning stage | Target file |
|----|---------|--------------|-------------|
| FR1.1 to FR1.5 | Yes | code-generation | `docs/notes/2026-11-25-ai-code-review-lesson-plan.md` |
| FR2.1 to FR2.5 | Yes | code-generation | `jira.md` |
| FR3.1 | Yes | code-generation | `domain/src/lessons/ai_code_review.ts` |
| FR3.2 | Yes | code-generation | `domain/src/lessons/groups.ts` |
| FR3.3 | Yes | code-generation | `domain/src/lessons/index.ts` |
| FR3.4 | Yes | code-generation | `domain/tests/lessons.test.ts` |
| FR4.1 to FR4.3, FR4.5 | Yes | code-generation | `domain/src/lessons/ai_code_review.ts` |
| FR4.4 | Yes | code-generation | `domain/src/lessons/boss-fight.ts` |
| FR5.1 to FR5.4 | Yes | code-generation | `domain/src/lessons/ai_code_review.ts` |
| FR6.1 | Yes | code-generation | `jira.md` (QUIZ-856 addition) |
| FR6.2 | No | after the user read | `jira.md`, `NOW.md` |
| FR6.3 | No | after the user read | `jira.md` |
| NFR1 | Yes | code-generation | `scripts/check-lessons.mjs` |
| NFR2 | Yes | code-generation | `ai_code_review.ts`, checked in Chromium by `.aidlc-engine/width-check.cjs` |
| NFR3 | Yes | code-generation | `domain/tests/lessons.test.ts` |
| NFR4 | Yes | code-generation | `domain/src/lessons/ai_code_review.ts` |

## Uncovered

- **FR6.2**: the tickets and E59 are marked done, with `Shipped:` notes. This waits for FR6.3.
- **FR6.3**: the user reads the lessons before a ticket is marked done. Only the user can meet it.
