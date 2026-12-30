# Backlog — Quizzes and Question Banks

> Epics: E3, E4, E12, E15. The index of all epics and the rules are in [README.md](README.md).

---

## E3 — Question Banks

### QUIZ-247 · A stem shared by two banks makes one of them show the other's evidence
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-30, with the durable fix from the criteria below in place of rewording the stems. The generated
`citationsByStem` keeps the citations of every area that shares a stem, and each `TieredQuestioner` takes only those of
its own area. 61 questions showed the evidence of another area before: 60 in researched banks, and "What's the risk?"
in the developer bank, which made `server/tests/belief-audit.test.js` fail at random on PR 399.
`domain/tests/citation-area.test.ts` checks every question of every bank. Two banks can now share a stem, so the
generator does not refuse it and no stem was reworded.

**Discovered by:** QUIZ-239 on 2026-09-10, when a rewritten DevOps question's
citation silently failed to appear

**See also:** QUIZ-1169, filed on 2026-12-21, links each citation to its bank in the
database. That is the durable change that the acceptance criteria below ask for.

`generate-citations.mjs` keys the generated file by question stem alone, in a
single global namespace: `citationsByStem` maps a stem to its citations with no
area in the key. The generator **does** fail when two questions inside one area
share a stem, at the check that reports "share an identical question stem, so
citations cannot be keyed by text". It does not check across areas. When two
banks use the same stem, the last area written wins and the other's citations are
silently discarded.

**This is live and it is not small.** Measured on 2026-09-10 across every bank:

- **49 stems are shared by two or more banks.**
- **47 of those are cited**, so 47 stems currently resolve to one area's evidence
  while another area's question carries the same words.
- `What should you conclude?` is owned by four banks — code quality,
  observability, software testing and system design — and resolves to
  observability. The other three lose their evidence.

The affected banks are the four that E16 to E19 grew to 400 questions, which is
where the short interrogative stems come from. `converting-a-bank-to-categories`
already warns that short stems collide; the warning is scoped to one bank and the
collision is not.

**Two distinct symptoms, and the second is worse:**

1. A question shows **no** Evidence panel although its ledger reference resolves
   and `validate-citation-wiring.mjs` reports the area enabled.
2. A question shows **another bank's** Evidence panel. Before QUIZ-239 reworded
   six DevOps stems, two system design questions were displaying DevOps claims:
   `What does the evidence favour?` resolved to `devops-06` and `devops-20`, and
   `What does the evidence report?` to `devops-02`. Rewording the DevOps side
   returned both to `system_design-02` and `system_design-94`.

**Nothing catches it.** The ledger validates, the citation wiring validates, the
build is green and every test passes. It is QUIZ-226's family — a key that is not
unique — arriving through the global namespace rather than through a positional
index.

**DevOps is clean as of QUIZ-239** and holds zero cross-bank stem collisions. The
other banks are not, and every authoring round in any bank can add more.

**Acceptance Criteria:**
- `generate-citations.mjs` fails on a stem shared across areas, with the same
  clarity as the existing within-area check, naming both areas and both files
- The 47 existing collisions are resolved by rewording stems, and the ledger
  references are positional so no reference needs editing
- A note records which area each contested stem belonged to before the fix, so a
  reader can tell a repair from a regression
- Consider keying the generated file by area and stem rather than stem alone,
  which removes the class rather than the instances. That is a larger change and
  it is the durable one
- `converting-a-bank-to-categories` gains the cross-bank half of its
  duplicate-stem mistake

---

### QUIZ-248 · validate-quiz.mjs reports FAIL for every converted bank
**Type:** Tech Debt | **Priority:** P3 | **Status:** ⬜ Not started

**Discovered by:** QUIZ-241 running the quiz gate on DevOps after round 1

`validate-quiz.mjs` was written for `adding-a-quiz`, where a new bank has four
tier files and ten questions a tier. It asserts both, so it reports FAIL for
every bank a depth epic has grown:

```
FAIL  code-quality      missing: 5 tier files, expected 4
                        missing: 400 questions, expected 40 (10 per tier)
FAIL  observability     the same
FAIL  devops            the same, at 112
```

The fifth file it counts is the `*-categories.ts` declaration, which is not a
tier. The question count is a floor mistaken for an equality.

**The cost is that the gate stops being run.** Three banks now fail it for
succeeding, and E18 and E19 both shipped past it. A check that is red when
everything is right teaches people to skip it, and the accident it was written
for — a quiz wired to the lobby with no bank behind it — is still worth catching.

**Acceptance Criteria:**
- The tier-file count ignores `*-categories.ts`
- The question count is a minimum of ten a tier rather than exactly ten
- `validate-quiz.mjs` passes for `devops`, `code-quality`, `observability`,
  `software-testing` and `system-design`, and still fails for a quiz registered
  with no bank

---

### QUIZ-265 · Land the authoring-round scripts in a skill
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-13, as E22's second step. Four scripts under
`.claude/skills/converting-a-bank-to-categories/scripts/`, each taking a bank
directory or a ledger path like their neighbours:

| Script | Job | Refuses |
|---|---|---|
| `append-questions.mjs` | appends a batch to the tier arrays and writes each `<file>#<index>:key` into the ledger | a stem any of the seventeen bank directories already holds, or a batch that repeats one |
| `level-answers.mjs` | rewrites named wrong answers of named questions | an index below `--from`, or any fix that names `c` |
| `citation-entry-diff.mjs` | compares the generated citations file entry by entry against a git revision | exits 1 on any changed or removed entry |
| `claim-usage.mjs` | per line, which claims have a free slot under the ceiling | nothing; it reports |

The stem check reads every `*_questions/*.ts` under `domain/src`, so it runs
across every bank and not only the one being grown. Three tests in
`round-scripts.test.mjs` cover the two refusals and one append; run them with
`node --test`. The skill's step 7 names all four in order.

**What was not rebuilt:** the scratchpad versions themselves, which no session
can reach. These are rewritten from the ticket's description and E21's round
notes, and the append renders a question in the same shape the tier files
already use.

**Discovered by:** running E21's five rounds on 2026-09-11

Every round of 72 questions needed four scripts that exist only in a session
scratchpad: an append script that refuses a stem already used in any of the
fourteen banks and writes the ledger references by index; a levelling script
that rewrites wrong answers for a named key and searches only from the round's
first index, after an unbounded version touched a round-2 question; an
entry-level comparison of `practice-citations.ts` against `HEAD`, because a line
diff reported 37 removals that were only reordering; and a per-line claim-usage
report against the ceiling of five.

**What it cost:** every round collided on six to twenty first-draft stems and
needed 17 to 35 answers levelled. Without the stem check, QUIZ-247's defect
recurs on the first draft, which QUIZ-258 showed. E22 on Security will need all
four on its first round.

**Acceptance Criteria:**
- The four scripts live under `.claude/skills/converting-a-bank-to-categories/scripts/`
  or `sharpening-quiz-questions/scripts/`, whichever owns the check, and take a
  bank directory and a ledger path like their neighbours
- `converting-a-bank-to-categories` names them in its round procedure
- The stem check runs across every bank, not only the one being grown

---

### QUIZ-010 · Author System Design question bank (40+ questions)
**Type:** Content | **Priority:** P1 | **Status:** ✅ Done

**Shipped, reopened, and closed again 2026-08-30.** The bank shipped long ago and
was reopened because seven questions carried a single tag against its own two-tag
criterion. QUIZ-064 replaced all 40 questions and every one now carries two tags,
so the criterion is met and `validate-quiz.mjs` reports `PASS system-design`.
Verified against the code, not against the commit that closed QUIZ-064.

Questions covering: distributed systems, CAP theorem, database selection, caching strategies, API design, scalability patterns, load balancing, microservices vs monolith trade-offs.

**Format:** Same 6-answer format as `senior_dev.ts`. Difficulty tiers: architect / principal / staff / distinguished.

**Acceptance Criteria:**
- Minimum 40 questions across 4 difficulty tiers (10 each)
- Each question has at least 2 relevant `tags`
- Questions are loaded and served by a `SystemDesignQuestioner`

**Reopened 2026-08-29.** The bank shipped and was marked complete, but it fails
its own second criterion: seven questions in `system_design_questions/` carry a
single tag. `validate-quiz.mjs` reports `FAIL system-design` for exactly this.

The criterion matters because tags drive the strongest and weakest topic
sections, and `getStrongestTopics` ignores any tag with fewer than two
questions, so a single-tag question is invisible in the result. `security` has
the same defect on one question; `devops` and `agile` were fixed in `d229eec`.

Shipped is not done. Closing this means giving those seven questions a genuine
second tag, not relabelling the ticket.

---

### QUIZ-011 · Author DevOps & Cloud question bank (40+ questions)
**Type:** Content | **Priority:** P1 | **Status:** ✅ Done

Questions covering: CI/CD pipelines, container orchestration (Kubernetes), cloud provider services (AWS/Azure/GCP), infrastructure-as-code, observability, incident management.

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

---

### QUIZ-012 · Author Agile & Team Practices question bank (40+ questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

Questions covering: scrum ceremonies, sprint planning, kanban flow, estimation techniques, retrospective formats, team health metrics, delivery metrics (cycle time, DORA).

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

---

### QUIZ-013 · Author Security Awareness question bank (40+ questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

Questions covering: OWASP Top 10, secure coding practices, authentication/authorisation patterns, common CVE patterns, encryption fundamentals, supply chain security.

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

---

### QUIZ-014 · Author Data Structures & Algorithms question bank (40+ questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

Questions covering: time/space complexity, sorting algorithms, trees/graphs, dynamic programming, common interview patterns.

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

---

### QUIZ-015 · Author Frontend Specialisation question bank (40+ questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

Questions covering: accessibility (WCAG), browser rendering pipeline, performance optimisation, modern CSS, web APIs, framework-agnostic component architecture.

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

---

### QUIZ-016 · Author Code Quality & Clean Code question bank (40+ questions)
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done

Questions covering: SOLID principles, refactoring patterns, code smells, test-driven development, design patterns, coupling/cohesion.

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

**Shipped:** `domain/src/code_quality_questions/` — `clean_coder.ts`,
`code_reviewer.ts`, `principal_engineer.ts`, `software_craftsperson.ts`, 10
questions each, every question carrying at least 2 tags.

`docs/research/practice/code_quality.md` exists at maturity L1, so the area has
a claims ledger but no graded claims and no question keys it yet.

---

### QUIZ-017 · Author Leadership & Communication Style personality bank (24+ questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

A Likert-scale personality assessment (like MBTI) focused on leadership and communication preferences. Dimensions: Directive vs Facilitative, Analytical vs Intuitive, Task-Focused vs People-Focused, Assertive vs Collaborative.

**Acceptance Criteria:**
- Minimum 24 questions (6 per dimension)
- Compatible with `MBTIQuestioner`-style Likert scoring

---

### QUIZ-047 · Author Software Testing Practices question bank (40+ questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

Questions covering: unit vs integration vs e2e testing, TDD/red-green-refactor, mocking and test doubles, test coverage metrics, flaky test causes and fixes, assertion design, testing pyramids, CI test strategy.

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

**Shipped:** `domain/src/software_testing_questions/` — `junior_tester.ts`,
`mid_tester.ts`, `senior_tester.ts`, `staff_tester.ts`, 10 questions each.

This is the only bank in the short form: `setup` carries the scenario, the stem
is one sentence, and every answer is 1-3 words. It is also the only area whose
questions are traced to evidence — `docs/research/practice/software_testing.md`
is at maturity L4 and 32 of the 40 questions key a graded claim, generated into
`domain/src/generated/practice-citations.ts` by `scripts/generate-citations.mjs`
and gated by `npm run build` in `domain/`.

---

### QUIZ-049 · Author Work Style & Character Traits question bank (99 questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

The authoring half of a nine-factor work-style self-assessment. The bank holds 99 questions — 11 per factor — and a sitting asks all of them (see QUIZ-050). Because every candidate answers the same instrument, factor scores are directly comparable between sittings and between candidates in a cohort; only the question order varies.

Each question is a first-person statement or a short situational scenario; answers carry a weighted score rather than being right or wrong (e.g., "You hesitate" = 3, "You refuse" = 1, "You agree immediately" = 5). Every question is tagged with exactly one of the nine factors so results can be rolled up per factor.

**Factors and bank sizes:**

| Tag | Factor | Bank size |
|-----|--------|-----------|
| `patience` | Patience | 11 |
| `communication` | Good Communication Skills | 11 |
| `cooperation` | Cooperation with Peers | 11 |
| `do-it-now` | Do It Now Approach | 11 |
| `ownership` | Responsibility and Ownership | 11 |
| `perseverance` | Commitment and Perseverance | 11 |
| `attention-to-detail` | Attention to Detail | 11 |
| `openness-to-change` | Openness to Change | 11 |
| `locus-of-control` | Locus of Control | 11 |
| | **Total** | **99** |

Sample questions per factor (see `9-questions-example.md` for the full seed set):
- **Patience** — "If you had to share a room with a distant cousin for a week:" / "Your friend arrives 45 minutes late for an appointment:"
- **Communication** — "I show genuine interest when people are talking to me, whatever the subject may be."
- **Cooperation** — "When working in a team, I prefer to take up individual assignments."
- **Do It Now** — "I quickly lose interest in a project once it is up and running."
- **Ownership** — "I see myself as someone who does a thorough job."
- **Perseverance** — "I hold my standard even when the deadline is tight."
- **Attention to Detail** — "I just do not notice the little things that other people do."
- **Openness to Change** — "I see myself as someone who is curious about many different things."
- **Locus of Control** — "My life is controlled by accidental happenings."

**Acceptance Criteria:**
- 99 questions total, exactly 11 in every one of the nine factors
- Each question carries exactly one factor tag from the nine listed
- Answers are weighted (not correct/incorrect) — each option has a score contributing to its factor total
- Every answer set uses the same weight range (1–5), so questions within a factor are directly comparable
- Reverse-scored questions (e.g., "I see myself as someone who can be somewhat careless") are explicitly flagged so scoring can invert them
- Every factor carries at least three reverse-scored questions, so a candidate who agrees with everything cannot score high without contradicting themselves
- Questions are loaded and served by a `WorkStyleQuestioner`

**Shipped:** `domain/src/work_style_questions/` — nine factor files plus an
`index.ts` re-exporting them, 11 questions each.

