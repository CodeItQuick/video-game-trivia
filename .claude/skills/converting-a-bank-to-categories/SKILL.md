---
name: converting-a-bank-to-categories
description: Use when a bank in domain/src/<area>-questions/ carries free descriptive tags and needs subcategories a player can draft a sitting from — declaring <area>-categories.ts, retagging every question, guarding the tiers, and turning on topicsPickable. Also use when a bank declares categories but the lobby offers no picker, when server/tests/drafted-topics.test.js fails after categories are added, when a category-by-tier cell is empty, or when a depth epic needs its round size and per-round guards decided.
---

# Converting a Bank to Categories

## Overview

A conversion looks like one change and is four, spread over at least two
sittings, and the order is not the obvious one. Both runs so far got the order
right only by hitting the wall first.

**Confirmed baseline**, measured by `scripts/bank-grid.mjs` on 2026-09-08:

| Bank | Questions | Categories | Empty cells | Tier spread |
|---|---|---|---|---|
| `software_testing` | 400 | 6 declared | 0 of 24 | 1.00x |
| `system_design` | 400 | 5 declared | 0 of 20 | 1.00x |
| `observability` | 40 | **15 free tags** | **30 of 60** | 1.00x |

Fifteen tags over forty questions, seven of them carrying one question each.
That is what an unconverted bank looks like, and it is why falling back to a
bank's tags for the picker was tried and reverted: thirty labels is a list to
read, not a choice to make. **Assume a bank is unconverted until the script says
otherwise**, and never take the tag counts from a hand read — the first draft of
QUIZ-192 hand-counted three of them wrong.

**The cycle has run four times and E20 is the fifth.** Testing in QUIZ-159 and
QUIZ-160, architecture in QUIZ-178 through QUIZ-187, observability in E18 and
code quality in E19. E17 alone took six sittings. This skill was written before
the third run rather than after it, so that the run would be executed rather than
re-derived.

**E20 is the run that found the hole in it.** Four runs converted a bank without
ever asking what the bank next door already owned, because every bank before
DevOps happened not to overlap one. Steps 1 and 2 both grew a section from that
epic, and its three Common Mistakes are at the end of this file.

## When to Use

- "Convert the X bank to categories", "group X into subcategories"
- A depth epic needs its vocabulary, its guards and its round size decided
- A bank declares categories and the lobby still shows no picker
- `server/tests/drafted-topics.test.js` fails right after categories are added
- `bank-grid.mjs` reports an empty category-by-tier cell

Not for: authoring the questions that fill the grid (that is
`sharpening-quiz-questions` for form and `keying-a-bank-to-its-ledger` for
evidence), opening or grading a ledger (`evidence-based-practice-questions`), or
wiring a new quiz into the app (`adding-a-quiz`).

## The seam with the neighbouring skills

| `keying-a-bank-to-its-ledger` | This skill | `adding-a-quiz` |
|---|---|---|
| Does the answer rest on evidence? | Can a player choose what a sitting covers? | Does the quiz exist at all? |
| `docs/research/practice/<area>.md` | `<area>-categories.ts` and the first tag | `quiz-registry.ts`, questioner factory |
| Owns `ENABLED_AREAS` and the `Questions` column | Owns the vocabulary and `topicsPickable` | Owns the route from lobby to result |
| `validate-ledger.mjs` | `bank-grid.mjs` | `validate-quiz.mjs` |

A conversion normally runs *alongside* a ledger, not after it. Which one goes
first is decided in step 1 and is the single most consequential choice here.

## Place in the question workflow

`docs/question-quality/workflow.md` shows the whole route from a research claim
to a reviewed question. This skill is step 2.

- **Owns:** the categories of a bank, its topic picker, and the size of each authoring round.
- **Input:** a bank with free tags, and its ledger.
- **Output:** `<area>-categories.ts`, two tags a question, and the guards of the bank.
- **Next:** `designing-learning-objectives` for the objectives of each category, then
  `keying-a-bank-to-its-ledger` for the evidence of each new question, then
  `sharpening-quiz-questions` for its words. `bank-grid.mjs` is the check.

**When two rules conflict, `docs/question-quality/precedence.md` decides.** The
order is: factual correctness, exactly one defensible answer, sufficient
information, comprehension, practical relevance, distractor quality, resistance
to guesses, brevity, consistent style. A lower requirement never overrides a
higher one. Report a conflict that you cannot resolve. Do not pick silently.

## Scope

**In:** the vocabulary, the retag, the bank guard test, and the picker, for a
tiered multiple-choice bank under `domain/src/<area>-questions/`.

**Out:** the authoring rounds that fill the grid. This skill decides the round
*size* and the per-round guards, and writes no questions.

**Never:** `work_style` and `dev-personality-questions` are Likert instruments
where a category cannot narrow a sitting, and `general_questions` is trivia.

