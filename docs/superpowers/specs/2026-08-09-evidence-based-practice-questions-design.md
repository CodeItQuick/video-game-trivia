# Evidence-Based Practice Questions — Design

- **Date:** 2026-08-09
- **Status:** approved for planning
- **Skill name:** `evidence-based-practice-questions`
- **First area:** `devops`

## Problem

The technical question banks test whether a candidate can recall what a tool is.
They do not test whether the candidate's beliefs about *practice* match what the
empirical literature actually shows.

Sampling all 40 `devops_questions` items makes the gap concrete. The questions
are tool recall — "What is a Kubernetes Pod?", "What is a Dockerfile?", "What is
a Helm chart?". The evidence base for software delivery is about delivery
performance: deployment frequency, lead time, change failure rate, trunk-based
development, loosely-coupled architecture, team culture. Of 40 questions, roughly
four touch anything the research speaks to.

The result is a quiz that measures tool vocabulary and calls it DevOps
competence, while the things that are actually known to predict delivery
performance go untested.

`research-backed-questions` solved the analogous problem for work-style, but is
deliberately scoped away from these banks: peer-reviewed psychometrics cannot
adjudicate what a unit test is. A different evidence base — empirical software
engineering — can adjudicate practice claims, and needs its own skill.

## Goals

1. Establish, per area, what the empirical literature supports about practice —
   with citations.
2. Grade each claim by evidence strength, so folklore is distinguishable from
   findings.
3. Make repeated runs accumulate. Run three must do different work from run one.
4. Produce questions that measure a candidate's distance from the evidence,
   using folklore as distractors and findings as keyed answers.

## Non-goals

- Verifying that existing keyed answers are factually correct. That is a real
  defect in these banks (a `frontend` question keys vendor-bundle splitting as
  *wrong* when it is a genuine form of code splitting) but it is a separate
  concern and does not need a research skill.
- Question *form* — guessability, answer length, tone. Owned by
  `sharpening-quiz-questions`.
- Tier or MMR calibration.
- Any area without an empirical practice literature.

## Scope

**In, in priority order:** `devops`, `software_testing`, `code_quality`.

**Out, permanently:**

| Area | Why |
|---|---|
| `dsa` | Mathematics. Correctness is proved, not studied. |
| `frontend` | API facts and browser behaviour, not practice claims. |
| `general_questions` | Trivia. |
| `work_style` | Owned by `research-backed-questions`. |
| `dev_personality_questions` | MBTI. Its literature is largely critical of the instrument itself — a different and more awkward problem. |

**Out at the tier level: the rookie tier of every in-scope area.** Tool
vocabulary is the right thing to test at the entry tier, and evidence-based
practice questions are largely unanswerable by someone that junior — a candidate
who has never run a delivery pipeline cannot meaningfully hold a belief about
what predicts delivery performance. `devops_questions/rookie.ts` is therefore
never rewritten by this skill, and the L4 pass maps claims only to `sre.ts`,
`platform.ts` and `staff.ts`. The equivalent entry tier in `software_testing`
and `code_quality` is excluded on the same grounds when those areas start.

**Deferred, pending evidence:** `agile`, `security`, `system_design`. Team
effectiveness research is solid and framework claims mostly are not; security is
largely standards rather than findings; system design is practitioner consensus.
Each may qualify later — the L1 pass is cheap and will reveal whether there is
enough to grade.

## Seam with existing skills

Three skills, no overlap. Order of operations is evidence → substance → form.

| Skill | Question it answers | Banks |
|---|---|---|
| `evidence-based-practice-questions` | Is this worth testing, per the evidence? | Technical practice areas |
| `research-backed-questions` | Does this item measure its construct? | `work_style` only |
| `sharpening-quiz-questions` | Can the answer be guessed from form? | Any `RawQuestion` bank |

This skill runs first and hands off to `sharpening-quiz-questions` once the
substance is settled.

## The artifact

One file per area: `docs/research/practice/<area>.md`.

The claims ledger is the payload. Everything else exists to make the grades in
it defensible and to tell the next run what to do.

### Structure

```markdown
# <Area> — Practice Evidence

- **Area:** `devops`
- **Banks:** `domain/src/devops_questions/{rookie,sre,platform,staff}.ts`
- **Maturity:** L2
- **Passes:** 2 (see Research log)
- **Last researched:** YYYY-MM-DD

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| devops-01 | Deployment frequency and stability improve together rather than trading off | strong | — | [1][2] | — |
| devops-04 | Heavier change-approval processes do not reduce change failure rate | strong | External regulatory contexts unexamined | [3] | `staff.ts#4:key` |
| devops-07 | Trunk-based development predicts higher delivery performance | moderate | Team size >50 unclear | [2][5] | `staff.ts#4:d` |
| devops-12 | Kubernetes adoption improves delivery performance | folklore | — | — | `staff.ts#4:distractor` |

