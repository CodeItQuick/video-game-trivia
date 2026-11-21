# Unit Story Map

`stories.md` was not produced (User Stories was skipped), so the rows are keyed by the `FR{n}.{m}` IDs from `requirements.md`.

| ID | Unit | Directory |
|----|------|-----------|
| FR1.1 | U1 | u1-lesson-plan |
| FR1.2 | U1 | u1-lesson-plan |
| FR1.3 | U1 | u1-lesson-plan |
| FR1.4 | U1 | u1-lesson-plan |
| FR2.1 | U1 | u1-lesson-plan |
| FR2.2 | U1 | u1-lesson-plan |
| FR2.3 | U1 | u1-lesson-plan |
| FR3.1 | U2 | u2-context-retrieval-lessons |
| FR3.2 | U2 | u2-context-retrieval-lessons |
| FR3.3 | U2 | u2-context-retrieval-lessons |
| FR4.1 | U2 | u2-context-retrieval-lessons |
| FR4.2 | U2 | u2-context-retrieval-lessons |
| FR4.3 | U2 | u2-context-retrieval-lessons |
| FR4.4 | U2 | u2-context-retrieval-lessons |
| FR5.1 | U2 | u2-context-retrieval-lessons |
| FR5.2 | U2 | u2-context-retrieval-lessons |
| FR5.3 | U2 | u2-context-retrieval-lessons |
| FR6.1 | U2 | u2-context-retrieval-lessons |
| FR6.2 | U2 | u2-context-retrieval-lessons |
| FR6.3 | U2 | u2-context-retrieval-lessons |
| FR6.4 | U2 | u2-context-retrieval-lessons |

## Cross-Cutting Rows

The NFRs apply to both Units: NFR1 (tests, build, lint after each ticket), NFR3 (commit notation), NFR4 (no push) and NFR5 (ASD-STE100 prose). NFR2 (coverage) applies to U2 only, because U1 changes no code.

## Implementation Order Within Each Unit

- **U1:** the plan note (FR1), then the epic (FR2.1, FR2.2), then the stop for approval (FR2.3).
- **U2:** the first ticket opens the area (FR3), then the later batches (FR4) with a read for each (FR5), then the close (FR6).

## Coverage

Every FR sub-requirement maps to one Unit, and each Unit has rows.