Evidence review is partial: `docs/research/work-style/` holds a cited note for
`locus-of-control` only, so the other eight factors are still authored on
intuition. `research-backed-questions` owns closing that, one factor per run.

---

### QUIZ-063 · Bring the Security Awareness bank up to standard
**Type:** Content | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-092

**Shipped 2026-08-30**, four commits, one per tier file. All 40 questions were
Replace rather than Reword: every stem was "What is X?" and every `c` a 25 to 35
word definition against 10-word distractors, and a definition at three words is a
vocabulary item the short form bans.

The bank is now entirely short form, with `setup`, one-sentence stem, six 1-3
word options and an `explanation` on all 40. **0 flags on `short-form-stats.mjs`
and 0 on `question-friction.mjs` across the directory**, no dashes, 72 questions
cited across two areas, `validate-quiz.mjs` PASS on `security`, 174 tests, build
and lint green. `security` was added to `ENABLED_AREAS` so the citations resolve
and the build gate covers them.

40 claims keyed. Nine folklore distractors landed across the four tiers, short of
the one-per-question the criteria first asked for; the shortfall was accepted
deliberately and the reasoning is in `security.md` under `## Open gaps`.

**Seven keyable claims remain uncovered:** security-03, 07, 11, 18, 26, 29, 30.
They are not a defect, since the tiers are full at ten questions each and
displacing a keyed question to cover them would be a straight swap. They are
where a future question goes if one of these forty is ever retired.
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

> **Amended 2026-08-30, twice over.**
>
> **Convert to the short form**, not prose with setup and explanation bolted on.
> `setup` carries the scenario, `question` is one sentence, every answer is one to
> three words. At three words a length deviation and a grammatical shape tell
> **cannot exist**, so both gates below stop being a fight to win forty times and
> become impossible to fail. `junior_tester.ts` is the reference.
>
> Measured 2026-08-30: 40/40 length flags, 20/40 parallelism, 0 `setup`, 0
> `explanation`. And a fourth defect no gate measures — nearly every stem is
> "What is X?" or "What is the difference between X and Y?", so the bank tests
> vocabulary rather than judgement. `security_engineer.ts#1` puts a 30-word
> parenthetical definition in `c` against 10-word distractors; it is pickable
> without being read. The short form is what fixes that, not a trim.
>
> **Security now gets an evidence ledger (QUIZ-092), so this ticket keys claims.**
> The original text said "no ledger work in this ticket". That still holds — this
> ticket does not *research* — but it now *reads* the ledger and records
> references, which is what makes an explanation say what was measured rather than
> what sounds right. It cannot start until QUIZ-092 reaches L2, because only
> `strong` and `moderate` claims may key an answer.

The worst-off bank of the nine. **All 40 questions** are flagged by
`answer-length-stats.mjs`, which the skill reads as a systematic tell rather than
noise: the correct answer is consistently longer than the wrong ones, so a
candidate can score above chance without knowing any security. A further 20 are
flagged by `option-parallelism.mjs`, and no question carries a `setup` or an
`explanation`.

`sharpening-quiz-questions` owns the rewrite. Both gates and the setup and
explanation fields land in one pass per file, because trimming for length is what
creates the shape tells the second gate catches — fixing them separately means
fixing them twice.

**Value alone:** the security quiz stops being guessable from answer length, and
starts explaining itself after each answer.

**Acceptance Criteria:**
- All four `security_questions/*.ts` files are in the short form: `setup` holds
  the scenario, `question` is one sentence, all six answers are one to three
  words, and every question carries an `explanation`
- `short-form-stats.mjs` and `question-friction.mjs` pass on the directory
- No em dash, en dash, or lone colon-gloss anywhere in the bank
- Each question keys a `strong` or `moderate` claim from
  `docs/research/practice/security.md`, recorded in that claim's `Questions`
  column as `<file>#<index>:<role>`. Where no claim genuinely fits, the question
  is left uncited and the gap is named under the ledger's `## Open gaps`. A
  contrived reference is worse than an honest gap
- Distractors draw on real `folklore`-graded beliefs wherever the ledger has one
  that fits, since that is what makes a question measure calibration instead of
  recall. **Where none fits, leave the distractors invented and record the gap**
  rather than manufacturing a folklore row to fill a quota. Grading something
  `folklore` on a shallow search is the failure the rubric warns about most, and
  a contrived row costs more than a plain wrong answer. Amended 2026-08-30 after
  the first two tiers reached five of ten and two of ten; the reasoning is in
  `security.md` under `## Open gaps`
- No index is reordered or deleted. Ledger references are `file#index`, so a moved
  question silently re-points at another claim
- `npm run generate:citations`, then
  `cd domain && npm test -- --run && npm run build && npm run lint`
- **No research in this ticket.** Grading claims is QUIZ-092. This ticket reads
  the ledger and writes questions against it

**One tier file per sitting**, prompting between files, per the skill's
Short-Form Conversion process.

---

### QUIZ-064 · Bring the System Design bank up to standard
**Type:** Content | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-094

**Shipped 2026-08-30**, four commits, one per tier. All 40 questions were Replace:
every stem was "What is X?" with a long definition in `c`.

The bank is short form throughout, with `setup`, a one-sentence stem, six 1-3 word
options and an `explanation` on all 40. **0 flags on `short-form-stats.mjs` and 0
on `question-friction.mjs` across the directory**, no dashes, 112 questions cited
across three areas, `validate-quiz.mjs` PASS on `system-design`, 174 tests, build
and lint green. `system_design` added to `ENABLED_AREAS`.

**The CAP question was keying the folklore.** It marked "can guarantee at most two
of three" correct and parked the accurate statement in `d`, which is never
displayed. Three questions now cover it properly: when CAP actually binds
(`architect#1`), what explicit partition handling buys (`distinguished#1`), and
what its critics dispute (`distinguished#2`).

**A regime rule is enforced in the questions themselves.** `architect#3` and
`principal#1` compare a monolith against microservices and key opposite answers,
because replication state decides it. Both state their regime in the setup. So do
`principal#7` and its pair. A future question comparing the two without saying
whether anything is replicated should be rejected.

41 claims keyed, 6 folklore distractors placed. **Five keyable claims remain
uncovered:** system_design-04, 06, 08, 24, 39, 46. The tiers are full at ten, so
covering them means displacing a keyed question.
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

**Amended 2026-08-30 to match QUIZ-063.** Convert to the short form and key the
ledger; do not bolt `setup` and `explanation` onto the prose. Read QUIZ-063 first,
which carries the full argument for the form.

The same systematic length tell as QUIZ-063: **all 40 questions** flagged by
`answer-length-stats.mjs`, plus 10 by `option-parallelism.mjs`, and no `setup` or
`explanation` anywhere in the bank.

Worth doing beside QUIZ-063 rather than after it, since the same rewrite habit
produced both and the fix is the same shape.

**Value alone:** the system design quiz measures architectural judgement instead
of rewarding whoever notices the long option.

**Acceptance Criteria:**
- All four `system_design_questions/*.ts` files are in the short form: `setup`
  holds the scenario, `question` is one sentence, all six answers are one to three
  words, and every question carries an `explanation`
- `short-form-stats.mjs` and `question-friction.mjs` pass on the directory
- No em dash, en dash, or lone colon-gloss anywhere in the bank
- Each question keys a `strong` or `moderate` claim from
  `docs/research/practice/system_design.md`, recorded as `<file>#<index>:<role>`.
  Where none fits, the question stays uncited and the gap is named under
  `## Open gaps`
- At least one distractor per question is a real `folklore`-graded belief
- No index is reordered or deleted
- `npm run generate:citations`, then
  `cd domain && npm test -- --run && npm run build && npm run lint`
- **No research in this ticket.** That is QUIZ-094

**One tier file per sitting**, prompting between files.

**Shipped:** all four tiers in the short form against QUIZ-093's L2 ledger.
`short-form-stats.mjs` reports **0 of 40 flagged**, friction is inside budget on
every question, no em or en dashes, and `validate-quiz.mjs` passes. `dsa` added
to `ENABLED_AREAS`.