## Research log

| Pass | Date | Level reached | Queries run | Added |
|---|---|---|---|---|
| 1 | YYYY-MM-DD | L1 | 5 (see below) | 14 claims, ungraded |
| 2 | YYYY-MM-DD | L2 | 6 | Graded 14, added 3 |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `deployment frequency lead time software delivery performance`
- ...

## Open gaps

What the next pass should target, and why.

## Sources

Numbered, exactly as the connector returned them.
```

### Claim IDs

`<area>-NN`, zero-padded, assigned in order of first appearance and **never
reused or renumbered**. Question references point at them, so a renumber
silently breaks traceability. A claim that turns out to be wrong is marked
`retired` in place rather than deleted, keeping IDs stable.

### Question references

The `Questions` column records both which question uses a claim and **what role
it plays in it**, as `<file>#<index>:<role>` where role is one of:

| Role | Meaning |
|---|---|
| `key` | The claim is what the keyed answer `c` asserts |
| `d` | The claim backs the partial-credit answer |
| `distractor` | The claim appears as one of `a`/`b`/`e`/`f` |

The role is what makes the grade rules checkable — a `folklore` claim appearing
as `distractor` is the design working, and the same claim appearing as `key` is
the defect the validator must catch.

### Evidence grades

| Grade | Meaning |
|---|---|
| `strong` | Multiple independent studies, a meta-analysis, or large-sample longitudinal work converge |
| `moderate` | Two or more consistent studies, or one large well-designed study, with no credible contradiction found |
| `contested` | Credible studies disagree; boundary conditions decide the answer |
| `folklore` | Widely asserted in practice; no empirical support returned, and possibly contradicted |
| `unsupported` | The research consulted was silent. A statement about coverage, not about truth |

`folklore` and `unsupported` are different and must not be merged. `folklore`
means the claim was searched for and the literature did not back it.
`unsupported` means nothing relevant came back either way.

### How grades map to question parts

This is the mechanism that makes the quiz measure distance from the evidence:

- **Keyed answer (`c`)** — must rest on a `strong` or `moderate` claim.
- **Partial credit (`d`)** — a defensible reading of the same claim that misses a
  boundary condition.
- **Distractors (`a`, `b`, `e`, `f`)** — `folklore` claims are the best possible
  distractors, because they are what an under-informed but confident
  practitioner actually believes. At least one distractor per question should be
  a graded `folklore` claim rather than an invented wrong answer.
- **`contested` claims** may key a question only where the keyed answer is that
  the evidence is genuinely mixed and the boundary condition decides.
- **`unsupported` claims** may not be used in any role. Nothing is known about
  them, so they can neither be keyed nor confidently marked wrong.

## Maturity ladder

An area sits at one level. A run advances it exactly one rung, or deepens it in
place where the level is not yet complete. Never more than one rung per run —
the failure mode is a pass that races to L4 with fourteen ungraded claims.

| Level | What a run at this level does |
|---|---|
| **L0** | Unresearched. No file exists. |
| **L1** | Landscape. Enumerate the area's major practice claims. Ungraded, but each one stated precisely enough to be gradable. |
| **L2** | Graded. Attach an evidence grade and sources to every claim. Add claims discovered while grading. |
| **L3** | Bounded. For each `strong`/`moderate` claim, find the conditions under which it stops holding — team size, domain, org maturity, regulatory context. Fills the Boundary column. Resolves `contested` rows into their conditions. |
| **L4** | Question-ready. Map claims to existing bank questions. Report uncovered claims and questions resting on `folklore`. A question found to key a `folklore` or `contested` claim cannot be recorded as a `Questions` row — that shape is invalid by design and the validator rejects it — so it is reported as prose in `## Open gaps` instead. |

## Workflow

### 1. Read the existing note

If the area has a file, read it first — the maturity level and the query log
determine what this run does. **A run must not repeat a logged query.**

### 2. Research

Query the Consensus connector. Run **two at a time**: batches of three reliably
rate-limit, and a rate-limited call is not a null result — re-run it rather than
recording the area as under-sourced.

