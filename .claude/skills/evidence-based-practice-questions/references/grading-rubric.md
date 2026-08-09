# Evidence grades

Every claim in a ledger carries exactly one grade.

| Grade | Meaning |
|---|---|
| `strong` | Multiple independent studies, a meta-analysis, or large-sample longitudinal work converge on the claim |
| `moderate` | Two or more consistent studies, or one large well-designed study, with no credible contradiction found |
| `contested` | Credible studies disagree; a boundary condition decides which way it goes |
| `folklore` | Widely asserted in practice; no empirical support returned, and possibly contradicted |
| `unsupported` | The research consulted was silent. A statement about coverage, not about truth |
| `retired` | The claim was wrong or was superseded. Kept in place so its ID is never reused |

## `folklore` and `unsupported` are not the same

`folklore` means the claim was searched for and the literature did not back it.
That is a finding, and a useful one — it is exactly what a confident but
under-informed practitioner believes.

`unsupported` means nothing relevant came back either way. It is a gap in
coverage, and it says nothing about whether the claim is true.

Merging them destroys the distinction the whole skill runs on. Do not grade
something `folklore` because a search was shallow.

## How grades map to question parts

This is the mechanism that makes the quiz measure distance from the evidence
rather than vocabulary.

| Question part | Grade required | Why |
|---|---|---|
| Keyed answer `c` | `strong` or `moderate` | The candidate is being marked right or wrong against it |
| Partial credit `d` | `strong` or `moderate` | A defensible reading that misses a boundary condition |
| Distractors `a` `b` `e` `f` | `folklore` preferred | What an under-informed practitioner actually believes beats an invented wrong answer |
| Any part | never `unsupported` | Nothing is known — it can be neither keyed nor confidently marked wrong |

**At least one distractor per authored question should be a graded `folklore`
claim.** A question whose wrong answers are all invented tests recall; a
question whose wrong answers are real widespread beliefs tests calibration.

## `contested` as a keyed answer

Permitted only where the keyed answer *is* that the evidence is mixed and the
boundary condition decides. This is rare and the validator rejects it — the
legitimate case is approved by a human overriding the check, not by weakening
the check.

## Worked examples

| Claim | Grade | Why |
|---|---|---|
| Deployment frequency and stability improve together rather than trading off | `strong` | Large-sample survey work across many years converges |
| Adopting Kubernetes improves delivery performance | `folklore` | Widely assumed; the evidence is about practices, not the tool |
| Pair programming reduces defect density | `contested` | Studies disagree; task complexity and pair experience decide |
| Service meshes reduce incident rate | `unsupported` | No study returned either way |