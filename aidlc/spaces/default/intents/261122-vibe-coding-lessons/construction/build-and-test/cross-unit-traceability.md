# Cross-Unit Traceability: Vibe Coding Lessons

Source: `aidlc engine sensor-traceability --stage build-and-test`, run on
2026-11-22. This scope has no Units. Code Generation owns every row.

**Verdict: FAIL.** Two IDs are not built yet: FR6.2 and FR6.3. Both wait on
the user read of the lessons, which comes before the E55 close.

| ID | Covered | Owning stage | Target file |
|---|---|---|---|
| FR1.1 to FR1.4 | Yes | code-generation | `docs/notes/2026-11-22-vibe-coding-lesson-plan.md` |
| FR2.1 to FR2.5 | Yes | code-generation | `jira.md` |
| FR3.1 | Yes | code-generation | `domain/src/lessons/vibe_coding.ts` |
| FR3.2 | Yes | code-generation | `domain/src/lessons/groups.ts` |
| FR3.3 | Yes | code-generation | `domain/src/lessons/index.ts` |
| FR3.4 | Yes | code-generation | `domain/tests/lessons.test.ts` |
| FR4.1 to FR4.5 | Yes | code-generation | `domain/src/lessons/vibe_coding.ts` |
| FR5.1, FR5.2 | Yes | code-generation | `domain/src/lessons/vibe_coding.ts` |
| FR5.3 | Yes | code-generation | `server/src/domain/dist/lessons/vibe_coding.js` |
| FR5.4 | Yes | code-generation | `docs/notes/2026-11-22-vibe-coding-lesson-plan.md` |
| FR6.1 | Yes | code-generation | `construction/code-generation/code-summary.md` |
| FR6.2 | **No** (Deferred) | code-generation | The tickets and E55 are marked done after the user read |
| FR6.3 | **No** (Deferred) | code-generation | The user reads the lessons (`writing-a-lesson`, step 8) |
| NFR1, NFR2, NFR4 | Yes | code-generation | `domain/src/lessons/vibe_coding.ts` |
| NFR3 | Yes | code-generation | `construction/code-generation/code-summary.md` |

## Uncovered

- FR6.2: the tickets QUIZ-783 to QUIZ-791 and E55 are still open in `jira.md`.
- FR6.3: the user has not read the 26 lessons yet.