## Invariants

Check with `node .claude/skills/converting-a-bank-to-categories/scripts/bank-grid.mjs domain/src/<area>-questions`.

- **Two tags a question, the category first.** Position is the contract:
  `claim-budget.mjs` and the topic picker both read `tags[0]`. A category in the
  second slot is a topic nobody can pick, and it goes missing quietly.
- **A category is a subject, and it is not named after a tool.** `CONTEXT.md`
  carries both tests. The rung test alone is not enough — logs, metrics and
  traces each pass it and are still the wrong lines, because they group by which
  tool emits the answer.
- **No two banks own one subject.** No script checks this. Read every
  neighbouring `*-categories.ts` before a line is drawn, and settle a contested
  subject on which ledger already grades its claims. `CONTEXT.md` under **Bank**
  and `docs/adr/0003-one-bank-owns-a-subject.md` carry the rule.
- **The rung order comes from the questioner's `super(...)` call, never from the
  file names.** `staff.ts` is architecture's *third* rung. QUIZ-179's first draft
  read the file order and mislabelled the grid.
- **No category-by-tier cell may be empty once the picker is on.**
  `poolToDrawFrom` skips an empty tier rather than failing, so a sparse category
  silently changes which rungs a sitting draws from. `CONTEXT.md` forbids that:
  choosing a category narrows what a sitting is about, never how hard it is.
- **A guard ships before the growth when it is already true, and inside the
  change when it is not.** QUIZ-166 shipped a guard three authoring tickets could
  not satisfy, and QUIZ-171 records the four tickets re-sliced to recover.
- **The built output is generated, never edited.** `server/src/domain/dist/` is
  the TypeScript build of `domain/src/`. Both conversion commits carry the dist
  mirror; both produced it with `npm run build` in `domain`.

## Process

One ticket per invocation. A conversion done in one sitting is the shape that
produced QUIZ-191: a bundle committed without the source that explains it.

### 1. Measure, and decide which comes first

```bash
node .claude/skills/converting-a-bank-to-categories/scripts/bank-grid.mjs domain/src/<area>-questions
ls docs/research/practice/<area>.md
```

The ledger decides the order, and this is the choice that cost E18 a replan:

| The area has | Order | Why |
|---|---|---|
| A ledger at L2 or better | **Retag first**, then research | `claim-budget.mjs` reads a ledger *and* the first tags. With a ledger present, the retag makes the budget report meaningful, which is what aims the research. This is what E17 did. |
| No ledger | **Ledger first**, then retag | `claim-budget.mjs` cannot run at all, so a retag would aim nothing and the epic would report a value it does not deliver. |
| A ledger at L2 or better, with its claims concentrated in fewer than half the candidate lines | **Probe the empty lines first**, then retag | Added by E20 on 2026-09-10. The first row assumes the claims are spread across the candidates. DevOps held twelve keyable claims in three of five lines, so the budget report would have aimed nothing at the two that could sink the epic. |

**Count the claims per candidate line before you pick a row.** Do it by hand
against the drawn lines, because `claim-budget.mjs` reads the tags and the tags
do not carry the categories yet. A line at zero whose subject has never been
queried is the shape ADR 0002 describes: a category that cannot reach a gate of
sixteen however many passes are spent on it. Five is a one-way door, so the probe
is cheaper than the redraw.

The probe is one sitting, it stays at the ledger's current rung, and its only job
is to report whether each empty line has a plausible route to sixteen keyable
claims.

### 2. Read the neighbouring banks before you draw a line

```bash
cat domain/src/*-questions/*-categories.ts
```

**Two banks may not both own a subject.** `CONTEXT.md` carries this under
**Bank**, and `docs/adr/0003-one-bank-owns-a-subject.md` records why. The three
tests for a category line all run inside one bank, so none of them sees a
neighbour, and no script looks across banks.

E20 drew "Reliability & Operations" for DevOps while observability already held
SLOs & Error Budgets, Alerting & On-Call Load and Incident Response & Debugging
at 400-question depth. The epic was written, filed and committed before a hand
read caught it. Applying the rule then took three more subjects off DevOps and
left thirteen of its forty questions on another bank's ground.

**When two banks want one subject, it belongs to the bank whose ledger already
grades its claims.** One grep settles most cases:

```bash
grep -oiE "^\| <neighbour>-[0-9]+ \| [^|]{0,90}" docs/research/practice/<neighbour>.md | grep -iE "<subject>"
```

An unconverted neighbour still counts. Agile has no categories file and its L4
ledger still won the team-practice claims off DevOps.

The rule returns a tie when both ledgers grade a subject. Draw that seam by hand
and write it down: DevOps kept continuous integration as a delivery mechanism and
software testing kept what a failing test inside a build means.

### 3. Draw the lines, and write down what you rejected

