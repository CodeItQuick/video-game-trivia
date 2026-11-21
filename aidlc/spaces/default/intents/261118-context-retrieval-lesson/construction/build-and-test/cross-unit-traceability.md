# Cross-Unit Traceability

**Verdict: Fail.** `aidlc engine sensor-traceability --stage build-and-test` reports 21 of 26 ids covered. NFR1 to NFR5 are uncovered, because no unit maps them in its `traceability.json`. The Target Verification Matrix in `build-and-test-summary.md` gives evidence for NFR1 to NFR4 and marks NFR5 `Unverified`.

## Coverage by ID

| ID | Covered | Owning Unit | Target File |
|----|---------|-------------|-------------|
| FR1.1 | Yes | u1-lesson-plan | `docs/notes/2026-11-21-context-retrieval-lesson-plan.md` |
| FR1.2 | Yes | u1-lesson-plan | `docs/notes/2026-11-21-context-retrieval-lesson-plan.md` |
| FR1.3 | Yes | u1-lesson-plan | `docs/notes/2026-11-21-context-retrieval-lesson-plan.md` |
| FR1.4 | Yes | u1-lesson-plan | `docs/notes/2026-11-21-context-retrieval-lesson-plan.md` |
| FR2.1 | Yes | u1-lesson-plan | `jira.md` |
| FR2.2 | Yes | u1-lesson-plan | `jira.md` |
| FR2.3 | Yes | u1-lesson-plan | `NOW.md` |
| FR3.1 | Yes | u2-context-retrieval-lessons | `domain/src/lessons/context_retrieval.ts` |
| FR3.2 | Yes | u2-context-retrieval-lessons | `domain/tests/lessons.test.ts` |
| FR3.3 | Yes | u2-context-retrieval-lessons | `domain/src/lessons/context_retrieval.ts` |
| FR4.1 | Yes | u2-context-retrieval-lessons | `domain/src/lessons/context_retrieval.ts` |
| FR4.2 | Yes | u2-context-retrieval-lessons | `domain/src/lessons/context_retrieval.ts` |
| FR4.3 | Yes | u2-context-retrieval-lessons | `domain/src/lessons/groups.ts` |
| FR4.4 | Yes | u2-context-retrieval-lessons | `server/src/domain/dist/lessons/context_retrieval.js` |
| FR5.1 | Yes | u2-context-retrieval-lessons | `docs/notes/2026-11-21-context-retrieval-lesson-plan.md` |
| FR5.2 | Yes | u2-context-retrieval-lessons | `docs/notes/2026-11-21-context-retrieval-lesson-plan.md` |
| FR5.3 | Yes | u2-context-retrieval-lessons | `docs/notes/2026-11-21-context-retrieval-lesson-plan.md` |
| FR6.1 | Yes | u2-context-retrieval-lessons | `domain/src/lessons/context_retrieval.ts` |
| FR6.2 | Yes | u2-context-retrieval-lessons | `jira.md` |
| FR6.3 | Yes | u2-context-retrieval-lessons | `NOW.md` |
| FR6.4 | Yes | u2-context-retrieval-lessons | `jira.md` |
| NFR1 | No | none | none |
| NFR2 | No | none | none |
| NFR3 | No | none | none |
| NFR4 | No | none | none |
| NFR5 | No | none | none |

## Uncovered Elements

- **NFR1 to NFR4.** These are rules for the whole intent, not work that one unit builds, so no unit claimed them. `build-and-test-summary.md` gives the evidence for each one, and each one is `Met` there.
- **NFR5.** No check measures it, and it conflicts with the `writing-a-lesson` rule on the blog voice. It is `Unverified`.