The citation rule is inherited unchanged: **no citation that did not come back
from a tool call.** An area that returns nothing usable is recorded as such.

### 3. Update the ledger

Append claims, grades, boundaries, sources. Append a Research log row and the
verbatim queries. Update the maturity level. Write the Open gaps section for the
next run.

### 4. Validate and commit

Run `validate-ledger.mjs`. Commit the note.

### 5. Stop

Report new and changed claims, and at L4 the uncovered-claim and folklore-backed
question lists. **Do not open a file in `domain/src/`.**

### 6. Author questions (only on explicit instruction)

A separate invocation. One tier file per invocation, prompting between files.
Replacing existing tool-recall questions is in scope — the tiers are full at 10
questions each, so evidence-based questions displace rather than accumulate.

Then, from `domain/`:

```bash
npm test -- --run && npm run build && npm run lint
```

and re-run both validators. Hand off to `sharpening-quiz-questions` for form.

## Invariants

- **No `RawQuestion` schema change.** Traceability is the ledger's `Questions`
  column. A `claims` field would ripple into the questioner, its tests, and the
  committed dist for no gain.
- **Tier files hold exactly 10 questions.** `c` stays fully correct, `d` stays
  partial credit — `TieredQuestioner.answer()` depends on both.
- **`domain/src` is the source.** `server/src/domain/dist/` is build output,
  changed only by `npm run build` in `domain/`.
- **No citation that did not come back from a tool call.**
- **Every keyed answer traces to a `strong` or `moderate` claim.** Structurally
  prevents adding a question the evidence does not support.
- **Claim IDs are never reused or renumbered.**
- **One rung per run.**

## Tooling

`scripts/validate-ledger.mjs`, alongside the existing `validate-bank.mjs`:

- Claim IDs unique and well-formed; no ID appears twice
- Every source number cited in the ledger resolves to a Sources entry
- Every `Questions` reference resolves to a real file, question index, and role
- **No `folklore` or `contested` claim is referenced as `key`**, and no
  `unsupported` claim is referenced in any role
- Every question carrying a `key` reference traces to a `strong` or `moderate`
  claim — the same rule from the other direction
- Maturity level is consistent with the ledger (e.g. L2 means no ungraded rows,
  L3 means no empty Boundary on a `strong`/`moderate` row)
- Research log has a row per pass and the query list is non-empty

The `contested`-as-key exception in the grading rules is deliberately *not*
encoded: the validator rejects it, and the rare legitimate case is approved by a
human overriding the check rather than by weakening it.

Exits non-zero on failure, matching `validate-bank.mjs`.

## Skill layout

```
.claude/skills/evidence-based-practice-questions/
├── SKILL.md
├── references/
│   ├── ledger-template.md
│   ├── consensus-queries.md      # query patterns per level, citation rule
│   └── grading-rubric.md         # the five grades, with worked examples
└── scripts/
    └── validate-ledger.mjs
```

## First area: devops

Expected shape of the first pass (L0 → L1), based on the bank sample:

- 30 questions are in scope across `sre.ts`, `platform.ts` and `staff.ts`;
  `rookie.ts` is excluded. They are almost entirely tool recall, so L4 will
  report heavy uncovered-claim counts and several `folklore`-backed questions.
- Candidate claims to enumerate at L1 centre on delivery performance
  (deployment frequency, lead time, change failure rate, restore time), delivery
  practices (trunk-based development, continuous delivery, test automation),
  architecture (loose coupling, team autonomy), and culture (Westrum,
  post-incident review).
- Existing questions most likely to survive: error budgets, blameless
  post-mortems, chaos engineering, observability strategy.
- Existing questions most likely to be displaced: "What is a Kubernetes Pod?",
  "What is a Dockerfile?", "What is a Helm chart?".

None of this is a finding. It is the hypothesis the L1 pass tests, recorded here
so a later reader can see whether the research confirmed it.

## Open questions

- **Grade drift.** Nothing currently forces a re-check of a `strong` claim years
  later. A staleness column may be needed once an area has several passes.
- **Cross-area claims.** Test automation appears in both `devops` and
  `software_testing` evidence. Whether that is one claim referenced twice or two
  claims is unresolved; defer until `software_testing` starts.
- **Folklore-backed questions aren't tracked between runs.** Routing the L4
  finding through `## Open gaps` prose keeps the `Questions`-row invariant
  clean, but it means a folklore-backed question is not structurally tracked
  in the ledger from one pass to the next; a future diagnostic role (distinct
  from the three keyable roles) could change that if the loss proves to
  matter in practice.