Both `CONTEXT.md` tests, in order. Name the entry-tier question and the top-tier
question for each candidate. Then check that no line is named after a tool, a
signal type, or a product.

Five or six categories. Fewer is a difficulty band wearing a subject's name;
more cannot be filled, since a sitting is ten questions and a player picks two.

**Record the rejected candidates in the categories file**, with the test they
failed. `system-design-categories.ts` names two, which is why nobody has redrawn
them. A rejected line with no recorded reason gets proposed again.

### 4. Stop

Show the vocabulary, the grid, and the rejected lines. Do not retag yet.

A retag arriving with its own justification gets far less scrutiny than one that
arrives after the justification has been read. The vocabulary is the only part of
a conversion that is expensive to change afterwards: every question carries it,
and the ledger's research is aimed by it.

### 5. Retag, in one ticket

Six files, taken from `git show --stat c128f72` and `2127a75`:

- `domain/src/<area>-questions/<area>-categories.ts` — the list `as const`, plus
  a derived `type`, plus the rejected candidates in the file comment
- `domain/src/questioners/<area>-questioner.ts` — `readonly categories` reading
  that list, about eight lines
- the four tier files, retagged to two tags each
- `server/tests/support/under-conversion.js` — add the area to `UNDER_CONVERSION`, which `server/tests/drafted-topics.test.js` reads
- `server/src/domain/dist/**` — by `npm run build` in `domain`, never by hand
- `docs/backlog/` — the ticket's `Shipped:` note, carrying the grid

**`topicsPickable` stays off here.** A category holding eight questions cannot
fill a sitting of ten. The picker is a separate ticket and a separate sitting.

**`UNDER_CONVERSION` is why that is legal.** The guard asserts that pickable
banks are exactly the categorised banks, so declaring categories with the picker
off fails it. QUIZ-178 widened it to take a named list. An empty list is the
resting state, and the accident it was written for — a converted bank silently
hidden — still fails.

The first conversion also paid `server/src/app.js`, the player questioner (now `domain/src/questioners/player-questioner.ts`, QUIZ-884)
and the `CONTEXT.md` vocabulary. Those are one-off and already paid; the second
conversion touched none of them.

### 6. Guard, in one ticket

`domain/tests/<area>-bank.test.ts`, modelled on `system-design-bank.test.ts`,
which is 115 lines and holds six tests: two tags a question, a known category,
the category in the first tag only, no empty category, a per-category floor, and
the tiers within a tenth.

**File only the guards that already pass.** The tier balance and the floor are
true the moment the retag lands. No-empty-cell usually is not, and it ships
inside the first authoring round instead. The floor is a ratchet: each round
raises it to the new minimum, which is where it actually bites, since nothing in
a depth epic deletes a question.

The tolerance is a named constant with the draw named as its reason:
`poolToDrawFrom` picks a tier uniformly and then a question inside it, so
exposure is per tier and not per question.

### 7. Size the rounds, if a depth epic follows

E16 measured one sitting at about 70 questions over 24 cells, which is 2.9 a
cell. That is the only measured evidence about how much authoring fits a sitting,
and it is per *cell*, not per bank. Divide the target by cells, not by four.

Slice by round and never by tier or by category. A per-tier slice leaves the
balance guard red until the last ticket lands. A per-category slice writes a
whole category onto its handful of claims in one sitting.

**Choose the objectives of the round before its questions.** For each cell, take objectives and
situations from `docs/learning-objectives/<area>.json`, by the role and the gaps in practice.
`designing-learning-objectives` turns a claim into a new objective. A claim with a free slot is not a reason for a question.
If a cell has too few objectives, add an objective or a smaller round, not another costume for a claim.

**Every round runs four scripts, in this order.** QUIZ-265 landed them on
2026-09-13 after E21 rebuilt all four in a scratchpad five times.

```bash
S=.claude/skills/converting-a-bank-to-categories/scripts
node $S/claim-usage.mjs docs/research/practice/<area>.md domain/src/<area>-questions   # check: do the claims of the chosen objectives have a free slot
node $S/append-questions.mjs domain/src/<area>-questions docs/research/practice/<area>.md round.json --apply   # refuses a stem any bank already uses
node $S/level-answers.mjs domain/src/<area>-questions/<tier>.ts fixes.json --from <first index of this round> --apply
npm run generate:citations && node $S/citation-entry-diff.mjs --area <area>   # 0 changed, 0 removed, or stop
```

`round.json` is an array of `{ file, claim?, question }` and the append writes
the `<file>#<index>:key` reference into the ledger itself, so the reference
and the question cannot disagree. Run `answer-length-stats.mjs` on each tier
file between the append and the levelling: E21 saw 17 to 35 flags a round on
the first draft, all keys of three words against two-word distractors. The
levelling script cannot touch `c` and refuses an index below `--from`, which
is the round-2 question an unbounded run once rewrote. The entry diff replaces
`git diff` on the generated file, which reports moves as removals because the
file is sorted by stem.

