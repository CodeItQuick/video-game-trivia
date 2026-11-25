# Cross-Unit Traceability: AI-Assisted Workflow Lessons

**Verdict: PASS.** Express scope, no Units. All 30 requirement IDs are covered. No ID is uncovered.

Source: `aidlc engine sensor-traceability --stage build-and-test`.

| ID | Owning stage | Target file |
|---|---|---|
| FR1.1 to FR1.5 | code-generation | `docs/notes/2026-11-24-ai-workflow-lesson-plan.md` |
| FR2.1 to FR2.5 | code-generation | `jira.md` |
| FR3.1 | code-generation | `domain/src/lessons/ai_workflow.ts` |
| FR3.2 | code-generation | `domain/src/lessons/groups.ts` |
| FR3.3 | code-generation | `domain/src/lessons/index.ts` |
| FR3.4 | code-generation | `domain/tests/lessons.test.ts` |
| FR4.1 to FR4.3, FR4.5 | code-generation | `domain/src/lessons/ai_workflow.ts` |
| FR4.4 | code-generation | `domain/src/lessons/boss-fight.ts` |
| FR5.1 to FR5.4 | code-generation | `domain/src/lessons/ai_workflow.ts` |
| FR6.1 to FR6.3 | code-generation | `jira.md` |
| NFR1 | code-generation | `scripts/check-lessons.mjs` |
| NFR2 | code-generation | `domain/src/lessons/ai_workflow.ts` (step pages checked in Chromium at 1280 px and 375 px) |
| NFR3 | code-generation | `domain/tests/lessons.test.ts` |
| NFR4 | code-generation | `domain/src/lessons/ai_workflow.ts` |

## Uncovered elements

None.
