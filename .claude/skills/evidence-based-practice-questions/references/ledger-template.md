# Ledger template

One file per area at `docs/research/practice/<area>.md`.

The claims ledger is the payload. Everything else exists to make its grades
defensible and to tell the next run what to do.

Section headings are load-bearing, because `validate-ledger.mjs` finds content by
them. Do not rename `## Claims ledger`, `## Research log`, `## Open gaps` or
`## Sources`.

---

```markdown
# <Area>: Practice Evidence

- **Area:** `devops`
- **Banks:** `domain/src/devops-questions/{sre,platform,staff}.ts`
- **Maturity:** L1
- **Passes:** 1
- **Last researched:** YYYY-MM-DD

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| devops-01 | Deployment frequency and stability improve together rather than trading off | strong | — | [1][2] | — |
| devops-04 | Heavier change-approval processes do not reduce change failure rate | strong | Regulated contexts unexamined | [3] | `staff.ts#4:key` |
| devops-12 | Adopting Kubernetes improves delivery performance | folklore | — | — | `staff.ts#4:distractor` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-09 | L1 | 5 | 14 claims, ungraded |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `software delivery performance deployment frequency lead time change failure rate`
- `continuous delivery practices organizational performance empirical study`

## Open gaps

What the next pass should target, and why.

## Sources

1. [Paper Title](https://consensus.app/papers/details/…) (Authors, Year, Journal)
```

## Column rules

- **ID**: `<area>-NN`, zero-padded, assigned in order of first appearance.
  Never reused, never renumbered. A wrong claim becomes grade `retired`.
- **Claim**: one sentence, stated precisely enough to be gradable. "CI is
  good" is not a claim; "continuous integration reduces lead time" is.
- **Grade**: one of the six in `grading-rubric.md`.
- **Boundary**: where the claim stops holding. `—` until the L3 pass fills it.
- **Sources**: `[N]` references into the Sources list. Empty for `folklore`
  and `unsupported`.
- **Questions**: comma-separated `<file>#<index>:<role>`, role one of `key`,
  `d`, `distractor`. `—` when no question uses the claim. Index is 1-based
  within the tier file. A question found (at L4) to key a `folklore` or
  `contested` claim cannot be recorded here, since `folklore`/`contested` as `key`
  is invalid by design and the validator rejects it. Report that defect as
  prose in `## Open gaps` instead.