### 8. Turn the picker on, in one ticket

Three files: `frontend/src/quizzes/<area>/<area>-quiz.definition.ts` gains
`topicsPickable: true`, the area leaves `UNDER_CONVERSION` in
`server/tests/support/under-conversion.js`, and `docs/backlog/` records
it. The picker has been one component shared by `GameLobby.vue` and
`RoleTrack.vue` since QUIZ-162, so component work is a finding, not an
expectation.

**Two conditions, both measurable with `bank-grid.mjs`:** every category past ten
answerable questions, so QUIZ-158 does not strike it out immediately, and no
empty cell. Architecture met both at 21 a category after round 1, which is why
its picker came on at round 1 and not at round 5.

## Common Mistakes

- **Retagging before the ledger exists.** The retag's whole value is that
  `claim-budget.mjs` starts reporting per category, and with no ledger the script
  cannot run. E18 was filed in this order and had to be re-planned.
- **Reading the rung order off the file names.** `staff.ts` is architecture's
  third rung, not its second. The `super(...)` call is the only source.
- **Filing the no-empty-cell guard with the other guards.** It is false until the
  first authoring round, so it leaves the suite red for several sittings. QUIZ-166
  did this to E16 and cost four re-sliced tickets.
- **Turning the picker on in the same ticket as the retag.** Eight questions a
  category cannot fill a sitting of ten, and the server guard forbids the
  in-between state unless `UNDER_CONVERSION` names the area.
- **Cutting by tool, signal type or product.** It passes the rung test and is
  still wrong. Logs, metrics and traces was the tempting cut for observability,
  and the bank's own top rung teaches players to distrust it.
- **Hand-counting the tags.** Fifteen tags across four files is a reading, and
  QUIZ-192's first draft got three counts wrong. The script takes a second.
- **Editing `server/src/domain/dist/` directly.** It is generated. Edit
  `domain/src/` and run `npm run build` in `domain`.
- **Committing the built frontend bundle with the conversion.** `c128f72` carries
  `server/public/assets/*` and `2127a75` does not. QUIZ-191 exists because that
  bundle drifts from its source unwatched.

The four below came out of E18 and E19. QUIZ-225 paid the first three, which
`NOW.md` carried for a sitting before they reached here.

- **Checking answer form with the wrong script.** Use
  `sharpening-quiz-questions/scripts/answer-length-stats.mjs` on a prose bank, not
  `short-form-stats.mjs`. QUIZ-209 found the observability answers guessable from
  their length *after* the short-form script reported clean, because that script
  measures a shape those answers do not have.
- **Letting two questions share a stem.** `generate-citations.mjs` resolves a
  ledger reference to a stem and keys the generated file by stem text, so a
  duplicate stem makes a citation ambiguous. A `setup` does not disambiguate it,
  because the generator never reads the setup. Short interrogative stems collide
  most: code quality carries "What do the measurements show?" and eight others of
  that shape.
- **Aiming a research pass with a budget the script cannot compute yet.** When
  `claim-budget.mjs` has no categories to report against, aim the pass from the
  ledger's own `## Open gaps` instead. It names the unqueried subjects, and it is
  the only aim available before the retag lands.
- **Inserting a question rather than appending one.** A ledger reference is a
  positional index and `generate-citations.mjs` resolves it as
  `stems[ref.index - 1]`, failing only past the end of the array. Insert one
  question above an existing reference and every later reference in that file
  slides silently onto the wrong stem, so a question shows the Evidence panel of
  a different question. Nothing errors. Append to the end of each tier array, and
  diff the generated file between rounds. QUIZ-226 is the guard.

The three below came out of E20, and all three were found by a grilling session
held after the epic was written, filed and committed.

- **Drawing a line without reading the neighbouring banks.** Every test this skill
  and `CONTEXT.md` apply runs inside one bank, and no script looks across banks.
  E20 drew "Reliability & Operations" for DevOps and observability already held
  three lines on it at 400-question depth. Step 2 exists because nothing else
  catches this. Applying the rule afterwards took three more subjects off DevOps
  and left thirteen of forty questions on another bank's ground.
- **Reading a bank's tags as the measure of what it covers.** DevOps looked like
  it held seven reliability questions, because `bank-grid.mjs` reports first tags
  and `Reliability` was mostly a second tag. Reading the stems gave thirteen
  strays and a different distribution entirely. The script tells you the tags. It
  does not tell you what the questions are about.
- **Deleting a stray question instead of rewriting it.** A deletion moves every
  question below it up one index, so it is the citation defect above arriving by
  the other door — and on a bank with references in three files it fires on all
  three at once. Rewrite in place. The bank keeps its count and every index
  holds.