**15 of 40 questions cited, and the other 25 are the designed outcome.** They
are the mathematics: complexity of an operation, why an operation costs what it
does, the mechanics of a named algorithm. The ticket said not to force it and it
was not forced. Twelve vocabulary items ("What is Big O?", "What is a hash
table?", "What is a red-black tree?") were Replaced, because a definition
compressed to three words is exactly what the short form bans; the scenario
questions were converted and kept.

**The folklore rows landed where they should.** `junior_developer.ts#4` is
insert-into-the-middle, where the linked list has the better complexity and
loses on cache behaviour, and `principal_engineer.ts#7` is why databases index
with B-trees when red-black trees are also logarithmic. Both explanations state
outright that the complexity analysis is not wrong, only that it does not model
locality, which QUIZ-093 required and is the failure mode that would have made
this bank worse than the one it replaced.

Unplanned but worth keeping: the interviewing claims carried four questions
(`junior#1`, `software_engineer#9`, `senior#9`, `principal#1`). That cluster is
the strongest evidence in the DSA ledger and is not about algorithms at all,
which is a hint for E12 rather than for this bank.

---

### QUIZ-065 · Bring the Agile & Team Practices bank up to standard
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

**Shipped 2026-08-30**, four commits, one per tier. All 40 questions are short
form with `setup` and `explanation`, **0 flags on `short-form-stats.mjs` and 0 on
`question-friction.mjs`** across the directory, no dashes, `validate-quiz.mjs`
PASS, 135 questions cited repo-wide.

**This bank was Reword-heavy, not Replace-heavy**, unlike security and system
design where all 80 questions were Replace. Its stems were already scenarios, so
the work was splitting them into `setup` plus a one-sentence question and
shrinking the prose options. Worth knowing before the remaining banks: the
starting state varies more than the two converted areas suggested.

**Four keys were wrong and the ledger had already said so.** `scrum_master#6`
asserted a method-to-context fit contradicted by agile-07; `enterprise_coach#4`
claimed feature teams outperform, which agile-40 pushes back on;
`enterprise_coach#9` rested on agile-09, graded `unsupported` and barred from
every role. A fourth was found during conversion: `enterprise_coach#3` stated
Conway's Law as certain, while agile-45 says mirroring does not necessarily apply
to software and agile-46 says open-source largely does not obey it. All four now
key a supported claim, and the ledger's L4 notes record the fixes in place.

23 of 40 questions key a claim. The 17 that do not are the ones the ledger's own
analysis says should not: four belong to the devops ledger when it reaches L4,
several are definitional, and the rest sit on named gaps where fourteen queries
established nothing. Their explanations say so rather than implying evidence.

**Zero folklore distractors**, because `agile.md` holds exactly one folklore
claim and it concerns SAFe productivity, an enterprise-tier topic. Same shortfall
as the previous two areas, recorded rather than manufactured.

The ledger's `Banks:` line now includes `team_member.ts`, on the reason
`software_testing` lists `junior_tester.ts`: every candidate starts at the entry
tier and most never leave it.

> **QUIZ-095 enabled agile citations before this ran**, which QUIZ-070 warned
> against. Nine `key` references now resolve against the current stems, and
> `generate-citations.mjs` exits non-zero on a reference that stops resolving, so
> **rewriting these stems will break the build until they are re-keyed.** That is
> the tripwire working rather than a problem: re-key as part of this ticket, in
> the same commit as the rewrite.
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

Answer length is fine — 1 flag across 40. The problems are shape and silence: 16
questions flagged by `option-parallelism.mjs`, and no `setup` or `explanation` on
any of the 40.

**This bank is the one where order bites.** `agile.md` already carries 9 `key`
references, and the generator keys citations to stem text and fails the build
when one no longer resolves. Rewriting these stems therefore breaks those nine,
and re-resolving them belongs in this ticket rather than being discovered by
QUIZ-069.

**Value alone:** the agile quiz explains its answers, and its nine existing
evidence links survive the rewrite instead of blocking it.

**Acceptance Criteria:**
- All four `agile_questions/*.ts` files carry a `setup` and an `explanation` on
  every question
- Both sharpening gates report no unaccepted flags
- The 9 existing `key` references in `docs/research/practice/agile.md` point at
  the reworded stems
- `node scripts/generate-citations.mjs --area agile --dry-run` resolves every
  reference
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

**Shipped:** all four tiers converted to short form against the L2 ledger from
QUIZ-096. Every question was a Replace: the bank was 40 definitional "What is
X?" items and carried no `setup` or `explanation` at all. 36 of 40 now key or
carry a claim; `code_quality` was added to `ENABLED_AREAS`, without which the
citations resolve and reach no player. `Banks:` widened to include
`code_reviewer.ts`, matching what `software_testing` did with `junior_tester`.
Four folklore rows land as distractors: SOLID and patterns on
`clean_coder.ts#8`, metrics-capture-perceived-improvement on
`software_craftsperson.ts#10`, Cognitive Complexity on `code_reviewer.ts#10`.
`principal_engineer.ts#7` to `#10` are deliberately uncited, on legacy-code
practice, which two research passes confirm no claim reaches. Gates: friction
clean on all 40, 3 shape flags accepted because in each the deviating option is
a, e or f, so nothing marks `c`. Pre-existing lint errors in `mbti-questioner`
and `work-style-bank.test` are unrelated and left alone.

---

### QUIZ-066 · Bring the Data Structures & Algorithms bank up to standard
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-093
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

**Amended 2026-08-30 to match QUIZ-063.** Convert to the short form. QUIZ-071
resolved the ledger question: DSA gets one, filed as QUIZ-093.

2 length flags and 14 parallelism flags across 40, and no `setup` or
`explanation` on any question.

**Expect most of this bank to stay uncited, and do not force it.** QUIZ-093's
ledger is deliberately thin: complexity is mathematics and has nothing to grade.
A question about hash lookup cost is a fine question and will never key a claim.
Only the questions touching how people *reason* about algorithms have literature
behind them. Uncited questions here are the norm, not a shortfall to close.

**Value alone:** the DSA quiz reads as a set of situations rather than a
vocabulary test, and explains each answer.

**Acceptance Criteria:**
- All four `dsa_questions/*.ts` files are in the short form, with an
  `explanation` on every question
- `short-form-stats.mjs` and `question-friction.mjs` pass on the directory
- No em dash, en dash, or lone colon-gloss anywhere in the bank
- Questions that genuinely fit a `strong` or `moderate` claim in
  `docs/research/practice/dsa.md` key it and are recorded there. **A low citation
  count is an accepted outcome**, and `## Open gaps` says which parts of the bank
  no claim can reach
- No `explanation` states a mathematical fact as though it were a research finding
- No index is reordered or deleted
- `npm run generate:citations`, then
  `cd domain && npm test -- --run && npm run build && npm run lint`
- **No research in this ticket.** That is QUIZ-093

**One tier file per sitting**, prompting between files.

---

### QUIZ-067 · Bring the Code Quality & Clean Code bank up to standard
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

The cleanest of the six on length — 0 flags — but 12 parallelism flags, and no
`setup` or `explanation` on any of the 40.

**Value alone:** the code quality quiz explains why the answer was the answer,
which is the half candidates learn from.

**Acceptance Criteria:**
- All four `code_quality_questions/*.ts` files carry a `setup` and an
  `explanation` on every question
- Both sharpening gates report no unaccepted flags
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

---

### QUIZ-068 · Bring the DevOps & Cloud bank up to standard
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

**Shipped 2026-08-30**, four commits, one per tier. All 40 questions are short
form with `setup` and `explanation`, `validate-quiz.mjs` PASS, 142 questions
cited repo-wide.

**This ticket also wired the area.** `devops.md` had 16 keyable claims and zero
question references before today, so the research reached nobody. `devops` is now
in `ENABLED_AREAS` and 7 questions key claims.

**Five tool-recall questions were replaced with evidence-keyed ones**, which the
evidence skill permits explicitly: tiers are full at ten, so evidence questions
displace rather than accumulate. This is the gap that skill's own overview names,
that roughly four of forty devops questions touched anything the research speaks
to. Terraform-the-definition and the three pillars of observability became
questions on what mature CI/CD buys (devops-02), what feature toggles cost
(devops-17 and -18), what shortening a build trades against (devops-22), what
blocks adoption when the tools are already bought (devops-10), and what the
evidence favours over long-lived branches (devops-06 with devops-20).

**The rookie tier stays uncited and out of the `Banks:` line.** That is the
opposite of the widening applied to security, system design and agile, and the
reason is the tier's content: containers, Dockerfiles and cloud regions are
definitions rather than claims, and `evidence-based-practice-questions` excludes
devops rookie by name.

**One flag accepted rather than fixed:** `rookie#6`'s `b` parses as an action
where the other five parse as noun-phrases, across three rewordings. It is not
`c`, and a lone deviant that is not the key gives nothing away.

**A defect worth recording: `staff#4` shipped from the first draft with the
correct answer in `b` and a wrong answer in `c`.** Nothing catches that. The
gates measure shape, length and friction, and the citation generator only checks
that references resolve. It was found by eye during the flag loop. Every `c` in
the bank was then re-read against its question.
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

1 length flag and 10 parallelism flags across 40, and no `setup` or `explanation`
on any question.

**Value alone:** the DevOps quiz explains its answers, and stops leaking the
correct one through grammatical shape.

**Acceptance Criteria:**
- All four `devops_questions/*.ts` files carry a `setup` and an `explanation` on
  every question
- Both sharpening gates report no unaccepted flags
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

---

### QUIZ-069 · Enable evidence citations for Frontend Specialisation
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

The cheapest evidence win in the backlog, and the only one that can start today.
`frontend_questions/` already carries a `setup` and an `explanation` on all 40
questions and passes both sharpening gates, so its stems are stable and nothing
here will be redone. `docs/research/practice/frontend.md` holds 20 claims and
**zero** question references.

Steps 1 through 4 of `docs/research/practice/README.md`. The judgement-heavy part
is step 1, filling the `Questions` column; `evidence-based-practice-questions`
owns it.

**Value alone:** frontend candidates see an Evidence panel on the questions that
have one, which today only the software testing quiz offers.

**Acceptance Criteria:**
- `docs/research/practice/frontend.md` links claims to `frontend_questions`
  stems in the `Questions` column
- `validate-ledger.mjs` passes on the ledger
- `frontend` is added to `ENABLED_AREAS` in `scripts/generate-citations.mjs` and
  `practice-citations.ts` is regenerated and committed with the ledger
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

**Shipped:** `frontend` added to `ENABLED_AREAS`, the ledger wired, everything
green. The result is one citation, not the five to seven the ledger predicted:
`senior_frontend.ts#3` keys `frontend-08`, and no other stem in the forty is
reached by a graded claim.

**The ticket's premise was wrong twice over.** It called this "the cheapest
evidence win and the only one that can start today". QUIZ-097 found the first
error, that the ledger was ungraded. This found the second: the bank's stems
being stable is what makes it cheap to wire and is exactly why there is nothing
to wire. Those forty questions were written before the ledger existed and test
what the platform specifies. The four candidates the L1 pass nominated were read
individually and rejected; a claim sitting adjacent to a question does not key
it, and recording adjacency would make the Evidence panel decorative. Reasoning
in `frontend.md`'s `## Open gaps`. QUIZ-098 files the real fix.

---

### QUIZ-098 · Convert the Frontend bank to key its ledger
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** QUIZ-069, which wired the ledger and got one citation out of
forty questions.

`frontend.md` reached L2 with 26 keyable claims and the bank keys one of them.
The bank is not defective: it passes both sharpening gates, carries a `setup`
and an `explanation` throughout, and its questions are good. They test what the
platform specifies, which is a different thing from what the evidence corrects,
and no amount of wiring closes that gap.

The fix is the treatment `code_quality` got in QUIZ-067: choose claims per tier
first, then replace questions at the same indices. Unlike code quality this is
**not** a whole-bank rewrite. Most of these forty questions should survive
untouched, because the box model and the microtask queue are worth testing and
no ledger will ever reach them. `frontend.md`'s `## Open gaps` names which.

Aim at the three folklore rows, which is where a frontend candidate most
plausibly holds a wrong belief: accessibility overlays make a site conformant
(`-21`), the per-100ms conversion figures transfer between sites (`-28`), and a
high lab score means users experience the page as fast (`-29`, already keyed
once).

**Value alone:** the frontend quiz starts correcting beliefs rather than only
checking platform recall, on the subset where evidence exists.

**Acceptance Criteria:**
- At least one tier converted, each new question keying a `strong` or
  `moderate` claim
- Questions that test specification behaviour are left alone and the ledger
  says why
- Both sharpening gates report no unaccepted flags
- `node .claude/skills/keying-a-bank-to-its-ledger/scripts/validate-citation-wiring.mjs`
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

**Shipped:** `principal_frontend.ts` replaced in full. Ten new questions key ten
claims, and the area went from **1 reference to 16**. All three folklore rows
are placed: `-21` on `#3`, `-28` on `#6`, `-29` on `#9`. Both short-form gates
report 0 of 40. Lower tiers untouched.

**The top tier was the right one and the only one.** Every question in it was
API recall: `IntersectionObserver`, `will-change`, hydration, `ResizeObserver`,
container queries, `requestIdleCallback`, the `postMessage` transfer list. Those
are correct questions and the wrong questions for a principal tier, where
judgement about evidence belongs. The three lower tiers keep the box model, the
cascade and the microtask queue, which is what the ticket asked for: replacing
them to raise a coverage number would make the bank worse.

**Thirteen keyable claims stay uncovered.** A tier holds ten questions, so a
fourteenth claim costs one of these ten. That is the designed outcome.

**One good question was displaced and is filed as QUIZ-104**, not fixed here.

---

### QUIZ-070 · Enable evidence citations for Agile & Team Practices
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-065
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

`agile.md` is the second-largest ledger — 65 claims — and already carries 9 `key`
references, so the README calls it ready for steps 2 to 4. It is not ready
*first*: QUIZ-065 rewrites these stems, and the generator fails on a reference
that no longer resolves. Doing this before QUIZ-065 means doing the links twice.

**Value alone:** the agile quiz gains an Evidence panel, and the largest unwired
ledger in the repo stops being research nobody can see.

**Acceptance Criteria:**
- The `Questions` column covers the agile banks, not only the 9 already linked
- `validate-ledger.mjs` passes
- `agile` is added to `ENABLED_AREAS` and the generated file is regenerated and
  committed alongside
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

**Shipped:** by QUIZ-065, not separately. Verified against the code on
2026-08-30 rather than promoted from the table: `agile.md` carries 27
references spread over all four banks, `agile` is in `ENABLED_AREAS`,
`validate-ledger.mjs` and `validate-quiz.mjs` both pass, and the generator
reports 23 of 40 questions cited (team_member 8, enterprise_coach 8,
scrum_master 4, agile_coach 3).

**The remaining 17 stay uncited deliberately**, and this was checked question by
question rather than assumed. They split two ways. Most are definitional and no
claim reaches them: lead time against cycle time, what the Manifesto values, the
Definition of Done, the shape of a burndown. The rest sit on things this ledger
names as gaps in its own `## Open gaps` and therefore cannot be keyed at all:
`team_member.ts#10` and `enterprise_coach.ts#8` both rest on velocity inflating
under a target, which fourteen queries across four passes established nothing
about, and `agile_coach.ts#8` rests on a trust pyramid that is practitioner
assertion. 34 keyable claims remain uncovered; covering one means displacing a
question, which is QUIZ-065's territory and not this ticket's.

---

### QUIZ-071 · Decide whether DSA, Security and System Design get evidence ledgers
**Type:** Spike | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** the decision is **all three get a ledger**, taken 2026-08-30. Filed
as QUIZ-092 (security), QUIZ-093 (DSA) and QUIZ-094 (system design). The bank
tickets QUIZ-063, QUIZ-066 and QUIZ-064 now depend on them.

The reasoning below argued security was a clear yes and the other two were not,
because complexity theory has nothing to grade. **That argument was answered
rather than accepted**, and the answer is the `frontend` precedent: an area does
not need a fully citable bank to deserve a ledger. `frontend` was moved in on
2026-08-28 knowing most of its bank would stay uncited forever, because the few
subjects that *do* have literature are the ones a candidate can hold a wrong
belief about. DSA and system design are the same shape. Each ledger states its own
bounds and its `## Open gaps` names the parts of the bank no claim can reach.

`evidence-based-practice-questions` lists `dsa` under **Out permanently**. That
line is now wrong and QUIZ-093 amends it.
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

Six areas have a ledger under `docs/research/practice/`. These three have none,
and it is not obvious they should. The evidence apparatus grades empirical claims
about *practices* — does TDD reduce defects, does pairing help review. A question
about the complexity of a hash lookup is not that kind of claim: it is settled
computer science with nothing to grade, and forcing it into the ledger format
would produce citations that add ceremony and no information.

Security may differ from the other two — practice claims about password rotation
or security training effectiveness are exactly the contested empirical ground the
ledger was built for.

The output of this ticket is the answer, written down. No ledger is authored here.

**Value alone:** three areas stop sitting in an undefined state, and whoever
picks up the next evidence ticket knows whether these are on the list.

**Acceptance Criteria:**
- A short note in `docs/notes/` records the decision per area, with the reason
- If any area is a yes, its ledger ticket is filed with the next free id
- If an area is a no, `docs/research/practice/README.md` says so, so the question
  is not reopened by the next person to notice the gap

---

### QUIZ-096 · Grade the code quality ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Blocks:** QUIZ-067
**Discovered by:** planning E3 on 2026-08-30.

`docs/research/practice/code_quality.md` sits at L1 with 29 claims and **zero
graded**, so nothing in it may key an answer. QUIZ-067 assumes a usable ledger
and cannot start.

The mechanism is in QUIZ-092 and is not repeated. One rung per run, so this is a
single L1 to L2 invocation.

**Aim some queries at practitioner belief, not only at findings.** `security` and
`system_design` both finished short of the folklore distractors the rubric wants,
because a findings-only pass produces none. Code quality is the richest folklore
ground in the repo, since most of its practitioner literature is assertion.

**Value alone:** a graded account of what is known about code quality practice.

**Acceptance Criteria:**
- `code_quality.md` at Maturity L2 with every claim graded
- Folklore rows added for the beliefs the findings correct
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/code_quality.md`
- **No questions authored here.** That is QUIZ-067

**Shipped:** `code_quality.md` at L2, 42 claims — 11 `strong`, 22 `moderate`,
4 `contested`, 5 `folklore`. Four queries, two of them aimed at belief rather
than findings, which is what produced the folklore rows: small functions aid
comprehension (`-31`), metrics capture developer-perceived improvement (`-34`),
SOLID improves maintainability (`-37`), GoF patterns improve quality (`-38`),
Cognitive Complexity beats traditional measures (`-40`). The belief-query shape
is the transferable part and is recorded in `## Open gaps`. Twenty keyable
claims are uncovered and all 30 in-scope questions are definitional, so
QUIZ-067 is a total replacement. Not reached: DRY, YAGNI, Law of Demeter,
legacy-code practice, comment conventions.

---

### QUIZ-097 · Grade the frontend ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Blocks:** QUIZ-069
**Discovered by:** planning E3 on 2026-08-30.

Same defect as QUIZ-096. `frontend.md` is at L1 with 20 claims and **zero
graded**, so QUIZ-069's premise that it is "the cheapest evidence win and the
only one that can start today" was wrong: the column it wants to fill has nothing
keyable to fill it with.

`frontend`'s scope is deliberately narrow, per
`evidence-based-practice-questions`: accessibility conformance and what automated
checking catches, lab against field performance measurement, and comprehension of
the code implementing both. Most of the bank stays uncited forever and that is
correct.

**Value alone:** the frontend claims become usable, and the ledger stops being
research nobody can act on.

**Acceptance Criteria:**
- `frontend.md` at Maturity L2 with every claim graded
- `## Open gaps` still names the parts of the bank no claim can reach
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/frontend.md`
- **No questions authored here.** That is QUIZ-069

**Shipped:** `frontend.md` at L2, 29 claims — 7 `strong`, 18 `moderate`, 1
`contested`, 3 `folklore`. Two queries, both aimed at belief, reusing the shape
that worked on QUIZ-096: accessibility overlays make a site conformant (`-21`),
the per-100ms conversion figure transfers between sites (`-28`), and a high lab
performance score means users experience the page as fast (`-29`). `-12` moved
to `contested` because the famous two-second tolerance figure is the least
supported of the three numbers in the literature. The ceiling on cited questions
stays five to seven of forty and the reason is the bank, not the ledger. Not
reached: SPA and bundle-size claims, design systems, mobile-first as a practice.

---

### QUIZ-072 · Bring the developer bank up to standard
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

**Rewritten 2026-08-30.** This was a spike asking whether to sharpen, curate or
abandon the bank. That question is answered: **sharpen it.** `dev_questions/` is
the only bank in the repo that grew from real use rather than from a quiz ticket,
and it is the one the other nine are imitations of. It is not the candidate for
cutting.

The bank is 552 questions across five files against 40 everywhere else, with no
`setup`, no `explanation`, no ledger, 69 length flags and 72 parallelism flags.

**Do this last**, after QUIZ-063 through QUIZ-071. Those banks are 40 questions
each and will have taught whoever does this what one pass actually costs.

#### Scope, corrected 2026-08-30

An earlier revision of this ticket scoped the work to 200 questions, because
`TieredQuestioner` truncated every tier to the smallest and 349 of the 552 could
never be served. **That truncation is gone** (commit `1dc5811`), so the whole
bank is reachable and the whole bank is in scope. The file counts are junior 50,
mid 162, senior 170, staff 167.

**`junior_dev_diagnostic.ts` is imported by nothing.** Three questions, wired to
no questioner, reachable from nowhere. Confirmed by grep across `domain/src` and
`server/src`. It is dead and its fate is decided here rather than left for the
next sweep to re-derive.

**Value alone:** the bank that carries the product's original questions reaches
the standard the newer banks are held to.

**Acceptance Criteria:**
- Every question carries a `setup` and an `explanation`
- `answer-length-stats.mjs` and `option-parallelism.mjs` report no flags that a
  reviewer has not consciously accepted, with the reason recorded
- No em dash, en dash, or lone colon-gloss anywhere in the bank
- `junior_dev_diagnostic.ts` is deleted, or wired to something and brought to
  standard with the rest. Leaving it dead and unexplained is not an outcome
- `cd domain && npm test -- --run && npm run build && npm run lint` passes
- No ledger work in this ticket. Stems are the citation key, so evidence links
  come after the rewrite, never before

**Split it when you start.** At 552 questions this is fourteen times QUIZ-063 and
by a wide margin the largest thing in the backlog. File one ticket per tier file,
sized like QUIZ-063, rather than working this ticket directly. If that still
proves too big, the seam below it is the tier file split by difficulty band, not
by activity.

**A warning from doing the truncation fix.** Unhiding those questions broke a
test that had been passing on the narrower range for as long as it existed
(`199ea8c`). Expect more of that here: this bank is the oldest in the repo and
the tests around it encode its current shape. A failure during this work is more
likely to be a test that was always unsound than a rewrite that went wrong.

#### Split, 2026-08-30

Done per this ticket's own instruction, on starting. **This ticket is now a
parent and no work happens directly in it.** One ticket per tier file:

- QUIZ-100 covers `junior_dev.ts`, 50 questions, 20 dashes
- QUIZ-101 covers `mid_level_dev.ts`, 162 questions, 1 dash
- QUIZ-102 covers `senior_dev.ts`, 171 questions, no dashes
- QUIZ-103 covers `staff_dev.ts`, 167 questions, no dashes

A table would have been the natural shape and is not usable here: the backlog
validator reads any line starting with a ticket id in a table cell as a summary
row, so an in-ticket table of ticket ids reports as duplicates.

All four measure 0 `setup` and 0 `explanation`, so the work is writing 550 of
each. QUIZ-100 goes first because it is the smallest and prices the rest.

**`junior_dev_diagnostic.ts` is deleted** (commit `a4f8ec7`), which satisfies
that criterion here. Three questions, imported by nothing, confirmed by grep
across `domain/src`, `server/src` and `frontend/src`.

**Correction to the counts above:** `senior_dev.ts` holds 170 questions, not
171: the earlier count included the type annotation line, which also names
`question`. The bank is 549 once the dead file is removed.

#### Complete, 2026-08-30

All four slices are done: QUIZ-100 through QUIZ-103, 549 questions, every one
carrying a `setup` and an `explanation`, and **both sharpening gates at zero on
all four files**. `junior_dev_diagnostic.ts` deleted. This ticket is closed as
the parent; the work and its findings are recorded on the slices.

---

### QUIZ-092 · Open a security evidence ledger and take it to L2
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Blocks:** QUIZ-063

**Shipped 2026-08-30**, two passes, commits `b4fc4c3` and `48e54c6`.
`docs/research/practice/security.md` is at L2 with 55 claims: 9 strong, 38
moderate, 1 contested, 7 folklore. `evidence-based-practice-questions` Scope
lists `security` with all four tiers.

**Marked done late.** QUIZ-063 was closed on the strength of it and this ticket
was left open, which is the drift `maintaining-the-backlog` exists to catch:
the work was verified against the ledger file, not against this row.

**Decided 2026-08-30**, resolving the security half of QUIZ-071. Security is the
one of those three areas where the evidence apparatus earns its place: password
rotation, security training effectiveness and mandatory complexity rules are
claims practitioners hold strongly and the literature often contradicts. That is
exactly the folklore-against-finding gap the ledger exists to record.

#### How a ledger gets populated

`evidence-based-practice-questions` owns this end to end. The mechanism, since
this ticket exists partly to write it down:

1. **Read the existing ledger first.** Its **Maturity** field says what this run
   does; its `### Queries already run` list says what this run may not ask again.
   No file means the area is L0 and this run is an L1 landscape pass.
2. **Query the Consensus connector**, `mcp__claude_ai_Consensus__search`, with
   `query` only. No year or study-type filters: the foundational work is not
   recent and a filter removes what a landscape pass needs. **Two queries at a
   time** — three reliably rate-limits, and a rate-limited call is not a null
   result, so re-run it rather than recording the area as under-sourced.
3. **Query shape follows the level.** L1 is `<area> practices outcomes empirical
   study` and `<area> systematic literature review`, to enumerate what claims
   exist. L2 is one query per claim, phrased as the claim, to find support or its
   absence. L3 looks for moderating factors. L4 runs no queries at all; it maps
   the ledger onto the bank.
4. **Grade each claim** per `references/grading-rubric.md`: `strong`, `moderate`,
   `contested`, `folklore`, `unsupported` or `retired`. `folklore` means the
   literature was consulted and did not back the claim, which is a finding.
   `unsupported` means nothing came back either way, which is a coverage gap.
   Merging the two destroys the distinction the whole apparatus runs on.
5. **Append, never rewrite.** Claim IDs are permanent because questions reference
   them; a wrong claim is graded `retired` in place.

**The single rule that makes it worth anything: no citation that did not come
back from a tool call.** Not a recalled paper, not a canonical reference that
must exist. A fabricated citation in a document justifying an assessment
instrument is worse than no document at all.

#### Why L2, not L1

**One rung per run**, so this is at least two invocations: L0 to L1, then L1 to
L2. L1 only enumerates claims; nothing is graded, and **only `strong` and
`moderate` claims may key an answer**. QUIZ-063 cannot write a single keyed
question until L2 exists. For scale, `software_testing` took seven passes to
reach L4.

**Value alone:** a graded account of what is actually known about security
practice, useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section moves `security` out of
  "Deferred pending an L1 pass" and into the in-scope list, with its `Banks:` line
  naming the tier files that may carry references
- `docs/research/practice/security.md` exists at Maturity **L2**, following
  `references/ledger-template.md`
- Claims carry a grade, a boundary condition, and sources that came back from a
  tool call
- The verbatim queries are logged, and a Research log row records each pass
- `## Open gaps` names what a later pass should reach for
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/security.md`
- **No questions are authored here.** That is QUIZ-063

---

### QUIZ-093 · Open a DSA evidence ledger and take it to L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Blocks:** QUIZ-066

**Decided 2026-08-30** by QUIZ-071. The mechanism for populating a ledger is
written out in QUIZ-092 and is not repeated here.

**This is the hard one, and its bounds matter more than its coverage.**
`evidence-based-practice-questions` currently lists `dsa` under **Out
permanently**, on the grounds that it is mathematics with no practice literature.
That grounding is right about most of the bank: no study finds that a hash lookup
is amortised constant time, and a ledger must never pretend otherwise. Recording
settled computer science as a graded empirical claim would be the single worst
thing this apparatus could do to itself.

What does have literature is how people *reason* about algorithms:

- computer-science education research on where learners' mental models of
  recursion, complexity and data structure choice go wrong
- program comprehension, and which structures are actually read correctly
- whether interview-style algorithm assessment predicts job performance, which is
  contested and directly relevant to what this product is

Expect a thin, lopsided ledger. **That is the correct outcome, not a coverage
failure**, exactly as it was for `frontend`.

**Value alone:** a graded account of which algorithm beliefs are measured and
which are folklore, plus an explicit written boundary on what the ledger may not
claim.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** moves `dsa` out of **Out
  permanently**, with the reason and the bounds recorded the way `frontend`'s move
  was on 2026-08-28
- `docs/research/practice/dsa.md` exists at Maturity **L2**
- `## Open gaps` explicitly names the parts of the bank no claim can ever reach,
  so the next pass does not chase them
- No claim states a mathematical fact as an empirical finding
- Sources came back from a tool call, and the queries are logged
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/dsa.md`
- **No questions are authored here.** That is QUIZ-066

**Shipped:** `docs/research/practice/dsa.md` at L2 in two passes, 32 claims: 5
`strong`, 22 `moderate`, 1 `contested`, 3 `folklore`, 1 `unsupported`. The
Scope move was already made by QUIZ-071, so this ticket only had to honour the
bounds it set.

**The boundary is written before the gaps, deliberately.** No claim states a
mathematical fact. What keeps `-20` and `-25` through `-28` legitimate is that
they are claims about what happens when the mathematics meets a machine: cache
behaviour, constant factors, and measured rankings that disagree with
asymptotic ones. The ledger says twice that none of this disputes the
asymptotics.

**Three folklore rows**, both L2 queries aimed at belief, reusing the shape from
QUIZ-096: a linked list suits frequent insertion (`-25`), the better hashing
theory wins in practice (`-26`), and **big O identifies which implementation
runs faster on real input (`-28`)**. `-28` is the row this area exists for and
the one most easily misread, so QUIZ-066 must make the distinction explicit in
any `explanation` that keys it, or the question will teach that complexity
analysis is wrong, which is a worse error than the folklore it corrects.

`-32`, whether competitive programming predicts job performance, is graded
`unsupported` rather than `folklore`: one query is a thin search, and the
honest statement is that this ledger has not settled it. Everything found
predicts contest ranking or employability categories, which are proxies chosen
because they are recordable.

Unexpected finding worth carrying: the interviewing cluster (`-14`, `-17`,
`-18`, `-19`, `-29`) is the richest evidence in this area and has nothing to do
with algorithms. It speaks directly to what this product is, and E12 may want it
more than QUIZ-066 does.

---

### QUIZ-094 · Open a system design evidence ledger and take it to L2
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Blocks:** QUIZ-064

**Shipped 2026-08-30**, two passes, two commits. `docs/research/practice/system_design.md`
is at L2 with 52 claims: 11 strong, 35 moderate, 6 folklore, 0 contested.
`evidence-based-practice-questions` Scope moves `system_design` out of deferral.
QUIZ-064 is unblocked.

The evidence is better than the bank's vocabulary surface suggests, and three
clusters carry it: microservice adoption outcomes, the measured cost of strong
consistency, and how architectural coupling shows up in maintenance bills.

**The CAP cluster is the most valuable thing here.** The literature documents
that the theorem is routinely misapplied: it constrains a system only during a
partition and says nothing about normal operation, and handling partitions
explicitly lets a designer trade off all three properties rather than surrender
one. The bank's existing CAP question tests the misreading.

**Decided 2026-08-30** by QUIZ-071. The mechanism is in QUIZ-092.

`evidence-based-practice-questions` lists `system_design` under **Deferred pending
an L1 pass**, so this is the deferral being taken up rather than an exclusion
being overturned.

Better placed than DSA: microservice migration outcomes, the cost of distributed
transactions, whether service decomposition delivers the autonomy it promises,
and the empirical work on architectural coupling are all live, contested, and
widely believed in one direction. This is a bank where a confident practitioner
is frequently wrong, which is the condition the apparatus was built for.

**Value alone:** a graded account of what is known about architectural practice,
separate from what conference talks assert.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** moves `system_design` into the
  in-scope list with a `Banks:` line naming its tier files
- `docs/research/practice/system_design.md` exists at Maturity **L2**
- Claims carry a grade, a boundary condition, and tool-returned sources
- The verbatim queries are logged and `## Open gaps` is written for the next pass
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/system_design.md`
- **No questions are authored here.** That is QUIZ-064

---

### QUIZ-095 · Enable agile citations, which are recorded but unreachable
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done

**Shipped 2026-08-30.** One word added to `ENABLED_AREAS`. Every reference in
`agile.md` resolved on the first run, so nothing in the ledger needed correcting;
the references were right and simply unread.

**9 of 10 stems now cited across three files** where 0 were before:
`agile_coach.ts` 2, `scrum_master.ts` 3, `enterprise_coach.ts` 4. That is all 9
`key` references. The other 4 of the 13 are role `d`, which
`generate-citations.mjs` excludes deliberately because `d` is the unscored slot no
player can pick. `team_member.ts` shows 0 and stays that way: the ledger's
`Banks:` line does not list the entry tier.

Total citations across the repo went 112 to 121.
**Discovered by:** `validate-citation-wiring.mjs`, written while extracting
`keying-a-bank-to-its-ledger` on 2026-08-30.

`docs/research/practice/agile.md` carries **13 keyed question references** and
`agile` is not in `ENABLED_AREAS` in `scripts/generate-citations.mjs`. Measured:
**0 of 10 `agile_coach.ts` stems appear in the generated citations file.**

Nothing is failing, which is the problem. `generate-citations.mjs` validates only
the areas it is told about, so an unlisted area is not under-cited, it is unread.
The ledger validates, the build is green, and the player sees no sources.

Somebody did the research and wrote the references. The work exists and does not
reach anyone.

**Value alone:** the agile quiz starts showing the evidence its ledger already
records.

**Acceptance Criteria:**
- `agile` added to `ENABLED_AREAS`
- `npm run generate:citations` resolves every reference in `agile.md`, or any that
  fails to resolve is corrected in the ledger rather than deleted from it
- `node .claude/skills/keying-a-bank-to-its-ledger/scripts/validate-citation-wiring.mjs`
  passes
- `cd domain && npm test -- --run && npm run build && npm run lint`
- **Form is out of scope.** The agile bank is still prose and unconverted; that is
  QUIZ-065. This ticket only makes the existing references reachable

---

### QUIZ-083 · Author the first book-based question bank
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Decided in the 2026-08-30 grilling session.** Banks keyed to well-known books
are the most saleable content this project can produce, because a licensing
buyer recognises the title. They also collide with the evidence ledger, and the
resolution matters more than the bank does.

**A book bank tests what the book says, not whether the book is right.** Most
practitioner books are assertion from experience, so under
`evidence-based-practice-questions/references/grading-rubric.md` they cannot
reach `strong` or `moderate` and may not key an answer. Attempting it would
quietly destroy the distinction the ledger exists to make. The book is the
authority for a comprehension question, and nothing more.

The differentiated half lives in `explanation`: "the book claims X; the
measurement found Y". Only this project can write that line, because only this
project has the ledger. Where an area has no ledger, the explanation simply says
what the book argues, and that is an honest outcome rather than a gap.

**Value alone:** one recognisable bank a licensing conversation can open with.

**Acceptance Criteria:**
- One book chosen and recorded, with the reason it was picked first
- A tier bank in the short form, following `sharpening-quiz-questions`
- Questions test the book's ideas. Its prose is never reproduced
- Where a graded claim in `docs/research/practice/` speaks to the same subject,
  `explanation` names both what the book claims and what was measured
- No `Questions` reference is added to any ledger for these items, since the book
  is not the evidence
- `question-friction.mjs` and `short-form-stats.mjs` pass on the bank
- `cd domain && npm test -- --run && npm run build && npm run lint`

**Shipped:** `domain/src/book_questions/clean_code.ts`, ten questions in the
short form. Both gates report 0 of 10.

**Why Clean Code first.** It is the most recognisable title a licensing
conversation can open with, and it is the one book this repo can already argue
with: `code_quality.md` grades claims on exactly its subjects. Seven of the ten
explanations carry a measured counterpart, which is the differentiated half.

**The collision is sharper than expected, and it is the selling point.** The
most quoted rule in the book, that small single-responsibility functions are
easier to understand, is graded `folklore`: it was tested directly and the
influence on understanding was inconclusive. The Single Responsibility
Principle is `folklore` too. The naming chapter, by contrast, is the
best-supported thing in the book. A bank that says so is a bank nobody else can
write.

**Three explanations say the ledger does not reach the subject**, on the Law of
Demeter, on returning null, and on file-level ordering. That is the honest
outcome the ticket asked for, not a gap to fill later with something adjacent.

**No `Questions` reference was added to any ledger.** The book is not the
evidence, and a reference would say it was.

**The bank is not reachable by a player, and that is filed as QUIZ-105.**
`TieredQuestioner` takes four tiers, so a single-tier bank needs a decision that
is out of scope here.

---

### QUIZ-084 · Open a prompting evidence ledger at L1
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Decided in the 2026-08-30 grilling session**, which started as "how do I pivot
this to AI" and ended somewhere better: do not pivot the product to AI, point the
research machine at AI.

An LLM is trained on what practitioners wrote, and practitioners write folklore
in far greater volume than researchers publish findings. **The model reproduces
both with identical fluency**, which is precisely why someone prompting it cannot
tell whether they understand the subject. A graded ledger is the only artifact
that separates the two, and AI practice is currently the widest
folklore-to-evidence gap available: enormous assertion, thin measurement.

`evidence-based-practice-questions` lists no prompting area today, so its
**Scope** section needs amending as part of this, with the reason recorded the
way `frontend` was moved in on 2026-08-28. Expect a thin ledger and say so.

**Value alone:** a graded answer to "what is actually known about prompting",
which is useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `prompting`, with
  the reason and the bounds on what its ledger may claim
- `docs/research/practice/prompting.md` exists at Maturity L1, following
  `references/ledger-template.md`
- Claims are graded per the rubric, with boundaries and verbatim queries logged
- No citation appears that did not come back from a tool call
- `## Open gaps` names what a later pass should reach for
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/prompting.md`
- **One rung only.** No questions are authored in this ticket

**Shipped:** `docs/research/practice/prompting.md` at Maturity L1, 33 claims
from 4 queries: 6 `strong`, 22 `moderate`, 2 `contested`, 3 `folklore`. The
skill **Scope** section names `prompting` with its two bounds. No questions
authored.

**Three folklore rows on a findings-aimed pass, which is the expected ceiling.**
They landed only because the productivity and sensitivity queries happened to
return the belief alongside its correction. The L2 pass has to aim at
practitioner belief directly, and `## Open gaps` lists six candidates.

**The tightest bound of any area: the object of study moves.** A finding about
GPT-3.5 in 2023 can be false about a reasoning model in 2026, and three claims
here say exactly that. Every claim therefore names the model generation it was
measured on. This is also why no question should be written from an L1 grade
in this area.

**The validator needed a one-line change.** `countQuestions` did `readFileSync`
on every file the `Banks:` line declares, so a ledger opened before its bank
existed crashed it rather than failing cleanly. It now skips a declared file
that is not on disk. `prompting` is the first area in that state, and the
ledger-then-bank ticket pair means it will not be the last.

---

### QUIZ-100 · Bring dev_questions/junior_dev.ts up to standard
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Parent:** QUIZ-072, split per its own instruction on 2026-08-30.

**Measured 2026-08-30:** 50 questions, **0 with a `setup`**, **0 with an
`explanation`**, **20 em or en dashes**, 0 length flags, 8 parallelism flags.
The smallest of the four tier files and the right one to go first, because it
prices the other three.

Long form, not short form. This bank keeps its prose answers, so the gates are
`answer-length-stats.mjs` and `option-parallelism.mjs`, not
`short-form-stats.mjs`. That is the difference from QUIZ-063 through QUIZ-067
and it is easy to get wrong from habit.

**Value alone:** the entry tier of the product's original bank explains its
answers, which is the half candidates learn from.

**Acceptance Criteria:**
- Every question in `junior_dev.ts` carries a `setup` and an `explanation`
- `grep -c "—\|–" domain/src/dev_questions/junior_dev.ts` returns 0
- `answer-length-stats.mjs` and `option-parallelism.mjs` report no flag that is
  not consciously accepted here, with the reason
- `cd domain && npm test -- --run && npm run build && npm run lint` passes
- **No ledger work.** Stems are the citation key, so evidence comes after

**Shipped:** all 50 questions carry a `setup` and an `explanation`, 20 dashes
removed, and **both gates report 0 of 50**, down from 8 parallelism flags. No
flag was accepted; every one was fixed.

**All 9 parallelism flags were on `c`**, which is the shape that actually leaks:
`c` was the only option carrying a subordinate clause (`which`, `when`, `if`,
`since`, `because`, `so`), or the only passive one, or the only one opening on a
noun where `a`, `b` and `e` opened on a pronoun. A candidate could pick it
without reading it. The rewrites keep the meaning and match the shape of the
other three. Nine on 50 against eight on the original 50 is not a regression from
the rewrite: the original count came from the same measure and the rewrite
briefly added one before all nine were cleared.

**One test failed and the test was wrong**, exactly as QUIZ-072 warned.
`game.test.ts` asserted `getCurrentQuestionSetup()` returns `''` for the
developer bank, which was true only because that bank had no setups. It recorded
one bank's shape rather than the fallback contract, so adding setups broke it.
Replaced with two tests against `Question` itself: the default is empty, and a
supplied setup comes back. Those survive QUIZ-101 through QUIZ-103 converting
the other three tiers, which the old test would not have.

**Cost, for pricing the rest:** one sitting for 50 questions, most of it writing
explanations. On that rate `mid_level_dev` is roughly three sittings,
`senior_dev` and `staff_dev` three to four each.

---

### QUIZ-101 · Bring dev_questions/mid_level_dev.ts up to standard
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Parent:** QUIZ-072. **Depends on:** QUIZ-100, for the cost estimate.

**Measured 2026-08-30:** 162 questions, 0 `setup`, 0 `explanation`, 1 dash.
Three times the junior file. Expect to split again by difficulty band if one
sitting cannot finish it; the ticket's own guidance says that seam is the next
one down.

**Value alone:** the tier most players actually reach explains its answers.

**Acceptance Criteria:** as QUIZ-100, against `mid_level_dev.ts`.

**Shipped:** all 162 questions carry a `setup` and an `explanation`, the single
dash is gone, and **both gates report 0 of 162**. No flag accepted; all fixed.

**The 47 parallelism flags were pre-existing, not introduced here.** Measured
against the file as it stood before this work: 47 parallelism flags and one
length flag, identical to the count after adding setups and explanations,
because that work touched no options. Every one of the 47 was on `c`, which is
the shape that leaks: `c` alone carried a connector (`so`, `when`, `where`),
or was alone passive, or opened on a different part of speech from `a`, `b`
and `e`. Rewritten to match the three wrong answers with the meaning kept.

Two length flags resolved rather than accepted. `#96` (saga against two-phase
commit) was 26% long and pre-existing; `#76` (Bridge) came out 29% **short**
after its parallelism rewrite, which is the deviation running the safe way and
still a deviation, so it was lengthened rather than argued about.

**No test broke here**, unlike QUIZ-100. That fits: the test QUIZ-100 replaced
was asserting the developer bank had no setups, and it is already gone.

**Cost:** one sitting, six writing passes over the file plus one gate pass.
Against QUIZ-100's 50 questions in one pass, the rate held at roughly 50
questions per pass, so `senior_dev` (171) and `staff_dev` (167) should each be
about four writing passes.

---

### QUIZ-102 · Bring dev_questions/senior_dev.ts up to standard
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Parent:** QUIZ-072. **Depends on:** QUIZ-100.

**Measured 2026-08-30:** 171 questions, 0 `setup`, 0 `explanation`, 0 dashes.
The largest of the four.

**Value alone:** the senior tier explains its answers.

**Acceptance Criteria:** as QUIZ-100, against `senior_dev.ts`.

**Shipped:** all 170 questions carry a `setup` and an `explanation`, and **both
gates report 0 of 170**, from a baseline of 52 length flags and 5 parallelism
flags. The file count is 170, not the 171 the split ticket estimated: the
earlier number counted the type annotation line, which also names `question`.

**This file was different from the other three, and the gate said so.** It
opened with *"Over 30% of questions flagged: length is likely a systematic tell
in this file, not noise"*, and it was right. The pattern was uniform: `c`
carried a real answer while `a`, `b` and `e` were three-word placeholders
("To reduce costs", "To minimize complexity", "Reduced storage needs") padded
out with jokes in the displayed `e` slot ("To sell magazines online", "To add
wheels to server racks", "To randomly fire employees"). A candidate could pick
`c` by discarding the unserious options without reading any of them.

So the fix was **strengthening distractors, not trimming `c`**. Every weak `b`
became a plausible wrong answer, and the displayed jokes were replaced with the
neighbouring pattern that is genuinely easy to confuse: canary against
blue-green, cache-aside against write-through, competing consumers against
publish-subscribe. Where `c` itself was the outlier, 6 long and 12 short, it was
rewritten to match. `f` was left alone throughout, since it is never displayed.

**One question was dropped during assembly and caught by diffing the question
list against `HEAD` before committing.** Chaos engineering went missing between
two write passes. Verified twice over: the question set is identical to the
original, and so is the order, which matters because indices are how a ledger
would reference these. Worth keeping as the check to run on any multi-pass
rewrite of a large file.

**Cost:** eight writing passes plus two gate passes, against four writing passes
for `mid_level_dev`'s 162. The extra came from repairing distractors, which the
other files did not need.

---

### QUIZ-103 · Bring dev_questions/staff_dev.ts up to standard
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Parent:** QUIZ-072. **Depends on:** QUIZ-100.

**Measured 2026-08-30:** 167 questions, 0 `setup`, 0 `explanation`, 0 dashes.

**Value alone:** the staff tier explains its answers.

**Acceptance Criteria:** as QUIZ-100, against `staff_dev.ts`.

**Shipped:** all 167 questions carry a `setup` and an `explanation`, and **both
gates report 0 of 167**, from a baseline of 16 length flags and 12 parallelism
flags. Question set and order verified identical to `HEAD`.

**Same defect as `senior_dev`:** `c` carried a real answer while `b` was a
two-or-three word placeholder ("Never address debt", "No standards ever",
"Just trust internal") and the displayed `e` was often a joke. Every weak `b`
became a plausible wrong answer, usually the reasonable-but-insufficient one
that makes the question worth asking.

**The gate then moved the flag, exactly as `sharpening-quiz-questions` warns.**
Strengthening `b` raised the a/b/e average, so 46 questions where `c` had looked
fine now read short: length flags went 16 → 46 before coming down to 0. Fixing
distractors and fixing `c` are one loop, not two steps, and re-running after
each pass rather than batching is what kept it visible. Ended at 54 rewrites of
`c` plus 7 follow-ups.

**Both files needed the same second pass and the two earlier ones did not.**
`junior_dev` and `mid_level_dev` were written with real distractors throughout;
`senior_dev` and `staff_dev` were generated to a template with filler in `b`,
`e` and `f`. Worth knowing before anyone estimates a bank from its question
count.

---

---

### QUIZ-296 · `append-questions.mjs` leaves the tier file unparseable when the last question has no trailing comma
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done

**Discovered by:** QUIZ-290 on 2026-09-15. All four security tier files ended
their tenth question with `}` and no comma, the append wrote `{` straight
after it, and `vitest` failed to transform the file. The fix was one comma a
file by hand. The script should add the comma when the closing `};` is
preceded by a bare `}`, or refuse the batch and say so.

**Acceptance Criteria:**
- Appending to a file whose last question has no trailing comma produces a
  file that parses
- `round-scripts.test.mjs` covers both endings

**Shipped:** `append-questions.mjs` now turns an old last element that closes with `}` into `},` before it appends, in `f8f2d9dd`. `round-scripts.test.mjs` covers the bare `}` ending, and the existing reference test covers the `},` ending. QUIZ-1085 hit the defect again on the four Concurrency tier files, and that is what got it fixed.

## E4 — New Quizzes

### QUIZ-018 · Build System Design Quiz (domain + frontend)
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-010, QUIZ-009

**Acceptance Criteria:**
- `SystemDesignQuestioner` class follows same interface as `Questioner`
- `system-design-quiz.definition.ts` registered in `quizRegistry`
- `src/quizzes/system-design/GameOver.vue` and `Statistics.vue` show relevant breakdowns (architecture patterns, scalability topics)
- Quiz appears in lobby with correct label, emoji, and colour
- All existing tests still pass; new unit tests cover the questioner and definition

---

### QUIZ-104 · Rehome the CSP question into the security bank
**Type:** Content | **Priority:** P3 | **Status:** ⏭️ Skipped
**Discovered by:** QUIZ-098, which replaced the question that held it.

`principal_frontend.ts#3` asked what limits the blast radius of a reflected XSS
once the code fix is already shipping, and keyed the Content-Security-Policy
header. It was the strongest question in that file: it tests defence in depth
rather than API recall, and the wrong answers were all real practice.

It was displaced because it is security rather than frontend practice.
`docs/research/practice/security.md` sits at L2 and owns that subject. The
question should exist there rather than nowhere, which is where it is now.

**This is not a revert.** The frontend tier was converted for the right reason
and the question does not belong in it. The defect is that a good question left
the product as a side effect of a correct change.

**Value alone:** the security bank gains a defence-in-depth question that was
already written and already good.

**Acceptance Criteria:**
- The question exists in a `security_questions` tier, in that bank's form
- It keys a `strong` or `moderate` claim in `security.md`, or the ledger records
  in `## Open gaps` why no claim reaches it
- **Never delete an index** in the target file: a replacement goes at the same
  position, and the displaced claim reference is cleared
- Both gates for that bank report no unaccepted flag
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

**Skipped 2026-08-30, after checking the bank rather than assuming it had room.**
All forty indices in `security_questions` key a claim: 10 of 10 in each of
`security_analyst`, `penetration_tester`, `security_engineer` and `ciso`. So
rehoming costs a measured question and buys one that measures nothing, because
no claim in `security.md` reaches Content-Security-Policy, browser-enforced
mitigation, or defence in depth. The ticket asked for the question to key a
claim or for the ledger to say why not, and the honest answer turned out to be
that the trade is not worth making.

**The question is not lost.** It is recorded verbatim in `security.md`'s
`## Open gaps`, with both reasons.

**Revisit when either condition is met:** a later research pass grades
browser-enforced mitigation, so the question can key a claim, or an L3 pass
retires a claim and frees an index. Either one turns this from a net loss into
a straight swap.

---

### QUIZ-105 · Make the Clean Code bank reachable by a player
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** QUIZ-083, which authored the bank and could not wire it.

`domain/src/book_questions/clean_code.ts` holds ten questions that pass both
gates and that no player can reach. `TieredQuestioner` takes four tier files,
and a book bank has one, so wiring it needs a decision rather than a
registration.

**The decision, and it is the whole ticket.** Either author three more Clean
Code tiers and use the existing tiered path, or add a single-tier questioner so
that one book equals one bank. The second is the cheaper answer and the one that
scales with the content plan, because bank drops are the release cadence and a
book does not naturally split into four difficulty tiers. Take the first only if
playtesting shows a flat ten-question bank feels wrong.

**Do not leave it as it is.** An unreachable bank is the defect QUIZ-072 just
cleaned up when it deleted `junior_dev_diagnostic.ts`, and this one is worse,
because it is new.

**Value alone:** the first recognisable book bank becomes something a licensing
conversation can be shown rather than described.

**Acceptance Criteria:**
- The bank is reachable end to end, following `adding-a-quiz`
- The tier decision is recorded in the ticket with its reason
- `node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs` passes for it
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

**Shipped:** the quiz plays end to end as `clean-code-book`. `validate-quiz.mjs`
reports **13 of 13 registered quizzes complete**, and e2e passes 20 of 20,
including the case that the new quiz reaches its own Game Over screen rather
than the developer fallback.

**The tier decision went the other way, and the reason is worth keeping.** This
ticket recommended a single-tier questioner. Two things found after filing
overrule it. `validate-quiz.mjs` enforces four tier files of ten for any
non-Likert quiz, and more importantly a one-tier bank cannot adapt: the
questioner moves a player up after two correct and down after three wrong, and
with one tier there is nowhere to move. So the bank became
`clean_code_questions/{reader,practitioner,reviewer,architect}.ts`, thirty new
questions on top of the ten from QUIZ-083, both gates 0 of 40.

**The bank moved out of `book_questions/`.** One directory per book collides
with the `<topic>_questions` convention that the questioner, the validator and
the citation generator all read. QUIZ-083 named the old path in its own
`Shipped:` note; the file is now `clean_code_questions/practitioner.ts`.

**Nine stems were byte-identical**, all of them `What does Clean Code
prescribe?`. That stalled the e2e wait for the next question, and it would have
thrown in the citation generator had this area ever been cited. Every stem in
the bank is now distinct. The same defect exists in `dev_questions` and is
filed as QUIZ-106.

---

### QUIZ-106 · Duplicate stems in dev_questions stall a quiz at random
**Type:** Bugfix | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** QUIZ-105, whose e2e run failed on `developer` before the new
quiz existed.

`dev_questions` holds several byte-identical stems across its four tiers, for
example `What is the purpose of the gatekeeper pattern?` and `What do you do?`.
They predate the QUIZ-100 to QUIZ-103 rewrites: the same duplicates are present
at commit `b7778d1`.

**What it costs.** When the questioner happens to serve two identical stems in a
row, the heading does not change between questions. The e2e helper waits for
that change and times out, so `developer reaches its own Game Over screen` fails
at random. It passed on the very next run with no code change, which is what
makes this expensive: an intermittent failure in the one test that proves a quiz
is wired correctly trains everyone to rerun it.

A player sees the milder version: two questions in a row that look like the same
question.

**It is also a latent build break.** `scripts/generate-citations.mjs` throws when
two questions share a byte-identical stem. `dev_questions` is not a cited area
today, so nothing fails. The day it becomes one, the build stops.

**Value alone:** the e2e suite stops failing at random, which is what makes it
worth trusting.

**Acceptance Criteria:**
- `grep -h "        question:" domain/src/dev_questions/*.ts | sort | uniq -d`
  returns nothing
- Only the stem changes. **Never delete or reorder an index**, and leave the
  options and the `explanation` alone
- `answer-length-stats.mjs` and `option-parallelism.mjs` report no new flag

**Shipped:** 2026-08-30. Twelve pairs shared a stem, six in `junior_dev.ts` and
six in `senior_dev.ts`. The second of each pair was reworded to name what its
own setup asks about, for example `What went wrong?` became `What went wrong in
those two weeks?`. Only the stem line changed in each case.

The `uniq -d` check across `dev_questions` now returns nothing, and both gates
report 0 flags on the two files. `scripts/generate-citations.mjs --check` passes,
so the latent build break is closed as well.
- `npm run e2e` passes, run twice, since the failure is intermittent
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

---




### QUIZ-019 · Build DevOps & Cloud Quiz (domain + frontend)
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-011, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for DevOps domain.

---

### QUIZ-020 · Build Agile & Team Practices Quiz (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-012, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for Agile domain.

---

### QUIZ-021 · Build Security Awareness Quiz (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-013, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for Security domain.

---

### QUIZ-022 · Build Data Structures & Algorithms Quiz (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-014, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for DSA domain.

---

### QUIZ-023 · Build Frontend Specialisation Quiz (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-015, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for Frontend domain.

---

### QUIZ-024 · Build Code Quality & Clean Code Quiz (domain + frontend)
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-016, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for Clean Code domain.

**Shipped:** `CodeQualityQuestioner` (`33e937b`, registered separately in
`5d31f25`) and `frontend/src/quizzes/code-quality/` with its definition and
both views. `validate-quiz.mjs` reports `PASS`.

---

### QUIZ-025 · Build Leadership & Communication Style Quiz (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-017, QUIZ-009

**Acceptance Criteria:**
- Reuses Likert-scale scoring mechanism from `MBTIQuestioner`
- Produces a leadership style result (e.g., "Directive Analyst") at game over
- `leadership-quiz.definition.ts` registered in `quizRegistry`

---

### QUIZ-048 · Build Software Testing Practices Quiz (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-047, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for Testing Practices domain.

**Shipped:** `SoftwareTestingQuestioner` registered in `questioner-factory.ts`
(its own commit, `bab70d8`), and `frontend/src/quizzes/software-testing/` with
its definition and both views. `validate-quiz.mjs` reports `PASS`.

---

### QUIZ-050 · Build Work Style & Character Traits Survey (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-049, QUIZ-009

A survey rather than a scored quiz — there is no MMR and no right answer. The result is a nine-factor profile showing where the candidate sits on each trait.

A sitting is **the full 99-question bank — all 11 questions from each of the nine factors — served in a randomised order**. There is no draw, so there is no sampling variance: every candidate answers the same instrument and their profiles can be compared directly. Eleven questions per factor also makes each factor score stable enough to read as a result rather than an indication.

**Acceptance Criteria:**
- `WorkStyleQuestioner` class follows the same interface as `Questioner`, reusing the Likert/weighted-answer mechanism from `MBTIQuestioner`
- A sitting is exactly 99 questions: all 11 from each of the nine factor banks
- Questions are presented interleaved across factors, not grouped in nine blocks, so candidates cannot pattern-match a factor and answer to a perceived ideal — no two consecutive questions share a factor
- The order is randomised per sitting but fixed once the session starts, so a refresh or resume does not reshuffle
- `work-style-quiz.definition.ts` registered in `quizRegistry` with `showTags: true` and no MMR progress bar
- Scoring sums the 11 weighted answers per factor (raw 11–55) and normalises to a 0–100 score per factor
- `src/quizzes/work-style/GameOver.vue` shows the nine-factor profile with each factor's normalised score and a one-line interpretation
- `src/quizzes/work-style/Statistics.vue` shows a per-factor breakdown, plus strongest and weakest factors
- Quiz appears in lobby with correct label, emoji, and colour
- All existing tests still pass; new unit tests cover the questioner, the factor interleave (including that all nine factors appear in every window of nine), per-factor scoring with reverse-scored questions, and the definition

**Shipped:** `WorkStyleQuestioner` (`bab70d8`/`94e6f3e`) and
`frontend/src/quizzes/work-style/` with `work-style-factors.ts` shared by both
views. `validate-quiz.mjs` passes it with the note `likert survey: 99 questions
in work_style_questions, tier rule not applied`.

Its `workStyleProfile` and `workStyleTopFactor` fields are two of the five the
generic payload in QUIZ-051 replaces.

---

## E12 — Bank Licensing

### QUIZ-114 · Close out the frontend interface audit
**Type:** Tech Debt | **Priority:** P3 | **Status:** Open
**Discovered by:** a `better-interface` review of the primary flow on 2026-08-30

The review found 15 items. Every HIGH and MEDIUM is fixed and covered by
`e2e/accessibility.spec.ts` and `e2e/contrast.spec.ts`. Three LOW items are
left, all in the primary flow:

- `GameLobby.vue` `.topics-count` uses `margin-left`, the only physical
  property left in the flow's CSS. `margin-inline-start` mirrors under RTL.
- No `text-wrap: balance` on the headings, or `pretty` on the lobby subtitle.
  The longer quiz names already break lopsidedly in the cards.
- No font smoothing on the root, so the serif headings render heavy on macOS.

Four checks could not be run and are not findings:

- Screen-reader announcement on NVDA, JAWS or VoiceOver. The audit read
  computed names out of the accessibility tree, which does not say how a name
  is spoken.
- Forced-colors mode against the `outline: none` in `GameLobby.vue`.
- The RTL mirror. There is no `dir` support to test.
- iOS input zoom on hardware. Tailwind v4 preflight sets `font: inherit` on
  inputs, so they should inherit 16px, but that was not confirmed on a device.

Two findings from the same review already have their own tickets: QUIZ-112 for
the modal themes and QUIZ-113 for the missing Tailwind-utility guard.

---

### QUIZ-117 · Chase the intermittent failure in the full e2e run
**Type:** Defect | **Priority:** P3 | **Status:** Open
**Discovered by:** two full e2e runs on 2026-08-30

The suite fails one test per full run, roughly, and passes it on a targeted
re-run. Seen twice: once unidentified, once as `grade-the-claim reaches its own
results screen`.

The failure is `Timeout 15000ms exceeded while waiting on the predicate`, from
`waitForNextQuestion` in `e2e/support/candidate.ts`. The page snapshot taken at
failure shows the results screen already rendered, heading "Assessment
complete, E2E Candidate". So the predicate was still waiting for a state the
page had reached.

Two candidates, neither confirmed:

- `getByText('Assessment complete')` may match more than one node on some
  quizzes, in which case `isVisible()` raises a strict-mode violation, the
  predicate throws rather than returns false, and `toPass` retries until the
  timeout. That would explain a per-quiz difference.
- The suite got slower. A full run went from about 50 seconds to 2 minutes
  after the question crossfade and the results stagger landed, which adds about
  240ms per question. The 15 second predicate has less headroom than it did.

Do not raise the timeout as the fix. That hides whichever of the two it is.

---

### QUIZ-115 · Ease the result modals open
**Type:** Feature | **Priority:** P3 | **Status:** Open
**Discovered by:** a `find-animation-opportunities` sweep on 2026-08-30

Both modals are native `<dialog>`, so `showModal()` puts them in the top layer
in one frame. Nothing bridges the jump from the results screen to a full-width
panel over a dimmed page.

`opacity: 0 -> 1` with `scale(0.97) -> 1` over `220ms var(--ease-out)`. They
stay centred: a modal gets no directional origin, unlike a popover, which grows
from its trigger.

A `<dialog>` needs `@starting-style` and `transition-behavior: allow-discrete`
to animate, because `display` changes with the open state. Where those are
unsupported the modal appears as it does today, which is an acceptable
degradation rather than a broken one. The backdrop fades on its own
`::backdrop` rule.

Movement, not just opacity, so this stays under the global reduced-motion guard
in `style.css`. Do not give it the exception the question crossfade has.

Locations: `features/game-over/QuestionHistory.vue`, `features/game-over/Statistics.vue`.

---

### QUIZ-116 · Ease the topic picker open
**Type:** Feature | **Priority:** P4 | **Status:** Open
**Discovered by:** a `find-animation-opportunities` sweep on 2026-08-30

`TopicPicker.vue` renders the topic list behind `v-if`, so opening it snaps the
chips in, pushes the CTA down and resizes the card in one frame. The card is a
click target, so it moves under the pointer that opened it.

**Rewritten 2026-10-03.** The ticket named `GameLobby.vue`, which QUIZ-299
deletes. The picker is one component shared with `RoleTrack.vue`, so the jump
survives the lobby and the fix is in the same place.

`grid-template-rows: 0fr -> 1fr` on a wrapper with `overflow: hidden`, over
`200ms var(--ease-out)`, with opacity on the list inside. That animates height
without committing to a pixel value the content has to match.

The lowest-value of the three suggestions the sweep produced, and the ticket
says so: the picker is optional and most sittings never open it. It is filed
because the layout jump is real, not because it is next.

---

### QUIZ-112 · Give the two result modals one theme
**Type:** Defect | **Priority:** P3 | **Status:** Open
**Discovered by:** a `sleak` frontend audit on 2026-08-30

The two modals a player reaches from Game Over disagree about which theme the
app has. `features/game-over/QuestionHistory.vue` paints `bg-[#FFFFFF]` with
`text-[#1E2328]`. `features/game-over/Statistics.vue` paints `bg-[#1a1a2e]`
with `text-white`. Both open from buttons that sit next to each other.

The dark modal is the older one. Every per-quiz `Statistics.vue` renders inside
it and is written for it: fifteen files use `bg-white/5` panels and `-400`
text, which only read on a dark ground. That is why this ticket is not the
audit's own diff. Retheming the modal means retheming all fifteen with it.

Both modals also hard-code hex values that already exist as tokens in
`style.css`. Whichever theme wins, the replacement must use `bg-surface`,
`text-text-primary` and `text-sage` so the next change moves one file.

---

### QUIZ-113 · Add a guard against Tailwind utilities that no longer exist
**Type:** Tech Debt | **Priority:** P3 | **Status:** Open
**Discovered by:** a `sleak` frontend audit on 2026-08-30

Tailwind v4 removed `bg-opacity-*`, `text-opacity-*` and `border-opacity-*`.
Thirty call sites still used them, so every one rendered at full strength: the
answer review painted correct answers on solid `green-500` and wrong ones on
solid `red-500`, under text picked for a 20% tint. Error banners rendered
`red-300` on solid `red-500`, about 1.9:1. The audit fixed all thirty.

Nothing caught it. The build passes, because an unknown utility is not an
error — it generates no rule and the class stays inert in the markup. The unit
tests pass, because they assert on component output and not on painted pixels.
The e2e suite passes, because it clicks by role and text.

A grep for the removed utility names, run in the same place the other
validators run, would have caught it the day the project moved to v4. The
general form is worth a thought, but the cheap specific version is worth more
than another audit that only happens when somebody asks.

---

### QUIZ-089 · Serve a licensed vendor the banks over a keyed API
**Type:** Feature | **Priority:** P2

The delivery half of the business model settled on 2026-08-30: vendors license
the banks, and the public site is the showcase that sells them.

**Deliberately deferred until a vendor asks.** The content changes quarterly at
most, so a live API buys uptime obligations, key management and a support burden
for data that sits still. A versioned export is the right first answer, and this
ticket exists so the API is a decision rather than a default.

Keys are static configuration. This ticket introduces no accounts and no
database, consistent with E11.

**Value alone:** a paying vendor can pull banks without a file being emailed.

**Acceptance Criteria:**
- `GET` routes serving a bank by area, returning the same `RawQuestion` shape the
  domain uses, with tags, `mmr`, `setup` and `explanation`
- A version or release identifier per bank, so a vendor can tell what changed
- Access requires a key from environment configuration; an unkeyed request is
  refused
- Requests are logged well enough to tell one vendor's usage from another
- Evidence citations are included where a bank has them, since they are the
  reason the content is worth more than a scraped list
- Existing public API contracts are unchanged
- Server tests cover a keyed read, an unkeyed refusal, and an unknown area

## E15 — Topic Selection

A player can already draft topics before a sitting (QUIZ-078), and the tag
vocabulary makes it useless. The Testing bank carries about thirty distinct tags
over forty questions: `Test Strategy` sits on eighteen of them and says nothing,
while `Assertions`, `Determinism` and `Test Signal` appear once each. There is
nothing a player can meaningfully choose between.

This epic gives a bank five or six subcategories that are worth choosing between,
of which a player may pick at most two. Testing under Backend Developer goes
first; the other thirteen banks follow the same shape once it is proven.

**The constraint the whole epic turns on.** A sitting asks ten questions, and
`questionerForPlayer` narrows the bank before the seen-question filter, so
`exhausted` fires when fewer than ten match. Forty questions split six ways is
about seven each, so five of six categories would refuse to start. A drafted
selection is deliberately excluded from QUIZ-155's recycling, so that refusal is
permanent rather than temporary. Either a category holds enough questions or the
player must never be offered it.

**The vocabulary.** Six categories, each covering a theme
`docs/research/practice/software_testing.md` already researches:

| Category | Covers |
|---|---|
| Test Design & Structure | Arrange-Act-Assert, fixtures, assertions, edge cases, test smells |
| Test Doubles & Isolation | mocks, stubs, coupling to implementation, test data |
| Coverage & Mutation | what a suite proves, coverage as a target, mutation score |
| Flakiness & Reliability | async waits, order dependency, determinism, quarantine, retries |
| Strategy & Levels | the pyramid, TDD, exploratory, integration against unit |
| Testing in CI & Distributed Systems | test selection and prioritisation, contract testing, microservices |

Questions keep the existing convention of exactly two tags: one category, and one
free descriptive tag. The category drives the picker. The second tag keeps the
mastery map (QUIZ-076) and the strongest and weakest topic lists informative,
since all three read the same array.

---

### QUIZ-158 · Offer only the topics that can fill a sitting
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a survey of the Testing bank on 2026-09-06, which found ~30 tags over 40 questions

**Shipped:** 2026-09-07. `bankTags` takes the player's answered keys and returns
`{ questionsNeeded, tags }`, counting each tag by what the player can still be
asked. `/api/tags` resolves the player the way the start endpoint does, so an
anonymous caller still gets the whole-bank counts, and the picker in
`GameLobby.vue` sends `player_id` and the bearer token. A topic holding fewer
than `questionsNeeded` renders struck through, disabled, and carries the reason.
Four server tests and one frontend test cover it. Server 314 passing, frontend
789 passing.

`GET /api/tags` reports every tag with a count across the whole bank, and the
picker offers all of them. Neither figure accounts for what this player has
already answered, so a player can pick a topic that cannot fill a sitting and be
refused after committing to it. `tooFewQuestions` tells them to pick again, which
is a refusal the picker could have prevented.

The count that matters is what the player can still be asked, which is the bank
count less their answered keys. `answered.keysFor` already provides it, and
`bankTags` already walks the bank.

**This comes first because it makes the rest of the epic safe.** Every later
ticket changes how many questions sit behind a topic, and this is what stops a
half-finished vocabulary from offering a choice that fails.

**Value alone:** a player is never offered a topic that will refuse them, which
is true of the vocabulary as it stands today.

**Acceptance Criteria:**
- `/api/tags` reports, per tag, how many questions this player can still be asked
- A topic that cannot fill a sitting is offered as unpickable, with the reason
- An anonymous player sees the whole-bank counts, as today
- `tooFewQuestions` stays as the server's answer, because a URL can still ask for one
- The picker still lists the most-answerable topic first

---

### QUIZ-159 · Regroup the Testing tags into six categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a survey of the Testing bank on 2026-09-06, which found ~30 tags over 40 questions
**Depends on:** QUIZ-158

**Shipped:** 2026-09-07. All forty questions retagged, category first and one
descriptive tag second. The vocabulary lives in
`domain/src/software_testing_questions/testing-categories.ts` and in
`CONTEXT.md`, and `SoftwareTestingQuestioner` declares it as `categories`.

A bank that declares categories reports the category alone through
`reportedTags`, which both `/api/tags` and the mastery map now read, so the
picker offers six rather than thirty-six. A bank that declares none still
reports its tags, because the fourteen banks convert one at a time.

**Decided against the ticket's wording on one point.** The results-screen
strongest and weakest topic lists keep reading both tags, because the epic's own
vocabulary section says the descriptive tag exists to keep them informative. The
mastery map is a map of the bank, so it takes the categories.

The four categories that hold fewer than ten are offered unpickable by QUIZ-158
until QUIZ-160 fills them: Strategy & Levels 10, Testing in CI & Distributed
Systems 8, Flakiness & Reliability 7, Test Design & Structure 7, Coverage &
Mutation 4, Test Doubles & Isolation 4. Four domain tests and one server test
cover the vocabulary. Domain 361 passing, server 315, frontend 789.

Rewrite `tags:` across the four files in
`domain/src/software_testing_questions/` so every question carries one of the six
categories above first, and one descriptive tag second.

Nothing is authored here, so the bank still holds forty and no single category
reaches ten. QUIZ-158 is what keeps that honest: the categories are offered as
unpickable until QUIZ-160 fills them, rather than offered and then refused.

The immediate gain is elsewhere. The mastery map and the topic chips on every
results screen read the same tags, and thirty tags over forty questions makes
both unreadable: most tags carry one question, so they show as gaps by
construction and never clear the two-attempt floor in `getStrongestTopics`.

**Value alone:** the results screens become readable, and the vocabulary is
decided and written down.

**Acceptance Criteria:**
- Every Testing question carries exactly two tags, the first one a category
- The six categories are the only category values used
- The categories are recorded in `CONTEXT.md` as domain vocabulary
- A domain test fails if a Testing question carries an unknown category
- The mastery map and topic chips render the six rather than thirty

---

### QUIZ-160 · Grow the Testing bank to twenty questions a category
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a survey of the Testing bank on 2026-09-06, which found ~30 tags over 40 questions
**Depends on:** QUIZ-159

**Shipped:** 2026-09-07, one tier per commit as `keying-a-bank-to-its-ledger`
requires. Eighty-one new questions take the bank from 40 to 121: thirty in each
of the first three tiers and thirty-one in staff. Testing in CI & Distributed
Systems holds 21 and the other five hold 20 each.

Every question is a new one rather than a rewrite, so no ledger reference moved.
All twenty-six unkeyed strong and moderate claims now carry a question, and the
rest of the eighty-one key further questions to claims that already carried one.
No contested or unsupported claim is keyed. Folklore-65, that flakiness is a
property of the hardware, and folklore-41, the 80% coverage gate, are the
distractors of `junior_tester.ts#23` and `mid_tester.ts#25`.

Two tests hold the line: the per-category floor of twenty, and every category in
at least three of the four tiers. Short-form and friction gates report 0/121,
the ledger validates, and the bank goes from 40 cited questions to 113.

**Uncovered by design:** the four folklore rows and the six contested or
unsupported claims stay unkeyed, because only `strong` and `moderate` may key an
answer.

Forty questions cannot support six pickable categories. Twenty each is a hundred
and twenty, so this authors about eighty new questions.

Use `keying-a-bank-to-its-ledger`.
`docs/research/practice/software_testing.md` is at maturity L4 after seven passes
and holds **sixty-eight claims, thirty-three of them not yet keyed to a question,
twenty-six of those graded strong or moderate**. Those are the first source. A
claim already carries more than one question where the evidence supports it —
claim 14 carries five — so the rest come from keying further questions to
existing claims rather than from a new research pass.

Do not key a `contested` or `unsupported` claim. Seven of the unkeyed ones are
graded that way, and the ledger says why in its boundary column.

Add questions tier by tier so the four arrays stay near thirty each. The tiers
are drawn from independently, so an uneven bank is not fatal, but a category that
lives only in one tier is a category the random draw meets rarely.

**Value alone:** every category can fill a sitting, so the picker becomes usable.

**Acceptance Criteria:**
- Each of the six categories holds at least twenty questions
- Every category is present in at least three of the four tiers
- Every new question is keyed to a claim graded strong or moderate
- `npm run check:citations` passes
- A test asserts the per-category floor, so a later edit cannot quietly break it

---

### QUIZ-161 · Cut the topic pick limit from three to two
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** 2026-09-07. `MAX_DRAFTED_TAGS` is 2. The picker reads it from
`/api/tags` as `maxTags`, so nothing else needed changing to stay in step, and
`GameLobby.vue`'s fallback moved with it. A third chip is disabled rather than
one of the two being dropped, and a longer list from a URL is still truncated.
`frontend/test/features/lobby/drafted-topics.test.ts` now fixtures `maxTags: 2`
and asserts the third chip. Server 315 passing, frontend 789.
**Discovered by:** a survey of the Testing bank on 2026-09-06, which found ~30 tags over 40 questions
**Depends on:** QUIZ-160

`MAX_DRAFTED_TAGS` is 3. Three of six categories is half the bank, which is not a
choice so much as a filter, and the narrower the pick the more the sitting
measures what the player asked for.

The constant is already served through `GET /api/tags` as `maxTags` and read by
the picker, so the server and the interface stay in step by themselves.

**Take it after QUIZ-160.** Two of six categories is forty questions once each
holds twenty, and two of six is fourteen while they hold seven.

**Value alone:** a pick names what the player wants to be tested on rather than
what they want to avoid.

**Acceptance Criteria:**
- A player may pick at most two topics
- A third is refused rather than silently dropping one of the two
- `frontend/test/features/lobby/drafted-topics.test.ts` hardcodes `maxTags: 3`
  in its fixture and asserts a fourth chip is disabled; update it to the new limit
- The server still truncates a longer list from a URL rather than refusing it

---

### QUIZ-162 · Offer the topic picker on a track branch
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-07. `frontend/src/components/TopicPicker.vue` holds the
fetch, the pick cap and the unpickable rule, and both `GameLobby.vue` and
`RoleTrack.vue` render it. The picks stay with the caller, because the caller is
what starts the sitting.

**No server change was needed, against what this ticket assumed.** A branch card
starts its branch through the ordinary start endpoint, which
`questionerForPlayer` already narrows by tag. `roleTrackForPlayer` is reached
only by the whole-role type, and that test still offers no picker and is sent no
tags. Nothing was threaded through it.

QUIZ-145 was checked and does not want the same diff: it changes the branch card
chips and this changes what sits between them and the start button.
**Discovered by:** a survey of the Testing bank on 2026-09-06, which found ~30 tags over 40 questions
**Depends on:** QUIZ-159

The picker is on the lobby only. `RoleTrack.vue` starts a branch with an empty
tag list, and `roleTrackForPlayer` takes no tags at all, so "subcategories within
a section" does not work where the sections actually live.

A branch sitting is built through `questionerForPlayer`, which already accepts
tags, so the server change is to thread a list through `roleTrackForPlayer` and
pass it down.

**The role test itself must keep taking no tags.** It draws across thirteen
banks, and a tag from one of them would narrow it to that branch while still
reporting itself as a sitting across the role.

The lobby picker and a track picker would otherwise be two copies of the same
fetch-and-cap logic, so the markup and the `togglePick` and `maxTags` handling
come out of `GameLobby.vue` into a shared component.

**Value alone:** a player choosing a branch off the roadmap can say what part of
it they want.

**Acceptance Criteria:**
- A branch card on the track offers the same topic picker the lobby card does
- Picking topics there narrows the branch sitting to them
- The whole-role test offers no picker and is sent no tags
- One component serves both callers, rather than the logic existing twice
- QUIZ-145 also touches these cards, so check whether the two want one diff

---

### QUIZ-163 · Decide what a drafted pick does once it runs dry
**Type:** Spike | **Priority:** P4 | **Status:** ✅ Done

**Decided, 2026-09-07: a drafted pick still does not recycle. QUIZ-155's
comment is confirmed in place, with the reasoning below added to it.**

The ticket was right that the original reasoning was written about a tag on one
question, and that a category of twenty is a different thing. It is still the
same answer, because QUIZ-158 moved the refusal to before the pick. A category
the player cannot fill is shown struck through with its remaining count and
cannot be clicked, so nobody commits to a topic and is then refused. What was a
dead end is now a closed door with a label on it.

**What the player is told and where they go.** The chip reads how many
questions are left for them against the ten a sitting needs. They pick another
category, or pick nothing: an undrafted sitting on a spent bank recycles under
QUIZ-155 already, so a player who has answered all 121 questions still has a way
to start. `tooFewQuestions` stays as the server's answer, because a URL can
still ask for a spent category.

**Why not recycle a drafted pick.** Twenty questions is two sittings. Recycling
one category would return the same twenty in the same narrow subject, and a
question contributes once by its latest outcome, so a third sitting could only
flip signs on questions the player has already met twice. That is a drill
wearing the clothes of an assessment. Recycling the whole bank does not have
that shape, because the draw crosses six categories and four tiers.

**What would reopen this.** A deliberate drill mode, where repetition is the
declared point and the sitting does not report an MMR. That is a different
feature from a drafted sitting, and it would not change this rule.
**Discovered by:** a survey of the Testing bank on 2026-09-06, which found ~30 tags over 40 questions
**Depends on:** QUIZ-160

Twenty questions behind a category is two sittings. After that the player meets
`tooFewQuestions` on that pick for good, because QUIZ-155 deliberately excludes a
drafted selection from recycling: a narrow pick that cannot fill a sitting is a
bad pick rather than a spent bank.

That reasoning was written when a tag was one of thirty. A category is a subject
a player may want to drill repeatedly, which is a different thing, and the answer
may still be the same.

The output is the decision, recorded here. Do not build until it is made.

**Value alone:** the boundary is decided deliberately rather than discovered by a
player who cannot start the topic they want.

**Acceptance Criteria:**
- The decision is recorded in this ticket with its reasoning
- If a drafted pick recycles, say what stops it becoming a drill of the same
  twenty questions
- If it does not, say what the player is told and where they are sent
- Whichever way it lands, QUIZ-155's comment is corrected or confirmed in place

---

### QUIZ-1142 · A category with a comma in its name cannot be drafted alone
**Type:** Bug | **Priority:** P2
**Depends on:** none

**Discovered by:** E76 on 2026-12-21. Moving `server/tests/drafted-topics.test.js` onto the APIs & HTTP bank drafted its first category, `Contracts, Limits & Evolution`, and the sitting served no question. `start-quiz.ts` encodes each drafted tag and joins them with a comma. `app.js` reads the decoded `tags` value and splits it on every comma, so the one category becomes `Contracts` and `Limits & Evolution`, and neither is a tag of the bank. Three declared categories carry a comma: `Contracts, Limits & Evolution` (api_design), `Teams, Autonomy & Safety` (agile) and `Branching, Merging & Feature Flags` (devops). A player who picks one of them in the lobby gets a sitting that does not cover the pick, or no sitting. The test was moved to the Concurrency bank instead, so nothing now covers this path.

**Acceptance Criteria:**
- A drafted category whose name holds a comma starts a sitting of that category alone
- A server test drafts `Contracts, Limits & Evolution` and asserts every asked question carries it
- Two drafted tags still split into two

### QUIZ-1143 · The append script writes invalid TypeScript after a trailing comment
**Type:** Bug | **Priority:** P3
**Depends on:** none

**Discovered by:** the E75 adversarial review on 2026-12-21. `append-questions.mjs` adds the comma after the old last question with `replace(/}\s*$/, '},')`, which matches only when `}` is the last text before `];`. If a line comment follows the last question, or sits on its closing-brace line, the script appends with no comma, prints "Appended 1 question(s)" and exits 0. `node --check` on the result fails with "Unexpected token '{'". A refuter reproduced both shapes on scratch copies. No tier file has either shape today, so the defect is latent, and the domain build catches the file only later.

**Acceptance Criteria:**
- An append after a trailing comment writes a file that parses
- Or the script refuses with an error when the last token before `];` is not `}` or `},`
- `round-scripts.test.mjs` covers both comment shapes

---

## Summary Table

| ID | Title                                                                                                                         | Epic                                           | Priority | Complete? |
|----|-------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------|----------|-----------|
| QUIZ-010 | Author System Design question bank                                                                                            | E3 Question Banks                              | P1 | Yes       |
| QUIZ-011 | Author DevOps & Cloud question bank                                                                                           | E3 Question Banks                              | P1 | Yes       |
| QUIZ-012 | Author Agile & Team Practices question bank                                                                                   | E3 Question Banks                              | P2 | Yes       |
| QUIZ-013 | Author Security Awareness question bank                                                                                       | E3 Question Banks                              | P2 | Yes       |
| QUIZ-014 | Author Data Structures & Algorithms question bank                                                                             | E3 Question Banks                              | P2 | Yes       |
| QUIZ-015 | Author Frontend Specialisation question bank                                                                                  | E3 Question Banks                              | P2 | Yes       |
| QUIZ-016 | Author Code Quality & Clean Code question bank                                                                                | E3 Question Banks                              | P3 | Yes       |
| QUIZ-017 | Author Leadership & Communication Style question bank                                                                         | E3 Question Banks                              | P2 | Yes       |
| QUIZ-018 | Build System Design Quiz                                                                                                      | E4 New Quizzes                                 | P1 | Yes       |
| QUIZ-019 | Build DevOps & Cloud Quiz                                                                                                     | E4 New Quizzes                                 | P1 | Yes       |
| QUIZ-020 | Build Agile & Team Practices Quiz                                                                                             | E4 New Quizzes                                 | P2 | Yes       |
| QUIZ-021 | Build Security Awareness Quiz                                                                                                 | E4 New Quizzes                                 | P2 | Yes       |
| QUIZ-022 | Build Data Structures & Algorithms Quiz                                                                                       | E4 New Quizzes                                 | P2 | Yes       |
| QUIZ-023 | Build Frontend Specialisation Quiz                                                                                            | E4 New Quizzes                                 | P2 | Yes       |
| QUIZ-024 | Build Code Quality & Clean Code Quiz                                                                                          | E4 New Quizzes                                 | P3 | Yes       |
| QUIZ-025 | Build Leadership & Communication Style Quiz                                                                                   | E4 New Quizzes                                 | P2 | Yes       |
| QUIZ-047 | Author Software Testing Practices self-assessment bank                                                                        | E3 Question Banks                              | P2 | Yes       |
| QUIZ-048 | Build Software Testing Practices Quiz                                                                                         | E4 New Quizzes                                 | P2 | Yes       |
| QUIZ-049 | Author Work Style & Character Traits question bank (99)                                                                       | E3 Question Banks                              | P2 | Yes       |
| QUIZ-050 | Build Work Style & Character Traits Survey (99 per sitting)                                                                   | E4 New Quizzes                                 | P2 | Yes       |
| QUIZ-063 | Bring the Security Awareness bank up to standard                                                                              | E3 Question Banks                              | P1 | Yes       |
| QUIZ-064 | Bring the System Design bank up to standard                                                                                   | E3 Question Banks                              | P1 | Yes       |
| QUIZ-065 | Bring the Agile & Team Practices bank up to standard                                                                          | E3 Question Banks                              | P2 | Yes       |
| QUIZ-066 | Bring the Data Structures & Algorithms bank up to standard                                                                    | E3 Question Banks                              | P2 | Yes       |
| QUIZ-067 | Bring the Code Quality & Clean Code bank up to standard                                                                       | E3 Question Banks                              | P2 | Yes       |
| QUIZ-068 | Bring the DevOps & Cloud bank up to standard                                                                                  | E3 Question Banks                              | P2 | Yes       |
| QUIZ-069 | Enable evidence citations for Frontend Specialisation                                                                         | E3 Question Banks                              | P2 | Yes       |
| QUIZ-070 | Enable evidence citations for Agile & Team Practices                                                                          | E3 Question Banks                              | P2 | Yes       |
| QUIZ-071 | Decide whether DSA, Security and System Design get evidence ledgers                                                           | E3 Question Banks                              | P3 | Yes       |
| QUIZ-072 | Bring the developer bank up to standard                                                                                       | E3 Question Banks                              | P2 | Yes       |
| QUIZ-083 | Author the first book-based question bank                                                                                     | E3 Question Banks                              | P2 | Yes       |
| QUIZ-084 | Open a prompting evidence ledger at L1                                                                                        | E3 Question Banks                              | P2 | Yes       |
| QUIZ-114 | Close out the frontend interface audit                                                                                        | Frontend                                       | P3 | No        |
| QUIZ-117 | Chase the intermittent failure in the full e2e run                                                                            | Frontend                                       | P3 | No        |
| QUIZ-115 | Ease the result modals open                                                                                                   | Frontend                                       | P3 | No        |
| QUIZ-116 | Ease the topic picker open                                                                                                    | Frontend                                       | P4 | No        |
| QUIZ-112 | Give the two result modals one theme                                                                                          | Frontend                                       | P3 | No        |
| QUIZ-113 | Add a guard against Tailwind utilities that no longer exist                                                                   | Frontend                                       | P3 | No        |
| QUIZ-089 | Serve a licensed vendor the banks over a keyed API                                                                            | E12 Bank Licensing                             | P2 | No        |
| QUIZ-092 | Open a security evidence ledger and take it to L2                                                                             | E3 Question Banks                              | P1 | Yes       |
| QUIZ-093 | Open a DSA evidence ledger and take it to L2                                                                                  | E3 Question Banks                              | P2 | Yes       |
| QUIZ-094 | Open a system design evidence ledger and take it to L2                                                                        | E3 Question Banks                              | P1 | Yes       |
| QUIZ-095 | Enable agile citations, which are recorded but unreachable                                                                    | E3 Question Banks                              | P1 | Yes       |
| QUIZ-096 | Grade the code quality ledger at L2                                                                                           | E3 Question Banks                              | P2 | Yes       |
| QUIZ-097 | Grade the frontend ledger at L2                                                                                               | E3 Question Banks                              | P2 | Yes       |
| QUIZ-098 | Convert the Frontend bank to key its ledger                                                                                   | E3 Question Banks                              | P3 | Yes       |
| QUIZ-100 | Bring dev_questions/junior_dev.ts up to standard                                                                              | E3 Question Banks                              | P2 | Yes       |
| QUIZ-101 | Bring dev_questions/mid_level_dev.ts up to standard                                                                           | E3 Question Banks                              | P3 | Yes       |
| QUIZ-102 | Bring dev_questions/senior_dev.ts up to standard                                                                              | E3 Question Banks                              | P3 | Yes       |
| QUIZ-103 | Bring dev_questions/staff_dev.ts up to standard                                                                               | E3 Question Banks                              | P3 | Yes       |
| QUIZ-104 | Rehome the CSP question into the security bank                                                                                | E3 Question Banks                              | P3 | Skipped   |
| QUIZ-105 | Make the Clean Code bank reachable by a player                                                                                | E3 Question Banks                              | P2 | Yes       |
| QUIZ-106 | Duplicate stems in dev_questions stall a quiz at random                                                                       | E1 Bug Fixes                                   | P2 | Yes       |
| QUIZ-158 | Offer only the topics that can fill a sitting                                                                                 | E15 Topic Selection                            | P2 | Yes       |
| QUIZ-159 | Regroup the Testing tags into six categories                                                                                  | E15 Topic Selection                            | P2 | Yes       |
| QUIZ-160 | Grow the Testing bank to twenty questions a category                                                                          | E15 Topic Selection                            | P2 | Yes       |
| QUIZ-161 | Cut the topic pick limit from three to two                                                                                    | E15 Topic Selection                            | P3 | Yes       |
| QUIZ-162 | Offer the topic picker on a track branch                                                                                      | E15 Topic Selection                            | P2 | Yes       |
| QUIZ-163 | Decide what a drafted pick does once it runs dry                                                                              | E15 Topic Selection                            | P4 | Yes       |
| QUIZ-247 | A stem shared by two banks makes one of them show the other's evidence                                                        | E2 Tech Debt                                   | P1 | Yes        |
| QUIZ-248 | validate-quiz.mjs reports FAIL for every converted bank                                                                       | E2 Tech Debt                                   | P3 | No        |
| QUIZ-265 | Land the authoring-round scripts in a skill                                                                                   | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-296 | `append-questions.mjs` leaves the tier file unparseable when the last question has no trailing comma                          | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-1142 | A category with a comma in its name cannot be drafted alone | E15 Topic Selection | P2 | No |
| QUIZ-1143 | The append script writes invalid TypeScript after a trailing comment | E15 Topic Selection | P3 | No |
