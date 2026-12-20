# Backlog — Bank Depth, AI-Assisted Developer Track

> Epics: E26, E27, E28, E29, E30, E31, E32, E33, E34, E35, E36, E37. The index of all epics and the rules are in [README.md](README.md).

---

## E26 — Prompting Bank Depth

Filed on 2026-11-01, when the user asked to build out the AI-Assisted
Developer banks. This epic takes `domain/src/prompting_questions/` from 40 questions to 400 on
the arc that E16 to E23 ran. E23 is the template, ticket for ticket.
The rules below apply to every epic from E26 to E37.

Measured on 2026-11-01, before any change:

| | Prompting today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger maturity | **L2** |
| Claims | **77**: 10 `strong`, 51 `moderate`, 13 `folklore` |
| Keyable claims | **61** |

**E26 is complete, 2026-11-01.** The bank holds 400 questions, 100 a tier,
across six categories of 66 or 67 each. The ledger holds 193 rows at L4, with
166 keyable (155 outside the eleven provisional productivity and code-outcome
rows) and 19 folklore, from 58 keyable and 13 folklore at the start, after four
research passes and 18 queries. Every one of the 400 questions keys a `strong`
or `moderate` claim, at **2.45 questions a claim** over the 163 claims keyed,
and 112 of the 360 new questions record a folklore distractor. Thirteen
tickets shipped in one day and no ticket was filed. QUIZ-296 fired once, on
each tier file in round 1. The hand read of all 400 keys found no miskey and
corrected three questions in place. No claim reached the ceiling of five; each
carries two or three. Personas & Tone and Prompt Format & Wording carry 67
questions over 23 claims each, and Multi-Turn & Long Runs 66 over 23. Those
three lines are nearest the ceiling, so they are where the next pass on this
bank starts, and it needs research first. The eight provisional questions stay
in Technique Choice & Portability until the coordinator settles `-20` to `-28`
against `ai_workflow` and `-26`, `-27` and `-73` to `-76` against
`ai_code_review` and `code_quality`.

**The category lines were not drawn when E26 was filed.** The first ticket drew them,
because a line needs the three tests in `CONTEXT.md` and a read of every
neighbouring ledger under ADR 0003. Eleven other AI ledgers sit beside this
one, and E24 and E25 already drew the subject lines between them. The gate
and the round grid follow from the category count, as
`converting-a-bank-to-categories` sets them.

### Rules for E26 to E37

- **Append, never insert, never delete.** QUIZ-226 and QUIZ-247 are open.
  A ledger reference is a positional index, so a moved question silently
  takes another question's evidence. Every ticket after the retag runs
  `citation-entry-diff.mjs --area <area>`, and any changed entry stops it.
- **QUIZ-296 is open.** `append-questions.mjs` writes no comma after a last
  question that has none. Check each tier file parses after an append.
- **Every stem is unique across all banks.** The stem check in
  `append-questions.mjs` runs before each append.
- **Every round hand-reads every option against its stem.** No script can
  tell that the key is the true answer.
- **Folklore buys no budget.** `folklore`, `contested` and `unsupported`
  rows never key an answer. They serve as distractors only.
- **Every claim names the model generation it was measured on**, under the
  `prompting` bound in the evidence skill's Scope. A question asks about the
  direction and the order of magnitude, not an exact rate.
- **400 is fixed, and the ledger decides the category count**, as
  `CONTEXT.md` says. A short line gets another research pass, then declared
  facets, then a merge. It never gets a smaller bank.
- **Authoring is sliced by round**, never by tier or by category, for the
  reasons E20 records. Five rounds of 72, 18 a tier.
- **Each research ticket reports its measured claims a query.** Below the
  rate that the gate needs, the next research ticket is re-sliced. That
  re-slice is authorised here.

**The epics are independent.** No epic in E26 to E37 depends on another,
so two can run at once if they touch different banks. Two epics that
retag at the same time read each other's lines and can collide under ADR
0003, so the category tickets run one at a time.

The tier order is junior, mid, senior, staff, which is the order
`PromptingQuestioner` passes to `TieredQuestioner` as easy, medium, hard and
extreme. The ledger sits at L2, so the order is E23's: **retag first, then
research.**

### The boundary with the other banks

ADR 0003 applies. Every neighbouring `*-categories.ts` was read, and the header
of every other AI ledger, before the lines below were drawn.

| Subject | Goes to | On the count |
|---|---|---|
| Retrieval augmentation and hallucination under retrieval | **context_retrieval** | QUIZ-487 retired `prompting-52` to `-55` and moved `-53` and `-54` there |
| Where a long input loses accuracy | **context_retrieval** | that ledger's own header. `prompting-34` keeps irrelevant padding inside one prompt, and `-38` keeps compression of a prompt |
| Tokens, hallucination and a reasoning model's own thinking budget | **llm_fundamentals** | that ledger's own header. `prompting-07` keeps asking a reasoning model for chain of thought |
| Measured productivity, learning and self-estimates of AI-assisted developers | **ai_workflow** | the E24 table. QUIZ-493 retired `prompting-20` to `-23`, `-25`, `-28` and `-31`, and moved `-24` there |
| Repository quality and survival of AI-written code | **ai_code_review**, **code_quality** | `prompting-26`, `-27` and `-73` to `-76` stay here until QUIZ-590, and no round adds a question to them |
| The agent loop, context files and human checkpoints | **agentic_coding** | that ledger's header, which cedes the decay with step count, `prompting-58` to `-70`, to this bank |
| Eval design, judges and benchmark validity | **llm_evaluation** | that ledger's header. `prompting-71` and `-72` stay here: they measure what a prompt template does to a score, and `llm_evaluation` grades no prompt-template row |
| One tool call and the schema that forces an output format | **llm_apis** | that ledger's header |
| The document written before an agent run | **agent_specs** | that ledger's header. This bank keeps the wording of one prompt |

**One seam is drawn by hand.** Eight questions already in the bank key the
productivity and code-outcome rows (`junior.ts#6`, `#7`, `senior.ts#4`, `#9`,
`#10`, `staff.ts#1`, `#4`, `#5`). They are never deleted. They are tagged
provisionally into Technique Choice & Portability, which asks whether a
technique is worth its cost, and no round adds a question to them.

### The vocabulary

Six lines, cut by which part of a prompt a developer changes: the reasoning it
asks for, the format and wording it is written in, the instructions and
examples it carries, the voice it speaks in, how it holds up over many turns,
and which technique to pick and whether it travels to another model. Each line
passes the three tests in `CONTEXT.md`. The counts are a hand read of the
ledger's keyable rows.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Chain of Thought & Faithfulness | does "think step by step" help a reasoning model? | how often a reasoning model admits the hint that changed its answer | **12**, -01 to -08, -47 to -50 |
| Prompt Format & Wording | can new separators change accuracy? | scoring sets the direction of the measured sensitivity | **7**, -13, -14, -16, -19, -36, -71, -72 |
| Instructions & Examples | does a longer prompt give a better answer? | compliance collapses as the rules in a system prompt grow | **6**, -17, -30, -34, -35, -37, -38 |
| Personas & Tone | does "you are an expert" make the answer right? | irrelevant persona details cost almost 30 points | **5**, -39, -40, -41, -43, -44 |
| Multi-Turn & Long Runs | the user explains the task over several messages | one off-path tool call makes the next one likelier | **10**, -58 to -61, -63 to -65, -67 to -69 |
| Technique Choice & Portability | a prompt tuned on one model moves to another | prompting a frontier model against fine-tuning a small one | **7**, -09 to -12, -15, -29, -56, plus 11 provisional productivity and code-outcome rows |

**Explanations & Faithfulness was merged** into Chain of Thought. Its rows
measure whether the stated chain of thought is the real reason for an answer,
which is one subject, and the merged line is 2.4 times its thinnest neighbour.

**Retrieval & Grounding, Long Context, Developer Productivity, Agents & Tool
Use and Benchmarks & Evaluation were rejected** under ADR 0003. Each is another
ledger's subject, as the table above says.

**Reasoning Models was rejected.** It names a product class, the second test.

**System Prompts was rejected as a name.** It names one field of an API call,
the second test.

**Prompt Tricks That Fail was rejected.** It states a finding, the third test.

**Few-Shot Prompting and Prompting or Fine-Tuning were rejected as lines.**
Each is one facet of a line above.

### The claim budget

400 over six categories is 67 each. **The gate is 16** keyable claims a line
(`--target 80`), 96 in all, and the aim is 20 (`--target 96`). The gate is
**49 keyable claims away from 47**, not counting the provisional rows, and
Personas & Tone, at 5, is the line that can sink the epic. Folklore buys no
budget.

### The rounds

Five rounds of 72, 18 a tier, over 24 cells, as E23 ran them. Technique Choice
& Portability already holds thirteen questions, eight of them provisional, so
it takes a little less of each round than the other five lines.

**The tickets below are in dependency order.**

---

### QUIZ-332 · Group the Prompting bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01. `prompting-categories.ts` declares the six lines and
the eleven rejected or merged ones, the questioner exposes them, and all forty
questions carry the category first and a descriptive tag second. Six second
tags were renamed rather than kept, where the old second tag repeated a
category name (`Prompt Wording`, `Chain of Thought`). `'prompting'` is in
`UNDER_CONVERSION`. Domain 452 and server 319 passing. The citation dry run
reports 40 questions cited, and the entry diff reads 0 added, 0 changed,
0 removed. `grade-the-claim-questioner.test.ts` timed out once at the 5-second
default under load and passes alone with a longer timeout. It is not touched
by this diff.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Chain of Thought & Faithfulness | 3 | 1 | 3 | **0** | 7 |
| Prompt Format & Wording | 1 | 2 | 2 | 1 | 6 |
| Instructions & Examples | **0** | 4 | **0** | **0** | 4 |
| Personas & Tone | 2 | **0** | 1 | **0** | 3 |
| Multi-Turn & Long Runs | 1 | 3 | **0** | 3 | 7 |
| Technique Choice & Portability | 3 (2 provisional) | **0** | 4 (3 provisional) | 6 (3 provisional) | 13 |

**Eight empty cells of 24, a per-category floor of 3, tier spread 1.00x.**

**`claim-budget.mjs --target 80`:** Chain of Thought & Faithfulness 7 claims,
Technique Choice & Portability 13 (5 without the provisional rows), Prompt
Format & Wording 6, Instructions & Examples 4, Personas & Tone 3, Multi-Turn &
Long Runs 7. Short of the gate by 56 as the script counts referenced claims.

**`answer-length-stats.mjs`:** junior 0 of 10, mid 1 (`#8`), senior 1 (`#9`),
staff 1 (`#6`). `option-parallelism.mjs` flags `junior.ts#5` and
`question-friction.mjs` flags none. Round 1 levels all four.

**Discovered by:** planning E26 on 2026-11-01.

Draw the category lines for `domain/src/prompting_questions/`, declare them, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-282 is the template.

**Acceptance Criteria:**
- Every neighbouring `*-categories.ts` and every other AI ledger is read
  first, and the E26 header records the boundary table and the vocabulary
  table, with an entry rung, a top rung and a keyable count for each line
- Each rejected line is recorded with the `CONTEXT.md` test that it failed
- `domain/src/prompting_questions/prompting-categories.ts` declares the categories `as const`, a
  derived type, and the rejected lines
- The questioner exposes `readonly categories`
- Every question carries exactly two tags, the category first
- `'prompting'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The `Shipped:` note carries the grid that `bank-grid.mjs` measures, the
  claim budget per line, and the `answer-length-stats.mjs` flags per tier file
- `generate-citations.mjs --area prompting --dry-run` reports 40 references,
  unchanged from before the retag
- `server/src/domain/dist` is rebuilt, and domain and server tests pass

---

### QUIZ-333 · Hold the Prompting tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-332

**Shipped:** 2026-11-01. `domain/tests/prompting-bank.test.ts`, six tests: two
tags, a known category, the category first only, no empty category, a floor of
3 and the tiers within a tenth. No-empty-cell is left for QUIZ-339. Domain 458
passing, and the domain linter reports 0 errors.
**Discovered by:** planning E26 on 2026-11-01.

`domain/tests/prompting-bank.test.ts`, modelled on
`domain/tests/security-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum that QUIZ-332 measured
- The tiers within a tenth, with the tolerance a named constant
- No no-empty-cell guard, which ships with round 1
- Domain tests pass

---

### QUIZ-334 · Take the Prompting ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 3. Six queries, one aimed at the boundary of
each category, 51 sources, **42 new keyable rows and one `contested`**
(`-78` to `-120`, two `strong`: few-shot order sensitivity and similar
examples beating random ones, plus `-100`, consolidating a conversation into
one prompt). Maturity reads L3 and `validate-ledger.mjs` passes. Every keyable
row already named its model generation in the Boundary column. Of the three
`contested` rows, `-18` and `-27` keep their grade with the reason unchanged,
and `-45` keeps it with a 2024 replication on GPT-4o, Gemini 1.5 Pro and
Claude 3 Opus that found no significant difference (`-118`), so the generation
decides. `-103`, that multi-turn loss is larger for small models, is graded
`contested` because a 2024 benchmark found it uncorrelated with capability. No
earlier claim was contradicted. Lines by hand count: Chain of Thought &
Faithfulness 19, Prompt Format & Wording 16, Instructions & Examples 12,
Personas & Tone 17, Multi-Turn & Long Runs 17, Technique Choice & Portability
8. **Measured rate: 7 keyable claims a query.**
**Discovered by:** planning E26 on 2026-11-01.

L3 needs a Boundary on every keyable row. QUIZ-285 is the template.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/prompting.md` carries a Boundary
- Every `contested` row is settled, or keeps its grade with the reason
  logged
- Every keyable claim that the boundary queries return is graded and added.
  The exit is the boundaries, never a claim count
- The research log records the pass and its verbatim queries
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes at L3

---

### QUIZ-335 · Harvest the folklore the Prompting distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 4. Six queries aimed at the disconnect, 40
sources, **five folklore rows** (`-121` tipping, `-122` threats, `-123` that
prompt tricks make a good prompter, `-124` that a visible reasoning trace lets
a user spot wrong answers, `-125` that more examples are always better), each
beside the finding that corrects it, and **32 keyable findings** banked on the
way (`-126` to `-157`). Folklore goes from 12 to 17. **Folklore per line:**
Chain of Thought & Faithfulness 3, Prompt Format & Wording 0, Instructions &
Examples 2, Personas & Tone 4, Multi-Turn & Long Runs 3, Technique Choice &
Portability 3, plus `-31` and `-76` on the provisional rows. Prompt Format &
Wording has no folklore yet, and none was manufactured. One seam was drawn:
`llm_fundamentals-26` grades user over-trust in explanations, so this ledger
grades only what a reasoning trace does. Lines by hand count: Chain of Thought
& Faithfulness 21, Prompt Format & Wording 20, Instructions & Examples 23,
Personas & Tone 23, Multi-Turn & Long Runs 17, Technique Choice & Portability
17. **Every line is at the gate of 16.** Measured rate: 5.3 keyable claims a
query.
**Discovered by:** planning E26 on 2026-11-01.

13 folklore rows serve forty questions today, and 400 questions need
more wrong answers that practitioners actually believe. QUIZ-286 is the template.

**Acceptance Criteria:**
- A practitioner-belief pass, graded as the literature returns it and never
  manufactured to fill a quota
- Each new folklore row names the line that it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-336 · Evidence for the thinnest Prompting categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-332, QUIZ-334

**Shipped:** 2026-11-01 as pass 5. Three queries, 23 sources, **19 keyable
claims and 2 folklore rows** (`-158` to `-178`). By the time it ran, QUIZ-335
had taken every line to the gate, so the pass took the two lines nearest it,
Multi-Turn & Long Runs and Technique Choice & Portability, both at 17, and the
format folklore gap. Multi-Turn & Long Runs went to 23 on instruction drift
over turns, and Technique Choice & Portability to 22 on model upgrades, where
item-level regression under an aggregate gain is graded `strong` on four
studies. `-170`, that one format suits every model, gives Prompt Format &
Wording its first folklore row. Two results were left to `llm_apis`, which owns
the output format a schema forces: the cost of asking for JSON output, and
where a schema description is placed. Rate 6.3 keyable a query, so no
re-slice. Lines: Chain of Thought & Faithfulness 22, Prompt Format & Wording
23, Instructions & Examples 27, Personas & Tone 23, Multi-Turn & Long Runs 23,
Technique Choice & Portability 22. Folklore 19.
**Discovered by:** planning E26 on 2026-11-01.

Aimed by `claim-budget.mjs` after the retag. QUIZ-287 is the template.

**Acceptance Criteria:**
- The lines furthest from the gate gain keyable claims
- The ticket reports the measured claims a query, and re-slices the next
  ticket if the rate is too low to reach the gate in one more
- A claim that another ledger owns under ADR 0003 goes to that ledger
- `validate-ledger.mjs` passes

---

### QUIZ-337 · Take the remaining Prompting categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-336

**Shipped:** 2026-11-01 as pass 6. Three queries, 20 sources, **15 keyable
claims** (`-179` to `-193`). Every line was already past the gate, so the pass
went at the two subjects whose rows the rounds will lean on hardest. Chain of
Thought & Faithfulness went from 22 to 31 on chain-of-thought monitorability
and on self-consistency, where adaptive stopping is graded `strong` on three
methods and a 2025 study on Gemini 2.5 finds the 2022 gains of `-08` mostly
gone. Technique Choice & Portability went from 22 to 28 on prompting against
fine-tuning, which `-188` and `-189` show turns on the task. `-180` sits on
the seam with `agentic_coding`, which owns how an agent games its verifier, so
the row grades only what the trace reveals. **Keyable claims 155 outside the
eleven provisional rows, every line at 23 or more by hand count.**
`claim-budget.mjs` still reports referenced claims only, as QUIZ-350 recorded
for E27, and QUIZ-338 makes it report the ledger. Rate 5 keyable a query.
Folklore 19. Lines: Chain of Thought & Faithfulness 31, Prompt Format &
Wording 23, Instructions & Examples 27, Personas & Tone 23, Multi-Turn & Long
Runs 23, Technique Choice & Portability 28.
**Discovered by:** planning E26 on 2026-11-01.

QUIZ-288 is the template.

**Acceptance Criteria:**
- `claim-budget.mjs` reports every line at the gate
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-338 · Map the Prompting ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-335, QUIZ-337

**Shipped:** 2026-11-01 as pass 7. Maturity reads L4. All forty questions
already keyed a `strong` or `moderate` claim and none rested on folklore, so
nothing was rewritten and no index moved. **123 keyable claims are uncovered**
and listed by line in `## Open gaps`, which is what the rounds draw from. The
eleven provisional productivity and code-outcome rows are not listed, because
no round adds to them. The validator names each uncovered claim as a warning
and passes. `validate-citation-wiring.mjs` passes and the dry run cites 40 of
40. The entry diff reads **0 added, 0 changed, 0 removed**: the one existing
row that QUIZ-334 changed in place, `-45`, keys no question.
**Discovered by:** planning E26 on 2026-11-01.

The mapping pass. QUIZ-289 is the template.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered in
  `## Open gaps`, which is what the rounds draw from
- A question that keys a claim regraded below `moderate` is rewritten in
  place, never moved
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area prompting` reads 0 changed and 0 removed

---

### QUIZ-339 · Grow the Prompting bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-333, QUIZ-338

**Shipped:** 2026-11-01. **72 questions appended, 18 a tier, taking the bank
from 40 to 112.** The no-empty-cell guard ships in this diff and the floor is
ratcheted to 16. Domain 459 and server 319 passing, and the domain linter
reports 0 errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Chain of Thought & Faithfulness | 5 | 5 | 5 | 4 | 19 |
| Prompt Format & Wording | 5 | 4 | 4 | 5 | 18 |
| Instructions & Examples | 4 | 5 | 4 | 4 | 17 |
| Personas & Tone | 4 | 4 | 4 | 4 | 16 |
| Multi-Turn & Long Runs | 4 | 4 | 5 | 5 | 18 |
| Technique Choice & Portability | 6 | 6 | 6 | 6 | 24 |

**Zero empty cells of 24, floor 16, tier spread 1.00x.** Every line is past
ten, so QUIZ-340 can run. The 72 new questions key 71 distinct claims, all on
the uncovered list, and none keys a provisional row. 24 of them record a
folklore distractor.

**The scripts ran the round.** The round was drafted in a compact format and
checked against the friction, length and opening-shape rules before the
append, which caught four stems over ten words and one option opening that
read as a gerund. The append refused no stem. QUIZ-296 fired as filed: each
tier file's tenth question ended without a comma and was fixed after the
append. The four answers that QUIZ-332 flagged were levelled in place with no
key moved: `junior.ts#5` c now reads "Only partly", `mid.ts#8` c "Decay
steepened", `senior.ts#9` became four percentages, and `staff.ts#6` c
"Reduced benefit". Length, friction and parallelism read **0 on all 112
questions**, with no em or en dash. The hand read of every key against its
claim found two distractor tags to drop, folklore rows that the options did
not encode, and no miskey. Entry diff **72 added, 0 changed, 0 removed**.
**Discovered by:** planning E26 on 2026-11-01.

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it takes every line past ten answerable questions so that
the picker can open. QUIZ-290 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in
  this diff
- The floor is ratcheted to the new minimum
- Any answer that QUIZ-332 flagged for length is levelled in place, with no
  key touched
- Every question is appended, none inserted, and the citation entry diff
  reads 72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-340 · Offer the Prompting topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-339

**Shipped:** 2026-11-01. `prompting-quiz.definition.ts` gains
`topicsPickable: true` and `UNDER_CONVERSION` is empty again, its resting
state. `bank-grid.mjs` shows every category at 16 or more and no empty cell.
Server 319 and frontend 697 passing. No component work: the picker has been
one component since QUIZ-162.
**Discovered by:** planning E26 on 2026-11-01.

QUIZ-291 is the template.

**Acceptance Criteria:**
- `frontend/src/quizzes/prompting/prompting-quiz.definition.ts` gains
  `topicsPickable: true`
- `'prompting'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-341 · Grow the Prompting bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-339

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 112 to 184.** Floor
ratcheted to 29, zero empty cells, tier spread 1.00x. Lines hold 29 to 34.
Every keyable claim outside the provisional rows now carries at least one
question except `-168` and `-193`, which round 3 takes. The append refused no
stem, and QUIZ-296 did not fire this time because round 1 left each file
ending in a comma. The pre-check caught four stems over ten words, sixteen
answers off the length band and six option openings, all fixed in the round
file before the apply. The hand read of every key against its claim found no
miskey and dropped six folklore tags whose options did not encode the belief.
Length, friction and parallelism 0 on all 184 questions. Entry diff **72
added, 0 changed, 0 removed**. 24 questions record a folklore distractor.
Domain 459 and server 319 passing, and the domain linter reports 0 errors.
**Discovered by:** planning E26 on 2026-11-01.

About 72 appended, to about 184. The criteria of QUIZ-339 apply, less the
guard, and the floor ratchets.

---

### QUIZ-342 · Grow the Prompting bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-341

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 184 to 256.** Floor
ratcheted to 42, zero empty cells, tier spread 1.00x. Lines hold 42 to 45.
Aimed at claims still carrying one question, and `-168` and `-193` took their
first. Every keyable claim outside the provisional rows now carries at least
one question. The append refused no stem. The hand read of every key against
its claim caught one question whose key leaned on the 2024 replication
(`-118`) while it was tagged to the 2023 role-play claim (`-90`), and it was
rewritten onto `-90` before the apply. Seven folklore distractor references
were removed from the ledger after the apply because their options did not
encode the belief, which leaves 24. The pre-check caught five stems over ten
words, eighteen answers off the length band and three option shapes, all fixed
before the apply. Length, friction and parallelism 0 on all 256 questions.
Entry diff **72 added, 0 changed, 0 removed**. Domain 459 and server 319
passing, and the domain linter reports 0 errors.
**Discovered by:** planning E26 on 2026-11-01.

About 72 appended, to about 256. The criteria of QUIZ-339 apply, less the
guard, and the floor ratchets.

---

### QUIZ-343 · Grow the Prompting bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-342

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 256 to 328.** Floor
ratcheted to 54, zero empty cells, tier spread 1.00x. Lines hold 54 to 55. The
cell counts varied from three this round so that every line ends at 66 or 67
in round 5. The append refused no stem. Every key was hand-read against its
claim and all were right. Five folklore tags were dropped before the apply
because their options did not encode the belief, which leaves 18. The
pre-check caught five stems over ten words, four answers off the length band
and seven option shapes, all fixed in the round file. Length, friction and
parallelism 0 on all 328 questions. Entry diff **72 added, 0 changed,
0 removed**. Domain 459 and server 319 passing, and the domain linter reports
0 errors.
**Discovered by:** planning E26 on 2026-11-01.

About 72 appended, to about 328. The criteria of QUIZ-339 apply, less the
guard, and the floor ratchets.

---

### QUIZ-344 · Grow the Prompting bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-343

**Shipped:** 2026-11-01. **72 appended, 328 to exactly 400, 100 a tier.** Floor
ratcheted to 66, where every category holds 66 or 67. Zero empty cells, tier
spread 1.00x. The append refused one stem already in the observability bank,
reworded. Six folklore tags were dropped before the apply because their
options did not encode the belief. The pre-check caught one stem over ten
words, fifteen answers off the length band and seven option shapes, all fixed
in the round file.

**The hand read of all 400.** Every question was read beside the claim it keys,
from a dump of stem, options and claim text, for three things: `c` true per the
claim, no other option also true, and an explanation that agrees. **No miskey
was found:** in all 400, `c` holds the answer the claim supports. Three
questions were corrected in place, with no index moved. `senior.ts#100` keyed
`-167` on an execution-time figure that is in the source but not in the row,
so its stem and options were rewritten onto the regression-prone areas the row
names. `mid.ts#67` carried a distractor, "Only at first", that a reader of
`-179` could defend, so it became "Only when asked". `staff.ts#100` had a
setup that repeated its own question, and it was rewritten. Earlier rounds
caught one more in their own hand read, in round 3, before the apply.

**The gates on all 400:** length 0 of 100 in each tier file, friction 0 of
400, parallelism 0 of 400, and no em or en dash in any file, including the
original forty. Entry diff **72 added, 0 changed, 0 removed**: the in-place
rewrite of `senior.ts#100` lands in the same diff as its own append. The 400
questions key 163 distinct claims, all `strong` or `moderate`: each of the 155
claims outside the provisional rows carries two or three questions and none
is at the ceiling of five. 112 of the 360 new questions record a folklore
distractor. Domain 459, server 319 and frontend 697 passing, and the domain
linter reports 0 errors. `NOW.md` and the E26 rows in the epics and summary
tables are left to the coordinator.
**Discovered by:** planning E26 on 2026-11-01.

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E26 row
in the epics table record the completion date. The E26 header gains a
completion paragraph with the final questions a claim and the line nearest
its ceiling, which is where the next pass on this bank starts.

---

## E27 — How LLMs Work Bank Depth

Filed on 2026-11-01, when the user asked to build out the AI-Assisted
Developer banks. This epic takes `domain/src/llm_fundamentals_questions/` from 40 questions to 400 on
the arc that E16 to E23 ran. E23 is the template, ticket for ticket.
The rules in E26 apply here unchanged.

Measured on 2026-11-01, before any change:

| | How LLMs Work today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger maturity | **L2** |
| Claims | **41**: 8 `strong`, 24 `moderate`, 8 `folklore` |
| Keyable claims | **32** |

**E27 is complete, 2026-11-01.** The bank holds 400 questions, 100 a tier,
across six categories of 66 or 67 each. The ledger holds 131 rows at L4 with
110 keyable and 19 folklore, from 32 keyable and 8 folklore at the start, after
four research passes and 14 queries. Every one of the 400 questions keys a
`strong` or `moderate` claim, at **3.64 questions a claim**, and 71 of the 360
new questions record a folklore distractor. Thirteen tickets shipped in one
day and no defect was filed: QUIZ-296 fired on each tier file in round 1, as
the E26 rules predicted. Six claims sit at the ceiling of five: `-25`, `-52`
and `-54` in Confidence & Calibration, and `-66`, `-68` and `-111` in Model
Versions & Scale. Those two lines hold 16 claims each, the fewest, so they are
where the next pass on this bank starts, and it needs research first. The five
long-context questions stay provisional in Tokens & Training until the
coordinator settles `-01` to `-05` against `context_retrieval-15`, `-18`,
`-45` and `-50`.

The tier order is junior, mid, senior, staff, which is the order
`LLMFundamentalsQuestioner` passes to `TieredQuestioner` as easy, medium, hard
and extreme. The ledger sits at L2, so the order is E23's: **retag first, then
research.**

### The boundary with the other banks

ADR 0003 applies. Every neighbouring `*-categories.ts` was read, and the header
of every other AI ledger, before the lines below were drawn.

| Subject | Goes to | On the count |
|---|---|---|
| Long context: position, length and literal-match effects | **context_retrieval** | `context_retrieval-15`, `-18`, `-45` and `-50` grade the same findings as `llm_fundamentals-01` to `-05`, inside the subject that bank owns, what to put in a context window |
| Retrieval augmentation as a mitigation | **context_retrieval** | named in this ledger's own header |
| Prompt wording, format sensitivity, chain of thought | **prompting** | named in this ledger's own header |
| Benchmark contamination and validity, a model used as a judge as an eval method | **llm_evaluation** | named in this ledger's own header |
| The attack on a squatted package name | **ai_security** | `ai_security-25` to `-30`. The rate at which a model invents names stays here |
| Cost, latency and rate limits of a call | **llm_apis** | that ledger's own header |
| Self-correction without outside feedback | **llm_fundamentals** | `agentic_coding.md` cedes it by name |

**One seam is drawn by hand.** The five long-context questions already in the
bank (`junior.ts#4`, `mid.ts#4`, `senior.ts#2`, `senior.ts#3`, `staff.ts#7`)
key `-01` to `-04` and are never deleted. They are tagged provisionally into
Tokens & Training, which holds the positional attention bias, and no round adds
a question to them. The duplicate claims are left for the coordinator to settle
between the two ledgers.

### The vocabulary

Six lines, cut by which property of the model a developer runs into: what one
call returns, what the tokens and the training put in, what the model invents,
how sure it says it is, how its answer moves under feedback, and how a model
changes between versions and sizes. Each line passes the three tests in
`CONTEXT.md`. The counts are a hand read of the ledger's keyable rows.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Sampling & Reproducibility | does temperature 0 give the same answer twice? | the best temperature depends on the skill, so no setting is right for every task | **6**, -06, -07, -08, -10, -11, -41 |
| Tokens & Training | why does a model miscount the letters in a word? | accuracy tracks how probable the output text is, even on a deterministic task | **4**, -12, -13, -14, -40, plus -01 to -04 provisional |
| Hallucination & Fabrication | the assistant names a package you never heard of | published rates depend on how "invented" was counted | **5**, -16, -17, -19, -20, -21 |
| Confidence & Calibration | the model says it is 95 percent sure | stated confidence is better than token probabilities and still barely separates right from wrong | **5**, -22 to -26 |
| Self-Correction & Sycophancy | "check your work" with nothing else added | a second model is fooled by the same counterfeit code | **6**, -31, -32, -33, -35, -36, -38 |
| Model Versions & Scale | the same model name does worse in June than in March | an update improves some behaviors and degrades others in the same release | **2**, -28, -29 |

**Long Context & Context Windows was rejected** under ADR 0003, as the table
above says. E28 draws the line.

**Retrieval Augmentation, Prompt Wording & Chain of Thought, Benchmarks &
Contamination and Cost & Latency were rejected** under ADR 0003. Each is
another ledger's subject.

**Temperature was rejected as a name.** It names one setting on a call, which
is the second `CONTEXT.md` test.

**Package Hallucination was rejected as a line.** It is one facet of
Hallucination & Fabrication, and the attack is `ai_security`'s.

**Reasoning Models was rejected.** It names a product class, the second test.
What a newer or larger model changes sits under Model Versions & Scale.

**Model Limitations was rejected as a name.** It states a finding, the third
test.

**Transformers & Attention was rejected.** It is definitional and has no entry
rung to grade, the first test.

### The claim budget

400 over six categories is 67 each. **The gate is 16** keyable claims a line
(`--target 80`), 96 in all, and the aim is 20 (`--target 96`). The gate is
**64 keyable claims away from 32**, and Model Versions & Scale, at 2, is the
line that can sink the epic. Folklore buys no budget.

### The rounds

Five rounds of 72, 18 a tier, over 24 cells, as E23 ran them. Tokens & Training
already holds nine questions, five of them provisional, so it takes a little
less of each round than the other five lines.

**The tickets below are in dependency order.**

---

### QUIZ-345 · Group the How LLMs Work bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01. `llm-fundamentals-categories.ts` declares the six
lines and the nine rejected ones, the questioner exposes them, and all forty
questions carry the category first and their old second tag second.
`'llm-fundamentals'` is in `UNDER_CONVERSION`. Domain 438 and server 319
passing. The citation dry run reports 40 questions cited, and the entry diff
reads 0 added, 0 changed, 0 removed.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Sampling & Reproducibility | 2 | 2 | 2 | 1 | 7 |
| Tokens & Training | 2 (1 provisional) | 3 (1 provisional) | 3 (2 provisional) | 1 (provisional) | 9 |
| Hallucination & Fabrication | 1 | 1 | 2 | 2 | 6 |
| Confidence & Calibration | 2 | **0** | 2 | 2 | 6 |
| Self-Correction & Sycophancy | 2 | 3 | 1 | 3 | 9 |
| Model Versions & Scale | 1 | 1 | **0** | 1 | 3 |

**Two empty cells of 24, a per-category floor of 3, tier spread 1.00x.** The
five provisional questions are the long-context ones named in the boundary
table.

**`claim-budget.mjs --target 80`:** Tokens & Training 8 claims (4 without the
provisional `-01` to `-04`), Sampling 6, Hallucination 5, Confidence 5,
Self-Correction & Sycophancy 6, Model Versions & Scale 2. Short of the gate by
64.

**`answer-length-stats.mjs`:** 0 of 10 flagged in each of the four tier files.

**Discovered by:** planning E27 on 2026-11-01.

Draw the category lines for `domain/src/llm_fundamentals_questions/`, declare them, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-282 is the template.

**Acceptance Criteria:**
- Every neighbouring `*-categories.ts` and every other AI ledger is read
  first, and the E27 header records the boundary table and the vocabulary
  table, with an entry rung, a top rung and a keyable count for each line
- Each rejected line is recorded with the `CONTEXT.md` test that it failed
- `domain/src/llm_fundamentals_questions/llm-fundamentals-categories.ts` declares the categories `as const`, a
  derived type, and the rejected lines
- The questioner exposes `readonly categories`
- Every question carries exactly two tags, the category first
- `'llm-fundamentals'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The `Shipped:` note carries the grid that `bank-grid.mjs` measures, the
  claim budget per line, and the `answer-length-stats.mjs` flags per tier file
- `generate-citations.mjs --area llm_fundamentals --dry-run` reports 40 references,
  unchanged from before the retag
- `server/src/domain/dist` is rebuilt, and domain and server tests pass

---

### QUIZ-346 · Hold the How LLMs Work tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-345

**Shipped:** 2026-11-01. `domain/tests/llm-fundamentals-bank.test.ts`, six
tests: two tags, a known category, the category first only, no empty
category, a floor of 3 and the tiers within a tenth. No-empty-cell is left for
QUIZ-352. Domain 444 passing.
**Discovered by:** planning E27 on 2026-11-01.

`domain/tests/llm-fundamentals-bank.test.ts`, modelled on
`domain/tests/security-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum that QUIZ-345 measured
- The tiers within a tenth, with the tolerance a named constant
- No no-empty-cell guard, which ships with round 1
- Domain tests pass

---

### QUIZ-347 · Take the How LLMs Work ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 3. Three queries, 25 sources, **21 new keyable
rows** (`-42` to `-62`, two `strong`). Maturity reads L3 and
`validate-ledger.mjs` passes. Every keyable row already carried its model
generation in the Boundary column, so the queries went at the three rows whose
regime decides the answer: `-08` now names the serving system as the cause,
`-22` names the training recipe, and `-37` stays `contested` with the reason
logged, since a 2026 study of 56 open models found that instruction tuning
reverses the sign of scale for small models. `-55` and `-56` are recorded as a
pair that a question must disambiguate. Keyable claims go from 32 to 53.
Lines: Sampling 12, Tokens & Training 4 (plus 4 provisional), Hallucination 5,
Confidence 11, Self-Correction & Sycophancy 15, Model Versions & Scale 2.
**Measured rate: 7 keyable claims a query.**

**Discovered by:** planning E27 on 2026-11-01.

L3 needs a Boundary on every keyable row. QUIZ-285 is the template.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/llm_fundamentals.md` carries a Boundary
- Every `contested` row is settled, or keeps its grade with the reason
  logged
- Every keyable claim that the boundary queries return is graded and added.
  The exit is the boundaries, never a claim count
- The research log records the pass and its verbatim queries
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes at L3

---

### QUIZ-348 · Harvest the folklore the How LLMs Work distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 4. Five queries aimed at the disconnect,
38 sources, **seven folklore rows** (`-69`, `-76`, `-85`, `-87`, `-88`, `-89`,
`-96`), each beside the finding that corrects it, and **26 keyable findings**
banked on the way (`-63` to `-96`). `-64`, that abilities appear abruptly at a
size threshold, is graded `contested` and not `folklore`, because a 2024 loss
study keeps a real threshold. Folklore goes from 8 to 15. Keyable goes from 53
to 79. **Folklore per line:** Sampling 2, Tokens & Training 2, Hallucination 3,
Confidence 2, Self-Correction & Sycophancy 2, Model Versions & Scale 3. Lines:
Sampling 13, Tokens & Training 6, Hallucination 15, Confidence 16,
Self-Correction & Sycophancy 15, Model Versions & Scale 10. Measured rate: 5.2
keyable claims a query.

**Discovered by:** planning E27 on 2026-11-01.

8 folklore rows serve forty questions today, and 400 questions need
more wrong answers that practitioners actually believe. QUIZ-286 is the template.

**Acceptance Criteria:**
- A practitioner-belief pass, graded as the literature returns it and never
  manufactured to fill a quota
- Each new folklore row names the line that it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-349 · Evidence for the thinnest How LLMs Work categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-345, QUIZ-347

**Shipped:** 2026-11-01 as pass 5. Three queries, 22 sources, **16 keyable
claims and 2 folklore rows** (`-97` to `-114`). By the time it ran, QUIZ-348
had lifted Confidence to 16, so the pass took the two lines still furthest
from the gate: Tokens & Training went from 6 to 16 (the reversal curse, graded
`strong`, pretraining frequency, also `strong`, and memorization) and Model
Versions & Scale from 10 to 16 (test-time reasoning length, with overthinking
graded `strong`). The test-time rows sit on the seam with `prompting`, which
owns chain of thought as a prompt, and are graded here because they measure a
reasoning model's own thinking budget. Keyable claims 95, gate 1 away in
total. Rate 5.3 keyable a query, so no re-slice. Lines: Sampling 13, Tokens &
Training 16, Hallucination 15, Confidence 16, Self-Correction & Sycophancy 15,
Model Versions & Scale 16. No claim was sent to another ledger.
**Discovered by:** planning E27 on 2026-11-01.

Aimed by `claim-budget.mjs` after the retag. QUIZ-287 is the template.

**Acceptance Criteria:**
- The lines furthest from the gate gain keyable claims
- The ticket reports the measured claims a query, and re-slices the next
  ticket if the rate is too low to reach the gate in one more
- A claim that another ledger owns under ADR 0003 goes to that ledger
- `validate-ledger.mjs` passes

---

### QUIZ-350 · Take the remaining How LLMs Work categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-349

**Shipped:** 2026-11-01 as pass 6. Three queries, 25 sources, **15 keyable
claims and 2 folklore rows** (`-115` to `-131`). Sampling & Reproducibility went
from 13 to 19 on decoding strategy, Hallucination & Fabrication from 15 to 20
on fabricated references (graded `strong` on four studies), and
Self-Correction & Sycophancy from 15 to 19 on multi-model debate, where the
finding that voting carries most of the gain is graded `strong`. The attack in
which one persuasive agent misleads a debate came back in the same query and is
left to `ai_security`. **Keyable claims 110, every line at 16 or more by hand
count**, so the gate holds. `claim-budget.mjs` still reports 2 to 8 a line
because it counts referenced claims only, and QUIZ-351 is what makes it report
the ledger, as QUIZ-288 recorded for E23. Rate 5 keyable a query. Folklore 19.
Lines: Sampling 19, Tokens & Training 16, Hallucination 20, Confidence 16,
Self-Correction & Sycophancy 19, Model Versions & Scale 16.
**Discovered by:** planning E27 on 2026-11-01.

QUIZ-288 is the template.

**Acceptance Criteria:**
- `claim-budget.mjs` reports every line at the gate
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-351 · Map the How LLMs Work ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-348, QUIZ-350

**Shipped:** 2026-11-01 as pass 7. Maturity reads L4. All forty questions
already keyed a `strong` or `moderate` claim and none rested on folklore, so
nothing was rewritten and no index moved. **78 keyable claims are uncovered**
and listed by line in `## Open gaps`, which is what the rounds draw from. The
validator names each as a warning and passes. `validate-citation-wiring.mjs`
passes and the dry run cites 40 of 40. The entry diff reads **0 added,
2 changed, 0 removed**, and both changes are the `boundary` field of `-08` and
`-22` that QUIZ-347 extended, with no stem moved, as QUIZ-290 recorded for E23.
**Discovered by:** planning E27 on 2026-11-01.

The mapping pass. QUIZ-289 is the template.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered in
  `## Open gaps`, which is what the rounds draw from
- A question that keys a claim regraded below `moderate` is rewritten in
  place, never moved
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area llm_fundamentals` reads 0 changed and 0 removed

---

### QUIZ-352 · Grow the How LLMs Work bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-346, QUIZ-351

**Shipped:** 2026-11-01. **72 questions appended, 18 a tier, three a cell,
taking the bank from 40 to 112.** The no-empty-cell guard ships in this diff
and the floor is ratcheted to 15. Domain 445 and server 319 passing.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Sampling & Reproducibility | 5 | 5 | 5 | 4 | 19 |
| Tokens & Training | 5 | 6 | 6 | 4 | 21 |
| Hallucination & Fabrication | 4 | 4 | 5 | 5 | 18 |
| Confidence & Calibration | 5 | 3 | 5 | 5 | 18 |
| Self-Correction & Sycophancy | 5 | 6 | 4 | 6 | 21 |
| Model Versions & Scale | 4 | 4 | 3 | 4 | 15 |

**Zero empty cells of 24, floor 15, tier spread 1.00x.** Every line is past ten,
so QUIZ-353 can run. 112 questions key 103 distinct claims, `claim-usage.mjs`
reports zero at the ceiling in every line, and 22 questions record a folklore
distractor. No new question keys `-01` to `-05`.

**The scripts ran the round.** The append refused three stems already in the
bank, in observability and in software testing, reworded before the apply.
QUIZ-296 fired as filed: each tier file's tenth question ended without a comma
and was fixed by hand after the append. Ten answers were flagged for length on
the first draft, all keys shorter than their distractors, and levelled without
touching a key. Two stems over the friction budget and nineteen option-shape
flags on the new questions were fixed in the round file before the citations
were regenerated. Length 0 of 28 per tier file, friction and parallelism flags
only on the original forty. No QUIZ-345 answer was flagged, so nothing older
was levelled. Entry diff **72 added, 0 changed, 0 removed**.
**Discovered by:** planning E27 on 2026-11-01.

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it takes every line past ten answerable questions so that
the picker can open. QUIZ-290 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in
  this diff
- The floor is ratcheted to the new minimum
- Any answer that QUIZ-345 flagged for length is levelled in place, with no
  key touched
- Every question is appended, none inserted, and the citation entry diff
  reads 72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-353 · Offer the How LLMs Work topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-352

**Shipped:** 2026-11-01. `llm-fundamentals-quiz.definition.ts` gains
`topicsPickable: true` and `UNDER_CONVERSION` is empty again, its resting
state. `bank-grid.mjs` shows every category at 15 or more and no empty cell.
Server 319 and frontend 697 passing. No component work: the picker has been
one component since QUIZ-162.
**Discovered by:** planning E27 on 2026-11-01.

QUIZ-291 is the template.

**Acceptance Criteria:**
- `frontend/src/quizzes/llm-fundamentals/llm-fundamentals-quiz.definition.ts` gains
  `topicsPickable: true`
- `'llm-fundamentals'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-354 · Grow the How LLMs Work bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-352

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 112 to 184.** Floor ratcheted
to 27, zero empty cells, tier spread 1.00x. Lines hold 27 to 33. Every keyable
claim except the provisional `-01` to `-05` now carries at least one question:
`-48`, `-66`, `-81`, `-110`, `-119`, `-124` and `-125` took their first. The
append refused three stems already in this bank, in AI workflow and in system
design, reworded before the apply. Four answers flagged for length, five stems
over the friction budget and twelve option-shape flags were fixed in the round
file before the apply. Length, friction and parallelism 0 on the new questions.
Entry diff **72 added, 0 changed, 0 removed**. 184 questions over 110 claims,
none at the ceiling. 21 questions record a folklore distractor. Domain 445 and
server 319 passing.
**Discovered by:** planning E27 on 2026-11-01.

About 72 appended, to about 184. The criteria of QUIZ-352 apply, less the
guard, and the floor ratchets.

---

### QUIZ-355 · Grow the How LLMs Work bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-354

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 184 to 256.** Floor ratcheted
to 39, zero empty cells, tier spread 1.00x. Lines hold 39 to 45. Aimed at
claims still carrying one question. The append refused nothing. The hand read
of every key against its stem caught one draft with the correct answer in `a`
and a wrong one in `c` (junior, digit grouping), swapped before the apply.
Five answers flagged for length, seven stems or setups over the friction
budget and eight option-shape flags were fixed in the round file before the
apply. Length, friction and parallelism 0 on the new questions. Entry diff
**72 added, 0 changed, 0 removed**. None at the ceiling. 13 questions record a
folklore distractor. Domain 445 and server 319 passing.
**Discovered by:** planning E27 on 2026-11-01.

About 72 appended, to about 256. The criteria of QUIZ-352 apply, less the
guard, and the floor ratchets.

---

### QUIZ-356 · Grow the How LLMs Work bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-355

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 256 to 328.** Floor ratcheted
to 52, zero empty cells, tier spread 1.00x. Lines hold 52 to 57. The cell
counts varied from three this round so that every line ends at 66 or 67 in
round 5. The append refused nothing. Every key was hand-read against its stem
and all were right. Seven answers flagged for length, seven stems over the
friction budget and fourteen option-shape flags were fixed in the round file
before the apply. Length, friction and parallelism 0 on the new questions.
Entry diff **72 added, 0 changed, 0 removed**. None at the ceiling; fifteen
claims carry four questions. 7 questions record a folklore distractor. Domain
445 and server 319 passing.
**Discovered by:** planning E27 on 2026-11-01.

About 72 appended, to about 328. The criteria of QUIZ-352 apply, less the
guard, and the floor ratchets.

---

### QUIZ-357 · Grow the How LLMs Work bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-356

**Shipped:** 2026-11-01. **72 appended, 328 to exactly 400, 100 a tier.** Floor
ratcheted to 66, where every category holds 66 or 67. Zero empty cells, tier
spread 1.00x. The append refused three stems already in agile, observability
and this bank, reworded. The hand read caught one question whose key leaned on
retrieval, which is the context_retrieval bank's subject, and rewrote it onto
the scale claim before the apply. Twelve answers flagged for length, six stems
over the friction budget and seventeen option-shape flags were fixed in the
round file before the apply. Length, friction and parallelism 0 on all 360 new
questions, no em or en dash in any file; the 12 friction and 5 parallelism
flags left are on the original forty, which no E27 ticket rewrote. Entry diff
**72 added, 0 changed, 0 removed**. Six claims reached the ceiling of five:
`-25`, `-52`, `-54`, `-66`, `-68` and `-111`. Domain 445, server 319 and
frontend 697 passing, and the domain linter reports 0 errors. `NOW.md` and the
E27 rows in the epics and summary tables are left to the coordinator.
**Discovered by:** planning E27 on 2026-11-01.

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E27 row
in the epics table record the completion date. The E27 header gains a
completion paragraph with the final questions a claim and the line nearest
its ceiling, which is where the next pass on this bank starts.

---

## E28 — Context & Retrieval Bank Depth

Filed on 2026-11-01, when the user asked to build out the AI-Assisted
Developer banks. This epic takes `domain/src/context_retrieval_questions/` from 40 questions to 400 on
the arc that E16 to E23 ran. E23 is the template, ticket for ticket.
The rules in E26 apply here unchanged.

Measured on 2026-11-01, before any change:

| | Context & Retrieval today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger maturity | **L2** |
| Claims | **54**: 15 `strong`, 28 `moderate`, 9 `folklore` |
| Keyable claims | **43** |

**The category lines are not drawn yet.** The first ticket draws them,
because a line needs the three tests in `CONTEXT.md` and a read of every
neighbouring ledger under ADR 0003. Eleven other AI ledgers sit beside this
one, and E24 and E25 already drew the subject lines between them. The gate
and the round grid follow from the category count, as
`converting-a-bank-to-categories` sets them.

**E28 is complete, 2026-11-01.** The bank holds 400 questions across six
categories, 66 or 67 each, and the ledger holds 144 rows at L4 with 119
keyable and 21 folklore, from 43 keyable and 9 folklore at the start. Every one
of the 400 questions keys a `strong` or `moderate` claim, at **3.36 questions a
claim**, and none is uncited. Thirteen tickets shipped in one day, and no
defect was filed. No claim reached the ceiling of five. The line nearest its
ceiling is Code & Repository Context, 67 questions over 18 claims with twelve
of them at four, so that line is where the next pass on this bank starts, and
it needs research first: retrieval over issue trackers and bug reports is still
unsearched.

### The boundary with the other banks

ADR 0003 applies: when two banks want one subject, it belongs to the bank whose
ledger already grades its claims. All eight `*-categories.ts` files were read,
and the eleven other AI ledgers were grepped for retrieval and context
subjects, before the lines below were drawn.

| Subject | Goes to | On the count |
|---|---|---|
| The model's window as a model property: advertised against effective length, needle tests, the middle penalty as a model trait | **llm_fundamentals** | `llm_fundamentals-02` to `-05`. Here `-17` and `-18` keep their two questions and key no new one |
| Multi-turn degradation of a conversation, including multi-turn retrieval use | **prompting** | `prompting-58` to `-70`, with `-63` on multi-turn retrieval |
| Agent memory across sessions | **agentic_coding** | `agentic_coding-69` to `-73` |
| Context files such as AGENTS.md and rule files | **agentic_coding** | `agentic_coding-15` to `-20` |
| Poisoned knowledge bases and planted retrieval triggers | **ai_security** | `ai_security-12`, `-13` and `-50` |
| Retrieving tool descriptions for a long tool list | **llm_apis** | `llm_apis-01` and `-02` |
| Retrieval as a mitigation for made-up answers | **context_retrieval**, by a hand-drawn seam | `-01` to `-05`, `-11`, `-44`. `llm_fundamentals` names this ledger as the owner |
| What the developer puts in the context, how much and where | **context_retrieval**, by a hand-drawn seam | `-13` to `-16`, `-19` to `-26`, `-43` against no placement claim elsewhere |
| How an agent finds repository context for a code task | **context_retrieval** | `-37` to `-40`. `agentic_coding` names this ledger as the owner |

**Two seams are drawn by hand and go into the categories file.** The
long-context seam is the variable that changes: a claim about what the
developer puts in the context, how much and where, stays here, and a claim
about the window as a property of the model goes to `llm_fundamentals`. The
grounding seam: retrieval as a mitigation stays here, and hallucination as a
model property goes to `llm_fundamentals`.

**One overlap is found and left to the coordinator.** `prompting-52` to `-55`
grade retrieval and hallucination, and this ledger's header says that
`prompting` does not. Neither ledger is edited here.

### The vocabulary

Six lines, cut by the decision that a developer makes when a model must answer
from material it was not trained on: whether the answer rests on a source, how
the passages are found, how the documents are cut up, which passages go in, how
a long input is laid out, and what context a code task gets. Each line passes
all three tests in `CONTEXT.md`. The counts are a hand read of the ledger's
keyable rows.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Grounding in Sources | does retrieval stop made-up answers? | retrieval plus a verification step beats either one alone, and the evidence base resists meta-analysis | **10**, `-01` to `-05`, `-07`, `-11`, `-25`, `-41`, `-42` |
| Search & Ranking | does keyword search still compete with embedding search? | a single-vector embedding cannot return every set of documents a query needs | **10**, `-08`, `-09`, `-27` to `-34` |
| Chunking & Document Preparation | which chunk size is best? | the baseline decides whether semantic chunking wins | **2**, `-35`, `-36` |
| Context Selection | does adding more passages help? | a plain retrieve-then-read pipeline in document order matches multi-stage pipelines at an equal token budget | **7**, `-06`, `-10`, `-12` to `-14`, `-22`, `-26` |
| Long Context & Placement | where in a long prompt does the key fact go? | when long context beats retrieval, and at what cost | **8**, `-15`, `-16`, `-19` to `-21`, `-23`, `-24`, `-43`, plus `-17` and `-18` on the seam |
| Code & Repository Context | what improves a completion that needs another file? | static dependency context beats retrieval for its cost | **4**, `-37` to `-40` |

No line is at zero, so the "probe first" row of the skill does not fire. The
order is retag first, then research.

**Embeddings was rejected as a name.** It names a tool class, which is the
second `CONTEXT.md` test. Search & Ranking names the problem.

**Vector Databases was rejected.** It names a product class, the second test.

**Hallucination was rejected.** `llm_fundamentals` grades it as a model
property. Retrieval as its mitigation is Grounding in Sources.

**Context Window Limits was rejected.** `llm_fundamentals-02` to `-05` grade it.

**Conversation Memory was rejected.** `prompting` and `agentic_coding` grade it.

**Context Files & Rules was rejected.** `agentic_coding-15` to `-20` grade it.

**Retrieval Poisoning was rejected.** `ai_security-12` and `-13` grade it.

**Tool Retrieval was rejected.** `llm_apis-01` and `-02` grade it.

**Graph Retrieval was rejected.** It names a technique, and its only row,
`-54`, is `unsupported`.

### The claim budget

400 over six categories is 67 each. **The gate is 16 keyable claims a line**,
`claim-budget.mjs --target 80`, and the aim is 20. The ledger holds 41 keyable
claims inside the lines, so the gate is **55 claims away**. Chunking & Document
Preparation, at 2, and Code & Repository Context, at 4, are furthest from it.

### The rounds

Five rounds of 72 over 24 cells, at three a cell. Round 1 fills the four empty
cells and takes every line past ten.

**The tickets below are in dependency order.**

---

### QUIZ-358 · Group the Context & Retrieval bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01. `context-retrieval-categories.ts` declares the six
lines, the two seams and nine rejected lines, the questioner exposes them, and
all forty questions carry the category first and their old second tag.
`'context-retrieval'` is in `UNDER_CONVERSION`. Domain 438 and server 319
passing. The citation dry run reports 40 questions cited, and the entry diff
reads 0 changed, 0 removed.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Grounding in Sources | 3 | 1 | **0** | 5 | 9 |
| Search & Ranking | 2 | 2 | 3 | 1 | 8 |
| Chunking & Document Preparation | 1 | 1 | **0** | **0** | 2 |
| Context Selection | 1 | 3 | 2 | 1 | 7 |
| Long Context & Placement | 2 | 1 | 5 | 2 | 10 |
| Code & Repository Context | 1 | 2 | **0** | 1 | 4 |

**Four empty cells of 24, a per-category floor of 2, tier spread 1.00x.**

**Claim budget per line**, keyable by hand count against a gate of 16:
Grounding 10, Search & Ranking 10, Chunking 2, Selection 7, Long Context 8,
Code 4. `answer-length-stats.mjs` flags 0 of 10 in each tier file.
`question-friction.mjs` flags 14 of 40, all stems written before this epic.
A stem change moves a citation entry, so they stay.
**Discovered by:** planning E28 on 2026-11-01.

Draw the category lines for `domain/src/context_retrieval_questions/`, declare them, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-282 is the template.

**Acceptance Criteria:**
- Every neighbouring `*-categories.ts` and every other AI ledger is read
  first, and the E28 header records the boundary table and the vocabulary
  table, with an entry rung, a top rung and a keyable count for each line
- Each rejected line is recorded with the `CONTEXT.md` test that it failed
- `domain/src/context_retrieval_questions/context-retrieval-categories.ts` declares the categories `as const`, a
  derived type, and the rejected lines
- The questioner exposes `readonly categories`
- Every question carries exactly two tags, the category first
- `'context-retrieval'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The `Shipped:` note carries the grid that `bank-grid.mjs` measures, the
  claim budget per line, and the `answer-length-stats.mjs` flags per tier file
- `generate-citations.mjs --area context_retrieval --dry-run` reports 40 references,
  unchanged from before the retag
- `server/src/domain/dist` is rebuilt, and domain and server tests pass

---

### QUIZ-359 · Hold the Context & Retrieval tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-358

**Shipped:** 2026-11-01. `domain/tests/context-retrieval-bank.test.ts`, six
tests: two tags, a known category, the category first only, no empty category,
a floor of 2 and the tiers within a tenth, with `TOLERANCE` named for the
draw. No-empty-cell is left for QUIZ-365. Domain 444 passing.
**Discovered by:** planning E28 on 2026-11-01.

`domain/tests/context-retrieval-bank.test.ts`, modelled on
`domain/tests/security-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum that QUIZ-358 measured
- The tiers within a tenth, with the tolerance a named constant
- No no-empty-cell guard, which ships with round 1
- Domain tests pass

---

### QUIZ-360 · Take the Context & Retrieval ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 3. Six queries, 40 new sources, **37 keyable
claims** (`-55` to `-86`, `-88` to `-92`: 4 `strong`, 33 `moderate`) and one
`contested` row, `-87`, on reordering passages for position bias. Every keyable
row carried a Boundary already, so the pass aimed at the single-source rows and
the thin lines. `-53` stays `contested` with its reason logged: `-57` keys the
token-window comparison and `-36` the character-window one. `-09` gained a
second source. Maturity reads L3 and `validate-ledger.mjs` passes. **Measured
rate: 6.2 keyable claims a query.** Keyable goes from 43 to 80. Lines by hand
count: Grounding 16, Search & Ranking 15, Chunking 13, Selection 14, Long
Context 11, Code 9.
**Discovered by:** planning E28 on 2026-11-01.

L3 needs a Boundary on every keyable row. QUIZ-285 is the template.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/context_retrieval.md` carries a Boundary
- Every `contested` row is settled, or keeps its grade with the reason
  logged
- Every keyable claim that the boundary queries return is graded and added.
  The exit is the boundaries, never a claim count
- The research log records the pass and its verbatim queries
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes at L3

---

### QUIZ-361 · Harvest the folklore the Context & Retrieval distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 4. Three queries aimed at the disconnect, 13 new
sources, **eleven folklore rows** (`-93`, `-95`, `-97`, `-100`, `-107` to
`-113`), each beside the finding that corrects it, and **ten keyable findings**
banked on the way (`-94`, `-96`, `-98` to `-106`). Folklore goes from 9 to 20.
Keyable goes from 80 to 90. Folklore per line: Grounding 2, Search & Ranking 6,
Chunking 2, Selection 2, Long Context 5, Code 3. Measured rate: 3.3 keyable
claims a query, with the folklore as the aim.
**Discovered by:** planning E28 on 2026-11-01.

9 folklore rows serve forty questions today, and 400 questions need
more wrong answers that practitioners actually believe. QUIZ-286 is the template.

**Acceptance Criteria:**
- A practitioner-belief pass, graded as the literature returns it and never
  manufactured to fill a quota
- Each new folklore row names the line that it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-362 · Evidence for the thinnest Context & Retrieval categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 5. Three queries, 20 new sources, **14 keyable
claims** (`-114`, `-115`, `-117` to `-128`) and one `contested` row, `-116`.
After passes 3 and 4 the thinnest lines were Long Context & Placement at 11,
Code & Repository Context at 13, and Chunking and Context Selection at 14. The
pass took Long Context to 16 (routing, cost growth, map-reduce over a long
context), Code to 18 (API documentation retrieval, outdated APIs, internal API
context) and Selection to 18 (duplicates, diversity, pruning). No claim went to
another ledger: the memory rows measure cost and accuracy of retrieval against
full context, not agent memory. Keyable 104. **Measured rate: 4.7 keyable
claims a query, so no re-slice.** Lines: Grounding 17, Search & Ranking 19, Chunking
14, Selection 18, Long Context 16, Code 18.
**Depends on:** QUIZ-358, QUIZ-360
**Discovered by:** planning E28 on 2026-11-01.

Aimed by `claim-budget.mjs` after the retag. QUIZ-287 is the template.

**Acceptance Criteria:**
- The lines furthest from the gate gain keyable claims
- The ticket reports the measured claims a query, and re-slices the next
  ticket if the rate is too low to reach the gate in one more
- A claim that another ledger owns under ADR 0003 goes to that ledger
- `validate-ledger.mjs` passes

---

### QUIZ-363 · Take the remaining Context & Retrieval categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 6. Three queries, 22 new sources, **15 keyable
claims** (`-129` to `-142`, `-144`) and one folklore row, `-143`, on citations
taken as proof. Chunking & Document Preparation went from 14 to 20 on parsing,
OCR, tables, metadata and overlap. Grounding in Sources went from 17 to 23 on
citation support in generative search. Long Context went to 18. **Keyable 119,
117 of them inside the lines, and every line at 16 or more by hand count**:
Grounding 23, Search & Ranking 19,
Chunking 20, Selection 19, Long Context 18, Code 18. `claim-budget.mjs` still
reports per referenced claim, so QUIZ-364 is what makes it read the ledger, as
QUIZ-288 recorded for security. Rate 5 keyable claims a query. Folklore 21.
**Depends on:** QUIZ-362
**Discovered by:** planning E28 on 2026-11-01.

QUIZ-288 is the template.

**Acceptance Criteria:**
- `claim-budget.mjs` reports every line at the gate
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-364 · Map the Context & Retrieval ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 7. Maturity reads L4. All forty questions
already keyed a `strong` or `moderate` claim and none rested on folklore, so
nothing was rewritten and no index moved. **79 keyable claims are uncovered**
and listed by line in `## Open gaps`, with the folklore per line beside them,
which is what the rounds draw from. The validator names each as a warning and
passes. `validate-citation-wiring.mjs` passes, the dry run cites 40 of 40, and
`citation-entry-diff.mjs --area context_retrieval` reads 0 added, 3 changed, 0 removed against the commit before, and every one of the three is a `boundary` or `sources` field of `-09` or `-53`, which pass 3 edited. No stem moved. The regenerated file ships in this diff, so the rounds diff clean against it.
**Depends on:** QUIZ-361, QUIZ-363
**Discovered by:** planning E28 on 2026-11-01.

The mapping pass. QUIZ-289 is the template.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered in
  `## Open gaps`, which is what the rounds draw from
- A question that keys a claim regraded below `moderate` is rewritten in
  place, never moved
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area context_retrieval` reads 0 changed and 0 removed

---

### QUIZ-365 · Grow the Context & Retrieval bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-359, QUIZ-364

**Shipped:** 2026-11-01. **72 questions appended, 18 a tier, taking the bank
from 40 to 112.** Three a cell. The no-empty-cell guard ships in this diff and
the floor is ratcheted to 14. Domain 445 and server 319 passing.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Grounding in Sources | 6 | 4 | 3 | 8 | 21 |
| Search & Ranking | 5 | 5 | 6 | 4 | 20 |
| Chunking & Document Preparation | 4 | 4 | 3 | 3 | 14 |
| Context Selection | 4 | 6 | 5 | 4 | 19 |
| Long Context & Placement | 5 | 4 | 8 | 5 | 22 |
| Code & Repository Context | 4 | 5 | 3 | 4 | 16 |

**Zero empty cells of 24, floor 14, tier spread 1.00x.** Every line is past
ten, so QUIZ-366 can run. 112 questions key 109 distinct claims, the most on
any one claim is two, and 13 new questions carry a folklore distractor. No
answer was flagged for length by QUIZ-358, so nothing was levelled.

**The scripts ran the round.** The append refused nothing. A pre-append check
of the batch caught one stem over ten words and one key at plus 40 percent,
both fixed before the apply, so `answer-length-stats.mjs` reads 0 of 28 per
tier file. Friction 0 of 72 on the new questions; the 14 flags are all stems
written before E28. The citation entry diff reads **72 added, 0 changed, 0
removed**. All four tier files again ended without a trailing comma, the
QUIZ-296 defect, and a one-line script added it before the build.
**Discovered by:** planning E28 on 2026-11-01.

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it takes every line past ten answerable questions so that
the picker can open. QUIZ-290 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in
  this diff
- The floor is ratcheted to the new minimum
- Any answer that QUIZ-358 flagged for length is levelled in place, with no
  key touched
- Every question is appended, none inserted, and the citation entry diff
  reads 72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-366 · Offer the Context & Retrieval topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-365

**Shipped:** 2026-11-01. `context-retrieval-quiz.definition.ts` gains
`topicsPickable: true` and `UNDER_CONVERSION` is empty again, its resting state.
`bank-grid.mjs` shows every category at 14 or more and no empty cell. Server
319 and frontend 697 passing. No component work: the picker has been one
component since QUIZ-162.
**Discovered by:** planning E28 on 2026-11-01.

QUIZ-291 is the template.

**Acceptance Criteria:**
- `frontend/src/quizzes/context-retrieval/context-retrieval-quiz.definition.ts` gains
  `topicsPickable: true`
- `'context-retrieval'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-367 · Grow the Context & Retrieval bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-365

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 112 to 184.** Floor ratcheted
to 27, zero empty cells, tier spread 1.00x. Lines: Grounding 33, Search &
Ranking 33, Chunking 27, Selection 30, Long Context 33, Code 28. The cell quotas
follow a plan that spreads each cell's remaining need over the rounds left, so
the thin lines take a fourth question in some tiers. The append refused
nothing. The pre-append check found no stem, setup or length flag, so
`answer-length-stats.mjs` reads 0 of 46 per file and nothing was levelled.
Friction 0 of 72 on the new questions. Entry diff **72 added, 0 changed, 0
removed**. 184 questions over 119 keyable claims, at most three on any one
claim, so none is near the ceiling. Domain 445 and server 319 passing.
**Discovered by:** planning E28 on 2026-11-01.

About 72 appended, to about 184. The criteria of QUIZ-365 apply, less the
guard, and the floor ratchets.

---

### QUIZ-368 · Grow the Context & Retrieval bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-367

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 184 to 256.** Floor ratcheted
to 41, zero empty cells, tier spread 1.00x. Lines: Grounding 44, Search &
Ranking 43, Chunking 41, Selection 43, Long Context 43, Code 42. Aimed at the
claims still carrying one question, and every keyable claim but `-25` and `-71`
now carries two or more. The append refused nothing. The pre-append check
caught one stem at eleven words, shortened before the apply.
`answer-length-stats.mjs` reads 0 of 64 per file. Friction 0 of 72 on the new
questions. Entry diff **72 added, 0 changed, 0 removed**. At most three
questions on any one claim, so none is near the ceiling. Domain 445 and server
319 passing.
**Discovered by:** planning E28 on 2026-11-01.

About 72 appended, to about 256. The criteria of QUIZ-365 apply, less the
guard, and the floor ratchets.

---

### QUIZ-369 · Grow the Context & Retrieval bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-368

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 256 to 328.** Floor ratcheted
to 54, zero empty cells, tier spread 1.00x. Lines: Grounding 55, Search &
Ranking 55, Chunking 54, Selection 54, Long Context 55, Code 55. Every keyable
claim now carries two or more questions, and the most on any one is four
(`-15`, `-40`). The append refused nothing. The pre-append check caught one
stem at eleven words and two keys at plus 36 percent, fixed before the apply by
lengthening the wrong answers, so `answer-length-stats.mjs` reads 0 of 82 per
file. Friction 0 of 72 on the new questions. Entry diff **72 added, 0 changed,
0 removed**. Domain 445 and server 319 passing. One full domain run failed
`game.test.ts` "should handle Staff Developer (extreme) difficulty questions",
which draws from the default developer bank, and three reruns passed, so it is
flaky and not this bank.
**Discovered by:** planning E28 on 2026-11-01.

About 72 appended, to about 328. The criteria of QUIZ-365 apply, less the
guard, and the floor ratchets.

---

### QUIZ-370 · Grow the Context & Retrieval bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-369

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 328 to exactly 400, 100 a
tier.** Floor ratcheted to 66, where every category holds 66 or 67. Zero empty
cells, tier spread 1.00x.

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Grounding in Sources | 17 | 17 | 16 | 17 | 67 |
| Search & Ranking | 17 | 16 | 17 | 17 | 67 |
| Chunking & Document Preparation | 16 | 17 | 17 | 16 | 66 |
| Context Selection | 17 | 16 | 17 | 16 | 66 |
| Long Context & Placement | 16 | 17 | 17 | 17 | 67 |
| Code & Repository Context | 17 | 17 | 16 | 17 | 67 |

The append refused nothing. The pre-append check caught three stems at eleven
words and two keys at plus 36 to 40 percent, fixed before the apply.
`answer-length-stats.mjs` reads 0 of 100 per file, friction 0 of 72 on the new
questions, and no em or en dash in any tier file. Entry diff **72 added, 0
changed, 0 removed**. 400 questions over 119 claims, the most on any one claim
is four, and 72 distractor references point at folklore or contested rows.
Domain 445, server 319 and frontend 697 passing, and the domain linter reports
0 errors. One full server run failed `session-continuity.test.js` on a timeout
under load, and two isolated reruns and a full rerun passed. The epics table
and `NOW.md` are left to the coordinator, who merges this branch.
**Discovered by:** planning E28 on 2026-11-01.

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E28 row
in the epics table record the completion date. The E28 header gains a
completion paragraph with the final questions a claim and the line nearest
its ceiling, which is where the next pass on this bank starts.

---

### QUIZ-487 · Two AI ledgers grade the same long-context and retrieval findings
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** E27 and E28 on 2026-11-01. Both agents drew their category
lines in parallel and reported the same overlap from opposite sides.

ADR 0003 says that two banks may not own one subject, but three ledgers now
grade the same findings:

- `llm_fundamentals-01` to `-05` grade the long-context findings that
  `context_retrieval-15`, `-16`, `-18`, `-19`, `-45` and `-50` also grade.
- `prompting-52` to `-55` grade retrieval and hallucination, although the
  `context_retrieval` header says that prompting does not.

Each epic drew a hand seam so that no question collides today. E27 tagged its
five long-context questions provisionally into Tokens & Training and grew none.
E28 keeps `-17` and `-18` at two questions each. **The cost:** a regrade in one
ledger leaves the duplicate row in the other unchanged, so two banks can cite
different grades for one finding, and the claim counts count it twice.

**Acceptance Criteria:**
- Each duplicated finding has one owning ledger, decided on which ledger grades
  it at more depth, and recorded in both ledger headers
- The other ledger keeps no keyable row for that finding. A question that keyed
  the removed row is rekeyed or rewritten in place, never moved
- `citation-entry-diff.mjs` for each touched area reads 0 removed entries
- `validate-ledger.mjs` passes for every touched ledger


**Shipped:** 2026-11-01. `context_retrieval` owns every duplicated finding,
because it grades each one with more sources and more questions.

- `llm_fundamentals-01` to `-05` are `retired` as duplicates of
  `context_retrieval-15` to `-19` and `-45`. Their five questions are rewritten
  in place to key `-40`, `-97` and `-107`, inside Tokens & Training.
- `prompting-52` and `-55` are `retired` as duplicates of `context_retrieval-03`,
  `-11`, `-70` and `-44`. `prompting-53` and `-54` moved to `context_retrieval` as
  `-145` and `-146`, appended with their two sources. The three prompting
  questions are rewritten in place to key `-01`, `-05` and `-14`.
- All three ledger headers record the owner. The `context_retrieval` seam
  paragraph no longer sends the window findings to `llm_fundamentals`, so `-17`
  and `-18` may key new questions. `-145` and `-146` key none yet, and its
  `## Open gaps` lists them.

**One criterion was wrong as written.** Citations are keyed by stem, so a
reworded stem always reads as one entry removed and one added. The check that
matters is that nothing else moved: `citation-entry-diff.mjs` reads 0 changed in
every area, and the removed entries are exactly the 8 reworded stems. Every new
stem is unique across all banks, and every key is in `c`. `validate-ledger.mjs`
passes for all three ledgers.
---

### QUIZ-488 · Stems written before E27 and E28 exceed the friction budget
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** E27 and E28 on 2026-11-01. Every one of the 720 new
questions passes the `sharpening-quiz-questions` gates. The 80 questions that
E24 wrote do not.

`llm_fundamentals` has 12 friction flags and 5 option-shape flags among its
first 40 questions. `context_retrieval` has 14 stems over the friction budget.
No depth ticket rewrites an old question, so both agents left them. **The
cost:** a player meets the slowest questions in each bank first, because the
first 40 are the entry rungs.

**Acceptance Criteria:**
- Every flagged stem and option is rewritten in place, and no question moves
- The friction and option-shape gates report 0 for both banks
- `citation-entry-diff.mjs` for both areas reads 0 removed entries
- Domain tests pass


**Shipped:** 2026-11-01. The friction, option-parallelism and answer-length gates
report 0 of 100 for all eight tier files. The scope grew when the gates ran: the
option gate also flagged 47 questions that E28 wrote, so this ticket cleared
those too. 23 stems and 12 setups were reworded, and 61 options changed, mostly
keys given the shape of their distractors, with the meaning held. No question
moved. `citation-entry-diff.mjs` reads 14 added, 0 changed, 14 removed for each
area, the removed entries being exactly the reworded stems. Found on the way and
filed, not fixed: QUIZ-489, a miskeyed question.

Domain 452, server 319, frontend 697 and Playwright 46 pass, with 1 skipped, and
the domain linter reports 0 errors. `game.test.ts` failed once and passed six
times on rerun, which QUIZ-490 records.
---

### QUIZ-489 · A Context & Retrieval question keys the wrong answer
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** QUIZ-488 on 2026-11-01, while it reworded the options of
`domain/src/context_retrieval_questions/staff.ts#59`.

The question asks what running the generator under several retrieval orders is
designed to reduce. Its ledger claim, `context_retrieval-85`, says that answers
change across orderings of the retrieved documents. So the right answer is `b`,
"Answers that change with document order". The key is `c`, "Absent documents in
the corpus", as E28 wrote it. **The cost:** a player who knows the finding is
marked wrong, and the explanation then contradicts the score.

No script checks that a key is the true answer, so one miskey found by chance
suggests others in the 720 questions that E27 and E28 wrote.

**Acceptance Criteria:**
- `staff.ts#59` keys "Answers that change with document order" in `c`, and the
  old key becomes a distractor, rewritten in place
- Every option of the 720 E27 and E28 questions is read against its ledger
  claim, and each further miskey is fixed in place and listed in the Shipped note
- The three gates stay at 0 for every tier file
- `citation-entry-diff.mjs` reads 0 changed for both areas
- Domain tests pass


**Shipped:** 2026-11-01. `staff.ts#59` now keys "Answers that change with
document order" in `c`, and the old key is a distractor in `b`. Four agents then
read all 720 questions against their ledger claims, 180 each, and found **no
further miskey**. They listed 13 doubtful questions, and two were changed:

- `context_retrieval` `junior.ts#97` keyed "The one listed first", but
  `context_retrieval-144` and its source say only that list position is a major
  driver. The question now asks how much position matters, and `c` states that.
- `llm_fundamentals` `mid.ts#69` had a distractor that partly restated the key
  claim. It now reads "A large gain, since rare terms need more capacity".

Source [80] settled a third doubt, `context_retrieval` `senior.ts#86`: its
abstract says that the two LLMs differed in accuracy, so "The choice of LLM" is
a valid wrong answer. The other ten are weak distractors, or keys that rest on
detail in the explanation that the claim row does not state. None of them is
wrong. All three gates report 0 for all eight tier files.
`citation-entry-diff.mjs` reads 0 changed for both areas, and the one removed
entry is the reworded `junior.ts#97` stem. Domain 452, server 319, frontend 697
and Playwright 46 pass, with 1 skipped. The domain linter reports 0 errors.
---

### QUIZ-490 · A citation test fails at random although every question it draws is cited
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** E28 and QUIZ-488 on 2026-11-01. Each saw it fail once.

`domain/tests/game.test.ts` "getLastQuestionDetails() carries citations for a
researched bank" asks up to 200 questions from `senior_tester.ts` until one
carries citations. All 100 of those questions are cited in
`docs/research/practice/software_testing.md`, so the first draw must succeed.
It failed once in a full domain run, then passed six times alone. **The cost:**
a red domain suite that is not a product failure, which is the reason QUIZ-301
exists for the e2e suite.

**Seen again 2026-11-02**, once in five runs of `game.test.ts`, with
`expected 'system_design-45' to match /^software_testing-\d+$/`. A `senior_tester`
stem is also a system design stem, so the draw resolves to the other bank's
claim. That is QUIZ-247, and the fix for this ticket likely waits on it.

**Seen again 2026-12-20**, once in the first full run of the E72 close and once in three later domain runs on an unchanged tree. The other two runs and the next full run passed.

**Acceptance Criteria:**
- The cause is found and written in the Shipped note, for example a citation
  lookup by stem that misses, or a draw that returns no question
- The test passes in 50 consecutive full domain runs

**Cause found by E31 on 2026-11-01:** four stems in `senior_tester.ts` are
also stems in other banks. Citations are keyed by stem, so these draws resolve
against the wrong bank. This is the QUIZ-247 class, and the fix is likely the
same fix.

---

## E29 — Evaluating LLM Output Bank Depth

Filed on 2026-11-01, when the user asked to build out the AI-Assisted
Developer banks. This epic takes `domain/src/llm_evaluation_questions/` from 40 questions to 400 on
the arc that E16 to E23 ran. E23 is the template, ticket for ticket.
The rules in E26 apply here unchanged.

Measured on 2026-11-01, before any change:

| | Evaluating LLM Output today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger maturity | **L2** |
| Claims | **48**: 6 `strong`, 32 `moderate`, 7 `folklore` |
| Keyable claims | **38** |

**The category lines are not drawn yet.** The first ticket draws them,
because a line needs the three tests in `CONTEXT.md` and a read of every
neighbouring ledger under ADR 0003. Eleven other AI ledgers sit beside this
one, and E24 and E25 already drew the subject lines between them. The gate
and the round grid follow from the category count, as
`converting-a-bank-to-categories` sets them.

**E29 is complete, 2026-11-01.** The bank holds 400 questions across six
categories, 66 or 67 each, and the ledger holds 129 rows at L4 with 108 keyable
and 17 folklore, from 38 keyable and 7 folklore at the start. Every one of the
400 questions keys a `strong` or `moderate` claim, at **3.70 questions a
claim**, and none is uncited. All three sharpening gates read 0 for all four
tier files, and a hand read of all 400 keys found no miskey. Thirteen tickets
shipped in one day, and no defect was filed. No claim reached the ceiling of
five. The line nearest its ceiling is Repeatability, 66 questions over 16
growable claims with every one at four, so that line is where the next pass on
this bank starts, and it needs research first: how often teams rerun an eval
after a model update is still unsearched.

### The boundary with the other banks

ADR 0003 applies: when two banks want one subject, it belongs to the bank whose
ledger already grades its claims. All `*-categories.ts` files were read, and
the eleven other AI ledgers were grepped for judge, benchmark, evaluation,
contamination, temperature and repeated-run subjects, before the lines below
were drawn.

| Subject | Goes to | On the count |
|---|---|---|
| Temperature and sampling as a model property, and why greedy output still varies | **llm_fundamentals** | `llm_fundamentals-08` to `-10`, `-57`, `-61`, `-62`. Here `-20`, `-22` and `-42` duplicate `-08`, `-57` and `-09`, keep their three questions and key no new one |
| What output variation does to a measurement: a pass rate, a ranking, a judge verdict | **llm_evaluation**, by a hand-drawn seam | `-21`, `-23` to `-25` |
| A single-prompt benchmark score as a prompting effect | **prompting** | `prompting-71` and `-72`, which the Prompting epic settles. None is duplicated here |
| Agent benchmark validity, such as SWE-bench | **agentic_coding** | `agentic_coding-01` to `-04` |
| The adequacy of the tests inside a code benchmark | **ai_code_review** | `ai_code_review-08` and `-39` |
| Faithfulness metrics for retrieval citations | **context_retrieval** | `context_retrieval-41` and `-69` |
| Calibration and hallucination | **llm_fundamentals** | `llm_fundamentals-23`, `-51`, `-54`, `-55` |
| What a benchmark says about an attack or a defense | **ai_security** | `ai_security-34` and `-40` |
| Eval sets, judges, repeatability, contamination and general benchmark validity | **llm_evaluation** | `-02` to `-41`. `llm_fundamentals` names this ledger as the owner of contamination and benchmark validity |

**One overlap is found and left to the coordinator.** `llm_evaluation-20`,
`-22` and `-42` grade the same findings as `llm_fundamentals-08`, `-57` and
`-09`. Neither ledger is edited here. The seam above stops either bank from
growing on them.

### The vocabulary

Six lines, cut by the question a developer asks before trusting a measurement of
model output: what skews a model grader and how to correct it, how far a model
grader agrees with people, whether a result repeats, whether the model saw the
test, what a benchmark score says about real work, and how to build and read an
eval set of your own. Each line passes all three tests in `CONTEXT.md`. The
counts are a hand read of the ledger's keyable rows.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Judge Bias & Mitigation | which of two answers does a judge favor? | a debiased mid-tier judge matches a frontier judge, and an ensemble keeps shared bias | **8**, `-04` to `-08`, `-13`, `-14`, `-19` |
| Judge Validation | does a judge grade correctly without a reference answer? | raw judge scores inflate false positives, and a small human calibration set corrects them | **9**, `-02`, `-03`, `-09` to `-12`, `-15` to `-17` |
| Repeatability | does one passing run show that the model handles the task? | accuracy and run-to-run agreement come apart | **4**, `-21`, `-23` to `-25`, plus `-20` and `-22` on the seam |
| Benchmark Contamination | how common is contamination in popular models? | larger models gain more from contamination | **6**, `-26` to `-31` |
| Benchmark Validity | does a general benchmark score predict your task? | benchmark items are not a random sample, and item correlations change rankings | **4**, `-34` to `-37` |
| Building Eval Sets | how do product teams evaluate in practice? | CLT error bars on a small eval are too narrow, and subset prediction fails on a stronger new model | **5**, `-33`, `-38` to `-41` |

No line is at zero, so the "probe first" row of the skill does not fire. The
order is retag first, then research.

**LLM Judges was rejected as one line.** It held 18 of 40 questions against 4,
more than three times its thinnest neighbour, and it held two subjects.

**Statistics was rejected as its own line.** Two claims sat under it, and a
seventh line cannot be filled. It sits inside Building Eval Sets.

**Temperature was rejected.** It names a setting, the second test, and
`llm_fundamentals` grades it.

**Leaderboards was rejected.** It names a product class, the second test.

**Prompt Sensitivity was rejected.** `prompting` grades it.

**Agent Benchmarks was rejected.** `agentic_coding-01` to `-04` grade it.

**Retrieval Faithfulness Metrics was rejected.** `context_retrieval-41` and
`-69` grade it.

**Calibration & Hallucination was rejected.** `llm_fundamentals` grades both.

**Safety Evaluation was rejected.** `ai_security-34` and `-40` grade it, and no
claim here does.

### The claim budget

400 over six categories is 67 each. **The gate is 16 keyable claims a line**,
`claim-budget.mjs --target 80`, and the aim is 20. The ledger holds 36 keyable
claims inside the lines that may key a new question, so the gate is **60 claims
away**. Repeatability and Benchmark Validity, at 4, are furthest from it.

### The rounds

Five rounds of 72 over 24 cells, at three a cell. Round 1 fills the two empty
cells and takes every line past ten.

**The tickets below are in dependency order.**

---

### QUIZ-371 · Group the Evaluating LLM Output bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01. `llm-evaluation-categories.ts` declares the six lines,
the two seams and nine rejected lines, the questioner exposes them, and all
forty questions carry the category first and a descriptive second tag.
`'llm-evaluation'` is in `UNDER_CONVERSION`. Domain 452 and server 319 passing.
The citation dry run reports 40 questions cited before and after the retag, and
the entry diff reads 0 added, 0 changed, 0 removed.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Judge Bias & Mitigation | 3 | 3 | 1 | 2 | 9 |
| Judge Validation | 2 | 1 | 5 | 1 | 9 |
| Repeatability | 3 | 2 | 1 | 1 | 7 |
| Benchmark Contamination | 1 | 2 | 2 | 1 | 6 |
| Benchmark Validity | 1 | 1 | **0** | 2 | 4 |
| Building Eval Sets | **0** | 1 | 1 | 3 | 5 |

**Two empty cells of 24, a per-category floor of 4, tier spread 1.00x.**

**Claim budget per line**, keyable by hand count against a gate of 16: Judge
Bias 8, Judge Validation 9, Repeatability 4, Contamination 6, Benchmark Validity
4, Eval Sets 5. `answer-length-stats.mjs` flags junior 0, mid 2, senior 2 and
staff 1 of 10, each a three-word key against two-word distractors.
`option-parallelism.mjs` flags 2 of 40 and `question-friction.mjs` 0 of 40. The
epic's quality bar asks for all three gates at 0 on all 400, so round 1 levels
these five keys and the two shapes in place.
**Discovered by:** planning E29 on 2026-11-01.

Draw the category lines for `domain/src/llm_evaluation_questions/`, declare them, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-282 is the template.

**Acceptance Criteria:**
- Every neighbouring `*-categories.ts` and every other AI ledger is read
  first, and the E29 header records the boundary table and the vocabulary
  table, with an entry rung, a top rung and a keyable count for each line
- Each rejected line is recorded with the `CONTEXT.md` test that it failed
- `domain/src/llm_evaluation_questions/llm-evaluation-categories.ts` declares the categories `as const`, a
  derived type, and the rejected lines
- The questioner exposes `readonly categories`
- Every question carries exactly two tags, the category first
- `'llm-evaluation'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The `Shipped:` note carries the grid that `bank-grid.mjs` measures, the
  claim budget per line, and the `answer-length-stats.mjs` flags per tier file
- `generate-citations.mjs --area llm_evaluation --dry-run` reports 40 references,
  unchanged from before the retag
- `server/src/domain/dist` is rebuilt, and domain and server tests pass

---

### QUIZ-372 · Hold the Evaluating LLM Output tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-371

**Shipped:** 2026-11-01. `domain/tests/llm-evaluation-bank.test.ts`, six
tests: two tags, a known category, the category first only, no empty category,
a floor of 4 and the tiers within a tenth, with `TOLERANCE` named for the
draw. No-empty-cell is left for QUIZ-378. Domain 458 passing.
**Discovered by:** planning E29 on 2026-11-01.

`domain/tests/llm-evaluation-bank.test.ts`, modelled on
`domain/tests/security-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum that QUIZ-371 measured
- The tiers within a tenth, with the tolerance a named constant
- No no-empty-cell guard, which ships with round 1
- Domain tests pass

---

### QUIZ-373 · Take the Evaluating LLM Output ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 3. Six queries, 55 new sources, **29 keyable
claims** (`-49` to `-70`, `-72` to `-77`: 7 `strong`, 22 `moderate`) and one
`contested` row, `-71`, on expert rubrics for a judge. Every keyable row carried
a Boundary already, so the pass aimed at the single-source rows and the thin
lines. `-10`, `-21`, `-24` and `-41` gained a second source. `-01`, `-18` and
`-32` stay `contested` with their reasons logged in `## Open gaps`: no pass-3
source settled the boundary that each row names. Maturity reads L3 and
`validate-ledger.mjs` passes. **Measured rate: 4.8 keyable claims a query.**
Keyable goes from 38 to 67. Lines by hand count, less the three seam rows:
Judge Bias 14, Judge Validation 11, Repeatability 10, Contamination 6,
Benchmark Validity 11, Eval Sets 12.
**Discovered by:** planning E29 on 2026-11-01.

L3 needs a Boundary on every keyable row. QUIZ-285 is the template.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/llm_evaluation.md` carries a Boundary
- Every `contested` row is settled, or keeps its grade with the reason
  logged
- Every keyable claim that the boundary queries return is graded and added.
  The exit is the boundaries, never a claim count
- The research log records the pass and its verbatim queries
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes at L3

---

### QUIZ-374 · Harvest the folklore the Evaluating LLM Output distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 4. Three queries aimed at the disconnect, 27 new
sources, **seven folklore rows** (`-79`, `-83`, `-88`, `-94` to `-97`), each
beside the finding that corrects it and each documented as a belief by the
source that then measures it false, and **13 keyable findings** banked on the
way (`-78`, `-80` to `-82`, `-84` to `-87`, `-89` to `-93`). `-16` and `-70`
gained a source. Folklore goes from 7 to 14, keyable from 67 to 80. Folklore per
line: Judge Bias 2, Judge Validation 3, Repeatability 3 (one on the seam),
Contamination 2, Benchmark Validity 2, Eval Sets 2. Measured rate: 4.3 keyable
claims a query, with the folklore as the aim.
**Discovered by:** planning E29 on 2026-11-01.

7 folklore rows serve forty questions today, and 400 questions need
more wrong answers that practitioners actually believe. QUIZ-286 is the template.

**Acceptance Criteria:**
- A practitioner-belief pass, graded as the literature returns it and never
  manufactured to fill a quota
- Each new folklore row names the line that it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-375 · Evidence for the thinnest Evaluating LLM Output categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 5. Three queries, 28 new sources, **11 keyable
claims** (`-98`, `-99`, `-101` to `-109`: 5 `strong`, 6 `moderate`) and two
folklore rows, `-100` and `-110`. After passes 3 and 4 the thinnest lines were
Benchmark Validity and Repeatability at 11 and Contamination and Eval Sets at
12. The pass took Benchmark Validity to 15 (label errors and label noise),
Repeatability to 13 (silent model changes and regression after an upgrade) and
Judge Validation to 17 (lexical metrics, weak judges). `-09`, `-35` and `-54`
gained a source. No claim went to another ledger: the tool-calling benchmark
audit that came back belongs to agent evaluation and was left ungraded. Keyable
91. **Measured rate: 3.7 keyable claims a query.** Eleven claims short of the
gate remain (Repeatability 3, Contamination 4, Benchmark Validity 1, Eval Sets
3), which three queries at this rate would only just reach, so **QUIZ-376 is
re-sliced to five queries**, as the E26 rules authorise. Lines: Judge Bias 17,
Judge Validation 17, Repeatability 13, Contamination 12, Benchmark Validity 15,
Eval Sets 13.
**Depends on:** QUIZ-371, QUIZ-373
**Discovered by:** planning E29 on 2026-11-01.

Aimed by `claim-budget.mjs` after the retag. QUIZ-287 is the template.

**Acceptance Criteria:**
- The lines furthest from the gate gain keyable claims
- The ticket reports the measured claims a query, and re-slices the next
  ticket if the rate is too low to reach the gate in one more
- A claim that another ledger owns under ADR 0003 goes to that ledger
- `validate-ledger.mjs` passes

---

### QUIZ-376 · Take the remaining Evaluating LLM Output categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 6, re-sliced by QUIZ-375 from three queries to
seven. 34 new sources, **18 keyable claims** (`-111` to `-128`: 2 `strong`, 16
`moderate`) and one folklore row, `-129`, on LLM annotators as a replacement for
human labels. Repeatability went from 13 to 16 (pass@k and test aggregation),
Contamination from 12 to 18 (indirect leakage, detector failure, soft
contamination), Benchmark Validity to 17 (reporting gaps) and Eval Sets to 19
(error analysis, locked test sets, annotator disagreement). `-26`, `-27` and
`-50` gained a source. **Keyable 108, 106 of them inside the lines, and every
line at 16 or more by hand count**: Judge Bias 17, Judge Validation 19,
Repeatability 16, Contamination 18, Benchmark Validity 17, Eval Sets 19.
`claim-budget.mjs` still reports per referenced claim, so QUIZ-377 is what makes
it read the ledger, as QUIZ-288 recorded for security. Rate 2.6 keyable claims a
query, because the late queries aimed at the lines with the fewest claims.
Folklore 17.
**Depends on:** QUIZ-375
**Discovered by:** planning E29 on 2026-11-01.

QUIZ-288 is the template.

**Acceptance Criteria:**
- `claim-budget.mjs` reports every line at the gate
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-377 · Map the Evaluating LLM Output ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 7. Maturity reads L4. All forty questions
already keyed a `strong` or `moderate` claim and none rested on folklore, so
nothing was rewritten and no index moved. **70 keyable claims are uncovered**
and listed by line in `## Open gaps`, which is what the rounds draw from. The
validator names each as a warning and passes. `validate-citation-wiring.mjs`
passes, the dry run cites 40 of 40, and `citation-entry-diff.mjs --area
llm_evaluation` reads 0 added, 9 changed, 0 removed against the commit before.
Every one of the nine is a `boundary` or `sources` field of a claim that passes
3 to 6 gave a second source (`-09`, `-10`, `-16`, `-21`, `-24`, `-26`, `-27`,
`-35`, `-41`). No stem moved. The regenerated file ships in this diff, so the
rounds diff clean against it. Domain 458 passing.
**Depends on:** QUIZ-374, QUIZ-376
**Discovered by:** planning E29 on 2026-11-01.

The mapping pass. QUIZ-289 is the template.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered in
  `## Open gaps`, which is what the rounds draw from
- A question that keys a claim regraded below `moderate` is rewritten in
  place, never moved
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area llm_evaluation` reads 0 changed and 0 removed

---

### QUIZ-378 · Grow the Evaluating LLM Output bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-372, QUIZ-377

**Shipped:** 2026-11-01. **72 questions appended, 18 a tier, taking the bank
from 40 to 112.** Three a cell. The no-empty-cell guard ships in this diff and
the floor is ratcheted to 16. Domain 459 and server 319 passing.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Judge Bias & Mitigation | 6 | 6 | 4 | 5 | 21 |
| Judge Validation | 5 | 4 | 8 | 4 | 21 |
| Repeatability | 6 | 5 | 4 | 4 | 19 |
| Benchmark Contamination | 4 | 5 | 5 | 4 | 18 |
| Benchmark Validity | 4 | 4 | 3 | 5 | 16 |
| Building Eval Sets | 3 | 4 | 4 | 6 | 17 |

**Zero empty cells of 24, floor 16, tier spread 1.00x.** Every line is past
ten, so QUIZ-379 can run. 112 questions key 107 distinct claims, the most on any
one claim is two, and 11 new questions carry a folklore distractor. The five
answers that QUIZ-371 flagged for length and the two option shapes were levelled
in place, with no key changed in meaning and no stem touched, so all three
sharpening gates read 0 for the original forty too.

**The scripts ran the round.** The append refused nothing. A pre-append check
of the batch caught two keys at plus 50 percent and one at minus 40 percent,
fixed before the apply, so `answer-length-stats.mjs` reads 0 of 28 per tier
file, option parallelism 0 of 112 and friction 0 of 112. The citation entry diff
reads **72 added, 0 changed, 0 removed**. All four tier files again ended
without a trailing comma, the QUIZ-296 defect, and a one-line script added it
before the build.
**Discovered by:** planning E29 on 2026-11-01.

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it takes every line past ten answerable questions so that
the picker can open. QUIZ-290 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in
  this diff
- The floor is ratcheted to the new minimum
- Any answer that QUIZ-371 flagged for length is levelled in place, with no
  key touched
- Every question is appended, none inserted, and the citation entry diff
  reads 72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-379 · Offer the Evaluating LLM Output topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-378

**Shipped:** 2026-11-01. `llm-evaluation-quiz.definition.ts` gains
`topicsPickable: true` and `UNDER_CONVERSION` is empty again, its resting state
on this branch. `bank-grid.mjs` shows every category at 16 or more and no empty
cell. Server 319 and frontend 697 passing. No component work: the picker has
been one component since QUIZ-162.
**Discovered by:** planning E29 on 2026-11-01.

QUIZ-291 is the template.

**Acceptance Criteria:**
- `frontend/src/quizzes/llm-evaluation/llm-evaluation-quiz.definition.ts` gains
  `topicsPickable: true`
- `'llm-evaluation'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-380 · Grow the Evaluating LLM Output bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-378

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 112 to 184.** Floor ratcheted
to 29, zero empty cells, tier spread 1.00x. Lines: Judge Bias 33, Judge
Validation 32, Repeatability 30, Contamination 30, Benchmark Validity 29, Eval
Sets 30. The cell quotas follow a plan that spreads each cell's remaining need
over the rounds left, toward a final grid of 66 or 67 a line. The append refused
nothing. The pre-append check caught six option shapes and two key lengths,
fixed before the apply, so all three gates read 0 of 184. Entry diff **72 added,
0 changed, 0 removed**. 184 questions over 106 keyable claims, at most three on
any one claim. Domain 459 and server 319 passing.
**Discovered by:** planning E29 on 2026-11-01.

About 72 appended, to about 184. The criteria of QUIZ-378 apply, less the
guard, and the floor ratchets.

---

### QUIZ-381 · Grow the Evaluating LLM Output bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-380

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 184 to 256.** Floor ratcheted
to 41, zero empty cells, tier spread 1.00x. Lines: Judge Bias 45, Judge
Validation 43, Repeatability 43, Contamination 42, Benchmark Validity 41, Eval
Sets 42. Aimed at the claims still carrying one question, and every keyable
claim now carries two or more. The append refused nothing. The pre-append check
caught four option shapes, three key lengths and one stem at eleven words, fixed
before the apply, so all three gates read 0 of 256. Entry diff **72 added, 0
changed, 0 removed**. At most three questions on any one claim. Domain 459 and
server 319 passing.
**Discovered by:** planning E29 on 2026-11-01.

About 72 appended, to about 256. The criteria of QUIZ-378 apply, less the
guard, and the floor ratchets.

---

### QUIZ-382 · Grow the Evaluating LLM Output bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-381

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 256 to 328.** Floor ratcheted
to 54, zero empty cells, tier spread 1.00x. Lines: Judge Bias 56, Judge
Validation 54, Repeatability 55, Contamination 54, Benchmark Validity 55, Eval
Sets 54. Most keyable claims now carry three questions, and the most on any one
is four. The append refused the batch once, on one stem already used by the
System Design bank, and took it after the stem was reworded. The pre-append
check caught five option shapes and eight key lengths, fixed before the apply,
so all three gates read 0 of 328. Entry diff **72 added, 0 changed, 0
removed**. Domain 459 and server 319 passing.
**Discovered by:** planning E29 on 2026-11-01.

About 72 appended, to about 328. The criteria of QUIZ-378 apply, less the
guard, and the floor ratchets.

---

### QUIZ-383 · Grow the Evaluating LLM Output bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-382

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 328 to exactly 400, 100 a
tier.** Floor ratcheted to 66, where every category holds 66 or 67. Zero empty
cells, tier spread 1.00x.

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Judge Bias & Mitigation | 17 | 17 | 16 | 17 | 67 |
| Judge Validation | 17 | 17 | 17 | 16 | 67 |
| Repeatability | 16 | 17 | 17 | 16 | 66 |
| Benchmark Contamination | 17 | 16 | 17 | 17 | 67 |
| Benchmark Validity | 17 | 16 | 17 | 17 | 67 |
| Building Eval Sets | 16 | 17 | 16 | 17 | 66 |

The append refused nothing. The pre-append check caught six option shapes,
three key lengths and six stems at eleven words, fixed before the apply. **All
three sharpening gates read 0 of 100 for every tier file, the original forty
included**, and no tier file holds an em or en dash. Entry diff **72 added, 0
changed, 0 removed**. 400 questions over 108 claims, at most four on any one
claim, and 34 distractor references point at folklore rows.

**Every one of the 400 questions was read by hand against its keyed claim**,
checking that `c` is true per the claim, that no other option is also true, and
that the explanation agrees. No miskey was found. Two questions were rewritten
in place, with no stem changed:

- `junior.ts#75` asked about exact ZebraLogic copies, a source detail outside
  `-119`, which grades semantic duplicates. The setup and the options now ask
  about CodeForces semantic duplicates, the figure the claim records.
- `mid.ts#53` left out the condition that `-114` needs, a small answer space,
  so "It rewards lucky guesses" was not certain. The setup now names
  numeric-answer math.

About seven keys rest on a detail from the cited source that the claim row does
not repeat, such as the 92.5 percent single-shot agreement in `junior.ts#54` and
the per-prompt router in `senior.ts#60`. Each is true per the source and was
left, because a change to a row's boundary moves its citation entry. Domain 459, server 319 and frontend 697
passing, and the domain linter reports 0 errors and 4 warnings. The epics table
and `NOW.md` are left to the coordinator, who merges this branch.
**Discovered by:** planning E29 on 2026-11-01.

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E29 row
in the epics table record the completion date. The E29 header gains a
completion paragraph with the final questions a claim and the line nearest
its ceiling, which is where the next pass on this bank starts.

---

## E30 — Building on LLM APIs Bank Depth

Filed on 2026-11-01, when the user asked to build out the AI-Assisted
Developer banks. This epic takes `domain/src/llm_apis_questions/` from 40 questions to 400 on
the arc that E16 to E23 ran. E23 is the template, ticket for ticket.
The rules in E26 apply here unchanged.

Measured on 2026-11-01, before any change:

| | Building on LLM APIs today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger maturity | **L2** |
| Claims | **49**: 7 `strong`, 35 `moderate`, 6 `folklore` |
| Keyable claims | **42** |

**E30 is complete, 2026-11-01.** The bank holds 400 questions, 100 a tier,
across six categories of 66 or 67 each. The ledger holds 131 rows at L4 with
117 keyable and 13 folklore, from 42 keyable and 6 folklore at the start,
after four research passes and 12 queries. Every one of the 400 questions keys
a `strong` or `moderate` claim, at **3.42 questions a claim**, and 12 of the
360 new questions record a folklore distractor. All three sharpening gates
report 0 flagged across all 400, the original forty included, and a hand read
of every key against its claim changed eight questions. Thirteen tickets
shipped in one day and no defect was filed: QUIZ-296 fired on each tier file
in round 1, as the E26 rules predicted. No claim sits at the ceiling of five.
**Failures & Maintenance is the line nearest its ceiling**, 66 questions over
17 claims with 14 of them at four, so it is where the next pass on this bank
starts, and it needs research first. Two duplicates with other ledgers are left
for the coordinator, as the boundary table below records.

The tier order is junior, mid, senior, staff, which is the order
`LLMApisQuestioner` passes to `TieredQuestioner` as easy, medium, hard and
extreme. The ledger sits at L2, so the order is E23's: **retag first, then
research.**

### The boundary with the other banks

ADR 0003 applies. Every neighbouring `*-categories.ts` was read, and the header
of every other AI ledger, before the lines below were drawn.

| Subject | Goes to | On the count |
|---|---|---|
| The agent loop, autonomy and guardrails | **agentic_coding** | that ledger's header. Rows here grade the single tool call and its failure semantics |
| Prompt wording and format sensitivity of the prompt text | **prompting** | named in this ledger's own header. The format a schema forces stays here |
| Retrieval as a general technique | **context_retrieval** | that ledger cedes tool retrieval here by name, and `context-retrieval-categories.ts` rejects Tool Retrieval |
| Eval design and a model used as a judge | **llm_evaluation** | that ledger's header |
| Prompt injection, tool poisoning and exfiltration | **ai_security** | named in this ledger's own header |
| Temperature, run-to-run nondeterminism and silent drift of a named model | **llm_fundamentals** | named in this ledger's own header |
| Cost, latency and rate limits of a call, and the reasoning effort a call pays for | **llm_apis** | `llm-fundamentals-categories.ts` rejects Cost & Latency for this ledger |

**Two duplicates are left for the coordinator.** `agentic_coding-26` grades
the same finding as `-01` and `-02` here (tool selection falls as the visible
tool list grows, and a filtered list restores it). `llm_fundamentals-114`
grades the same belief as `-33` here (a longer thinking budget always buys a
better answer), and both cite the same 2026 overthinking study. Neither other
ledger is edited. The questions here frame `-32` to `-34` as a cost setting on
a call, and the line is Cost & Model Selection.

### The vocabulary

Six lines, cut by which part of an integration a developer builds: how the
model calls a tool, how it returns a structured answer, what a call reuses,
what a call costs and which model takes it, how long the user waits, and what
breaks once the integration runs. Each line passes the three tests in
`CONTEXT.md`. The counts are a hand read of the ledger's keyable rows.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Tool Calling & Selection | the model sees 120 tools: does it pick the right one? | models with the same aggregate score fail in different ways | **12**, -01 to -12 |
| Structured Output & Schemas | does an output that validates mean a correct output? | causal analysis finds no effect where coarse metrics found one | **9**, -14 to -19, -21 to -23 |
| Caching & Reuse | where does the timestamp go in a cached prompt? | prompt compression defeats the prefix cache | **5**, -35 to -39 |
| Cost & Model Selection | send easy queries to a cheaper model first? | a cascade is only as good as its escalation estimate | **4**, -30, -31, -32, -34 |
| Latency & Streaming | is a faster answer judged a better answer? | one lost packet stalls a stream that already arrived | **4**, -25, -27, -28, -29 |
| Failures & Maintenance | which injected fault hurts an agent most? | a gateway substitutes the model and returns HTTP 200 | **8**, -41 to -43, -45 to -49 |

**Failures & Maintenance holds two facets on purpose.** `-47` to `-49` grade
what a running integration costs to keep. Three claims cannot reach the gate
alone, so they sit with rate limits, retries and outages, which is what breaks
after launch.

**Agent Loops & Autonomy, Prompt Wording, Retrieval Pipelines, Temperature &
Nondeterminism, Prompt Injection & Tool Exfiltration and Output Evaluation were
rejected** under ADR 0003. Each is another ledger's subject.

**Reasoning Models and Model Context Protocol were rejected.** Each names a
product class or a protocol, the second test.

**Semantic Caching and Rate Limits were rejected as lines.** Each names one
technique or one account setting, the second test. Each is a facet of a line
above.

**Cutting API Cost was rejected as a name.** It states a finding, the third
test: the ledger holds routing that cuts cost and compression that raises it.

**Developer Challenges was rejected as a line.** It has no entry rung a junior
integrator meets, the first test, and it holds three claims.

### The claim budget

400 over six categories is 66 or 67 each. **The gate is 16** keyable claims a
line (`--target 80`), 96 in all, and the aim is 20. The gate is **54 keyable
claims away from 42**, and Latency & Streaming and Cost & Model Selection, at
4, are the lines that can sink the epic. Folklore buys no budget.

### The rounds

Five rounds of 72, 18 a tier, over 24 cells, as E23 and E27 ran them. Tool
Calling & Selection already holds twelve questions, so it takes less of each
round than the other five lines.

**The tickets below are in dependency order.**

---

### QUIZ-384 · Group the Building on LLM APIs bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01. `llm-apis-categories.ts` declares the six lines and
the twelve rejected ones, the questioner exposes them, and all forty questions
carry the category first and their old second tag second. `'llm-apis'` is in
`UNDER_CONVERSION`. Domain 452 and server 319 passing, and the domain linter
reports 0 errors. The citation dry run reports 40 questions cited, and the
entry diff reads 0 added, 0 changed, 0 removed.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Tool Calling & Selection | 2 | 3 | 2 | 5 | 12 |
| Structured Output & Schemas | 2 | 2 | 3 | 1 | 8 |
| Caching & Reuse | 2 | 2 | 1 | **0** | 5 |
| Cost & Model Selection | 2 | **0** | 2 | **0** | 4 |
| Latency & Streaming | 1 | 1 | 1 | **0** | 3 |
| Failures & Maintenance | 1 | 2 | 1 | 4 | 8 |

**Four empty cells of 24, a per-category floor of 3, tier spread 1.00x.**

**`claim-budget.mjs --target 80`:** Tool Calling & Selection 12 claims,
Structured Output & Schemas 8, Caching & Reuse 5, Cost & Model Selection 4,
Latency & Streaming 3, Failures & Maintenance 8. Short of the gate by 56. The
script counts referenced claims only, so `-14` and `-27` are not in it.

**`answer-length-stats.mjs`:** 0 of 10 flagged in junior and staff, 1 of 10 in
mid (`#4`) and 1 of 10 in senior (`#3`).

**Discovered by:** planning E30 on 2026-11-01.

Draw the category lines for `domain/src/llm_apis_questions/`, declare them, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-282 is the template.

**Acceptance Criteria:**
- Every neighbouring `*-categories.ts` and every other AI ledger is read
  first, and the E30 header records the boundary table and the vocabulary
  table, with an entry rung, a top rung and a keyable count for each line
- Each rejected line is recorded with the `CONTEXT.md` test that it failed
- `domain/src/llm_apis_questions/llm-apis-categories.ts` declares the categories `as const`, a
  derived type, and the rejected lines
- The questioner exposes `readonly categories`
- Every question carries exactly two tags, the category first
- `'llm-apis'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The `Shipped:` note carries the grid that `bank-grid.mjs` measures, the
  claim budget per line, and the `answer-length-stats.mjs` flags per tier file
- `generate-citations.mjs --area llm_apis --dry-run` reports 40 references,
  unchanged from before the retag
- `server/src/domain/dist` is rebuilt, and domain and server tests pass

---

### QUIZ-385 · Hold the Building on LLM APIs tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-384

**Shipped:** 2026-11-01. `domain/tests/llm-apis-bank.test.ts`, six tests: two
tags, a known category, the category first only, no empty category, a floor of
3 and the tiers within a tenth. No-empty-cell is left for QUIZ-391. Domain 458
passing.
**Discovered by:** planning E30 on 2026-11-01.

`domain/tests/llm-apis-bank.test.ts`, modelled on
`domain/tests/security-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum that QUIZ-384 measured
- The tiers within a tenth, with the tolerance a named constant
- No no-empty-cell guard, which ships with round 1
- Domain tests pass

---

### QUIZ-386 · Take the Building on LLM APIs ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 3. Three queries, 21 new sources, **24 new
keyable rows** (`-50` to `-73`, one `strong`). Maturity reads L3 and
`validate-ledger.mjs` passes. Every keyable row already carried its model
generation and regime in the Boundary column, so the queries went at the
lines whose boundary decides an answer. `-24` stays `contested` with the
reason logged: recent closed-weight models show little or no format tax
(`-58`), while small and open models pay one (`-16`, `-19`, `-51`). `-60` and
`-61` bound `-30`: six commercial routers did no better than a random pick
between two good models. Keyable claims go from 42 to 66. Lines: Tool Calling
& Selection 12, Structured Output & Schemas 19, Caching & Reuse 5, Cost &
Model Selection 12, Latency & Streaming 10, Failures & Maintenance 8.
**Measured rate: 8 keyable claims a query.**
**Discovered by:** planning E30 on 2026-11-01.

L3 needs a Boundary on every keyable row. QUIZ-285 is the template.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/llm_apis.md` carries a Boundary
- Every `contested` row is settled, or keeps its grade with the reason
  logged
- Every keyable claim that the boundary queries return is graded and added.
  The exit is the boundaries, never a claim count
- The research log records the pass and its verbatim queries
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes at L3

---

### QUIZ-387 · Harvest the folklore the Building on LLM APIs distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 4. Three queries aimed at the disconnect, 18
new sources, **six folklore rows** (`-75`, `-78`, `-80`, `-81`, `-82`, `-90`),
each from a source that names the belief before it measures against it, and
**18 keyable findings** banked on the way (`-74` to `-97`). Folklore goes from
6 to 12. Keyable goes from 66 to 84. **Folklore per line:** Tool Calling &
Selection 1, Structured Output & Schemas 2, Caching & Reuse 2, Cost & Model
Selection 4, Latency & Streaming 2, Failures & Maintenance 1. No new belief
came back for Failures & Maintenance or Tool Calling & Selection, and none was
manufactured. Lines: Tool Calling & Selection 18, Structured Output & Schemas
19, Caching & Reuse 13, Cost & Model Selection 16, Latency & Streaming 10,
Failures & Maintenance 8. Measured rate: 6 keyable claims a query.
**Discovered by:** planning E30 on 2026-11-01.

6 folklore rows serve forty questions today, and 400 questions need
more wrong answers that practitioners actually believe. QUIZ-286 is the template.

**Acceptance Criteria:**
- A practitioner-belief pass, graded as the literature returns it and never
  manufactured to fill a quota
- Each new folklore row names the line that it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-388 · Evidence for the thinnest Building on LLM APIs categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-384, QUIZ-386

**Shipped:** 2026-11-01 as pass 5. Three queries, 17 new sources, **17
keyable claims and 1 folklore row** (`-98` to `-115`). By the time it ran,
QUIZ-387 had lifted Cost & Model Selection to 16, so the pass took the two
lines furthest from the gate: Failures & Maintenance went from 8 to 17 (shared
rate limits, model retirement and migration, integration upkeep) and Latency &
Streaming from 10 to 17 (output length as the driver of latency). The silent
drift of a named model stays with `llm_fundamentals`, and the deprecated
library calls that came back were not graded. Keyable claims 101, and only
Caching & Reuse sits under the gate. Rate 5.7 keyable a query, so no
re-slice. Lines: Tool Calling & Selection 18, Structured Output & Schemas 19,
Caching & Reuse 13, Cost & Model Selection 17, Latency & Streaming 17, Failures
& Maintenance 17. No claim was sent to another ledger.
**Discovered by:** planning E30 on 2026-11-01.

Aimed by `claim-budget.mjs` after the retag. QUIZ-287 is the template.

**Acceptance Criteria:**
- The lines furthest from the gate gain keyable claims
- The ticket reports the measured claims a query, and re-slices the next
  ticket if the rate is too low to reach the gate in one more
- A claim that another ledger owns under ADR 0003 goes to that ledger
- `validate-ledger.mjs` passes

---

### QUIZ-389 · Take the remaining Building on LLM APIs categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-388

**Shipped:** 2026-11-01 as pass 6. Three queries, 18 new sources, **16
keyable claims** (`-116` to `-131`). Caching & Reuse went from 13 to 19 on
prefix caching, and the other lines moved toward the aim of 20 on batch work,
parallel and non-blocking tool calls, and JSON repair. **Keyable claims 117,
every line at 17 or more by hand count**, so the gate holds. `claim-budget.mjs`
still reports fewer a line because it counts referenced claims only, and
QUIZ-390 is what makes it report the ledger, as QUIZ-288 recorded for E23.
Rate 5.3 keyable a query. Folklore 13. Lines: Tool Calling & Selection 21,
Structured Output & Schemas 22, Caching & Reuse 19, Cost & Model Selection 19,
Latency & Streaming 19, Failures & Maintenance 17.
**Discovered by:** planning E30 on 2026-11-01.

QUIZ-288 is the template.

**Acceptance Criteria:**
- `claim-budget.mjs` reports every line at the gate
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-390 · Map the Building on LLM APIs ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-387, QUIZ-389

**Shipped:** 2026-11-01 as pass 7. Maturity reads L4. All forty questions
already keyed a `strong` or `moderate` claim and none rested on folklore, so
nothing was rewritten and no index moved. **77 keyable claims are uncovered**
and listed by line in `## Open gaps`, with the folklore rows by line beside
them, which is what the rounds draw from. The validator names each as a
warning and passes. `validate-citation-wiring.mjs` passes and the entry diff
reads **0 added, 0 changed, 0 removed**, since no boundary of a referenced
claim changed in E30.
**Discovered by:** planning E30 on 2026-11-01.

The mapping pass. QUIZ-289 is the template.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered in
  `## Open gaps`, which is what the rounds draw from
- A question that keys a claim regraded below `moderate` is rewritten in
  place, never moved
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area llm_apis` reads 0 changed and 0 removed

---

### QUIZ-391 · Grow the Building on LLM APIs bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-385, QUIZ-390

**Shipped:** 2026-11-01. **72 questions appended, 18 a tier, taking the bank
from 40 to 112.** The no-empty-cell guard ships in this diff and the floor is
ratcheted to 16. Domain 459 and server 319 passing, and the domain linter
reports 0 errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Tool Calling & Selection | 5 | 6 | 5 | 7 | 23 |
| Structured Output & Schemas | 5 | 5 | 6 | 4 | 20 |
| Caching & Reuse | 5 | 5 | 4 | 4 | 18 |
| Cost & Model Selection | 5 | 3 | 5 | 3 | 16 |
| Latency & Streaming | 4 | 4 | 4 | 4 | 16 |
| Failures & Maintenance | 4 | 5 | 4 | 6 | 19 |

**Zero empty cells of 24, floor 16, tier spread 1.00x.** Every line is past
ten, so QUIZ-392 can run. The round grid for all five rounds was fixed before
round 1 so that every line ends at 66 or 67 and every cell at 16 or 17. 112
questions key 108 distinct claims, `claim-usage.mjs` reports zero at the
ceiling in every line, and 5 new questions record a folklore distractor
(`-75`, `-80`, `-81`, `-90`, `-100`).

**The scripts ran the round.** The append refused no stem. QUIZ-296 fired as
filed: each tier file's tenth question ended without a comma, and a scripted
repair added it after the append. The round was gated on a scratch copy of the
bank before the apply: one passive key, one setup over the friction budget and
eleven stems over ten words were fixed in the round file first. Length,
friction and parallelism 0 on the new questions. QUIZ-384 flagged two
originals for length (`mid.ts#4`, `senior.ts#3`); both were levelled by
lengthening their distractors, with no key touched, and length now reads 0 of
28 in every tier file. Entry diff **72 added, 0 changed, 0 removed**.
**Discovered by:** planning E30 on 2026-11-01.

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it takes every line past ten answerable questions so that
the picker can open. QUIZ-290 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in
  this diff
- The floor is ratcheted to the new minimum
- Any answer that QUIZ-384 flagged for length is levelled in place, with no
  key touched
- Every question is appended, none inserted, and the citation entry diff
  reads 72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-392 · Offer the Building on LLM APIs topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-391

**Shipped:** 2026-11-01. `llm-apis-quiz.definition.ts` gains
`topicsPickable: true` and `UNDER_CONVERSION` is empty again, its resting
state on this branch. `bank-grid.mjs` shows every category at 16 or more and
no empty cell. Server 319 and frontend 697 passing. No component work: the
picker has been one component since QUIZ-162. Other epics running in parallel
may add their own areas to `UNDER_CONVERSION`, and the merge keeps theirs.
**Discovered by:** planning E30 on 2026-11-01.

QUIZ-291 is the template.

**Acceptance Criteria:**
- `frontend/src/quizzes/llm-apis/llm-apis-quiz.definition.ts` gains
  `topicsPickable: true`
- `'llm-apis'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-393 · Grow the Building on LLM APIs bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-391

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 112 to 184.** Floor
ratcheted to 28, zero empty cells, tier spread 1.00x. Lines hold 28 to 34.
Every one of the 117 keyable claims now carries at least one question: `-14`,
`-27`, `-54`, `-67`, `-79`, `-109`, `-112`, `-115` and `-121` took their
first, and the validator reports no warning. `-54` is keyed with the engine
named in its setup, so it cannot be read against `-129`. The append refused
nothing. The hand read of every key against its stem changed one distractor
that a reader could defend (constrained decoding as a fix for output accuracy,
reworded to state its latency cost). Four answers flagged for length, nine
option-shape flags and 24 stems or setups over the friction budget were fixed
in the round file before the apply. Length, friction and parallelism 0 on the
new questions. Entry diff **72 added, 0 changed, 0 removed**. 184 questions
over 117 claims, none at the ceiling. 4 questions record a folklore distractor
(`-20`, `-33`, `-40`, `-44`). Domain 459 and server 319 passing, and the domain
linter reports 0 errors.
**Discovered by:** planning E30 on 2026-11-01.

About 72 appended, to about 184. The criteria of QUIZ-391 apply, less the
guard, and the floor ratchets.

---

### QUIZ-394 · Grow the Building on LLM APIs bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-393

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 184 to 256.** Floor
ratcheted to 40, zero empty cells, tier spread 1.00x. Lines hold 40 to 45.
Aimed at claims still carrying one question, each asked from a facet that its
earlier question did not use. The append refused nothing. The hand read found
every key true against its claim. Fifteen answers flagged for length, fourteen
option-shape flags and fifteen stems over ten words were fixed in the round
file before the apply; the short three-word options of this round caused most
of the length flags. Length, friction and parallelism 0 on the new questions.
Entry diff **72 added, 0 changed, 0 removed**. None at the ceiling. 1 question
records a folklore distractor (`-13`). Domain 459 and server 319 passing, and
the domain linter reports 0 errors.
**Discovered by:** planning E30 on 2026-11-01.

About 72 appended, to about 256. The criteria of QUIZ-391 apply, less the
guard, and the floor ratchets.

---

### QUIZ-395 · Grow the Building on LLM APIs bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-394

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 256 to 328.** Floor
ratcheted to 52, zero empty cells, tier spread 1.00x. Lines hold 52 to 57. The
cell counts varied from three this round, as the grid fixed before round 1
set, so that every line ends at 66 or 67 in round 5. The append refused
nothing. **The hand read caught two keys that a second option could share**
(a think-commit question where "planning and execution" was also right, and a
schema-description question where "move every definition into the schema"
also kept definitions in one place), and one question whose key leaned on the
folklore row `-33` rather than on `-32`. All three were rewritten in the round
file before the apply. Seventeen answers flagged for length, seven option-shape
flags and twenty-one stems over ten words were fixed the same way. Length,
friction and parallelism 0 on the new questions. Entry diff **72 added, 0
changed, 0 removed**. None at the ceiling; four claims carry four questions. 2
questions record a folklore distractor (`-33`, `-80`). Domain 459 and server
319 passing, and the domain linter reports 0 errors.
**Discovered by:** planning E30 on 2026-11-01.

About 72 appended, to about 328. The criteria of QUIZ-391 apply, less the
guard, and the floor ratchets.

---

### QUIZ-396 · Grow the Building on LLM APIs bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-395

**Shipped:** 2026-11-01. **72 appended, 328 to exactly 400, 100 a tier.** Floor
ratcheted to 66, where every category holds 66 or 67. Zero empty cells, tier
spread 1.00x. The append refused nothing. Twenty-four answers flagged for
length, eleven option-shape flags and seventeen stems over ten words were fixed
in the round file before the apply. The pre-apply read replaced two questions
whose keys rested on a finding the claim's source reported beside the claim
rather than in it (idle prefill capacity for `-123`, router transfer for
`-30`).

**The original forty were brought to the gates.** Twenty-one of them carried
friction flags and five carried parallelism flags. Their stems were reworded in
place, five gained a `setup` and two multi-line setups became one line, and
the five flagged keys were reshaped without changing what they say. **All
three gates now report 0 flagged in all four tier files**, 400 of 400, and no
file holds an em or en dash.

**The hand read of all 400 keys against their ledger claims** (a script
printed each stem, its `c` and its keyed claim side by side) found **two
defects after the apply**: `junior.ts#63` had the true answer, 8 percent of
migrations switching provider, in `a` and a wrong 90 percent in `c`, and the
two were swapped. `senior.ts#66` keyed `-94` but tested how well substring
judges agree with human annotators, which is eval design and belongs to
`llm_evaluation`, so it was rewritten in place onto `-94`'s own finding.
Together with the pre-apply catches recorded on QUIZ-393, QUIZ-395 and this
ticket, the read changed eight questions. Some keys state a detail that the
claim's own source reports beyond the claim sentence, such as a mechanism or
a second figure from the same study; those were kept, since no key
contradicts its claim.

Entry diff **94 added, 0 changed, 22 removed**: 72 new questions, and 22
reworded stems that appear as one removal and one addition each, with no index
moved. 400 questions over 117 claims, **3.42 questions a claim**, none at the
ceiling. 12 of the 360 new questions record a folklore distractor. Domain 459,
server 319 and frontend 697 passing, and the domain linter reports 0 errors.
`NOW.md` and the E30 rows in the epics and summary tables are left to the
coordinator.
**Discovered by:** planning E30 on 2026-11-01.

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E30 row
in the epics table record the completion date. The E30 header gains a
completion paragraph with the final questions a claim and the line nearest
its ceiling, which is where the next pass on this bank starts.

---

## E31 — Reviewing AI-Generated Code Bank Depth

Filed on 2026-11-01, when the user asked to build out the AI-Assisted
Developer banks. This epic takes `domain/src/ai_code_review_questions/` from 40 questions to 400 on
the arc that E16 to E23 ran. E23 is the template, ticket for ticket.
The rules in E26 apply here unchanged.

Measured on 2026-11-01, before any change:

| | Reviewing AI-Generated Code today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger maturity | **L2** |
| Claims | **47**: 5 `strong`, 31 `moderate`, 9 `folklore` |
| Keyable claims | **36** |

**E31 is complete, 2026-11-01.** The bank holds 400 questions, 100 a tier,
across six categories of 66 or 67 each. The ledger holds 118 rows at L4 with
98 keyable, 13 folklore and 7 contested, from 36 keyable and 9 folklore at the
start, after six research passes and 20 queries. Every one of the 400
questions keys a `strong` or `moderate` claim, at **4.08 questions a
claim**, and 103 of the 360 new questions record a folklore or contested
distractor. All three sharpening gates read 0 on all 400 questions, including
the original forty, and every key was hand-read against its claim. Twenty-two
claims sit at the ceiling of five. **Human Review and Trust & Acceptance are
nearest their ceiling**, with nine free slots each once the three rows that
duplicate `ai_workflow` are set aside, so they are where the next pass on
this bank starts, and it needs research first. Four duplicate pairs with
`ai_workflow` and `llm_fundamentals` are left to the coordinator.

The tier order is junior, mid, senior, staff, which is the order
`AICodeReviewQuestioner` passes to `TieredQuestioner` as easy, medium, hard
and extreme. The ledger sits at L2, so the order is E23's: **retag first, then
research.**

### The boundary with the other banks

ADR 0003 applies. Every neighbouring `*-categories.ts` was read, and the header
of every other AI ledger, before the lines below were drawn.

| Subject | Goes to | On the count |
|---|---|---|
| The vulnerability rate of generated code, and security review | **security** | `security-40`, `-48`, `-68`, `-75` and `-135`, inside Secure Code Review. The outcome variable decides |
| Defect density, complexity, smells and metrics of AI code | **code_quality** | `code_quality-29`, `-84` and `-104`, and `prompting-26` and `-27` for the repository costs of agents |
| Code review of human code: its outcomes and coverage | **code_quality** | `code_quality-02` to `-05` and `-59`, in Working Practices & Their Effect. This bank keeps review of generated code only |
| Productivity, time saved and skill atrophy | **ai_workflow** | that ledger's own header. `ai_workflow` keeps reliance while authoring, and this bank keeps how far trust and acceptance track the quality of the code |
| The outcome of never reading the code | **vibe_coding** | that ledger's own header, which cedes review and pull request merges here |
| Benchmark and verifier gaming by an agent | **agentic_coding** | that ledger's header, which cedes `-10`, `-31` to `-36`, `-39`, `-40` and `-47` here |
| Benchmark validity and contamination, a model as a judge | **llm_evaluation** | that ledger's own header. `-08` stays here because its outcome is what a test suite misses in generated code |
| Self-correction in general, and the invention rate of APIs | **llm_fundamentals** | `llm_fundamentals-31`, `-32`, `-16` and `-83`. This bank keeps a model reviewing its own code as a verification step, and invented APIs as a defect that review must catch |

**Four seams are duplicates on the count, and are left to the coordinator.**
`ai_workflow-08` grades the shift of time from writing to verifying, as
`ai_code_review-24` does. `ai_workflow-31` grades the 52 percent of suggestions
kept, as `-22` does. `ai_workflow-22` grades task type against agent pull
request acceptance, as `-33` does. `llm_fundamentals-32` grades self-correction
from outside feedback, as `-10` does. No other ledger is edited here, and no
round adds a question that keys `-22`, `-24` or `-33`.

### The vocabulary

Six lines, cut by where a reviewer meets generated code: what is wrong in it,
how it is checked, how a person reads it, how far trust and acceptance track
its quality, what an AI reviewer adds, and what happens to the pull request.
Each line passes the three tests in `CONTEXT.md`. The counts are a hand read of
the ledger's keyable rows.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Generated Code Defects | which bug class hides behind one happy-path test? | the defect profile of generated code differs in kind from human code | **6**, -01 to -06 |
| Verification & Tests | do tests the model wrote for its own code find its bug? | which gate the self-correction evidence supports in a pipeline | **6**, -08 to -12, -14 |
| Human Review | how closely do developers read model-written code? | complexity, not provenance, moves the acceptance of wrong code | **7**, -07, -16 to -19, -24, -30 |
| Trust & Acceptance | how many of the suggestions a developer looks at go unused? | acceptance used as a reward lowered suggestion quality | **6**, -20 to -23, -25, -38 |
| AI Reviewers | an AI review comes first, so where does the human look? | agent-only review merges far less often than human review | **6**, -13, -15, -26, -27, -29, -31 |
| Pull Request Outcomes | which kind of agent pull request merges best? | a merge rate describes the repository as much as the agent | **5**, -32 to -36 |

**Security of Generated Code, Code Quality Metrics, Productivity & Time
Saved, Unreviewed Generated Apps and Benchmark & Verifier Gaming were
rejected** under ADR 0003, as the table above says.

**Hallucinated APIs was rejected as a line.** It is one facet of Generated Code
Defects, and the invention rate is `llm_fundamentals`'.

**Self-Review was rejected as a line.** It is one facet of Verification &
Tests.

**Copilot & Review Bots was rejected.** It names products, the second test.

**Automation Bias was rejected as a name.** It states a finding, the third
test. The subject sits under Human Review.

**Human Review Still Matters was rejected.** It states a finding, the third
test.

**Trust & Reliance and Agent Pull Requests were renamed.** They were free tags.
`ai_workflow` keeps reliance while authoring, so the line is named for trust
and acceptance. Pull Request Outcomes holds the ChatGPT-assisted pull requests
of `-21` as well as agent ones.

### The claim budget

400 over six categories is 67 each. **The gate is 16** keyable claims a line
(`--target 80`), 96 in all, and the aim is 20 (`--target 96`). The gate is
**60 keyable claims away from 36**, and Pull Request Outcomes, at 5, is the
line that can sink the epic. Folklore buys no budget.

### The rounds

Five rounds of 72, 18 a tier, over 24 cells, as E23 ran them. Human Review and
Verification & Tests already hold eight questions each, so they take a little
less of each round, and Pull Request Outcomes a little more.

**The tickets below are in dependency order.**

---

### QUIZ-397 · Group the Reviewing AI-Generated Code bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01. `ai-code-review-categories.ts` declares the six
lines and the ten rejected ones, the questioner exposes them, and all forty
questions carry the category first and their old second tag second. Four free
first tags were already lines, so the retag renamed two: Trust & Reliance to
Trust & Acceptance and Agent Pull Requests to Pull Request Outcomes.
`'ai-code-review'` is in `UNDER_CONVERSION`. Domain 452 and server 319
passing. The citation dry run reports 40 questions cited, and the entry diff
reads 0 added, 0 changed, 0 removed.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Generated Code Defects | 3 | 2 | 1 | **0** | 6 |
| Verification & Tests | 3 | 1 | 2 | 2 | 8 |
| Human Review | 3 | 2 | 2 | 1 | 8 |
| Trust & Acceptance | 1 | 3 | **0** | 2 | 6 |
| AI Reviewers | **0** | 2 | 4 | 1 | 7 |
| Pull Request Outcomes | **0** | **0** | 1 | 4 | 5 |

**Five empty cells of 24, a per-category floor of 5, tier spread 1.00x.**

**`claim-budget.mjs --target 80`:** Generated Code Defects 6, Verification &
Tests 6, Human Review 7, Trust & Acceptance 6, AI Reviewers 6, Pull Request
Outcomes 5. Short of the gate by 60.

**`answer-length-stats.mjs`:** junior 1 of 10 (`#1`), mid 2 (`#6`, `#10`),
senior 1 (`#5`), staff 0. All four are three-word keys against two-word
distractors, levelled in round 1.

**Discovered by:** planning E31 on 2026-11-01.

Draw the category lines for `domain/src/ai_code_review_questions/`, declare them, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-282 is the template.

**Acceptance Criteria:**
- Every neighbouring `*-categories.ts` and every other AI ledger is read
  first, and the E31 header records the boundary table and the vocabulary
  table, with an entry rung, a top rung and a keyable count for each line
- Each rejected line is recorded with the `CONTEXT.md` test that it failed
- `domain/src/ai_code_review_questions/ai-code-review-categories.ts` declares the categories `as const`, a
  derived type, and the rejected lines
- The questioner exposes `readonly categories`
- Every question carries exactly two tags, the category first
- `'ai-code-review'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The `Shipped:` note carries the grid that `bank-grid.mjs` measures, the
  claim budget per line, and the `answer-length-stats.mjs` flags per tier file
- `generate-citations.mjs --area ai_code_review --dry-run` reports 40 references,
  unchanged from before the retag
- `server/src/domain/dist` is rebuilt, and domain and server tests pass

---

### QUIZ-398 · Hold the Reviewing AI-Generated Code tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-397

**Shipped:** 2026-11-01. `domain/tests/ai-code-review-bank.test.ts`, six
tests: two tags, a known category, the category first only, no empty
category, a floor of 5 and the tiers within a tenth. No-empty-cell is left for
QUIZ-404. Domain 458 passing. One run timed out
`grade-the-claim-questioner.test.ts` at its 5-second limit under load, and it
passed alone and on the next full run. It is not touched here.
**Discovered by:** planning E31 on 2026-11-01.

`domain/tests/ai-code-review-bank.test.ts`, modelled on
`domain/tests/security-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum that QUIZ-397 measured
- The tiers within a tenth, with the tolerance a named constant
- No no-empty-cell guard, which ships with round 1
- Domain tests pass

---

### QUIZ-399 · Take the Reviewing AI-Generated Code ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 3. Three queries, 22 new sources, **14 new
keyable rows** (`-48` to `-61`, all `moderate`). Maturity reads L3 and
`validate-ledger.mjs` passes. Every keyable row already named its model
generation, so the queries went at the open boundaries: `-15` gains a field
study and still has no agent-era replication, `-17` has no experience
moderator, and `-31` to `-36` gain the one enterprise study outside the
AIDev dataset (`-60`) and a finding that mining trends flip under equally
defensible analysis choices. `-28` stays `contested` with its reason
logged: two new trials disagree, and who sees the AI output decides. `-37`
stays `contested`. Keyable claims go from 36 to 50. Lines: Generated Code
Defects 6, Verification & Tests 6, Human Review 10, Trust & Acceptance 6, AI
Reviewers 10, Pull Request Outcomes 12. **Measured rate: 4.7 keyable claims a
query.**
**Discovered by:** planning E31 on 2026-11-01.

L3 needs a Boundary on every keyable row. QUIZ-285 is the template.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/ai_code_review.md` carries a Boundary
- Every `contested` row is settled, or keeps its grade with the reason
  logged
- Every keyable claim that the boundary queries return is graded and added.
  The exit is the boundaries, never a claim count
- The research log records the pass and its verbatim queries
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes at L3

---

### QUIZ-400 · Harvest the folklore the Reviewing AI-Generated Code distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-01 as pass 4. Five queries aimed at the disconnect,
19 new sources, **five folklore rows** (`-68`, `-75`, `-78`, `-79`,
`-80`), each beside the finding that corrects it, two `contested` rows and
**12 keyable findings** banked on the way (`-62` to `-80`). Two beliefs
came back mixed and are graded `contested` rather than `folklore`: that AI
code carries fewer defects than human code (`-65`), and that a second model
from another family catches what the first missed (`-77`), since a stronger
reviewer does help. A belief that an LLM summary says what a function does was
not graded `folklore` either, because GPT-5.2 got 85 percent right; the
finding is keyed instead (`-76`). Folklore goes from 9 to 14. Keyable goes
from 50 to 62. **Folklore per line:** Generated Code Defects 0, Verification &
Tests 3, Human Review 4, Trust & Acceptance 3, AI Reviewers 2, Pull Request
Outcomes 2. Generated Code Defects has no folklore row, and the shortfall is
recorded in `## Open gaps` rather than filled. Lines: Generated Code Defects
9, Verification & Tests 13, Human Review 10, Trust & Acceptance 8, AI
Reviewers 10, Pull Request Outcomes 12. Measured rate: 2.4 keyable claims a
query, 3.8 graded rows a query.
**Discovered by:** planning E31 on 2026-11-01.

9 folklore rows serve forty questions today, and 400 questions need
more wrong answers that practitioners actually believe. QUIZ-286 is the template.

**Acceptance Criteria:**
- A practitioner-belief pass, graded as the literature returns it and never
  manufactured to fill a quota
- Each new folklore row names the line that it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-401 · Evidence for the thinnest Reviewing AI-Generated Code categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-397, QUIZ-399

**Shipped:** 2026-11-01 as pass 5. Three queries, 17 sources, **10 keyable
claims and 1 contested row** (`-81` to `-91`). By the time it ran,
QUIZ-400 had lifted Verification & Tests to 13, so the pass took the two lines
then furthest from the gate: Trust & Acceptance went from 8 to 13 (cognitive
forcing, verification cost, comments and timing) and Generated Code Defects
from 9 to 14 (repository-level pass rates and runtime efficiency, both graded
`strong`). Whether generated code is slower than human code is graded
`contested` (`-89`), because the human baseline decides. Two trust
findings on students were left out, because `ai_workflow-16` and `-29`
already grade trust while authoring. No claim was sent to another ledger.
Keyable claims 72, the gate is 24 away. Lines: Generated Code Defects 14,
Verification & Tests 13, Human Review 10, Trust & Acceptance 13, AI Reviewers
10, Pull Request Outcomes 12. **Rate 3.3 keyable claims a query.** At that
rate QUIZ-402 needs about seven queries rather than three, and it is re-sliced
to run them in one ticket.
**Discovered by:** planning E31 on 2026-11-01.

Aimed by `claim-budget.mjs` after the retag. QUIZ-287 is the template.

**Acceptance Criteria:**
- The lines furthest from the gate gain keyable claims
- The ticket reports the measured claims a query, and re-slices the next
  ticket if the rate is too low to reach the gate in one more
- A claim that another ledger owns under ADR 0003 goes to that ledger
- `validate-ledger.mjs` passes

---

### QUIZ-402 · Take the remaining Reviewing AI-Generated Code categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-401

**Shipped:** 2026-11-01 as passes 6, 7 and 8, re-sliced by QUIZ-401 to nine
queries. 35 sources, **27 keyable claims** (`-92` to `-118`). Human Review
went from 10 to 16 (provenance labels, beginners, silent rejections), AI
Reviewers from 10 to 18 (industrial precision, benchmark recall of 15 to 31
percent, diff size), Pull Request Outcomes from 12 to 16 (reverts, follow-up
fixes, merge conflicts), Verification & Tests from 13 to 16 (formal
verification refuting a quarter of test-passing patches), Trust & Acceptance
from 13 to 16 and Generated Code Defects from 14 to 16 (robustness, graded
`strong`, and API misuse). Two rows were regraded to `contested` with the
reason logged: `-42`, because a provenance label raised attention and search
in two newer studies, and `-56`, because a survival study found agent code
modified less often. A finding that agent adoption raises static-analysis
warnings and complexity was left to `prompting-26`. **Keyable claims 98,
every line at 16 or more by hand count**, so the gate holds. `claim-budget.mjs`
still reports the referenced claims only, as QUIZ-288 recorded for E23.
Folklore 13 after the regrade, contested 7. Rate 3 keyable a query.
**Discovered by:** planning E31 on 2026-11-01.

QUIZ-288 is the template.

**Acceptance Criteria:**
- `claim-budget.mjs` reports every line at the gate
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-403 · Map the Reviewing AI-Generated Code ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-400, QUIZ-402

**Shipped:** 2026-11-01 as pass 9. Maturity reads L4. All forty questions
already keyed a `strong` or `moderate` claim and none rested on folklore, so
nothing was rewritten and no index moved. **62 keyable claims are uncovered**
and listed by line in `## Open gaps`, which is what the rounds draw from. The
validator names each as a warning and passes. `validate-citation-wiring.mjs`
passes and the dry run cites 40 of 40. The entry diff reads **0 added,
10 changed, 0 removed**, and every change is the `grade`, `boundary` or
`sources` field of a claim that the research passes extended (`-15`,
`-17`, `-31`, `-32`, `-33`, `-36`) or regraded (`-42`, now
`contested` and still only a distractor), with no stem and no claim id moved,
as QUIZ-351 recorded for E27. Domain 458 and server 319 passing.
**Discovered by:** planning E31 on 2026-11-01.

The mapping pass. QUIZ-289 is the template.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered in
  `## Open gaps`, which is what the rounds draw from
- A question that keys a claim regraded below `moderate` is rewritten in
  place, never moved
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area ai_code_review` reads 0 changed and 0 removed

---

### QUIZ-404 · Grow the Reviewing AI-Generated Code bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-398, QUIZ-403

**Shipped:** 2026-11-01. **72 questions appended, 18 a tier, three a cell,
taking the bank from 40 to 112.** The no-empty-cell guard ships in this diff
and the floor is ratcheted to 17. Domain 459 and server 319 passing, and the
domain linter reports 0 errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Generated Code Defects | 6 | 5 | 4 | 3 | 18 |
| Verification & Tests | 6 | 4 | 5 | 5 | 20 |
| Human Review | 6 | 5 | 5 | 4 | 20 |
| Trust & Acceptance | 4 | 6 | 3 | 5 | 18 |
| AI Reviewers | 3 | 5 | 7 | 4 | 19 |
| Pull Request Outcomes | 3 | 3 | 4 | 7 | 17 |

**Zero empty cells of 24, floor 17, tier spread 1.00x.** Every line is past ten,
so QUIZ-405 can run. Every one of the 98 keyable claims now carries at least one
question, `claim-usage.mjs` reports zero at the ceiling in every line, and 23
new questions record a folklore or contested distractor. No new question keys
`-22`, `-24` or `-33`, the rows that duplicate `ai_workflow`.

**The scripts ran the round.** A scratch builder checked each draft against the
friction budget, the length rule, the opening shape of `c`, the claim's line
and the stem's uniqueness before the append, and caught 25 drafts, all fixed in
the round file. The append refused nothing. QUIZ-296 fired as filed: each tier
file's tenth question ended without a comma and was fixed after the append. The
six answers that QUIZ-397 and the gates flagged on the original forty were
levelled in place with no key and no stem touched: four length flags (junior
`#1`, mid `#6` and `#10`, senior `#5`) and two negation openings (mid
`#5`, now "About the same", and senior `#10`, now "Zero human reviews").
Length, friction and parallelism read 0 on all 112 questions, and no file
holds an em or en dash. Entry diff **72 added, 0 changed, 0 removed**.
**Discovered by:** planning E31 on 2026-11-01.

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it takes every line past ten answerable questions so that
the picker can open. QUIZ-290 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in
  this diff
- The floor is ratcheted to the new minimum
- Any answer that QUIZ-397 flagged for length is levelled in place, with no
  key touched
- Every question is appended, none inserted, and the citation entry diff
  reads 72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-405 · Offer the Reviewing AI-Generated Code topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-404

**Shipped:** 2026-11-01. `ai-code-review-quiz.definition.ts` gains
`topicsPickable: true` and `UNDER_CONVERSION` is empty again, its resting
state. `bank-grid.mjs` shows every category at 17 or more and no empty cell.
Server 319 and frontend 697 passing. No component work: the picker has been
one component since QUIZ-162.
**Discovered by:** planning E31 on 2026-11-01.

QUIZ-291 is the template.

**Acceptance Criteria:**
- `frontend/src/quizzes/ai-code-review/ai-code-review-quiz.definition.ts` gains
  `topicsPickable: true`
- `'ai-code-review'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-406 · Grow the Reviewing AI-Generated Code bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-404

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 112 to 184.** Floor ratcheted
to 29, zero empty cells, tier spread 1.00x. Lines hold 29 to 32. Aimed at claims
still carrying one question. The scratch builder caught 27 drafts before the
append: three stems already in the bank, and 24 option-shape or length flags,
all fixed in the round file. The append refused nothing, and QUIZ-296 did not
fire this round, because each tier file's last question already ended with a
comma after round 1. Every key was hand-read against its stem and its claim,
and all were right. Length, friction and parallelism 0 on all 184 questions.
Entry diff **72 added, 0 changed, 0 removed**. None at the ceiling. 17
questions record a folklore or contested distractor. Domain 459 and server 319
passing.
**Discovered by:** planning E31 on 2026-11-01.

About 72 appended, to about 184. The criteria of QUIZ-404 apply, less the
guard, and the floor ratchets.

---

### QUIZ-407 · Grow the Reviewing AI-Generated Code bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-406

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 184 to 256.** Floor ratcheted
to 41, zero empty cells, tier spread 1.00x. Lines hold 41 to 44. Aimed at the
claims still carrying one or two questions. The scratch builder caught 16
drafts before the append: one stem already in the bank, and length or opening
flags on the rest, fixed in the round file. The hand read rewrote two option
sets whose wording did not fit the stem after a stem change. The append refused
nothing. Length, friction and parallelism 0 on all 256 questions. Entry diff
**72 added, 0 changed, 0 removed**. None at the ceiling. 22 questions record a
folklore or contested distractor. Domain 459 and server 319 passing.
**Discovered by:** planning E31 on 2026-11-01.

About 72 appended, to about 256. The criteria of QUIZ-404 apply, less the
guard, and the floor ratchets.

---

### QUIZ-408 · Grow the Reviewing AI-Generated Code bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-407

**Shipped:** 2026-11-01. **72 appended, 18 a tier, 256 to 328.** Floor ratcheted
to 53, zero empty cells, tier spread 1.00x. Lines hold 53 to 56. Round 5 then
varies the cell counts so that every line ends at 66 or 67. The scratch builder
caught 12 drafts, all length or opening flags and one stem over ten words, fixed
in the round file. The append refused nothing. Every key was hand-read against
its stem and its claim, and all were right. Length, friction and parallelism 0
on all 328 questions. Entry diff **72 added, 0 changed, 0 removed**. None at the
ceiling. 24 questions record a folklore or contested distractor. Server 319
passing. The domain run failed one test, `game.test.ts` "carries citations
for a researched bank", and it passed on four reruns: four `senior_tester`
stems are shared with other banks and resolve to another area's claims, so
the test fails when its random draw lands on one. It is not this bank's
defect and is not touched here.
**Discovered by:** planning E31 on 2026-11-01.

About 72 appended, to about 328. The criteria of QUIZ-404 apply, less the
guard, and the floor ratchets.

---

### QUIZ-409 · Grow the Reviewing AI-Generated Code bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-408

**Shipped:** 2026-11-01. **72 appended, 328 to exactly 400, 100 a tier.** Floor
ratcheted to 66, where every category holds 66 or 67. Zero empty cells, tier
spread 1.00x. The cell counts varied from one to five this round so that each
line landed on its target. The scratch builder caught 16 drafts, all fixed in
the round file, and the append refused nothing.

**The hand read covered all 400 questions**, each stem, the four options and
the explanation against the keyed claim. It found no key in the wrong slot.
It fixed five questions in place, with no index moved: senior `#20`, whose
key "Verdict first" could be read as the AI's verdict first, now "Own verdict
first"; senior `#41` and `#42`, which repeated the stems of senior `#7`
and `#9` in other words, now ask why unadopted AI suggestions were dropped
and what happened more often to agent-only reviewed pull requests; senior
`#99`, whose distractor "A bot" could also describe the agent; and staff
`#90`, whose key relied on a claim it did not key and now asks which factor
had no effect. Two near-repeats across tiers stay, because a player sees one
tier at a time: mid `#3` and senior `#97` on `-13`.

Length, friction and parallelism read 0 on all 400 questions, and no file holds
an em or en dash. Entry diff against round 4 reads **74 added, 0 changed,
2 removed**, and the two removals are the reworded senior stems. 22 claims sit
at the ceiling of five, none past it. 17 new questions record a folklore or
contested distractor. Domain 459, server 319 and frontend 697 passing, and the
domain linter reports 0 errors. `NOW.md` and the E31 rows in the epics and
summary tables are left to the coordinator.
**Discovered by:** planning E31 on 2026-11-01.

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E31 row
in the epics table record the completion date. The E31 header gains a
completion paragraph with the final questions a claim and the line nearest
its ceiling, which is where the next pass on this bank starts.

---

### QUIZ-493 · Three AI ledgers grade findings that the AI workflow ledger also grades
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** E26 and E31 on 2026-11-01. Each agent reported the overlap and drew a hand seam.

ADR 0003 says that two banks may not own one subject. These rows grade the
same findings as rows in `ai_workflow`:

- `ai_code_review-22`, `-24` and `-33` against `ai_workflow-31`, `-08` and `-22`
- `prompting-20` to `-28` against `ai_workflow`

E32 AI-Assisted Workflow is the next epic, and it draws its lines over these
findings. **The cost:** a regrade in one ledger leaves the other unchanged, and
E32 can key new questions to a finding that two banks already own.

**Acceptance Criteria:**
- Each duplicated finding has one owning ledger, recorded in both ledger headers
- The other ledger retires its row. Its questions are rewritten in place, never moved
- `citation-entry-diff.mjs` reads 0 changed for each touched area
- `validate-ledger.mjs` passes for every touched ledger

**Shipped:** 2026-11-09. Each finding went to the ledger that grades its
subject across more claims, under ADR 0003.

- `ai_workflow` owns measured productivity, learning and self-estimates.
  `prompting-20` to `-23`, `-25`, `-28` and `-31` are `retired` as
  duplicates of `ai_workflow-01`, `-02`, `-03`, `-06`, `-10`, `-12` and
  `-07`. `prompting-24` had no twin, so it moved to `ai_workflow` as `-32`
  with its one source. Five prompting questions are rewritten in place:
  `junior.ts#6` and `#7`, `senior.ts#4`, `staff.ts#1` and `#5` now key
  `-136`, `-135`, `-132`, `-164` and `-188`, all inside Technique Choice
  & Portability.
- `ai_workflow` owns where developer time goes. `ai_code_review-24` is
  `retired` as a duplicate of `ai_workflow-08`, and `junior.ts#9` there now
  keys `ai_code_review-92`, inside Human Review.
- `ai_code_review` owns suggestion acceptance and pull request outcomes, which
  are its Trust & Acceptance and Pull Request Outcomes lines. `ai_workflow-31`
  and `-22` are `retired` as duplicates of `ai_code_review-22` and `-33`.
  `ai_workflow` `junior.ts#7`, `mid.ts#6` and `staff.ts#8` now key `-29`,
  `-25` and `-32`.
- All three ledger headers record each owner, and the `prompting-categories.ts`
  comment now names three provisional questions, not eight. No lesson listed a
  retired claim.

**The diff criterion reads as QUIZ-487 found.** Citations are keyed by stem,
so a reworded stem reads as one entry removed and one added.
`citation-entry-diff.mjs` reads 0 changed in all three areas: prompting 5
added and 5 removed, ai_workflow 3 and 3, ai_code_review 1 and 1. The nine
removed entries are exactly the nine reworded stems. `validate-ledger.mjs`
passes for all three ledgers. Its one warning, that `prompting-75` keys no
question, was there before. Friction, length, parallelism and short-form gates
report the same counts as before, and none flags a rewritten question.

**Out of scope, filed as QUIZ-590.** `prompting-26`, `-27` and `-73` to `-76`
grade the quality of AI-written code, not productivity, and `prompting-73`
duplicates `ai_code_review-06`.

---

### QUIZ-494 · Four AI ledgers grade findings that a neighbouring AI ledger also grades
**Type:** Tech Debt | **Priority:** P2
**Discovered by:** E29, E30 and E31 on 2026-11-01. Each agent reported the overlap and drew a hand seam.

These rows grade the same findings, against ADR 0003:

- `llm_evaluation-20`, `-22` and `-42` against `llm_fundamentals-08`, `-57` and `-09`
- `llm_evaluation-24` against `llm_fundamentals-10`
- `llm_fundamentals-114` against `llm_apis-33`
- `agentic_coding-26` against `llm_apis-01` and `-02`
- `ai_code_review-10` against `llm_fundamentals-32`
- `agent_specs-105` to `-108`, security guidance written into the task
  specification, against `agentic_coding-98`, security reminders during a run,
  and the base vulnerability rate that the `security` ledger grades. E37 drew
  the seam by hand on 2026-11-11: `agent_specs` keeps what the specification
  says, and the others keep run actions and base rates

No new question keys the duplicate rows. **The cost:** two banks can cite
different grades for one finding after a regrade, and claim counts count it twice.

**Acceptance Criteria:**
- As QUIZ-487 did: one owner for each finding, recorded in both ledger headers
- The other row is retired, and its questions are rewritten in place
- `citation-entry-diff.mjs` reads 0 changed for each touched area

---

### QUIZ-495 · The friction gate does not read a setup split across string parts
**Type:** Bug | **Priority:** P3
**Discovered by:** E26 on 2026-11-01.

`sharpening-quiz-questions/scripts/question-friction.mjs` reads a `setup` only
when it is one string literal. A setup written as two parts joined by `+`
is not counted. **The cost:** a long setup passes the friction gate unread.

**Acceptance Criteria:**
- The script counts a setup written in several joined parts
- The gate reports any setup that exceeds the budget, in every tier file

---

### QUIZ-496 · The option gate flags "is often" as a passive verb
**Type:** Bug | **Priority:** P3
**Discovered by:** E26 on 2026-11-01.

`sharpening-quiz-questions/scripts/option-parallelism.mjs` reads "is" before a
word that ends in "-en" as the passive voice, so "is often" fails an option
shape check. **The cost:** an author rewrites a correct option to satisfy the gate.

**Acceptance Criteria:**
- "is often" and similar adverbs do not read as passive
- A true passive, for example "is written", still reads as passive

---

### QUIZ-497 · The grade-the-claim questioner test exceeds the test timeout
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** E30 on 2026-11-01. It timed out once in a full domain run.

`domain/tests/questioner-factory.test.ts` creates a `grade-the-claim` questioner,
which reads every ledger. Each depth epic makes the ledgers larger, so the test
nears the default timeout. **The cost:** a red domain suite that is not a
product failure, as QUIZ-490.

**Acceptance Criteria:**
- The cause of the time is measured and written in the Shipped note
- The test passes in 50 consecutive full domain runs

---

## E32 — AI-Assisted Workflow Bank Depth

Filed on 2026-11-01, when the user asked to build out the AI-Assisted
Developer banks. This epic takes `domain/src/ai_workflow_questions/` from 40 questions to 400 on
the arc that E16 to E23 ran. E23 is the template, ticket for ticket.
The rules in E26 apply here unchanged.

Measured on 2026-11-01, before any change:

| | AI-Assisted Workflow today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger maturity | **L2** |
| Claims | **31**: 3 `strong`, 20 `moderate`, 5 `folklore` |
| Keyable claims | **23** |

**E32 is complete, 2026-11-09.** The bank holds 400 questions, 100 a tier,
across five categories of 80 each, 20 a cell. The ledger holds 128 rows at L4,
with 113 keyable (3 `strong`, 110 `moderate`), 9 folklore, 4 contested and 2
retired. It started at 23 keyable and 5 folklore. Six research passes ran 44
queries, for 8 passes and 52 queries in all. Every one of the 400 questions
keys a `strong` or `moderate` claim, at **3.54 questions a claim** over 113
keyed claims, and no claim keys more than four. 25 folklore distractor
references cover all 9 folklore rows. The epic filed QUIZ-590 to QUIZ-594.
QUIZ-593 and QUIZ-594 are done, and QUIZ-590 to QUIZ-592 stay open. Four
reviewers read every key against its claim. The review found no wrong key, and
it fixed 40 questions in place, two of them keyed to a Boundary side note.
**Productivity & Measurement, Comprehension & Onboarding and Workload &
Reliance are nearest their ceiling**, tied at 22 claims and 30 free slots
each. The next pass on this bank starts on those three lines, and it needs
research first.

The tier order is junior, mid, senior, staff, which is the order
`AIWorkflowQuestioner` passes to `TieredQuestioner` as easy, medium, hard and
extreme. The ledger sits at L2 and its claims spread over every candidate
line, so the order is E23's: **retag first, then research.**

### The boundary with the other banks

ADR 0003 applies. Every neighbouring `*-categories.ts` was read, and the header
of every other AI ledger, before the lines below were drawn. QUIZ-493 settled
the productivity and acceptance rows on 2026-11-09.

| Subject | Goes to | On the count |
|---|---|---|
| Measured productivity, learning, self-estimates and where developer time goes | **ai_workflow** | QUIZ-493 retired `prompting-20` to `-23`, `-25`, `-28`, `-31` and `ai_code_review-24` as duplicates of rows here, and moved `prompting-24` here as `-32` |
| Suggestion acceptance and pull request outcomes | **ai_code_review** | `ai_code_review-22` and `-33`. QUIZ-493 retired `ai_workflow-22` and `-31` |
| Trust as a review decision, and what a check of AI output catches | **ai_code_review** | Trust & Acceptance and Verification & Tests. Its pass 5 note leaves trust while authoring to `ai_workflow-16` and `-29` |
| Defect density, complexity and smells of AI-written code | **code_quality** | `code_quality-29`, `-84`, `-104` |
| Repository quality costs of agent code | **prompting**, until QUIZ-590 | `prompting-26`, `-27`, `-73` to `-76`. No row here grades them |
| Security of generated code | **security** | `security-48`, `-68`, `-75`, `-135` |
| Agent loops, guardrails and delegation | **agentic_coding** | that ledger's own header. It gives the productivity of agent generations to this bank |
| The built result of never reading the code | **vibe_coding** | that ledger's own header. It gives productivity and comprehension of one's own AI-assisted code to this bank |

### The vocabulary

Five lines, cut by what a developer or a lead asks when an AI coding tool
enters the daily workflow: how large the gain is and how to measure it, which
tasks and settings gain, what happens to learning, what happens to the
understanding of code and to newcomers, and where the time and the reliance
go. Each line passes the three tests in `CONTEXT.md`. The keyable counts are a
hand read of the `strong` and `moderate` rows, and `claim-budget.mjs` agrees.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Productivity & Measurement | how much weight does a teammate's self-estimate of speed deserve? | a 180 percent rise in commits became 30 percent more releases | **6**, -01, -02, -06, -26, -30, -32 |
| Task & Setting Fit | when does assistant accuracy fall most sharply? | which setting feature separates a measured slowdown from a speed-up? | **5**, -03, -04, -23, -24, -25 |
| Learning & Skill Formation | what happened to the knowledge gain of students who practised with a chat assistant? | what does the evidence predict for the skills of a team that learns a new library with AI? | **3**, -10, -11, -14 |
| Comprehension & Onboarding | what drops when task completeness more than doubles? | what does the evidence predict for newcomer comprehension from AI explanations alone? | **4**, -12, -17, -18, -19 |
| Workload & Reliance | how does higher trust in an assistant affect which suggestions a developer accepts? | which measure belongs beside task time when verification load builds up? | **4**, -08, -09, -16, -29 |

**Five and not six.** The ledger holds 22 keyable claims, and no sixth
candidate had a keyable claim of its own.

**Productivity was renamed** Productivity & Measurement. As a bare word it
covered every line.

**Trust, Verification, Suggestion Acceptance & Pull Request Outcomes, Quality
of AI-Written Code, Security of Generated Code and Agent Workflows were
rejected** under ADR 0003, as the table above says.

**Interaction Modes was rejected.** Inline completion and chat are tool
features, the second test. Mode choice sits under Task & Setting Fit.

**Developer Experience was rejected as a line.** It names a survey construct
that spans every line.

**Skill Atrophy was rejected as a line.** It is one facet of Learning & Skill
Formation, and no claim yet measures a professional who loses a skill.

**Hiring & Careers was rejected.** Its only row, `-21`, is `contested`.

**AI Makes Experts Slower and Self-Estimates Mislead were rejected.** Each one
states a finding, the third test.

### The claim budget

400 over five categories is 80 each. **The gate is 16** keyable claims a line
(`--target 80`), 80 in all. The gate is **58 keyable claims away from 22**.
Learning & Skill Formation, at 3, is the line that can sink the epic. Folklore
buys no budget.

### The rounds

Five rounds of 72, 18 a tier, over 20 cells, as E23 ran them.
Productivity & Measurement already holds 12 questions, so it takes less of
each round, and Learning & Skill Formation at 6 takes more.

**The tickets below are in dependency order.**

---

### QUIZ-410 · Group the AI-Assisted Workflow bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-09. `ai-workflow-categories.ts` declares the five
lines and the eleven rejected ones, the questioner exposes them, and all forty
questions carry the category first. The second tag is the old second tag, or
the old first tag when the old second tag repeats a word of the category.
`'ai-workflow'` is in `UNDER_CONVERSION`. Domain 534 and server 329 passing.
The citation dry run reports 40 questions cited, unchanged, and the entry diff
reads 0 added, 0 changed, 0 removed. One full domain run failed
`game.test.ts` once and passed on the rerun, filed as QUIZ-592. The read of
the AI ledger headers found the `ai_governance` header stale, filed as
QUIZ-591.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Productivity & Measurement | 2 | 1 | 3 | 6 | 12 |
| Task & Setting Fit | 2 | 4 | 2 | **0** | 8 |
| Learning & Skill Formation | 2 | 1 | 2 | 1 | 6 |
| Comprehension & Onboarding | 2 | 1 | 2 | 2 | 7 |
| Workload & Reliance | 2 | 3 | 1 | 1 | 7 |

**One empty cell of 20, a per-category floor of 6, tier spread 1.00x.**

**`claim-budget.mjs --target 80`:** Productivity & Measurement 6, Task &
Setting Fit 5, Learning & Skill Formation 3, Comprehension & Onboarding 4,
Workload & Reliance 4. Each line needs 16, so the ledger is short by 58. The
hand count of keyable rows agrees.

**`answer-length-stats.mjs`:** junior 0 of 10, mid 1 (`Q4`, a key of 3 words
against distractors of 2), senior 0, staff 0. It is levelled in round 1.

**Discovered by:** planning E32 on 2026-11-01.

Draw the category lines for `domain/src/ai_workflow_questions/`, declare them, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-282 is the template.

**Acceptance Criteria:**
- Every neighbouring `*-categories.ts` and every other AI ledger is read
  first, and the E32 header records the boundary table and the vocabulary
  table, with an entry rung, a top rung and a keyable count for each line
- Each rejected line is recorded with the `CONTEXT.md` test that it failed
- `domain/src/ai_workflow_questions/ai-workflow-categories.ts` declares the categories `as const`, a
  derived type, and the rejected lines
- The questioner exposes `readonly categories`
- Every question carries exactly two tags, the category first
- `'ai-workflow'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The `Shipped:` note carries the grid that `bank-grid.mjs` measures, the
  claim budget per line, and the `answer-length-stats.mjs` flags per tier file
- `generate-citations.mjs --area ai_workflow --dry-run` reports 40 references,
  unchanged from before the retag
- `server/src/domain/dist` is rebuilt, and domain and server tests pass

---

### QUIZ-411 · Hold the AI-Assisted Workflow tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-410

**Shipped:** 2026-11-09. `domain/tests/ai-workflow-bank.test.ts`, six
tests: two tags, a known category, the category first only, no empty
category, a floor of 6 and the tiers within a tenth, with `TOLERANCE = 1.1`.
The floor is the size of Learning & Skill Formation after QUIZ-410.
No-empty-cell is left for round 1, QUIZ-417, because Task & Setting Fit holds
no staff question. The `writing-tests` validator reports no failure. Domain
540 and server 329 passing.
**Discovered by:** planning E32 on 2026-11-01.

`domain/tests/ai-workflow-bank.test.ts`, modelled on
`domain/tests/security-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum that QUIZ-410 measured
- The tiers within a tenth, with the tolerance a named constant
- No no-empty-cell guard, which ships with round 1
- Domain tests pass

---

### QUIZ-412 · Take the AI-Assisted Workflow ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-09 as pass 3. `docs/research/practice/ai_workflow.md`
is at L3. Every `strong` and `moderate` row already carried a Boundary with
its model generation, so the pass aimed its eight queries at the three
contested rows and at the thin lines. **19 new keyable claims** (`-33` to
`-51`, all `moderate`), 25 new sources, a measured rate of **2.4 keyable
claims a query**. The contested rows stay contested, each with its moderator
logged: `-05` on the measure, `-13` on the outcome measured, `-21` on the
country and the data source. `-27` (folklore) gained corroboration from two
new sources. Grades: 3 strong, 38 moderate, 3 contested, 5 folklore, 2
retired. Left to other ledgers, none edited: prompt patterns to `prompting`,
agent delegation to `agentic_coding`, correcting AI code to
`ai_code_review`. Skill atrophy in professionals is still unreached: the
query returned only perspectives and student studies.
**Keyable claims per line, by hand count:** Productivity & Measurement 9,
Task & Setting Fit 8, Learning & Skill Formation 9, Comprehension &
Onboarding 8, Workload & Reliance 7. 41 against a gate of 80.
`claim-budget.mjs` still reports 6, 5, 3, 4 and 4, because it counts only
keyed claims and the new rows key nothing until the rounds. Citations
unchanged: `citation-entry-diff.mjs --area ai_workflow` 0 added, 0 changed,
0 removed. Domain 540 and server 329 passing.
**Discovered by:** planning E32 on 2026-11-01.

L3 needs a Boundary on every keyable row. QUIZ-285 is the template.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/ai_workflow.md` carries a Boundary
- Every `contested` row is settled, or keeps its grade with the reason
  logged
- Every keyable claim that the boundary queries return is graded and added.
  The exit is the boundaries, never a claim count
- The research log records the pass and its verbatim queries
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes at L3

---

### QUIZ-413 · Harvest the folklore the AI-Assisted Workflow distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-09 as pass 4 of `docs/research/practice/ai_workflow.md`.
Eight queries aimed at the disconnect between belief and evidence, 23 new
sources, **four folklore rows** (`-52`, `-54`, `-56`, `-61`), each beside the
finding that corrects it, and **16 keyable findings** banked on the way. The
beliefs: that a learner's sense of what AI taught them is reliable, that the
assistant learners find most helpful teaches most, that an AI can replace a
human pair-programming partner, and that confidence in a check of AI code
reflects the check. `-35` was regraded to contested, because a 2024 paper
found the prior-knowledge effect reversed on a different outcome. Left to
other ledgers, none edited: the 2x-mandate study and the assertion-judging
study were already in `ai_code_review`, and whole-codebase generation goes
to `vibe_coding`. Folklore goes from 5 to 9, keyable from 41 to 56.
**Folklore per line:** Productivity & Measurement 3, Task & Setting Fit 0,
Learning & Skill Formation 4, Comprehension & Onboarding 1, Workload &
Reliance 1. The onboarding and task-fit queries returned no source that names
a belief and then tests it, and no row was made to fill them.
**Keyable claims per line, by hand count:** Productivity & Measurement 10,
Task & Setting Fit 13, Learning & Skill Formation 12, Comprehension &
Onboarding 8, Workload & Reliance 13. Measured rate: 2.0 keyable claims a
query, 0.5 folklore rows a query. `claim-budget.mjs` still reports 6, 5, 3,
4 and 4, because the new rows key nothing yet. Citations unchanged:
`citation-entry-diff.mjs --area ai_workflow` 0 added, 0 changed, 0 removed.
`folklore-claims.ts` regenerated with the four rows. Domain 540 and server
329 passing.
**Discovered by:** planning E32 on 2026-11-01.

5 folklore rows serve forty questions today, and 400 questions need
more wrong answers that practitioners actually believe. QUIZ-286 is the template.

**Acceptance Criteria:**
- A practitioner-belief pass, graded as the literature returns it and never
  manufactured to fill a quota
- Each new folklore row names the line that it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-414 · Evidence for the thinnest AI-Assisted Workflow categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-410, QUIZ-412

**Shipped:** 2026-11-09 as pass 5 of `docs/research/practice/ai_workflow.md`.
Ten queries, 18 sources, **17 keyable claims** (`-72` to `-88`, all
moderate). The pass aimed at the two lines furthest from the gate.
Comprehension & Onboarding went from 8 to 16: juniors who use AI only where
they can check the result, the reported cost to peer learning, LLM code
explanations and guided comments, a flow-tracing agent, entry-level work
absorbed into senior-plus-AI workflows, generated code that programmers could
not debug, and weak ChatGPT help on code explanations. Productivity &
Measurement went from 10 to 17: open-source contribution against coordination
time, team drivers of uneven use, measurement as an adoption challenge,
workflow fit as the adoption driver, firm AI capabilities, a selection effect
in user against non-user comparisons, and a within-engineer dose-response.
Task & Setting Fit went from 13 to 14 and Workload & Reliance from 13 to 14
on the way. No folklore row and no regrade. Repository question answering was
left to `context_retrieval`, and judging generated code or patches to
`ai_code_review`. A student-team onboarding GPT and a one-company review-cycle
report were not graded. No other ledger was edited.
**Keyable claims per line, by hand count:** Productivity & Measurement 17,
Task & Setting Fit 14, Learning & Skill Formation 12, Comprehension &
Onboarding 16, Workload & Reliance 14. Keyable 73 (3 strong, 70 moderate),
folklore 9, contested 4. **Rate 1.7 keyable claims a query.** QUIZ-415 needs 8
more claims (2, 4 and 2 on the three lines below 16), about five queries at
that rate, so it is not re-sliced. It aims at Learning & Skill Formation first.
`validate-ledger.mjs` passes at L3. `citation-entry-diff.mjs --area
ai_workflow` 0 added, 0 changed, 0 removed. Domain 539 of 540 passing: the one
failure is the known random `game.test.ts` citation test (QUIZ-490, QUIZ-592),
which passed on eight reruns. Server 329 passing.
**Discovered by:** planning E32 on 2026-11-01.

Aimed by `claim-budget.mjs` after the retag. QUIZ-287 is the template.

**Acceptance Criteria:**
- The lines furthest from the gate gain keyable claims
- The ticket reports the measured claims a query, and re-slices the next
  ticket if the rate is too low to reach the gate in one more
- A claim that another ledger owns under ADR 0003 goes to that ledger
- `validate-ledger.mjs` passes

---

### QUIZ-415 · Take the remaining AI-Assisted Workflow categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-414

**Shipped:** 2026-11-09 as pass 6 of `docs/research/practice/ai_workflow.md`.
Six queries, 12 sources, **10 keyable claims** (`-89` to `-98`, all
moderate). Learning & Skill Formation went from 12 to 18: metacognitive
prompts with AI help, who uses AI less and later, graded AI hints against a
teaching assistant, a course where ChatGPT made no grade difference,
plagiarism moving to ChatGPT with the same learning loss, and reported use
that does not predict results. Workload & Reliance went from 14 to 16: a
proactive agent that disrupts the workflow, and time pressure that raises
offloading where usage counts do not see it. Task & Setting Fit went from 14
to 16: data science recommendations that differ by task type, and AI kept to
low-accountability work. No folklore row and no regrade. Suggestion-level
studies already in `ai_code_review` stayed there. Data science benchmarks
and three exam-cohort studies that bear on the contested `-13` were not
graded. No other ledger was edited. **Keyable claims 83 (3 strong, 80
moderate), every line at 16 or more by hand count:** Productivity &
Measurement 17, Task & Setting Fit 16, Learning & Skill Formation 18,
Comprehension & Onboarding 16, Workload & Reliance 16. Folklore 9, contested
4. `claim-budget.mjs` still reports the referenced claims only (5, 4, 4, 6
and 3), as QUIZ-288 recorded for E23, so the gate was counted by hand.
**Rate 1.7 keyable claims a query.** `validate-ledger.mjs` passes at L3.
`citation-entry-diff.mjs --area ai_workflow` 0 added, 0 changed, 0 removed.
Domain 540 and server 329 passing.
**Discovered by:** planning E32 on 2026-11-01.

QUIZ-288 is the template.

**Acceptance Criteria:**
- `claim-budget.mjs` reports every line at the gate
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-416 · Map the AI-Assisted Workflow ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-413, QUIZ-415

**Shipped:** 2026-11-09 as pass 7. Maturity reads L4. All forty questions
already keyed a `strong` or `moderate` claim and none rested on folklore or on
a contested row, so nothing was rewritten and no index moved. `-35`, regraded
to contested at pass 4, keys no question. **61 keyable claims are uncovered**
and listed by line in `## Open gaps`, which is what the rounds draw from:
Productivity & Measurement 11, Task & Setting Fit 11, Learning & Skill
Formation 15, Comprehension & Onboarding 12, Workload & Reliance 12. The line
of each row comes from the pass 6 hand count. The validator names each
uncovered claim as a warning and passes. `validate-citation-wiring.mjs`
passes, and the entry diff reads **0 added, 0 changed, 0 removed**.
Domain 540 and server 329 passing.
**Discovered by:** planning E32 on 2026-11-01.

The mapping pass. QUIZ-289 is the template.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered in
  `## Open gaps`, which is what the rounds draw from
- A question that keys a claim regraded below `moderate` is rewritten in
  place, never moved
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area ai_workflow` reads 0 changed and 0 removed

---

### QUIZ-417 · Grow the AI-Assisted Workflow bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-411, QUIZ-416

**Shipped:** 2026-11-09. **72 questions appended, 18 a tier, taking the bank
from 40 to 112.** The no-empty-cell guard ships in this diff and the floor is
ratcheted to 22. Domain 541 and server 329 passing, the domain build is clean
and the domain linter reports 0 errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Productivity & Measurement | 6 | 6 | 5 | 6 | 23 |
| Task & Setting Fit | 5 | 5 | 6 | 6 | 22 |
| Learning & Skill Formation | 5 | 6 | 5 | 6 | 22 |
| Comprehension & Onboarding | 6 | 5 | 5 | 6 | 22 |
| Workload & Reliance | 6 | 6 | 7 | 4 | 23 |

**Zero empty cells of 20, floor 22, tier spread 1.00x.** Every line is past
ten, so QUIZ-418 can run. Each of the 61 uncovered keyable claims now keys one
question. The other 11 questions key a claim a second or third time: `-04`,
`-08`, `-09`, `-12`, `-14`, `-16`, `-17`, `-18`, `-23`, `-24` and `-29`. Of the
83 keyable claims, 62 key one question, 13 key two and 8 key three, and
`claim-usage.mjs` reports zero at the ceiling of five in every line. **6 new
questions record a folklore distractor** (`-07`, `-15`, `-27`, `-28`, `-52`,
`-54`), so 7 of the 9 folklore rows now serve a question. `-56` and `-61` serve
none. Questions keyed to `-38` ask about the direction only, as its boundary
says.

**The scripts ran the round.** A scratch builder checked each draft against the
friction budget before the append, and the append refused nothing. QUIZ-296
fired again: each tier file's tenth question ended without a comma and was
fixed after the append. The answer that QUIZ-410 flagged, mid `#4`, was levelled
in place with no key touched. The first gate run flagged 4 lengths, 13 short-form
shapes and 10 parallelism shapes in the new questions. The distractors were
levelled with `level-answers.mjs --from 11`, and three new keys were reworded
before the commit (mid `#20`, senior `#27`, staff `#28`). Length, short form,
friction, parallelism and stems now read 0 on all 112 questions, and no file
holds an em or en dash. The hand read changed one distractor: junior `#20`
offered `Task performance`, which the `-57` row does not rule out against a
human partner. Entry diff **72 added, 0 changed, 0 removed**.
**Discovered by:** planning E32 on 2026-11-01.

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it takes every line past ten answerable questions so that
the picker can open. QUIZ-290 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in
  this diff
- The floor is ratcheted to the new minimum
- Any answer that QUIZ-410 flagged for length is levelled in place, with no
  key touched
- Every question is appended, none inserted, and the citation entry diff
  reads 72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-418 · Offer the AI-Assisted Workflow topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-417

**Shipped:** 2026-11-09. `ai-workflow-quiz.definition.ts` gains
`topicsPickable: true` and `UNDER_CONVERSION` is empty again, its resting
state. `bank-grid.mjs` shows every category at 22 or more and no empty cell.
Server 329 and frontend 876 passing. The rebuilt `server/public` bundle ships
in its own commit. No component work: the picker is one component since
QUIZ-162.
**Discovered by:** planning E32 on 2026-11-01.

QUIZ-291 is the template.

**Acceptance Criteria:**
- `frontend/src/quizzes/ai-workflow/ai-workflow-quiz.definition.ts` gains
  `topicsPickable: true`
- `'ai-workflow'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-419 · Grow the AI-Assisted Workflow bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-417

**Shipped:** 2026-11-09. **72 questions appended, 18 a tier, taking the bank
from 112 to 184.** The floor is ratcheted to 36. Domain 541 and server 329
passing, the domain build is clean and the domain linter reports 0 errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Productivity & Measurement | 10 | 10 | 9 | 9 | 38 |
| Task & Setting Fit | 9 | 9 | 9 | 10 | 37 |
| Learning & Skill Formation | 9 | 9 | 9 | 9 | 36 |
| Comprehension & Onboarding | 9 | 9 | 9 | 9 | 36 |
| Workload & Reliance | 9 | 9 | 10 | 9 | 37 |

**Zero empty cells of 20, floor 36, tier spread 1.00x.** Each of the 30 newest
rows, `-99` to `-128`, now keys two questions in two tiers. The other 12
questions key a claim a second time: `-62`, `-75`, `-78`, `-81`, `-83`, `-85`,
`-86`, `-87`, `-90`, `-92`, `-96` and `-98`. All 113 keyable claims now key a
question: 50 key one, 55 key two and 8 key three, and no claim rose above
three. `claim-usage.mjs` reports zero at the ceiling of five in every line.
Two new questions record a folklore distractor (`-27` and `-15`). `-56` and
`-61` still serve none, so the folklore test literal is unchanged.

**The scripts ran the round.** A scratch builder checked each draft against the
friction and short-form budgets before the append, and the append refused
nothing. The QUIZ-296 comma check found no missing comma this round. The first
gate run flagged 11 lengths, 20 short-form shapes and 16 parallelism shapes.
Those drafts were rewritten in the builder and appended again from a clean
tree, so the levelling script had no length work. Length, short form, friction,
parallelism and stems now read 0 on all 184 questions, and no file holds an em
or en dash. The hand read changed four answers: two distractors through
`level-answers.mjs --from 29` (mid `#45` offered `Critical thinking`, which the
`-126` row does not rule out, and staff `#30` offered `Late merges`, which a
rise in volume could make true), and two keys (mid `#34` to `Limited context`,
because `Context awareness` read as the opposite of the barrier, and senior
`#37` to `Matched the control`, because `Stayed level` read as no learning at
all). Entry diff **72 added, 0 changed, 0 removed**.
**Discovered by:** planning E32 on 2026-11-01.

About 72 appended, to about 184. The criteria of QUIZ-417 apply, less the
guard, and the floor ratchets.

---

### QUIZ-420 · Grow the AI-Assisted Workflow bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-419

**Shipped:** 2026-11-09. **72 questions appended, 18 a tier, taking the bank
from 184 to 256.** The floor is ratcheted to 50. Domain 541 and server 329
passing, the domain build is clean and the domain linter reports 0 errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Productivity & Measurement | 13 | 14 | 13 | 13 | 53 |
| Task & Setting Fit | 13 | 13 | 13 | 13 | 52 |
| Learning & Skill Formation | 13 | 12 | 13 | 12 | 50 |
| Comprehension & Onboarding | 12 | 13 | 12 | 13 | 50 |
| Workload & Reliance | 13 | 12 | 13 | 13 | 51 |

**Zero empty cells of 20, floor 50, tier spread 1.00x.** Each of the 50 claims
that keyed one question now keys two, each new question in a tier that the
claim did not use yet where one was free. The other 22 questions key a claim a
third time: `-01`, `-02`, `-03`, `-04`, `-16`, `-17`, `-19`, `-25`,
`-26`, `-30`, `-85`, `-87`, `-99`, `-101`, `-106`, `-108`, `-113`,
`-121`, `-122`, `-123`, `-124` and `-127`. Of the 113 keyable claims, 83
key two questions and 30 key three. No claim keys one, and none rose above
three. Each question keys the claim text of its row, not a side finding of the
Boundary. Three new questions record a folklore distractor: `-20`, `-27` and
`-56`. `-56` now serves a question, so 8 of the 9 folklore rows do, and
`-61` still serves none. No test names an ai_workflow folklore row, so no
test literal changed.

**The scripts ran the round.** A scratch builder checked each draft against the
friction and short-form budgets before the append, and the append refused
nothing. The QUIZ-296 comma check found no missing comma. The first gate run
flagged 3 lengths, 12 short-form shapes and 5 parallelism shapes, and reported
3 near-duplicate pairs. Those drafts were rewritten in the builder and appended
again from a clean tree, so the levelling script had no length work. Length,
short form, friction, parallelism and stems now read 0 on all 256 questions,
no near-duplicate pair is reported, and no file holds an em or en dash. The
hand read changed two questions before the last append: staff `#53` asked
where requirements quality rose least and offered three wordings of "simpler
tasks" as distractors, so it now asks what AI did to time on complex tasks
(key `Cut it`), and senior `#63` offered `Nothing about checking` against
three quantities, so its options now name a relation (key `Essentially
unrelated`). Entry diff **72 added, 0 changed, 0 removed**.
**Discovered by:** planning E32 on 2026-11-01.

About 72 appended, to about 256. The criteria of QUIZ-417 apply, less the
guard, and the floor ratchets.

---

### QUIZ-421 · Grow the AI-Assisted Workflow bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-420

**Shipped:** 2026-11-09. **72 questions appended, 18 a tier, taking the bank
from 256 to 328.** The floor is ratcheted to 65. Domain 541 and server 329
passing, the domain build is clean and the domain linter reports 0 errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Productivity & Measurement | 16 | 17 | 17 | 16 | 66 |
| Task & Setting Fit | 16 | 17 | 17 | 16 | 66 |
| Learning & Skill Formation | 18 | 15 | 16 | 16 | 65 |
| Comprehension & Onboarding | 16 | 17 | 16 | 16 | 65 |
| Workload & Reliance | 16 | 16 | 16 | 18 | 66 |

**Zero empty cells of 20, floor 65, tier spread 1.00x.** Each of the 72 new
questions takes a claim from two questions to three, in a tier that the claim
did not use yet. Of the 113 keyable claims, 102 now key three questions and 11
key two, and no claim rose above three. The 11 at two are the narrowest rows,
left for round 5: `-37`, `-38`, `-58`, `-69`, `-92`, `-93`, `-94`, `-97`,
`-110`, `-116` and `-118`. Each question keys the claim text of its row.
Two new questions record a folklore distractor: `-52` (staff `#72`) and
`-61` (staff `#80`), so all 9 folklore rows now serve a question.

**The scripts ran the round.** The scratch builder checked each draft against
the friction and short-form budgets before the append, and the append refused
nothing. The QUIZ-296 comma check found no missing comma. The first gate run
flagged 10 lengths, 6 short-form shapes and 2 parallelism shapes, and reported
7 near-duplicate pairs. Those drafts were rewritten in the builder and appended
again from a clean tree, so the levelling script had no length work. Length,
short form, friction, parallelism and stems now read 0 on all 328 questions,
no near-duplicate pair is reported, and no file holds an em or en dash. The
hand read changed one distractor before the append: senior `#81` offered
`Peers and teachers` beside `Classmates and tutors`, two wordings of one
answer, and now offers `Notes and flashcards`. Entry diff **72 added, 0
changed, 0 removed**.
**Discovered by:** planning E32 on 2026-11-01.

About 72 appended, to about 328. The criteria of QUIZ-417 apply, less the
guard, and the floor ratchets.

---

### QUIZ-422 · Grow the AI-Assisted Workflow bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-421

**Shipped:** 2026-11-09. **72 questions appended, 18 a tier, taking the bank
from 328 to 400.** The floor is ratcheted to 80. Domain 541 and server 329
passing, the domain build is clean and the domain linter reports 0 errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Productivity & Measurement | 20 | 20 | 20 | 20 | 80 |
| Task & Setting Fit | 20 | 20 | 20 | 20 | 80 |
| Learning & Skill Formation | 20 | 20 | 20 | 20 | 80 |
| Comprehension & Onboarding | 20 | 20 | 20 | 20 | 80 |
| Workload & Reliance | 20 | 20 | 20 | 20 | 80 |

**Zero empty cells of 20, every cell at 20, tier spread 1.00x.** The 11
claims at two questions each gained one, so no keyable claim is below three.
The other 61 new questions took 61 claims from three to four. Of the 113
keyable claims, 52 key three questions and 61 key four, and no claim is above
four against a ceiling of five. Each new question sits in a tier that its
claim did not use yet. `-38` gained a junior question that keys only the
direction of the mentorship effect. Each question keys the claim text of its
row. Five new questions record a folklore distractor: `-27` (junior `#84`),
`-15` (mid `#91`), `-20` (mid `#94`), `-52` (senior `#91`) and `-56`
(staff `#92`). The bank now carries 25 folklore distractor references over
all 9 folklore rows.

**The scripts ran the round.** The scratch builder checked each draft against
the friction and short-form budgets before the append, and the append refused
nothing. The QUIZ-296 comma check found no missing comma. The first gate run
flagged 4 lengths, 9 parallelism shapes and 11 short-form shapes, and
reported 5 near-duplicate pairs. The second run flagged 1 parallelism shape
and 2 near-duplicate pairs. Those drafts were rewritten in the builder and
appended again from a clean tree, so the levelling script had no length work.
Length, short form, friction, parallelism and stems now read 0 on all 400
questions, no near-duplicate pair is reported, and no file holds an em or en
dash. The hand read before the append changed five distractors that were
true or nearly true for their row: junior `#86` dropped `Team size`, which
a within-engineer comparison also holds equal; mid `#88` dropped
`Error diagnosis` beside `Bug debugging`; senior `#90` dropped
`Tool use`; staff `#92` dropped `Their motivation`, which the row does not
compare against a human partner; and staff `#93` dropped `Lower AI usage`.
Senior `#100` was moved from `-123` to `-40`, because all three findings
of `-123` already carry a question. Entry diff **72 added, 0 changed, 0
removed**.

**The full review read all 400 questions** against the keyed claim and its
boundary. Four read-only reviewers took one tier each. They found no wrong
key and 40 findings, and every finding was fixed in place, with no index,
claim reference or category moved:

- Junior 9: `#3`, `#4`, `#5`, `#8`, `#28`, `#48`, `#98` and `#100` lost a
  fact the row does not state, and `#74` option a now names the
  teaching-assistant group
- Mid 14: `#1`, `#3`, `#4`, `#5`, `#7`, `#8`, `#9`, `#10`, `#24` and `#89`
  lost a fact or a wrong span, `#31` now keys `Uneven benefit`, and the
  setups of `#71`, `#73` and `#76` now name the study that answers the
  question
- Senior 11: `#4`, `#5`, `#6`, `#7`, `#8`, `#10` and `#93` lost a fact,
  `#78` asks for the least helpful request type, and `#92` holds language
  knowledge equal. `#22` and `#28` keyed a Boundary side note, and now key
  the claim text of `-18` and `-09`
- Staff 6: `#5`, `#7`, `#9`, `#23` and `#78` lost a fact, and `#46` now
  keys `Lower engagement`

The rewrites of senior `#22` and `#28` differ from the reviewer drafts,
which repeated junior `#94` and mid `#4`. Mid `#31` and staff `#46` took a
different option wording from the drafts, and mid `#71` and `#76` took
shorter setups, so that the short-form, parallelism and friction gates
pass. Entry diff against round 5 reads **4 added, 0 changed, 4 removed**,
the four reworded senior stems. Length, short form, friction, parallelism and
stems read 0 on all 400 questions, no near-duplicate pair is reported, and no
file holds an em or en dash. Domain 541 and server 329 passing, the domain
build is clean and the domain linter reports 0 errors.
**Discovered by:** planning E32 on 2026-11-01.

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E32 row
in the epics table record the completion date. The E32 header gains a
completion paragraph with the final questions a claim and the line nearest
its ceiling, which is where the next pass on this bank starts.

---

## E33 — Responsible AI Bank Depth

Filed on 2026-11-01, when the user asked to build out the AI-Assisted
Developer banks. This epic takes `domain/src/ai_governance_questions/` from 40 questions to 400 on
the arc that E16 to E23 ran. E23 is the template, ticket for ticket.
The rules in E26 apply here unchanged.

Measured on 2026-11-01, before any change:

| | Responsible AI today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger maturity | **L2** |
| Claims | **37**: 4 `strong`, 27 `moderate`, 6 `folklore` |
| Keyable claims | **31** |

**E33 is complete, 2026-11-11.** The bank holds 400 questions, 100 a tier,
across five categories of 80 each. The ledger holds 129 rows at L4, with 106
keyable, 19 folklore and 3 contested. It started at 31 keyable and 6 folklore,
and four research passes ran 29 queries, after a probe of two that drew Bias &
Fairness. Every one of the 400 questions keys a `strong` or `moderate` claim,
at **3.74 questions a claim** over 107 keyed claims. 48 of the 360 new
questions record a folklore distractor. All four sharpening gates read 0 on all
400 questions. Five reviewers read every new key against its claim before the
first append, and the review changed 91 questions in place. Six keys stated
more than their row and none named the wrong answer. Seven claims sit at the
ceiling of five. **Policy & Regulation is nearest its ceiling**, with four
claims spent and 15 free slots over 19 claims. It is where the next pass on
this bank starts, and it needs research first. `-09` duplicates
`llm_fundamentals-104` and is left to QUIZ-494.

The tier order is junior, mid, senior, staff, which is the order
`AIGovernanceQuestioner` passes to `TieredQuestioner` as easy, medium, hard
and extreme. The ledger sits at L2, so the order is E23's: **retag first,
then research.** One candidate line held no claim, so a probe of two queries
ran before the lines were drawn, as `converting-a-bank-to-categories` asks.

### The boundary with the other banks

ADR 0003 applies. Every neighbouring `*-categories.ts` was read, and the header
of every other AI ledger, before the lines below were drawn.

| Subject | Goes to | On the count |
|---|---|---|
| Attacks on a system that runs a model: prompt injection, exfiltration through tools, system prompt leakage | **ai_security** | that ledger's own header. `ai_security-14` and `-25` leak personal data under attack. This bank keeps what a model memorized and gives back without an attack, and the extraction rows `-12` and `-13` that it already grades |
| Memorization as a property of the model: size, duplication, prompt length | **llm_fundamentals** | `llm_fundamentals-104`. `ai_governance-09` duplicates it on the count |
| The vulnerability rate of AI-written code, and trust in an insecure suggestion | **security** | `security-48`, `-68`, `-75`, `-135`, as this ledger's header already says |
| Productivity and quality of AI-assisted coding | **ai_workflow**, **code_quality** | those ledgers' own headers |
| Judge bias in an evaluation | **llm_evaluation** | Judge Bias & Mitigation. Bias & Fairness here grades social bias toward people, never a judge's preference among answers |
| Membership inference as an evaluation method | **llm_evaluation** | `llm_evaluation-87` |

**One row duplicates `llm_fundamentals` on the count, and is left to QUIZ-494.**
`ai_governance-09` grades the duplication effect that `llm_fundamentals-104`
grades. Its two questions stay, and no round adds a question that keys it.

### The vocabulary

Five lines, cut by what a developer must answer for when AI touches the work:
where the generated code came from, where the data goes, who is told that AI
was used, what the organization and the law require, and whom the output
treats unfairly. Each line passes the three tests in `CONTEXT.md`. The counts
are a hand read of the ledger's keyable rows, less `-09`.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Licensing & Provenance | does code an assistant shows no source for carry no license? | a quoted copy rate means nothing without its similarity standard | **9**, -01 to -08, -10 |
| Privacy & Data Use | does a consumer chatbot train on your chats? | an instruction to keep something confidential is not an access control | **8**, -12, -14 to -19, -21 |
| Disclosure & Detection | do readers trust you less if you say AI helped? | a detector validated on one model generation may not transfer | **6**, -25 to -30 |
| Policy & Regulation | does banning chatbots stop staff from using them? | an LLM only partly matches legal experts on AI Act documentation gaps | **7**, -22, -24, -32 to -35, -37 |
| Bias & Fairness | does generated code treat people differently by gender? | prompt-level fairness instructions can raise the bias they target | **0**, the probe returned a measured literature |

**Bias & Fairness had no claim when it was drawn.** The ledger's header did not
name fairness as a subject, and no neighbouring bank grades social bias toward
people. A probe of two queries returned four measured studies of social bias in
generated code, from GPT-3.5 to 2026 reasoning models, and a literature on
fairness through unawareness. The line has a route to sixteen. The probe's
claims are graded in QUIZ-427, so the line is not counted before then.

**EU AI Act was rejected as a line.** It names one statute, the second test,
and its claims are few and qualitative. Regulation sits under Policy &
Regulation.

**Ethics Codes, Detection and Shadow AI were rejected as lines.** Each one is a
facet of a line: a code is one more rule, a detector is the way to learn of
undisclosed use, and shadow AI is the use that a policy does not reach.

**Memorization was rejected.** It names a model mechanism, and it fails ADR
0003, as the table above says.

**Copyright Ownership was rejected.** Who owns AI output is law, and the ledger
grades no statute text.

**Prompt Injection & Data Exfiltration and Security of Generated Code were
rejected** under ADR 0003, as the table above says.

**AI Makes Code Unlicensed was rejected.** It states a belief, the third test.

### The claim budget

400 over five categories is 80 each. **The gate is 16** keyable claims a line
(`--target 80`), 80 in all. The gate is **50 keyable claims away from 30**.
Bias & Fairness at 0 and Disclosure & Detection at 6 are the lines that can
sink the epic. Folklore buys no budget.

### The rounds

Five rounds of 72, 18 a tier, over 20 cells. Bias & Fairness holds no question,
so round 1 gives it at least four a tier. Privacy & Data Use already holds 12,
so it takes less of each round.

**The tickets below are in dependency order.**

---

### QUIZ-423 · Group the Responsible AI bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-11. `ai-governance-categories.ts` declares the five
lines and the nine rejected ones, the questioner exposes them, and all forty
questions carry the category first and a free descriptive tag second. The old
first tags mapped by subject: Licensing to Licensing & Provenance, Privacy to
Privacy & Data Use, Disclosure, Detection and Ownership to Disclosure &
Detection, and Governance, Ethics and EU AI Act to Policy & Regulation.
`'ai-governance'` is in `UNDER_CONVERSION`. The citation dry run reports 40
questions cited, unchanged. Domain 636 and server 331 passing, and the domain
linter reports 0 errors. The `--check` in the domain build failed before any
change, as E34 recorded: the checkout holds CRLF and the generator writes LF.
Regenerating changed no content.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Licensing & Provenance | 2 | 3 | 3 | 2 | 10 |
| Privacy & Data Use | 4 | 2 | 3 | 3 | 12 |
| Disclosure & Detection | 2 | 3 | 1 | 2 | 8 |
| Policy & Regulation | 2 | 2 | 3 | 3 | 10 |
| Bias & Fairness | **0** | **0** | **0** | **0** | **0** |

**Four empty cells of 20, a per-category floor of 0, tier spread 1.00x.** The
empty line is the one drawn on the probe, and round 1 fills it.

**`claim-budget.mjs --target 80`** counts referenced claims only, as QUIZ-288
recorded for E23. **By hand count of keyable rows:** 9, 8, 6, 7 and 0, short of
the gate by 50.

**`answer-length-stats.mjs`:** 0 of 10 flagged in each tier file.

**Discovered by:** planning E33 on 2026-11-01.

Draw the category lines for `domain/src/ai_governance_questions/`, declare them, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-282 is the template.

**Acceptance Criteria:**
- Every neighbouring `*-categories.ts` and every other AI ledger is read
  first, and the E33 header records the boundary table and the vocabulary
  table, with an entry rung, a top rung and a keyable count for each line
- Each rejected line is recorded with the `CONTEXT.md` test that it failed
- `domain/src/ai_governance_questions/ai-governance-categories.ts` declares the categories `as const`, a
  derived type, and the rejected lines
- The questioner exposes `readonly categories`
- Every question carries exactly two tags, the category first
- `'ai-governance'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The `Shipped:` note carries the grid that `bank-grid.mjs` measures, the
  claim budget per line, and the `answer-length-stats.mjs` flags per tier file
- `generate-citations.mjs --area ai_governance --dry-run` reports 40 references,
  unchanged from before the retag
- `server/src/domain/dist` is rebuilt, and domain and server tests pass

---

### QUIZ-424 · Hold the Responsible AI tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-423

**Shipped:** 2026-11-11. `domain/tests/ai-governance-bank.test.ts`, six
tests: two tags, a known category, the category first only, no empty
authored category, a floor of 8 and the tiers within a tenth. Bias & Fairness
held no question after the retag, so a named `NOT_YET_AUTHORED` list exempts
it from the floor and from the empty-category check until QUIZ-430 empties
the list. No-empty-cell is left for QUIZ-430. Domain 642 passing.

**Discovered by:** planning E33 on 2026-11-01.

`domain/tests/ai-governance-bank.test.ts`, modelled on
`domain/tests/security-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum that QUIZ-423 measured
- The tiers within a tenth, with the tolerance a named constant
- No no-empty-cell guard, which ships with round 1
- Domain tests pass

---

### QUIZ-425 · Take the Responsible AI ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-11 as pass 3. Maturity reads L3. Every `strong` and
`moderate` row already carried a boundary, and the ledger held no `contested`
row, so the pass spent its seven queries on the boundaries that the two lines
deepest after the retag needed. **16 keyable claims and 2 folklore rows**
(`-38` to `-55`), from 37 new sources. Licensing & Provenance went from 9 to 17:
verbatim filters miss restructured copies, short completions are exact copies
more often, most GitHub files are clones, license-selected datasets still hold
copyleft code, and dataset license labels are unreliable. Privacy & Data Use
went from 8 to 16: unlearned knowledge returns after 4-bit quantization,
fine-tuning or adversarial prompts (three `strong` rows), code models leak
personal data from training code, coding assistants filter almost no secrets,
and client-side redaction works for personal data far better than for code.
The folklore rows are `-46`, that a verbatim filter removes license exposure,
and `-55`, that unlearning satisfies a deletion request. One query, on
developers' privacy practices with assistants, gave nothing keyable. Copilot
vulnerability rates were left to `security`, context poisoning to
`ai_security`, and memorization scaling and the goldfish loss to
`llm_fundamentals`. No other ledger was edited. `-39`, code unlearning that
cuts reproduction by over 90 percent, stands in tension with `-47` to `-49`,
and its boundary says that no study tested it against those attacks. **Rate:
2.3 keyable claims a query**, 2.6 graded rows a query. `validate-ledger.mjs`
passes at L3.

**Discovered by:** planning E33 on 2026-11-01.

L3 needs a Boundary on every keyable row. QUIZ-285 is the template.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/ai_governance.md` carries a Boundary
- Every `contested` row is settled, or keeps its grade with the reason
  logged
- Every keyable claim that the boundary queries return is graded and added.
  The exit is the boundaries, never a claim count
- The research log records the pass and its verbatim queries
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes at L3

---

### QUIZ-426 · Harvest the folklore the Responsible AI distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-11 as pass 4. Eight queries aimed at the disconnect,
33 new sources, **five folklore rows** (`-68`, `-69`, `-73`, `-76`, `-77`),
each beside the finding that corrects it, and **17 keyable findings** banked
on the way (`-56` to `-77`). The beliefs: that publishing AI ethics
principles puts them into practice, that a required independent audit makes
a system accountable, that a prompt with its identifiers removed reveals
nothing personal, that telling an assistant to write original code keeps it
from copying, and that an experienced reader can tell AI-written text. `-76`
has only indirect belief evidence, and the other four have direct or fairly
direct evidence. Policy & Regulation went from 7 to 19 keyable on ethics
policy decoupled from practice, impact assessments that disagree, audits with
no measure of success, the New York City hiring-audit law and AI Act
implementation cost. Privacy & Data Use went from 16 to 19 on attribute
inference from text that names no one, and Licensing & Provenance from 17 to
19. Auditors who use AI went nowhere, and a pull request integration rate was
left to `ai_workflow`. No other ledger was edited. `-68` sits close to `-36`:
`-36` is the developer's decision and `-68` the organization's practice, so a
question must keep that split. **Folklore per line:** Licensing & Provenance
3, Privacy & Data Use 4, Disclosure & Detection 2, Policy & Regulation 4, Bias
& Fairness 0. Bias & Fairness was left to QUIZ-427, which ran beside it and
found three. Measured rate: 2.1 keyable claims a query, 2.8 graded rows a
query.

**Discovered by:** planning E33 on 2026-11-01.

6 folklore rows serve forty questions today, and 400 questions need
more wrong answers that practitioners actually believe. QUIZ-286 is the template.

**Acceptance Criteria:**
- A practitioner-belief pass, graded as the literature returns it and never
  manufactured to fill a quota
- Each new folklore row names the line that it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-427 · Evidence for the thinnest Responsible AI categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-423, QUIZ-425

**Shipped:** 2026-11-11 as pass 5. Ten queries, 87 new sources, **32
keyable claims, 5 folklore rows and 3 contested rows** (`-78` to `-117`).
Bias & Fairness went from 0 to 20: every code model tested writes code that
treats demographic groups differently, executed bias tests fed back to the
model remove most of it while fairness instructions and personas do not,
aligned models keep implicit stereotypes, intrinsic bias metrics and standard
benchmarks predict deployed bias poorly, LLM resume screening favors
female-named candidates from 2024 on and changed race direction across
generations, removing the protected attribute does not prevent discrimination,
and fairness toolkits and mitigation methods rarely deliver in practice.
Disclosure & Detection went from 6 to 18: code watermarks fail under
variable renaming, the disclosure trust penalty replicates with independent
teams and grows with the share AI drafted, and text detectors flag
non-native writers. The folklore rows are `-80`, `-85`, `-95`, `-104` and
`-116`. `-82` (reasoning reduces code bias), `-101` (fairness costs accuracy)
and `-112` (disclosure lowers trust in every context) are `contested`, and
none of them may key. `-113` to `-117` are about text detectors, so no
question about code keys them. Positional bias in candidate selection was
left to `llm_evaluation`, watermark removal attacks to `ai_security`, and
persona bias in general chat to `prompting`. No other ledger was edited. **Rate
3.2 keyable claims a query.** Every line now holds 18 or more keyable claims by
hand count, so the gate holds and QUIZ-428 needs no re-slice: Licensing &
Provenance 19, Privacy & Data Use 19, Disclosure & Detection 18, Policy &
Regulation 19, Bias & Fairness 20. `validate-ledger.mjs` passes.

**Discovered by:** planning E33 on 2026-11-01.

Aimed by `claim-budget.mjs` after the retag. QUIZ-287 is the template.

**Acceptance Criteria:**
- The lines furthest from the gate gain keyable claims
- The ticket reports the measured claims a query, and re-slices the next
  ticket if the rate is too low to reach the gate in one more
- A claim that another ledger owns under ADR 0003 goes to that ledger
- `validate-ledger.mjs` passes

---

### QUIZ-428 · Take the remaining Responsible AI categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-427

**Shipped:** 2026-11-11 as pass 6. Four queries, 22 new sources, **11
keyable claims and 1 folklore row** (`-118` to `-129`). Every line was already
at the gate after QUIZ-427, so this pass bought headroom: a claim keys at most
five questions, and the two lines with the most questions to carry were
deepened. Disclosure & Detection went from 18 to 25 on open-source AI
contribution policies, repositories with no AI guideline, the effect of
adopting one, agent commits that bot accounts miss, agent fingerprints in pull
request text, reviewers who weigh accountability rather than authorship, and
students who see no need to declare. The folklore row `-125` is the belief that
bot accounts or co-author trailers count a project's AI code. Privacy & Data
Use went from 19 to 23 on memorized credentials, leak rates that depend on the
type of value, undisclosed collection by third-party LLM apps, and agents that
leak in a quarter of tasks while answering privacy questions correctly.
Enterprise data handling and developer telemetry returned nothing gradable.
No other ledger was edited. **Keyable claims 106, every line at 19 or more by
hand count:** Licensing & Provenance 19, Privacy & Data Use 23, Disclosure &
Detection 25, Policy & Regulation 19, Bias & Fairness 20. `claim-budget.mjs`
still reports the referenced claims only, as QUIZ-288 recorded for E23.
Folklore 19, contested 3. Rate 2.8 keyable claims a query.

**Discovered by:** planning E33 on 2026-11-01.

QUIZ-288 is the template.

**Acceptance Criteria:**
- `claim-budget.mjs` reports every line at the gate
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-429 · Map the Responsible AI ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-426, QUIZ-428

**Shipped:** 2026-11-11 as pass 7. Maturity reads L4. All forty questions
already keyed a `strong` or `moderate` claim and none rested on folklore, so
nothing was rewritten and no index moved. **76 keyable claims are uncovered**
and listed by line in `## Open gaps`, which is what the rounds draw from:
Licensing & Provenance 10, Privacy & Data Use 15, Disclosure & Detection 19,
Policy & Regulation 12, Bias & Fairness 20. The validator names each uncovered
claim as a warning and passes. `validate-citation-wiring.mjs` passes, and the
entry diff reads **0 added, 0 changed, 0 removed**, because the research
passes extended no keyed row. `-09` duplicates `llm_fundamentals-104` and takes
no new question. `-113` to `-117` grade text detectors, so no question about
code keys them.

**Discovered by:** planning E33 on 2026-11-01.

The mapping pass. QUIZ-289 is the template.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered in
  `## Open gaps`, which is what the rounds draw from
- A question that keys a claim regraded below `moderate` is rewritten in
  place, never moved
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area ai_governance` reads 0 changed and 0 removed

---

### QUIZ-430 · Grow the Responsible AI bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-424, QUIZ-429

**Shipped:** 2026-11-11. **72 questions appended, 18 a tier, taking the bank
from 40 to 112.** The no-empty-cell guard ships in this diff, the
`NOT_YET_AUTHORED` exemption is gone, and the floor is ratcheted to 16, the
size of Bias & Fairness after its first round. Domain 643 and server 331
passing, and the domain linter reports 0 errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Licensing & Provenance | 6 | 6 | 6 | 6 | 24 |
| Privacy & Data Use | 7 | 5 | 6 | 6 | 24 |
| Disclosure & Detection | 6 | 7 | 5 | 6 | 24 |
| Policy & Regulation | 5 | 6 | 7 | 6 | 24 |
| Bias & Fairness | 4 | 4 | 4 | 4 | 16 |

**Zero empty cells of 20, floor 16, tier spread 1.00x.** Every line is past
ten, so QUIZ-431 can run.

**All five rounds were authored at once and appended one at a time.** A plan
dealt the 360 slots over claims, tiers and rounds first, so that each claim
takes three or four new questions spread over at least two tiers and never
passes the ceiling of five. Ten authors then wrote every question for their
own claims, so the questions on one claim ask about different facets. A
scratch checker ran the friction, length, parallelism and stem gates and the
stem check over a temporary copy of the bank, and every draft read clean
before review. **Five reviewers then read every key of the 360 against its
ledger row**, before any question reached the bank. They changed 91
questions. Six keys stated more than their row: three in Policy &
Regulation, two in Disclosure & Detection and one in Bias & Fairness. None
named the wrong answer. The rest were near-duplicate facets, explanations
that went past the row, and four wrong answers that a reader could defend.

QUIZ-296 fired again: each tier file's tenth question ended without a comma
and was fixed after the append. QUIZ-423 flagged no answer for length, so
nothing was levelled. Length, friction, parallelism and stem gates 0 on all
112 questions, and no file holds an em or en dash. Entry diff **72 added, 0
changed, 0 removed**. 10 questions record a folklore distractor. None at the
ceiling, and no new question keys `-09` or a contested row.

**Discovered by:** planning E33 on 2026-11-01.

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it takes every line past ten answerable questions so that
the picker can open. QUIZ-290 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in
  this diff
- The floor is ratcheted to the new minimum
- Any answer that QUIZ-423 flagged for length is levelled in place, with no
  key touched
- Every question is appended, none inserted, and the citation entry diff
  reads 72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-431 · Offer the Responsible AI topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-430

**Shipped:** 2026-11-11. `ai-governance-quiz.definition.ts` gains
`topicsPickable: true` and `UNDER_CONVERSION` is empty again, its resting
state. `bank-grid.mjs` shows every category at 16 or more and no empty cell.
Server 331 and frontend 959 passing. No component work: the picker has been
one component since QUIZ-162. The frontend suite needs the jsdom environment
that `npm test` passes, and a bare `npx vitest run` fails 719 tests on
`document is not defined`.

**Discovered by:** planning E33 on 2026-11-01.

QUIZ-291 is the template.

**Acceptance Criteria:**
- `frontend/src/quizzes/ai-governance/ai-governance-quiz.definition.ts` gains
  `topicsPickable: true`
- `'ai-governance'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-432 · Grow the Responsible AI bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-430

**Shipped:** 2026-11-11. **72 appended, 18 a tier, 112 to 184.** Floor ratcheted
to 32, zero empty cells, tier spread 1.00x. Four lines hold 38 and Bias &
Fairness 32, because it takes four questions a tier each round against three
or four for the others. Every question was written and key-reviewed with the
rest of the 360 before round 1, as QUIZ-430 records, and the checker read the
round clean again against the bank as it stood. The append refused nothing,
and QUIZ-296 did not fire, because each tier file's last question already
ended with a comma. Length, friction, parallelism and stem gates 0 on all 184
questions, and no file holds an em or en dash. Entry diff **72 added, 0
changed, 0 removed**. 9 questions record a folklore distractor. None at the
ceiling. Domain and server passing, and the domain linter reports 0 errors.

**Discovered by:** planning E33 on 2026-11-01.

About 72 appended, to about 184. The criteria of QUIZ-430 apply, less the
guard, and the floor ratchets.

---

### QUIZ-433 · Grow the Responsible AI bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-432

**Shipped:** 2026-11-11. **72 appended, 18 a tier, 184 to 256.** Floor ratcheted
to 48, zero empty cells, tier spread 1.00x. Four lines hold 52 and Bias &
Fairness 48, and every cell holds 11 to 15. The questions were written and
key-reviewed with the rest of the 360 before round 1, as QUIZ-430 records,
and the checker read the round clean again against the bank as it stood. The
append refused nothing, and QUIZ-296 did not fire. Length, friction,
parallelism and stem gates 0 on all 256 questions, and no file holds an em or
en dash. Entry diff **72 added, 0 changed, 0 removed**. 10 questions record a
folklore distractor. None at the ceiling. Domain and server passing, and the
domain linter reports 0 errors.

**Discovered by:** planning E33 on 2026-11-01.

About 72 appended, to about 256. The criteria of QUIZ-430 apply, less the
guard, and the floor ratchets.

---

### QUIZ-434 · Grow the Responsible AI bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-433

**Shipped:** 2026-11-11. **72 appended, 18 a tier, 256 to 328.** Floor ratcheted
to 64, zero empty cells, tier spread 1.00x. Four lines hold 66 and Bias &
Fairness 64, and round 5 lands every line on 80. The questions were written
and key-reviewed with the rest of the 360 before round 1, as QUIZ-430
records, and the checker read the round clean again against the bank as it
stood. The append refused nothing, and QUIZ-296 did not fire. Length,
friction, parallelism and stem gates 0 on all 328 questions, and no file
holds an em or en dash. Entry diff **72 added, 0 changed, 0 removed**. 7
questions record a folklore distractor. One Policy & Regulation claim now
sits at the ceiling of five, as the plan set it. Domain and server passing,
and the domain linter reports 0 errors.

**Discovered by:** planning E33 on 2026-11-01.

About 72 appended, to about 328. The criteria of QUIZ-430 apply, less the
guard, and the floor ratchets.

---

### QUIZ-435 · Grow the Responsible AI bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-434

**Shipped:** 2026-11-11. **72 appended, 18 a tier, 328 to 400.** Every line
holds 80, every tier 100, and every cell 17 to 23. Floor ratcheted to 80,
zero empty cells, tier spread 1.00x. The questions were written and
key-reviewed with the rest of the 360 before round 1, as QUIZ-430 records,
and the checker read the round clean again against the bank as it stood. The
append refused nothing, and QUIZ-296 did not fire. Length, friction,
parallelism and stem gates 0 on all 400 questions, and no file holds an em or
en dash. Entry diff **72 added, 0 changed, 0 removed**. 12 questions record a
folklore distractor. **Every keyable claim keys a question**, at 3.74
questions a claim over 107 keyed claims. Seven claims sit at the ceiling of
five: `-01` to `-03` in Licensing & Provenance and `-22`, `-24`, `-32` and
`-33` in Policy & Regulation. 18 of 19 folklore rows serve a question, and
`-104` serves none. `NOW.md`, the E33 row in the epics table and the E33
header record the completion. Domain and server passing, and the domain
linter reports 0 errors. The round-5 run failed one `tests/game.test.ts`
citation test once, and it passed 3 of 3 runs alone. A leak check on
2026-11-12 found three `senior_tester.ts` stems that resolve to another
bank's claim: `#1` to `system_design-45`, `#8` to `observability-79` and
`#25` to `observability-28`. E33 did not cause these. QUIZ-247 owns them.

**Discovered by:** planning E33 on 2026-11-01.

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E33 row
in the epics table record the completion date. The E33 header gains a
completion paragraph with the final questions a claim and the line nearest
its ceiling, which is where the next pass on this bank starts.

---

## E34 — Agents & Tool Use Bank Depth

Filed on 2026-11-01, when the user asked to build out the AI-Assisted
Developer banks. This epic takes `domain/src/agentic_coding_questions/` from 40 questions to 400 on
the arc that E16 to E23 ran. E23 is the template, ticket for ticket.
The rules in E26 apply here unchanged.

Measured on 2026-11-01, before any change:

| | Agents & Tool Use today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger maturity | **L3** |
| Claims | **73**: 4 `strong`, 53 `moderate`, 14 `folklore` |
| Keyable claims | **57** |

**E34 is complete, 2026-11-08.** The bank holds 400 questions, 100 a tier,
across six categories of 66 or 67 each. The ledger holds 127 rows at L4, with
105 keyable, 20 folklore and 1 contested. It started at 57 keyable and 14
folklore, and three research passes ran 14 queries. Every one of the 400
questions keys a `strong` or `moderate` claim, at **3.81 questions a
claim** over 105 keyed claims. 39 of the 360 new questions record a folklore
distractor. All three sharpening gates read 0 on all 400 questions. Two
reviewers read every key against its claim, and the review fixed 14 questions
in place, one of them a wrong key from E24. Nine claims sit at the ceiling of
five. **Delegation & Oversight is nearest its ceiling**, with seven claims
spent and 13 free slots. It is where the next pass on this bank starts, and it
needs research first. `-26`, `-28` and `-30` duplicate `llm_apis` and
are left to QUIZ-494.

The tier order is junior, mid, senior, staff, which is the order
`AgenticCodingQuestioner` passes to `TieredQuestioner` as easy, medium, hard
and extreme. The ledger sits at L3 and its claims spread over every candidate
line, so the order is E23's: **retag first, then research.**

### The boundary with the other banks

ADR 0003 applies. Every neighbouring `*-categories.ts` was read, and the header
of every other AI ledger, before the lines below were drawn.

| Subject | Goes to | On the count |
|---|---|---|
| The single tool call: selection, list size, argument errors, tool output failures | **llm_apis** | `llm_apis-01` to `-13`, inside Tool Calling & Selection. That ledger's header gives the agent loop as a whole to this bank |
| Multi-turn degradation and the decay of success with step count | **prompting** | `prompting-58` to `-70`, inside Multi-Turn & Long Runs. This ledger cedes them by name |
| Merge, rejection and review of agent pull requests | **ai_code_review** | `ai_code_review-31` to `-36`, `-39` and `-47`. That ledger cedes verifier gaming here |
| Attacks: prompt injection, tool poisoning, exfiltration, sandbox escape | **ai_security** | that ledger's own header. This bank keeps unsafe actions on benign tasks and the cost of confinement |
| How an agent finds repository context | **context_retrieval** | Code & Repository Context. That ledger cedes agent memory and context files here |
| The specification or plan written before the run | **agent_specs** | that ledger's own header, which cedes checkpoints, in-loop guidance and context files here |
| Self-correction without outside feedback | **llm_fundamentals** | `llm_fundamentals-31` |
| Eval sets and judges | **llm_evaluation** | that ledger's own header. It grades no agent benchmark, so agent benchmarks and verifiers stay here |

**Three rows duplicate `llm_apis` on the count, and are left to QUIZ-494.**
`agentic_coding-26`, `-28` and `-30` grade tool-list size, tool metadata bias
and the call-count factor that `llm_apis-01`, `-02` and `-08` grade. The
original questions that key them stay, and no round adds a question that keys
them or the folklore row `-31`.

### The vocabulary

Six lines, cut by what a developer decides when an agent acts with tools: how
the loop and its tools are built, how its success is checked, what the
environment lets it do, what it is told and remembers, how a person hands it
work and steps in, and how several agents share one task. Each line passes the
three tests in `CONTEXT.md`. The counts are a hand read of the ledger's
keyable rows, less the three duplicates.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Agent Loops & Tools | does an MCP tool's description tell you what it does? | the model drives outcomes more than the framework, and the gap shrinks each generation | **12**, -05 to -07, -09 to -11, -27, -29, -32 to -34, -58 |
| Verification & Benchmarks | will an agent edit the tests to make them pass? | part of a reported benchmark score is leakage and weak tests | **11**, -01 to -03, -13, -42 to -45, -52 to -54 |
| Guardrails & Permissions | what stops an agent from editing the test files? | an approval binds the command, not everything it sets off | **8**, -36, -37, -39, -41, -56, -59 to -61 |
| Context Files & Memory | does a random rule file help as much as a curated one? | file structure has no detectable effect on adherence | **9**, -14, -15, -17, -18, -20, -69 to -72 |
| Delegation & Oversight | step by step, or the whole task in one go? | recovery needs an environment checkpoint, not the chat history | **7**, -12, -47 to -49, -51, -57, -68 |
| Multi-Agent Coordination | does splitting a task across more agents help? | the step that caused a multi-agent failure is rarely found | **7**, -21 to -24, -63 to -65 |

**Tool Use was rejected as a line** under ADR 0003, as the table above says.
Tool returns and tool servers stay inside Agent Loops & Tools, because they
are what the loop consumes.

**MCP was rejected.** It names a protocol, the second test.

**Multi-Turn & Horizon was rejected** under ADR 0003. Regressions across the
turns of a coding session sit under Delegation & Oversight.

**Task Horizon and Reward Hacking were rejected as lines.** Each one is a
facet of a line: the loop, and the verifier.

**Prompt Injection & Tool Poisoning, Agent Pull Request Review, Task
Specifications & Plans and Repository Retrieval were rejected** under ADR
0003, as the table above says.

**Single Agents Beat Teams was rejected.** It states a finding, the third
test.

**Evaluation was renamed** Verification & Benchmarks, because `llm_evaluation`
owns eval sets and judges.

### The claim budget

400 over six categories is 67 each. **The gate is 16** keyable claims a line
(`--target 80`), 96 in all. The gate is **42 keyable claims away from 54**.
Delegation & Oversight and Multi-Agent Coordination, at 7 each, are the lines
that can sink the epic. Folklore buys no budget.

### The rounds

Five rounds of 72, 18 a tier, over 24 cells, as E23 ran them. Agent Loops &
Tools already holds 14 questions, so it takes less of each round, and the
three lines at 4 take more.

**The tickets below are in dependency order.**

---

### QUIZ-436 · Group the Agents & Tool Use bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-08. `agentic-coding-categories.ts` declares the six
lines and the eleven rejected ones, the questioner exposes them, and all forty
questions carry the category first and their old second tag second. Two free
first tags were near lines and were renamed: Agent Loops to Agent Loops &
Tools, and Autonomy & Guardrails to Guardrails & Permissions.
`'agentic-coding'` is in `UNDER_CONVERSION`. Domain 520 and server 329
passing. The citation dry run reports 40 questions cited, and the entry diff
reads 0 added, 0 changed, 0 removed. The `--check` in the domain build failed
before any change, because the checkout holds CRLF and the generator writes
LF. Regenerating changed no content.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Agent Loops & Tools | 3 | 3 | 3 | 5 | 14 |
| Verification & Benchmarks | 1 | 2 | 4 | 2 | 9 |
| Guardrails & Permissions | 2 | 1 | 1 | **0** | 4 |
| Context Files & Memory | **0** | 3 | **0** | 2 | 5 |
| Delegation & Oversight | 3 | 1 | **0** | **0** | 4 |
| Multi-Agent Coordination | 1 | **0** | 2 | 1 | 4 |

**Six empty cells of 24, a per-category floor of 4, tier spread 1.00x.**

**`claim-budget.mjs --target 80`** counts referenced claims only, as QUIZ-288
recorded for E23: Agent Loops & Tools 14, Verification & Benchmarks 9,
Guardrails & Permissions 4, Context Files & Memory 5, Delegation & Oversight 4,
Multi-Agent Coordination 4. **By hand count of keyable rows:** 12, 11, 8, 9,
7 and 7, short of the gate by 42.

**`answer-length-stats.mjs`:** junior 0 of 10, mid 2 (`#3`, `#5`), senior 1
(`#3`), staff 1 (`#8`). Each is a key one word longer or shorter than its
distractors, levelled in round 1.

**Discovered by:** planning E34 on 2026-11-01.

Draw the category lines for `domain/src/agentic_coding_questions/`, declare them, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-282 is the template.

**Acceptance Criteria:**
- Every neighbouring `*-categories.ts` and every other AI ledger is read
  first, and the E34 header records the boundary table and the vocabulary
  table, with an entry rung, a top rung and a keyable count for each line
- Each rejected line is recorded with the `CONTEXT.md` test that it failed
- `domain/src/agentic_coding_questions/agentic-coding-categories.ts` declares the categories `as const`, a
  derived type, and the rejected lines
- The questioner exposes `readonly categories`
- Every question carries exactly two tags, the category first
- `'agentic-coding'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The `Shipped:` note carries the grid that `bank-grid.mjs` measures, the
  claim budget per line, and the `answer-length-stats.mjs` flags per tier file
- `generate-citations.mjs --area agentic_coding --dry-run` reports 40 references,
  unchanged from before the retag
- `server/src/domain/dist` is rebuilt, and domain and server tests pass

---

### QUIZ-437 · Hold the Agents & Tool Use tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-436

**Shipped:** 2026-11-08. `domain/tests/agentic-coding-bank.test.ts`, six
tests: two tags, a known category, the category first only, no empty
category, a floor of 4 and the tiers within a tenth. No-empty-cell is left for
QUIZ-442. Domain 526 passing.
**Discovered by:** planning E34 on 2026-11-01.

`domain/tests/agentic-coding-bank.test.ts`, modelled on
`domain/tests/security-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum that QUIZ-436 measured
- The tiers within a tenth, with the tolerance a named constant
- No no-empty-cell guard, which ships with round 1
- Domain tests pass

---

### QUIZ-438 · Harvest the folklore the Agents & Tool Use distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-08 as pass 4. Six queries aimed at the disconnect,
22 new sources, **five folklore rows** (`-75`, `-81`, `-84`, `-89`,
`-93`), each beside the finding that corrects it, and **20 keyable
findings** banked on the way (`-74` to `-98`). The beliefs: that more
scaffold components make an agent better, that an approved plan keeps a run
safe, that more approvals make an agent safer, that a leaderboard rank names
the better model, and that a shell gate catches dangerous actions. Two queries
graded nothing here. Multi-model debate belongs to `llm_fundamentals-127` to
`-131`, and instruction count belongs to `prompting-35` and `-174`. A sabotage
study and a debate-persuasion attack were left to `ai_security`. No other
ledger was edited. Folklore goes from 14 to 19. Keyable goes from 54 to 74.
**Folklore per line:** Agent Loops & Tools 3, Verification & Benchmarks 4,
Guardrails & Permissions 5, Context Files & Memory 2, Delegation & Oversight
2, Multi-Agent Coordination 2. Context Files & Memory and Multi-Agent
Coordination gained none, and no row was manufactured to fill them. Lines by
hand count: Agent Loops & Tools 14, Verification & Benchmarks 15, Guardrails
& Permissions 14, Context Files & Memory 10, Delegation & Oversight 12,
Multi-Agent Coordination 9. Measured rate: 3.3 keyable claims a query, 4.2
graded rows a query.
**Discovered by:** planning E34 on 2026-11-01.

14 folklore rows serve forty questions today, and 400 questions need
more wrong answers that practitioners actually believe. QUIZ-286 is the template.

**Acceptance Criteria:**
- A practitioner-belief pass, graded as the literature returns it and never
  manufactured to fill a quota
- Each new folklore row names the line that it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-439 · Evidence for the thinnest Agents & Tool Use categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-436

**Shipped:** 2026-11-08 as pass 5. Three queries, 17 sources, **12 keyable
claims and 1 folklore row** (`-99` to `-111`). The pass aimed at the lines
then furthest from the gate. Context Files & Memory went from 10 to 16 on
agent skills: curated skills help, retrieved skills lose most of the gain,
skills cause regressions, and agents often do not trigger a skill they hold.
The folklore row `-104` is the belief that an unused skill does no harm.
Multi-Agent Coordination went from 9 to 12 (capability saturation, a
waterfall of role agents, handoff context). Delegation & Oversight went from
12 to 14, and Agent Loops & Tools from 14 to 15 (a turn limit that cuts
cost). Guardrails & Permissions stayed at 14. The delegation query returned
agent pull request studies, and they were left to `ai_code_review`. No other
ledger was edited. A tension between `[132]` and `-71` on distilled skills
against raw traces was recorded in `## Open gaps` and not graded. Keyable
claims 86, the gate is 10 away. Lines: Agent Loops & Tools 15, Verification
& Benchmarks 15, Guardrails & Permissions 14, Context Files & Memory 16,
Delegation & Oversight 14, Multi-Agent Coordination 12. **Rate 4.0 keyable
claims a query.** At that rate QUIZ-440 needs about three queries, so it is
not re-sliced. It aims at Multi-Agent Coordination first.
**Discovered by:** planning E34 on 2026-11-01.

Aimed by `claim-budget.mjs` after the retag. QUIZ-287 is the template.

**Acceptance Criteria:**
- The lines furthest from the gate gain keyable claims
- The ticket reports the measured claims a query, and re-slices the next
  ticket if the rate is too low to reach the gate in one more
- A claim that another ledger owns under ADR 0003 goes to that ledger
- `validate-ledger.mjs` passes

---

### QUIZ-440 · Take the remaining Agents & Tool Use categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-439

**Shipped:** 2026-11-08 as pass 6. Five queries, 20 sources, **16 keyable
claims** (`-112` to `-127`). Multi-Agent Coordination went from 12 to 16
(cohesion-aware partitions, the hidden costs of parallel agents, a lead model
that grants privileges badly, and self-critique that hurts inside a
hierarchy). Verification & Benchmarks went from 15 to 19 (SWE-bench
memorization, benchmark shortcuts, inherited tests and isolated pull
requests). Guardrails & Permissions went from 14 to 18 (learned guardrails,
kernel enforcement, over-refusal and a quit instruction). Delegation &
Oversight went from 14 to 16 (agents that do not abstain, and a stop that
works only when the harness enforces it). Agent Loops & Tools went from 15 to
16 (a harness swap that cut cost), and Context Files & Memory from 16 to 17
(a remembered correction that is not followed). No folklore row was added.
Two rows, `-113` and `-124`, bear on the folklore row `-40`, and the question
is recorded in `## Open gaps` for a later regrade. The delegation query
returned agent pull request acceptance studies, which were left to
`ai_code_review`. No other ledger was edited. **Keyable claims 102, every line
at 16 or more by hand count**, so the gate holds: Agent Loops & Tools 16,
Verification & Benchmarks 19, Guardrails & Permissions 18, Context Files &
Memory 17, Delegation & Oversight 16, Multi-Agent Coordination 16.
`claim-budget.mjs` still reports the referenced claims only, as QUIZ-288
recorded for E23. Folklore 20, contested 1. Rate 3.2 keyable claims a query.
**Discovered by:** planning E34 on 2026-11-01.

QUIZ-288 is the template.

**Acceptance Criteria:**
- `claim-budget.mjs` reports every line at the gate
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-441 · Map the Agents & Tool Use ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-438, QUIZ-440

**Shipped:** 2026-11-08 as pass 7. Maturity reads L4. All forty questions
already keyed a `strong` or `moderate` claim and none rested on folklore, so
nothing was rewritten and no index moved. **65 keyable claims are uncovered**
and listed by line in `## Open gaps`, which is what the rounds draw from:
Agent Loops & Tools 5, Verification & Benchmarks 10, Guardrails & Permissions
14, Context Files & Memory 12, Delegation & Oversight 12, Multi-Agent
Coordination 12. The line of each pass 4 to 6 row was assigned by a hand read,
and the per-line totals match the research count. The validator names each
uncovered claim as a warning and passes. `validate-citation-wiring.mjs` passes,
the dry run cites 40 of 40, and the entry diff reads **0 added, 0 changed,
0 removed**, because the research passes extended no keyed row. `-26`, `-28`
and `-30` duplicate `llm_apis` and take no new question.
**Discovered by:** planning E34 on 2026-11-01.

The mapping pass. QUIZ-289 is the template.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered in
  `## Open gaps`, which is what the rounds draw from
- A question that keys a claim regraded below `moderate` is rewritten in
  place, never moved
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area agentic_coding` reads 0 changed and 0 removed

---

### QUIZ-442 · Grow the Agents & Tool Use bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-437, QUIZ-441

**Shipped:** 2026-11-08. **72 questions appended, 18 a tier, taking the bank
from 40 to 112.** The no-empty-cell guard ships in this diff and the floor is
ratcheted to 18. Server 329 passing and the domain linter reports 0 errors.
Domain 526 of 527 passing. The one failure is in `domain/tests/folklore.test.ts`,
which pins 14 `agentic_coding` folklore claims. It was red before this diff,
because commit `411016b` regenerated the folklore file with 20 rows and left
the test at 14.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Agent Loops & Tools | 4 | 5 | 5 | 5 | 19 |
| Verification & Benchmarks | 5 | 5 | 5 | 4 | 19 |
| Guardrails & Permissions | 5 | 5 | 5 | 4 | 19 |
| Context Files & Memory | 5 | 4 | 4 | 5 | 18 |
| Delegation & Oversight | 5 | 5 | 4 | 5 | 19 |
| Multi-Agent Coordination | 4 | 4 | 5 | 5 | 18 |

**Zero empty cells of 24, floor 18, tier spread 1.00x.** Every line is past
ten, so QUIZ-443 can run. Every one of the 65 uncovered keyable claims now
carries at least one question, and `claim-usage.mjs` reports zero at the
ceiling in every line. Seven questions key a claim a second time: `-39`, `-47`,
`-48`, `-68`, `-101`, `-21` and `-22`. **13 new questions record a folklore
distractor**, so 18 of the 20 folklore rows now serve a question. `-19` and
`-55` serve none. No new question keys `-26`, `-28`, `-30` or `-31`, the rows
that duplicate `llm_apis`. Questions keyed to `-59` and `-68` ask about the
direction, not the figure.

**The scripts ran the round.** A scratch builder checked each draft against the
friction budget, the length rule, the opening shape of `c`, the colon rule and
the stem's uniqueness before the append. The append refused nothing. QUIZ-296
fired again: each tier file's tenth question ended without a comma and was
fixed after the append. The four answers that QUIZ-436 flagged for length were
levelled in place, with no key and no stem touched: mid `#3` and `#5`, senior
`#3` and staff `#8`. Each now has distractors of the key's word count. Length,
friction and parallelism read 0 on all 112 questions, and no file holds an em
or en dash. Entry diff **72 added, 0 changed, 0 removed**.
**Discovered by:** planning E34 on 2026-11-01.

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it takes every line past ten answerable questions so that
the picker can open. QUIZ-290 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in
  this diff
- The floor is ratcheted to the new minimum
- Any answer that QUIZ-436 flagged for length is levelled in place, with no
  key touched
- Every question is appended, none inserted, and the citation entry diff
  reads 72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-443 · Offer the Agents & Tool Use topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-442

**Shipped:** 2026-11-08. `agentic-coding-quiz.definition.ts` gains
`topicsPickable: true` and `UNDER_CONVERSION` is empty again, its resting
state. `bank-grid.mjs` shows every category at 18 or more and no empty cell.
Server 329 and frontend 866 passing. No component work: the picker has been
one component since QUIZ-162.
**Discovered by:** planning E34 on 2026-11-01.

QUIZ-291 is the template.

**Acceptance Criteria:**
- `frontend/src/quizzes/agentic-coding/agentic-coding-quiz.definition.ts` gains
  `topicsPickable: true`
- `'agentic-coding'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-444 · Grow the Agents & Tool Use bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-442

**Shipped:** 2026-11-08. **72 appended, 18 a tier, 112 to 184.** Floor ratcheted
to 30, zero empty cells, tier spread 1.00x. Lines hold 30 to 31. Aimed at claims
still carrying one question, and each new question asks about a different facet
from the questions already keyed to its claim. The scratch builder checked the
friction budget, the length rule, dashes and stem uniqueness before the append.
It flagged two option sets of four words, which the bank already carries, and
they stayed. The append refused nothing. Parallelism then flagged four keys,
three negations and one gerund, and each was reworded in place with its meaning
kept. QUIZ-296 did not fire, because each tier file's last question already
ended with a comma. Every key was hand-read against its stem and its claim, and
all were right. The hand read rewrote one explanation that understated a cost
rise. Length, friction and parallelism 0 on all 184 questions, and no file holds
an em or en dash. Entry diff **72 added, 0 changed, 0 removed**. None at the
ceiling. 10 questions record a folklore distractor. `-19` and `-55` now serve
one each, so all 20 folklore rows serve a question, and `folklore.test.ts` now
expects no unused row. No new question keys `-26`, `-28`, `-30` or `-31`.
Domain 527 and server 329 passing, and the domain linter reports 0 errors.
**Discovered by:** planning E34 on 2026-11-01.

About 72 appended, to about 184. The criteria of QUIZ-442 apply, less the
guard, and the floor ratchets.

---

### QUIZ-445 · Grow the Agents & Tool Use bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-444

**Shipped:** 2026-11-08. **72 appended, 18 a tier, 184 to 256.** Floor ratcheted
to 42, zero empty cells, tier spread 1.00x. Lines hold 42 to 43, and every cell
holds 10 or 11. Aimed at the claims that carried the fewest questions, and each
new question asks about a different facet from the questions already keyed to
its claim. Agent Loops & Tools took 11 questions over 11 claims, one each, so
it keeps 41 free slots on its 16 keyable claims. The scratch builder checked
the friction budget, the length rule and dashes before the append. The append
refused one stem that the agile bank already uses, and it was reworded. The
parallelism gate then flagged two keys, one connector and one gerund opening,
and each was reworded in the round file with its meaning kept. QUIZ-296 did
not fire, because each tier file's last question already ended with a comma.
Every key was hand-read against its stem and its claim. The hand read reworded
one key that overstated a precision figure, one distractor that was close to
the key and one stem. Length, friction and parallelism 0 on all 256 questions,
and no file holds an em or en dash. Entry diff **72 added, 0 changed, 0
removed**. None at the ceiling. `-68` and `-80` now carry four questions each.
4 questions record a folklore distractor: `-04`, `-25`, `-38` and `-104`. No
new question keys `-26`, `-28`, `-30` or `-31`. Domain 527 and server 329
passing, and the domain linter reports 0 errors.
**Discovered by:** planning E34 on 2026-11-01.

About 72 appended, to about 256. The criteria of QUIZ-442 apply, less the
guard, and the floor ratchets.

---

### QUIZ-446 · Grow the Agents & Tool Use bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-445

**Shipped:** 2026-11-08. **72 appended, 18 a tier, 256 to 328.** Floor ratcheted
to 54, zero empty cells, tier spread 1.00x. Lines hold 54 to 55, and every cell
holds 13 or 14. Round 5 then lands every line on 66 or 67. Aimed at the claims
that carried the fewest questions, and each new question asks about a different
facet, scenario or tier angle from the questions already keyed to its claim.
The scratch builder checked the friction budget, the option widths, dashes and
stem uniqueness before the append. The append refused one stem that the
llm_evaluation bank already uses, and it was reworded. The parallelism gate then
flagged six keys, three negations, two gerunds and one pronoun, and each was
reworded in place with its meaning kept. QUIZ-296 did not fire, because each
tier file's last question already ended with a comma. Every key was hand-read
against its stem and its claim. The hand read reworded one key that implied
intent and one explanation that overstated a figure. Length, friction and
parallelism 0 on all 328 questions, and no file holds an em or en dash. Entry
diff **72 added, 0 changed, 0 removed**. `-12` is at the ceiling with five
questions. Free slots per line: Agent Loops & Tools 29, Context Files & Memory
30, Delegation & Oversight 25, Guardrails & Permissions 35, Multi-Agent
Coordination 26, Verification & Benchmarks 40. 6 questions record a folklore
distractor: `-25`, `-46`, `-55`, `-62`, `-75` and `-89`. No new question keys
`-26`, `-28`, `-30` or `-31`. Domain 527 and server 329 passing, and the domain
linter reports 0 errors.
**Discovered by:** planning E34 on 2026-11-01.

About 72 appended, to about 328. The criteria of QUIZ-442 apply, less the
guard, and the floor ratchets.

---

### QUIZ-447 · Grow the Agents & Tool Use bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-446

**Shipped:** 2026-11-08. **72 appended, 328 to exactly 400, 100 a tier.** Floor
ratcheted to 66, zero empty cells, tier spread 1.00x. Every cell gained three,
so Agent Loops & Tools and Multi-Agent Coordination hold 66, the other four
lines hold 67, and every cell holds 16 or 17. The round keyed 72 different
claims, each one of the claims that carried the fewest questions in its line.
Each new question asks about a different facet, scenario or tier angle from the
questions already keyed to its claim. The append refused no stem. The friction
gate then flagged two questions and the parallelism gate flagged three keys,
and each was reworded in place with its meaning kept. QUIZ-296 did not fire,
because each tier file's last question already ended with a comma. Every key
was hand-read against its stem and its claim. Length, friction and parallelism
0 on all 400 questions, and no file holds an em or en dash. Entry diff **72
added, 0 changed, 0 removed**. Nine claims are at the ceiling of five: `-12`,
`-21`, `-57`, `-64`, `-68`, `-79`, `-80`, `-82` and `-95`. Free slots per line:
Agent Loops & Tools 17, Context Files & Memory 18, Delegation & Oversight 13,
Guardrails & Permissions 23, Multi-Agent Coordination 14, Verification &
Benchmarks 28. 6 questions record a folklore distractor: `-04`, `-38`, `-75`,
`-81`, `-89` and `-104`. No new question keys `-26`, `-28`, `-30` or `-31`.
Domain 527 and server 329 passing, and the domain linter reports 0 errors.

**The full review read all 400 questions** against the keyed claim and its
boundary. Two read-only reviewers took two tiers each. It found one wrong key
from E24: staff `#3` keyed "Every 3 years" against a doubling of six to seven
months, and it now keys "Every 7 months". Seven more questions were rewritten
in place, with no index moved:

- mid `#2`, whose key "Half or more" missed the 43 percent end, now "Over two
  fifths"
- mid `#68`, whose stem read more into the claim, now asks which kind of rule
  hurt
- staff `#2`, whose key "Better and cheaper" overstated "matched or beat",
  now "Matched and cheaper"
- staff `#96`, whose key was an inference, now asks what share of turns
  changed state
- senior `#23`, whose stem said "more oversight" where the claim compares
  strategies
- junior `#11`, whose option b "Most times" was defensible, and mid `#3`,
  whose setup did not stand alone

Six explanations lost a figure or a cause that the claim does not state:
junior `#77` and `#92`, mid `#81`, senior `#10`, and staff `#13` and
`#23`. Three near-repeats on one claim inside a tier stay, because each asks
a different facet: junior `#10` and `#31`, mid `#17` and `#52`, and staff
`#59` and `#71`. The reviewers also flagged explanations of the original
forty that state more than the claim text. Those stay, because the reviewers
read the claim text and not the sources. Entry diff against round 5 reads
**3 added, 0 changed, 3 removed**, the three reworded stems. Length, friction
and parallelism read 0 on all 400 questions. Domain 527 and server 329
passing, and the domain linter reports 0 errors.
**Discovered by:** planning E34 on 2026-11-01.

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E34 row
in the epics table record the completion date. The E34 header gains a
completion paragraph with the final questions a claim and the line nearest
its ceiling, which is where the next pass on this bank starts.

---

### QUIZ-552 · Research the next Agents & Tool Use pass before the bank grows past 400
**Type:** Research | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-08 as pass 8. Eight queries, 20 sources (`[153]` to
`[172]`), 19 rows (`-128` to `-146`): 15 moderate, 3 folklore and 1 contested.
Delegation & Oversight went from 16 to 22 keyable claims (`-128` to `-132`,
`-134`), and Multi-Agent Coordination from 16 to 22 (`-136` to `-141`). Agent
Loops & Tools went from 16 to 18 (`-144`, `-145`), and Guardrails & Permissions
from 18 to 19 (`-133`). The folklore rows are `-135`, `-142` and `-146`. **`-40`
stays folklore.** `-113`, `-124` and `[158]` found that a prompt reduced the
behavior, but no study found a prompt that stopped it, and enforced controls
reached zero. **The `-71` tension is graded as `-143`, contested.** Three
studies found abstraction better, `[132]` found raw traces better than
self-distilled skills, and `-71` stays moderate. Of the four gaps, only the
permission-prompt gap moved: `-133` measures approval of overreach by
non-developers. `-67` stays unsupported, the sandbox survey stays ungraded, and
production-scale dollar cost stays open. No other ledger was edited. The skips
went to `## Open gaps`: prohibition decay to `prompting`, reviewer habituation
to `ai_code_review`, agent productivity to `ai_workflow`, and inter-agent
leakage and adversarial tool access to `ai_security`. Keyable claims 117.
`folklore.test.ts` now expects 23 agentic_coding folklore claims, with the
three new rows unkeyed. Rate 1.9 keyable claims a query.
**Discovered by:** closing E34 on 2026-11-08, when `claim-usage.mjs` reported nine claims at the ceiling of five.

Delegation & Oversight holds seven claims at the ceiling and 13 free slots.
Multi-Agent Coordination holds two at the ceiling and 14 free slots. **The
cost:** a later round in either line must key a full claim or repeat a stem,
and neither is allowed. The bank is at its target of 400, so this pass is
needed only when the bank grows past 400 or a question needs a new key in
either line. It is a deepening pass at L4, as `evidence-based-practice-questions`
defines it.

The ledger's `## Open gaps` names what no query reached yet:

- Whether developers read an agent's permission prompt before they approve it.
  `agentic_coding-60` is self-report only
- How often a human must check in on a long run. `-67` is unsupported,
  because no study varied the interval
- How many agent users run a sandbox
- The dollar cost of agent loops at production scale. `-58` covers latency only

Two grades also wait for this pass. `-113` and `-124` found that a prompt
helped, which bears on the folklore row `-40`. One source disagrees with
`-71` on distilled skills against raw traces, and no row grades it.

**Acceptance Criteria:**
- Delegation & Oversight and Multi-Agent Coordination each gain keyable claims,
  and no query in `### Queries already run` is repeated
- `-40` stays `folklore` or becomes `contested`, with the reason logged
- The tension with `-71` is graded or recorded in `## Open gaps` with its reason
- A claim that another ledger owns under ADR 0003 goes to that ledger
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes at L4

---

## E35 — AI Security Bank Depth

Filed on 2026-11-01, when the user asked to build out the AI-Assisted
Developer banks. This epic takes `domain/src/ai_security_questions/` from 40 questions to 400 on
the arc that E16 to E23 ran. E23 is the template, ticket for ticket.
The rules in E26 apply here unchanged.

Measured on 2026-11-01, before any change:

| | AI Security today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger maturity | **L2** |
| Claims | **51**: 11 `strong`, 28 `moderate`, 11 `folklore` |
| Keyable claims | **39** |

**E35 is complete, 2026-11-11.** The bank holds 400 questions, 100 a tier,
across six categories of 66 or 67 each. The ledger holds 161 rows at L4, with
133 keyable, 25 folklore and 3 contested. It started at L2 with 39 keyable and
11 folklore. Three research passes ran 30 queries, and a fourth mapped the bank.
Every one of the 400 questions keys a `strong` or `moderate` claim, at
**3.01 questions a claim** over 133 keyed claims. 92 of the 360 new questions
record a folklore distractor. All four sharpening gates read 0 on all 400
questions. Five review passes read every key against its claim, and they fixed 28 questions
in place, three of them wrong keys. No claim sits at the ceiling of five.
**Injection Defenses is nearest its ceiling**, with 66 questions on 19
claims and 29 free slots. It is where the next pass on this bank starts, and
it needs research first. The ledger's `## Open gaps` holds the `-15` regrade
and the missing unit of the `-159` Ruby figure.

**QUIZ-448 drew the category lines** on 2026-11-11, and the sections below
record them.

The tier order is junior, mid, senior, staff, which is the order
`AISecurityQuestioner` passes to `TieredQuestioner` as easy, medium, hard and
extreme. The ledger sits at L2 and its claims spread over every candidate
line, so the order is E23's: **retag first, then research.**

### The boundary with the other banks

ADR 0003 applies. Every neighbouring `*-categories.ts` was read, and the header
of every other AI ledger, before the lines below were drawn. E33, E36 and E37
ran in parallel worktrees, so their category files were not on this branch.
Their ledgers were read instead.

| Subject | Goes to | On the count |
|---|---|---|
| The vulnerability rate of generated code, and trust in an insecure suggestion | **security** | `security-40`, `-48`, `-68`, `-75`, `-135`. This ledger's header already draws the line on the measured outcome |
| Memorization and the extraction of training data | **ai_governance** | `ai_governance-01`, `-09`, `-12`, `-14` grade it as privacy. This bank takes no membership inference or extraction claim |
| Unsafe actions on a benign task, and the cost of confinement | **agentic_coding** | that ledger's header gives every attack outcome to this bank and keeps the rest |
| Retrieval quality and hallucination under retrieval | **context_retrieval** | that ledger's header gives poisoned knowledge bases and injection through retrieved documents to this bank |
| One tool call and its failure semantics | **llm_apis** | that ledger's header gives every attack to this bank, including inputs crafted to inflate reasoning tokens |
| The security score of a vibe-coded app | **security** | `vibe_coding`'s header. This bank keeps only attacks on the model or the agent |

**One seam is drawn by hand.** A hallucinated package name is an attack on the
dependency that a model picks, not on code that a developer wrote, so it stays
here as the ledger's header records. The vulnerability of the code around it
goes to `security`.

### The vocabulary

Six lines, cut by where an attacker's input enters a system that runs a model:
the prompt, the tools an agent calls, the data a model reads, remembers or
trains on, the model file, and the packages a model recommends. The sixth line
is the defense in front of the first two. Each line passes the three tests in
`CONTEXT.md`. The counts are a hand read of the ledger's keyable rows.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Prompt Injection & Leakage | can hidden text in a web page steer a summarizer? | the most capable model was among the most vulnerable | **7**, -01, -02, -06, -07, -23 to -25 |
| Injection Defenses | does "ignore commands in the data" stop an injection? | defenses that reported near zero fell above 90 percent to adaptive attacks | **6**, -04, -05, -08 to -11 |
| Agent & Tool Attacks | is an MCP server on a popular aggregator audited? | the worst CI/CD agent flaws came from credential handling, not the model | **8**, -03, -14, -16 to -21 |
| Data & Memory Poisoning | can one poisoned email in a knowledge base steer an answer? | the poison a backdoor needs does not grow with the model | **6**, -12, -13, -15, -22, -33, -34 |
| Model Supply Chain | what can a model file do when you load it? | a backdoor that shows only once the model is quantized | **6**, -32, -35 to -39 |
| Hallucinated Packages | how often does an assistant name a package that does not exist? | registered hallucinated names drew real installs | **6**, -26 to -31 |

**Training Data Extraction & Membership Inference and Vulnerable Generated
Code were rejected** under ADR 0003, as the table above says.

**MCP was rejected.** It names a protocol, the second test.

**Coding Agents was rejected.** It names a product class, the second test.

**RAG Poisoning and Agent Memory were rejected as lines.** Each one is a facet
of Data & Memory Poisoning.

**Jailbreaks and Multimodal Injection were rejected as lines.** Each one is a
facet of Prompt Injection & Leakage. Neither holds a claim yet.

**Bigger Models Are Not Safer was rejected.** It states a finding, the third
test.

**Slopsquatting was renamed** Hallucinated Packages, because the attack is one
facet of the line.

### The claim budget

400 over six categories is 67 each. **The gate is 16** keyable claims a line
(`--target 80`), 96 in all. The gate is **57 keyable claims away from 39**.
Five lines sit at 6 or 7, so every line except Agent & Tool Attacks can sink
the epic. Folklore buys no budget.

### The rounds

Five rounds of 72, 18 a tier, over 24 cells, as E23 ran them. The two lines at
8 take a little less of round 1, and the eight empty cells take more.

**The tickets below are in dependency order.**

---

### QUIZ-448 · Group the AI Security bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-11. `ai-security-categories.ts` declares the six lines
and the nine rejected, merged or renamed ones, the questioner exposes them,
and all forty questions carry the category first and a descriptive tag
second. Where the old first tag was a near copy of the new category, such as
Package Hallucination under Hallucinated Packages, the old second tag was kept
instead. `'ai-security'` is in `UNDER_CONVERSION`. Domain 636 and server 331
passing. The citation dry run reports 40 questions cited, unchanged. The
worktree held no `node_modules`, so `npm ci` ran first in `domain`, `server`
and `frontend`.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Prompt Injection & Leakage | 2 | 3 | **0** | 3 | 8 |
| Injection Defenses | 1 | **0** | 5 | **0** | 6 |
| Agent & Tool Attacks | 3 | 4 | 1 | **0** | 8 |
| Data & Memory Poisoning | **0** | 3 | **0** | 3 | 6 |
| Model Supply Chain | 1 | **0** | 2 | 3 | 6 |
| Hallucinated Packages | 3 | **0** | 2 | 1 | 6 |

**Eight empty cells of 24, a per-category floor of 6, tier spread 1.00x.**

**`claim-usage.mjs`** counts referenced claims: Prompt Injection & Leakage 7,
Injection Defenses 6, Agent & Tool Attacks 8, Data & Memory Poisoning 6, Model
Supply Chain 6, Hallucinated Packages 6. Every keyable row carries a question,
so the hand count matches: 39, short of the gate by 57.

**`answer-length-stats.mjs`:** junior 3 (`#6`, `#7`, `#8`), mid 1 (`#5`),
senior 0, staff 0. Each is a key one word longer or shorter than its
distractors, levelled in round 1.
**Discovered by:** planning E35 on 2026-11-01.

Draw the category lines for `domain/src/ai_security_questions/`, declare them, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-282 is the template.

**Acceptance Criteria:**
- Every neighbouring `*-categories.ts` and every other AI ledger is read
  first, and the E35 header records the boundary table and the vocabulary
  table, with an entry rung, a top rung and a keyable count for each line
- Each rejected line is recorded with the `CONTEXT.md` test that it failed
- `domain/src/ai_security_questions/ai-security-categories.ts` declares the categories `as const`, a
  derived type, and the rejected lines
- The questioner exposes `readonly categories`
- Every question carries exactly two tags, the category first
- `'ai-security'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The `Shipped:` note carries the grid that `bank-grid.mjs` measures, the
  claim budget per line, and the `answer-length-stats.mjs` flags per tier file
- `generate-citations.mjs --area ai_security --dry-run` reports 40 references,
  unchanged from before the retag
- `server/src/domain/dist` is rebuilt, and domain and server tests pass

---

### QUIZ-449 · Hold the AI Security tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-448

**Shipped:** 2026-11-11. `domain/tests/ai-security-bank.test.ts`, six
tests: two tags, a known category, the category first only, no empty
category, a floor of 6 and the tiers within a tenth. No-empty-cell is left for
QUIZ-455. Domain 642 passing.
**Discovered by:** planning E35 on 2026-11-01.

`domain/tests/ai-security-bank.test.ts`, modelled on
`domain/tests/security-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum that QUIZ-448 measured
- The tiers within a tenth, with the tolerance a named constant
- No no-empty-cell guard, which ships with round 1
- Domain tests pass

---

### QUIZ-450 · Take the AI Security ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-11 as pass 3. Maturity reads L3. Every keyable row
already carried a Boundary from passes 1 and 2, so L3 needed no rewrite of an
old row. Three of nine queries aimed at boundaries. A second 2026 measurement
of frontier indirect injection on static attacks, `-87`, agrees with `-06`
that the rates are low and not zero, and its boundary now says so. `-07` found
no second source. **`-51` stays contested**, with the reason logged: no
independent adaptive attack on the same detector came back, and independent
attacks broke a different LLM-based detector (`-73`). The pass graded
**29 keyable claims and 4 folklore rows** (`-52` to `-84`) for Prompt
Injection & Leakage and Injection Defenses. No other ledger was edited.
Measured rate: 3.2 keyable claims a query.
**Discovered by:** planning E35 on 2026-11-01.

L3 needs a Boundary on every keyable row. QUIZ-285 is the template.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/ai_security.md` carries a Boundary
- Every `contested` row is settled, or keeps its grade with the reason
  logged
- Every keyable claim that the boundary queries return is graded and added.
  The exit is the boundaries, never a claim count
- The research log records the pass and its verbatim queries
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes at L3

---

### QUIZ-451 · Harvest the folklore the AI Security distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-11 inside passes 3 to 5. Six belief queries ran, two a
pass, each aimed at the disconnect for the lines that pass took. **14 folklore
rows** were graded: `-81` to `-84`, `-120` to `-124`, `-141` to `-143`, `-160`
and `-161`. One query returned a study of what developers believe, a 28-person
interview study of agent developers that grounds `-120`. The other 13 rows are
beliefs inferred from the measurement that contradicts them, as `-40` to `-50`
were, and the ledger's `## Open gaps` says so. No row was manufactured to fill
a line. Folklore goes from 11 to 25. **Folklore per line:** Prompt Injection &
Leakage 4, Injection Defenses 4, Agent & Tool Attacks 4, Data & Memory
Poisoning 4, Model Supply Chain 5, Hallucinated Packages 4.
`validate-ledger.mjs` passes.
**Discovered by:** planning E35 on 2026-11-01.

11 folklore rows serve forty questions today, and 400 questions need
more wrong answers that practitioners actually believe. QUIZ-286 is the template.

**Acceptance Criteria:**
- A practitioner-belief pass, graded as the literature returns it and never
  manufactured to fill a quota
- Each new folklore row names the line that it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-452 · Evidence for the thinnest AI Security categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-448, QUIZ-450

**Shipped:** 2026-11-11 as passes 3 to 5. After the retag, five of the six
lines sat at 6 or 7 keyable claims, so every line was a thinnest line and the
three passes ran in parallel, one a pair of lines. 30 queries, 126 new sources
(`[58]` to `[183]`), **94 keyable claims**, 14 folklore rows and 2 contested
rows (`-112`, `-128`). Two rows were dropped before they were numbered: a
duplicate of `-87`, and a quantization row whose three sources measure only
vision CNNs. Each pass left the other ledgers' subjects alone: the attack
papers that measured vulnerable generated code went to `security`, the
memorization and extraction papers to `ai_governance`, and the retrieval
quality papers to `context_retrieval`. No other ledger was edited. **Rate 3.1
keyable claims a query**, so QUIZ-453 needs no re-slice.
**Discovered by:** planning E35 on 2026-11-01.

Aimed by `claim-budget.mjs` after the retag. QUIZ-287 is the template.

**Acceptance Criteria:**
- The lines furthest from the gate gain keyable claims
- The ticket reports the measured claims a query, and re-slices the next
  ticket if the rate is too low to reach the gate in one more
- A claim that another ledger owns under ADR 0003 goes to that ledger
- `validate-ledger.mjs` passes

---

### QUIZ-453 · Take the remaining AI Security categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-452

**Shipped:** 2026-11-11 with no query of its own. Passes 3 to 5 took every
line past the gate. **Keyable claims 133, every line at 16 or more by hand
count:** Prompt Injection & Leakage 23, Injection Defenses 19, Agent & Tool
Attacks 23, Data & Memory Poisoning 25, Model Supply Chain 21, Hallucinated
Packages 22. `claim-budget.mjs` still reports the referenced claims only, as
QUIZ-288 recorded for E23. Folklore 25, contested 3. `validate-ledger.mjs`
passes at L3.
**Discovered by:** planning E35 on 2026-11-01.

QUIZ-288 is the template.

**Acceptance Criteria:**
- `claim-budget.mjs` reports every line at the gate
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-454 · Map the AI Security ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-451, QUIZ-453

**Shipped:** 2026-11-11 as pass 6. Maturity reads L4. All forty questions
already keyed a `strong` or `moderate` claim and none rested on folklore or a
contested row, so nothing was rewritten and no index moved. **94 keyable
claims are uncovered** and listed by line in `## Open gaps`, which is what the
rounds draw from: Prompt Injection & Leakage 16, Injection Defenses 13, Agent &
Tool Attacks 15, Data & Memory Poisoning 19, Model Supply Chain 15,
Hallucinated Packages 16. The validator names each uncovered claim as a
warning and passes. `validate-citation-wiring.mjs` passes, and the dry run
cites 40 of 40. The entry diff reads **0 added, 1 changed, 0 removed**. The
changed entry is staff `#4`, which keys `-06`: QUIZ-450 added a sentence to
the boundary of `-06`, and the generated citation carries the boundary. Its
index did not move.
**Discovered by:** planning E35 on 2026-11-01.

The mapping pass. QUIZ-289 is the template.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered in
  `## Open gaps`, which is what the rounds draw from
- A question that keys a claim regraded below `moderate` is rewritten in
  place, never moved
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area ai_security` reads 0 changed and 0 removed

---

### QUIZ-455 · Grow the AI Security bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-449, QUIZ-454

**Shipped:** 2026-11-11. **72 questions appended, 18 a tier, taking the bank
from 40 to 112.** The no-empty-cell guard ships in this diff and the floor is
ratcheted to 17. Domain 643 and server 331 passing, and the domain linter
reports 0 errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Prompt Injection & Leakage | 5 | 5 | 5 | 4 | 19 |
| Injection Defenses | 4 | 5 | 5 | 5 | 19 |
| Agent & Tool Attacks | 5 | 5 | 5 | 5 | 20 |
| Data & Memory Poisoning | 5 | 5 | 5 | 5 | 20 |
| Model Supply Chain | 4 | 4 | 4 | 5 | 17 |
| Hallucinated Packages | 5 | 4 | 4 | 4 | 17 |

**Zero empty cells of 24, floor 17, tier spread 1.00x.** Every line is past
ten, so QUIZ-456 can run. The round keyed 72 different claims, each one an
uncovered keyable claim from passes 3 to 5, so 22 keyable claims stay
uncovered for round 2. `claim-usage.mjs` reports zero at the ceiling in every
line. **21 new questions record a folklore distractor**, across 15 folklore
rows. No question keys a contested row.

**Four agents drafted the round, one a tier**, from one brief and an assigned
claim list. Each ran the append, friction, short-form, length and parallelism
gates on a private copy of the bank and fixed its own flags, and each re-read
every `c` against its claim. The junior keys were then read again against
their claims in this session. The append refused nothing. QUIZ-296 did not
fire: each tier file's last question already ended with a comma. The four
answers that QUIZ-448 flagged for length were levelled in place, with no key
and no stem touched: junior `#6`, `#7` and `#8`, and mid `#5`. The
parallelism gate also flagged the old key of senior `#3`, "The model" beside
three bare nouns, and it now reads "Model choice" with its meaning kept.
Length, friction, short form and parallelism read 0 on all 112 questions, and
no file holds an em or en dash. Entry diff **72 added, 0 changed, 0 removed**.
**Discovered by:** planning E35 on 2026-11-01.

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it takes every line past ten answerable questions so that
the picker can open. QUIZ-290 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in
  this diff
- The floor is ratcheted to the new minimum
- Any answer that QUIZ-448 flagged for length is levelled in place, with no
  key touched
- Every question is appended, none inserted, and the citation entry diff
  reads 72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-456 · Offer the AI Security topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-455

**Shipped:** 2026-11-11. `ai-security-quiz.definition.ts` gains
`topicsPickable: true` and `UNDER_CONVERSION` is empty again, its resting
state. `bank-grid.mjs` shows every category at 17 or more and no empty cell.
Server 331 and frontend 959 passing. No component work: the picker has been
one component since QUIZ-162.
**Discovered by:** planning E35 on 2026-11-01.

QUIZ-291 is the template.

**Acceptance Criteria:**
- `frontend/src/quizzes/ai-security/ai-security-quiz.definition.ts` gains
  `topicsPickable: true`
- `'ai-security'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-457 · Grow the AI Security bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-455

**Shipped:** 2026-11-11. **72 appended, 18 a tier, 112 to 184.** Floor ratcheted
to 29, zero empty cells, tier spread 1.00x. Lines hold 29 to 32. The round
first keyed the 22 keyable claims that round 1 left uncovered, then the claims
that carried one question, so every one of the 133 keyable claims now carries
at least one. A planner script picked the claims per cell and handed each
tier agent the stems already keyed to each claim, and each new question asks
a different facet from them. Each agent ran the gates on a private copy and
re-read every `c` against its claim. The append refused nothing. QUIZ-296 did
not fire. Length, friction, short form and parallelism read 0 on all 184
questions, no file holds an em or en dash, and no new text holds a semicolon.
Entry diff **72 added, 0 changed, 0 removed**. None at the ceiling. **21
questions record a folklore distractor.** Domain 643 and server 331 passing,
and the domain linter reports 0 errors.
**Discovered by:** planning E35 on 2026-11-01.

About 72 appended, to about 184. The criteria of QUIZ-455 apply, less the
guard, and the floor ratchets.

---

### QUIZ-458 · Grow the AI Security bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-457

**Shipped:** 2026-11-11. **72 appended, 18 a tier, 184 to 256.** Floor ratcheted
to 41, zero empty cells, tier spread 1.00x. Lines hold 41 to 44, and every cell
holds 10 or 11. The planner aimed the round at the claims that carried the
fewest questions, and each tier agent got the stems already keyed to each
claim, so each new question asks a different facet. Each agent ran the gates on
a private copy and re-read every `c` against its claim. The append refused
nothing. QUIZ-296 did not fire. Length, friction, short form and parallelism
read 0 on all 256 questions, no file holds an em or en dash, and no new text
holds a semicolon. Entry diff **72 added, 0 changed, 0 removed**. None at the
ceiling. **12 questions record a folklore distractor.** Domain 643 and server
331 passing, and the domain linter reports 0 errors.
**Discovered by:** planning E35 on 2026-11-01.

About 72 appended, to about 256. The criteria of QUIZ-455 apply, less the
guard, and the floor ratchets.

---

### QUIZ-459 · Grow the AI Security bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-458

**Shipped:** 2026-11-11. **72 appended, 18 a tier, 256 to 328.** Floor ratcheted
to 53, zero empty cells, tier spread 1.00x. Lines hold 53 to 56, and every cell
holds 13 or 14. The planner aimed the round the same way as QUIZ-458. The
short-form gate flagged two junior options on shape, and both got a recognized
opener before the commit. The append refused nothing. Length, friction, short
form and parallelism read 0 on all 328 questions, no file holds an em or en
dash, and no new text holds a semicolon. Entry diff **72 added, 0 changed, 0
removed**. None at the ceiling. **16 questions record a folklore distractor.**
Domain 643 and server 331 passing, and the domain linter reports 0 errors.
**Discovered by:** planning E35 on 2026-11-01.

About 72 appended, to about 328. The criteria of QUIZ-455 apply, less the
guard, and the floor ratchets.

---

### QUIZ-460 · Grow the AI Security bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-459

**Shipped:** 2026-11-11. **72 appended, 18 a tier, 328 to 400.** Floor ratcheted
to 66, zero empty cells, tier spread 1.00x. Lines hold 66 or 67, and every cell
holds 16 or 17. The append refused nothing. Length, friction, short form and
parallelism read 0 on all 400 questions, no file holds an em or en dash, and no
new text holds a semicolon. Entry diff **72 added, 0 changed, 0 removed**. None
at the ceiling. **22 questions record a folklore distractor.** The key review of
#83 to #100 fixed 9 questions in place, one of them a wrong key (senior #83),
in a separate commit. Domain 643 and server 331 passing, and the domain linter
reports 0 errors.
**Discovered by:** planning E35 on 2026-11-01.

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E35 row
in the epics table record the completion date. The E35 header gains a
completion paragraph with the final questions a claim and the line nearest
its ceiling, which is where the next pass on this bank starts.

---

## E36 — Vibe Coding Bank Depth

Filed on 2026-11-01, when the user asked to build out the AI-Assisted
Developer banks. This epic takes `domain/src/vibe_coding_questions/` from 40 questions to 400 on
the arc that E16 to E23 ran. E23 is the template, ticket for ticket.
The rules in E26 apply here unchanged.

Measured on 2026-11-01, before any change:

| | Vibe Coding today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger maturity | **L2** |
| Claims | **37**: 1 `strong`, 28 `moderate`, 7 `folklore` |
| Keyable claims | **29** |

**E36 is complete, 2026-11-12.** The bank holds 400 questions, 100 a tier,
across five categories of 80 each, 20 a cell. The ledger holds 103 rows at L4,
with 84 keyable (1 `strong`, 83 `moderate`), 11 folklore, 1 contested and 7
retired. It started at 29 keyable and 7 folklore. Five research passes ran 86
queries, for 8 passes and 96 queries in all, over 143 sources. The rate fell
from 1.9 keyable claims a query to 0.28. Every one of the 400 questions keys a
`strong` or `moderate` claim, at **4.76 questions a claim** over 84 keyed
claims: 64 claims key five and 20 key four. 40 folklore distractor references
cover all 11 live folklore rows. Seven rows were retired under ADR 0003 as
duplicates of `llm_fundamentals`, `ai_code_review` and `agentic_coding` rows.
The epic filed QUIZ-650 to QUIZ-653. QUIZ-651 to QUIZ-653 are done, and
QUIZ-650 stays open. Four reviewers read every key against its claim. The
review found two wrong keys, QUIZ-652 and QUIZ-653, both filed by the rounds
that found them, and fixed 40 questions in place. **Checking Unread Code,
Iteration & Repair and Prototype to Production are at their ceiling**, with
every claim at five and no free slot. Builders & Skills has 5 free slots and
Whole-App Generation 15. The next pass on this bank starts on those three
lines, and it needs new sources: the last pass returned 0.28 keyable claims a
query.

The tier order is junior, mid, senior, staff, which is the order
`VibeCodingQuestioner` passes to `TieredQuestioner` as easy, medium, hard and
extreme. The ledger sits at L2 and its claims spread over every candidate
line, so the order is E23's: **retag first, then research.**

### The boundary with the other banks

ADR 0003 applies. Every neighbouring `*-categories.ts` was read on 2026-11-11,
and the header of every other AI ledger, before the lines below were drawn.
`agent_specs` and `ai_security` declare no categories yet, and E37 and E35
draw them in parallel, so their ledger headers were read instead.

| Subject | Goes to | On the count |
|---|---|---|
| The vulnerability rate of generated code | **security** | `security-48`, `-68`, `-75`, `-135`. A vibe coding benchmark's security score is not graded here |
| Attacks on a system that runs a model | **ai_security** | that ledger's own header |
| What a review of generated code catches, and agent pull request outcomes | **ai_code_review** | Verification & Tests, Pull Request Outcomes. This bank keeps the check made by a builder who does not read the code |
| Productivity, time saved, learning and comprehension of one's own AI-assisted code | **ai_workflow** | that ledger's own header, and this ledger's header |
| Defect density, complexity and smells of AI-written code | **code_quality** | `code_quality-29`, `-84`, `-104` |
| Repository quality costs of agent code | **prompting**, until QUIZ-590 | `prompting-26`, `-27` |
| Agent loops, guardrails, verifier gaming and benchmark validity | **agentic_coding** | Agent Loops & Tools, Verification & Benchmarks. This bank keeps whether a whole application built from a request works |
| The drift of one conversation over many turns | **prompting** | Multi-Turn & Long Runs. This bank keeps the build loop of generation, check and repair |
| The document written before an agent run | **agent_specs** | that ledger's own header |

### The vocabulary

Five lines, cut by what a person asks when they build software from prompts
and do not read the code: who succeeds at it, whether a model can build the
whole app, how they can tell that it works, how the loop of prompting and
repair goes, and whether the result can go to production. Each line passes
the three tests in `CONTEXT.md`. The keyable counts are a hand read of the
`strong` and `moderate` rows, and `claim-budget.mjs` agrees.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Builders & Skills | which skill predicts vibe coding performance? | does CS achievement still predict once cognitive skills are controlled? | **5**, -01 to -04, -29 |
| Whole-App Generation | does a frontier model build a whole app right first time? | why do agent-built backends fail as structural rules accumulate? | **7**, -13 to -18, -37 |
| Checking Unread Code | how do most vibe coders check that the app works? | how far do evaluators agree on whether a generated app works? | **5**, -06, -19, -21, -22, -36 |
| Iteration & Repair | is vibe coding one prompt that produces the app? | when do builders move from prompting to editing by hand? | **6**, -07, -23 to -25, -27, -33 |
| Prototype to Production | where is the evidence for vibe coding strongest? | what engineering quality do app builder platforms reach? | **6**, -08 to -10, -12, -31, -35 |

**Five and not six.** The ledger holds 29 keyable claims, and no sixth
candidate had a keyable claim of its own.

**Verification was renamed** Checking Unread Code, **App Generation was
renamed** Whole-App Generation, and **When to Read Code was renamed**
Iteration & Repair. The first two as bare names fail ADR 0003 against
`ai_code_review` and `agentic_coding`. The third asked one question of a
line that holds the whole loop.

**Security of Vibe-Coded Apps, Code Quality of Generated Apps, Productivity,
Multi-Turn Conversations and Agent Loops were rejected** under ADR 0003, as
the table above says.

**App Builder Platforms was rejected.** It names a product class, the second
test. Their measured output sits under Prototype to Production.

**Learning to Code by Vibe Coding was rejected.** A learning outcome belongs
to `ai_workflow`, and no keyable claim here measures one.

**Prompting Alone Never Works was rejected.** It states a finding, the third
test.

### The claim budget

400 over five categories is 80 each. **The gate is 16** keyable claims a line
(`--target 80`), 80 in all. The gate is **51 keyable claims away from 29**.
Builders & Skills and Checking Unread Code, at 5 each, are the lines that can
sink the epic. Folklore buys no budget.

### The rounds

Five rounds of 72, 18 a tier, over 20 cells, as E23 ran them. Whole-App
Generation already holds 11 questions, so it takes less of each round, and
the two empty cells, Whole-App Generation at junior and Iteration & Repair at
staff, are round 1's first job.

**The tickets below are in dependency order.**

---

### QUIZ-461 · Group the Vibe Coding bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-11. `vibe-coding-categories.ts` declares the five lines
and the ten renamed or rejected ones, the questioner exposes them, and all
forty questions carry the category first. The second tag is the old second
tag, except `junior.ts#1` and `senior.ts#10`, where `Skills` repeated a word
of the category and became `Programming Knowledge`. `'vibe-coding'` is in
`UNDER_CONVERSION`. Domain 636 and server 331 passing. The citation dry run
reports 40 questions cited, unchanged, and the entry diff reads 0 added,
0 changed, 0 removed.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Builders & Skills | 2 | 2 | 2 | 1 | 7 |
| Whole-App Generation | **0** | 3 | 3 | 5 | 11 |
| Checking Unread Code | 3 | 1 | 1 | 2 | 7 |
| Iteration & Repair | 2 | 3 | 2 | **0** | 7 |
| Prototype to Production | 3 | 1 | 2 | 2 | 8 |

**Two empty cells of 20, a per-category floor of 7, tier spread 1.00x.**

**`claim-budget.mjs --target 80`:** Builders & Skills 5, Whole-App
Generation 7, Checking Unread Code 5, Iteration & Repair 6, Prototype to
Production 6. Each line needs 16, so the ledger is short by 51. The hand
count of keyable rows agrees.

**`answer-length-stats.mjs`:** 0 of 10 flagged in each tier file.

**Discovered by:** planning E36 on 2026-11-01.

Draw the category lines for `domain/src/vibe_coding_questions/`, declare them, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-282 is the template.

**Acceptance Criteria:**
- Every neighbouring `*-categories.ts` and every other AI ledger is read
  first, and the E36 header records the boundary table and the vocabulary
  table, with an entry rung, a top rung and a keyable count for each line
- Each rejected line is recorded with the `CONTEXT.md` test that it failed
- `domain/src/vibe_coding_questions/vibe-coding-categories.ts` declares the categories `as const`, a
  derived type, and the rejected lines
- The questioner exposes `readonly categories`
- Every question carries exactly two tags, the category first
- `'vibe-coding'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The `Shipped:` note carries the grid that `bank-grid.mjs` measures, the
  claim budget per line, and the `answer-length-stats.mjs` flags per tier file
- `generate-citations.mjs --area vibe_coding --dry-run` reports 40 references,
  unchanged from before the retag
- `server/src/domain/dist` is rebuilt, and domain and server tests pass

---

### QUIZ-462 · Hold the Vibe Coding tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-461

**Shipped:** 2026-11-11. `domain/tests/vibe-coding-bank.test.ts`, six
tests: two tags, a known category, the category first only, no empty
category, a floor of 7 and the tiers within a tenth, with `TOLERANCE = 1.1`.
The floor is the size of the three smallest lines after QUIZ-461.
No-empty-cell is left for round 1, QUIZ-468, because Whole-App Generation
holds no junior question and Iteration & Repair no staff question. The
`writing-tests` validator reports no failure. Domain 642 passing. One full
run of three failed `game.test.ts` on the citations of a researched bank and
passed on the rerun, the flake QUIZ-592 records.
**Discovered by:** planning E36 on 2026-11-01.

`domain/tests/vibe-coding-bank.test.ts`, modelled on
`domain/tests/security-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum that QUIZ-461 measured
- The tiers within a tenth, with the tolerance a named constant
- No no-empty-cell guard, which ships with round 1
- Domain tests pass

---

### QUIZ-463 · Take the Vibe Coding ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-11 as pass 3. `docs/research/practice/vibe_coding.md`
is at L3. Every `strong` and `moderate` row already carried a Boundary with
its model generation or year, so the pass aimed its eight queries at `-32`,
at the thin rows and at the five E36 lines. **15 new keyable claims** (`-38`
to `-52`, all `moderate`), 18 new sources, a measured rate of **1.9 keyable
claims a query**. `-32` stays contested: no study followed non-programmer
owners for months, and `-50` supports the structure moderator, an explanation
gate cutting maintenance failure from 77 to 39 percent. `-49` bounds `-07` to
chat-era tools. `-25` and `-35` found no replication and stay single-study.
The acceptance-testing query returned no claim. Grades: 1 strong, 43
moderate, 1 contested, 7 folklore. Left to other ledgers, none edited: agent
pull request outcomes to `ai_code_review`, exploit and vulnerability counts to
`security`, code survival to `code_quality`, speed-ups to `ai_workflow`,
multi-turn agent benchmarks to `prompting` and `agentic_coding`.
**Keyable claims per line, by hand count:** Builders & Skills 8, Whole-App
Generation 11, Checking Unread Code 7, Iteration & Repair 9, Prototype to
Production 9. 44 against a floor of 80. Citations unchanged:
`citation-entry-diff.mjs --area vibe_coding` 0 added, 0 changed, 0 removed.
Domain 642 passing.
**Discovered by:** planning E36 on 2026-11-01.

L3 needs a Boundary on every keyable row. QUIZ-285 is the template.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/vibe_coding.md` carries a Boundary
- Every `contested` row is settled, or keeps its grade with the reason
  logged
- Every keyable claim that the boundary queries return is graded and added.
  The exit is the boundaries, never a claim count
- The research log records the pass and its verbatim queries
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes at L3

---

### QUIZ-464 · Harvest the folklore the Vibe Coding distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-11 as pass 4 of `docs/research/practice/vibe_coding.md`.
Eight queries aimed at the disconnect between belief and evidence, including
the overconfidence query that pass 2 lost to a rate limit. 15 new sources,
**five folklore rows** (`-54`, `-56`, `-59`, `-64`, `-66`), each beside the
finding that corrects it, and **10 keyable findings** (`-53`, `-55`, `-57`,
`-58`, `-60` to `-63`, `-65`, `-67`, all `moderate`). The beliefs: that knowing
the AI errs is enough to catch its errors, that asking the AI to confirm its
own code is a reliable check, that each round of AI bug fixing leaves the code
better, that a model leading the coding benchmarks will build a working app,
and that an app builder takes a non-technical user to a deployed product they
maintain. No regrade. Two queries gave no row: builders already judge
vibe-coded apps fit for demos, so that belief is not folklore, and the
domain-expert query found no source that names the belief. Left to other
ledgers, none edited: benchmark validity to `agentic_coding`, defect density to
`code_quality`, speed-ups to `ai_workflow`, general self-correction to
`llm_fundamentals`. Folklore goes from 7 to 12, keyable from 44 to 54.
**Folklore per line:** Builders & Skills 2, Whole-App Generation 1, Checking
Unread Code 3, Iteration & Repair 4, Prototype to Production 2. New rows by
line: Whole-App 1, Checking 2, Iteration 1, Production 1, Builders 0.
**Keyable claims per line, by hand count:** Builders & Skills 9, Whole-App
Generation 13, Checking Unread Code 9, Iteration & Repair 13, Prototype to
Production 10. 54 against a floor of 80. Measured rate: 1.25 keyable claims a
query, 0.63 folklore rows a query. Citations unchanged:
`citation-entry-diff.mjs --area vibe_coding` 0 added, 0 changed, 0 removed.
`folklore-claims.ts` regenerated with the five rows. Domain 642 passing.
**Discovered by:** planning E36 on 2026-11-01.

7 folklore rows serve forty questions today, and 400 questions need
more wrong answers that practitioners actually believe. QUIZ-286 is the template.

**Acceptance Criteria:**
- A practitioner-belief pass, graded as the literature returns it and never
  manufactured to fill a quota
- Each new folklore row names the line that it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-465 · Evidence for the thinnest Vibe Coding categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-461, QUIZ-463

**Shipped:** 2026-11-11 as pass 5 of `docs/research/practice/vibe_coding.md`.
Twenty queries aimed at Builders & Skills, Checking Unread Code and Prototype
to Production, 32 new sources, **14 keyable claims** (`-68` to `-81`, all
`moderate`). No folklore row and no regrade. Builders & Skills gained task
decomposition, the language of the request, and the gender gap in technical
use. Checking Unread Code gained stepwise views of an analysis, checks against
the data, accessibility faults that checkers cannot see, scientific code that
runs and is wrong, judging programs by example outputs, and AI testing agents.
Prototype to Production gained accessibility failure, accessibility prompts,
aging under load and deployment configuration. Whole-App Generation gained
specialized frameworks. Seven queries gave no claim. Left to other ledgers,
none edited: request ambiguity to `prompting` and `agent_specs`, productivity
to `ai_workflow`, LLM-as-a-judge to `ai_code_review`, self-repair to
`llm_fundamentals`, template security to `security`.
**Five pass 4 rows were retired** in a second commit under ADR 0003:
`-55`, `-57`, `-58` and `-60` duplicate `llm_fundamentals-31` to `-33`, and
the folklore row `-56` duplicates `ai_code_review-40`. None keyed a question.
**Keyable claims per line, by hand count,** after the retirement: Builders & Skills 12, Whole-App Generation 14,
Checking Unread Code 14, Iteration & Repair 10, Prototype to Production 14.
**Measured rate: 0.70 keyable claims a query,** down from 1.25. The gate needs
16 more claims, about 23 queries at this rate, so QUIZ-466 cannot reach it
alone. **Re-sliced:** QUIZ-466 takes Iteration & Repair and Builders & Skills,
and QUIZ-651 takes the other three lines. `validate-ledger.mjs` passes at L3.
`citation-entry-diff.mjs --area vibe_coding` 0 added, 0 changed, 0 removed.
Domain 642 passing.
**Discovered by:** planning E36 on 2026-11-01.

Aimed by `claim-budget.mjs` after the retag. QUIZ-287 is the template.

**Acceptance Criteria:**
- The lines furthest from the gate gain keyable claims
- The ticket reports the measured claims a query, and re-slices the next
  ticket if the rate is too low to reach the gate in one more
- A claim that another ledger owns under ADR 0003 goes to that ledger
- `validate-ledger.mjs` passes

---

### QUIZ-466 · Take the remaining Vibe Coding categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-465

**Shipped:** 2026-11-11 as pass 6 of `docs/research/practice/vibe_coding.md`.
21 queries aimed at Iteration & Repair and Builders & Skills, 24 new sources,
**14 keyable claims** (`-82` to `-95`, all `moderate`). No folklore row and no
regrade. Iteration & Repair went from 10 to 18: short debugging requests
(`-82`), expert-style error help (`-83`), context resets as a project grows
(`-86`), adding detail to a failing prompt instead of starting over (`-88`),
the submit-and-ask-for-a-fix loop (`-89`), rewording that recovers small
exercises (`-90`, which bounds the folklore `-26`), randomness that hides
whether a prompt change helped (`-91`), and repair as most of a session
(`-92`). Builders & Skills went from 12 to 18: knowing how models work against
general AI familiarity (`-84`, which settles the AI literacy split of pass 5
in part), planning before prompting (`-85`), describing a program in words
(`-87`), blind and low-vision programmers (`-93`), team process over
technical expertise (`-94`), and programming knowledge outweighing writing
(`-95`). Ten queries gave no claim. Left to other ledgers, none edited: agent
adoption to `agentic_coding-51`, adoption by experience and the Microsoft
rollout to `ai_workflow-05`, `-99` and `-101`, pull request outcomes to
`ai_code_review`, self-debugging to `llm_fundamentals`. **Keyable claims per
line, by hand count:** Builders & Skills 18, Whole-App Generation 14, Checking
Unread Code 14, Iteration & Repair 18, Prototype to Production 14. 78 keyable.
QUIZ-651 owes the other three lines. **Measured rate: 0.67 keyable claims a query.**
Gate of 16 reached on both lines of this ticket, with 2 to spare on each.
`validate-ledger.mjs` passes at L3. `citation-entry-diff.mjs --area
vibe_coding` 0 added, 0 changed, 0 removed. Domain 642 passing.
**Discovered by:** planning E36 on 2026-11-01.

QUIZ-288 is the template. **Re-sliced by QUIZ-465 on 2026-11-11.** At 0.70
keyable claims a query, the 16 claims still owed need about 23 queries. This
ticket takes Iteration & Repair (10, needs 6) and Builders & Skills (12,
needs 4). QUIZ-651 takes the other three lines.

**Acceptance Criteria:**
- Iteration & Repair and Builders & Skills each reach 16 keyable claims by
  hand count, or the ticket says why the literature stops short
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-651 · Take Checking, Production and Whole-App Vibe Coding lines to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-465

**Shipped:** 2026-11-11 as pass 7 of `docs/research/practice/vibe_coding.md`.
29 queries aimed at Whole-App Generation, Checking Unread Code and Prototype to
Production, 22 new sources, **8 keyable claims** (`-96` to `-103`, all
`moderate`). No folklore row and no regrade. Whole-App Generation went from 14
to 18: design-to-code pages (`-96`), games that run but miss the specification
(`-97`), mobile apps that build but fail (`-98`), and whole spreadsheet models
(`-99`). Checking Unread Code went from 14 to 16: apps that look right and fail
in behavior (`-100`), and the interface that decides how many query errors
non-experts catch (`-101`). Prototype to Production went from 14 to 16:
developers who do not ask for accessibility (`-102`), and accessibility of
generated Android screens (`-103`). Twenty-two queries gave no claim. Eleven
Production queries found nothing new, so `## Open gaps` records that this line
is near the floor of the literature. Left to other ledgers, none edited: data
analysis rerun variation to `llm_evaluation-21`, explanation and overreliance
studies to `ai_code_review`, tests that assert bugs to `ai_code_review` and
`agentic_coding-55`, multi-turn regression to `agentic_coding-13`, technical
debt and efficiency to `code_quality`, vulnerable dependencies to `security`.
**Keyable claims per line, by hand count:** Builders & Skills 18, Whole-App
Generation 18, Checking Unread Code 16, Iteration & Repair 18, Prototype to
Production 16. 86 keyable. **Measured rate: 0.28 keyable claims a query,**
down from 0.67. Gate of 16 reached on all three lines of this ticket.
`validate-ledger.mjs` passes at L3. `citation-entry-diff.mjs --area
vibe_coding` 0 added, 0 changed, 0 removed. Domain 642 passing.
**Discovered by:** QUIZ-465 on 2026-11-11, which measured 0.70 keyable claims
a query and re-sliced QUIZ-466. **The cost:** without this ticket, QUIZ-466
must run about 23 queries in one pass, twice the size of any earlier pass.

Whole-App Generation, Checking Unread Code and Prototype to Production each
hold 14 keyable claims by hand count and need 2 more. About nine queries at
the measured rate. QUIZ-288 is the template.

**Acceptance Criteria:**
- The three lines each reach 16 keyable claims by hand count, or the ticket
  says why the literature stops short
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-467 · Map the Vibe Coding ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-464, QUIZ-466, QUIZ-651

**Shipped:** 2026-11-11 as pass 8. Maturity reads L4. All forty questions
already keyed a `strong` or `moderate` claim and none rested on folklore or on
a contested row, so nothing was rewritten and no index moved. The mapping read
found two more rows that other ledgers own, and retired them in place: `-48`
repeats `agentic_coding-48` and `-97`, and `-91` repeats `llm_fundamentals-10`.
With the five retired in QUIZ-465, seven rows are retired. **84 claims are
keyable** (1 `strong`, 83 `moderate`), 12 folklore and 1 contested. **55
keyable claims are uncovered** and listed by line in `## Open gaps`, which is
what the rounds draw from: Builders & Skills 12, Whole-App Generation 12,
Checking Unread Code 11, Iteration & Repair 10, Prototype to Production 10.
Keyable by line: Builders & Skills 17, Whole-App Generation 19, Checking
Unread Code 16, Iteration & Repair 16, Prototype to Production 16. Three lines
sit at the gate, so their 80 questions put every claim at the ceiling of
five. The validator names each uncovered claim as a warning and passes.
`validate-citation-wiring.mjs` passes, and the entry diff reads **0 added,
0 changed, 0 removed**.
**Discovered by:** planning E36 on 2026-11-01.

The mapping pass. QUIZ-289 is the template.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered in
  `## Open gaps`, which is what the rounds draw from
- A question that keys a claim regraded below `moderate` is rewritten in
  place, never moved
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area vibe_coding` reads 0 changed and 0 removed

---

### QUIZ-468 · Grow the Vibe Coding bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-462, QUIZ-467

**Shipped:** 2026-11-11. **72 questions appended, 18 a tier, taking the bank
from 40 to 112.** The no-empty-cell guard ships in this diff and the floor is
ratcheted to 21. Domain 643 and server 331 passing, the domain build is clean
and the domain linter reports 0 errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Builders & Skills | 6 | 6 | 5 | 5 | 22 |
| Whole-App Generation | 4 | 6 | 6 | 9 | 25 |
| Checking Unread Code | 6 | 5 | 5 | 5 | 21 |
| Iteration & Repair | 6 | 6 | 6 | 4 | 22 |
| Prototype to Production | 6 | 5 | 6 | 5 | 22 |

**Zero empty cells of 20, floor 21, tier spread 1.00x.** Every line is past
ten, so QUIZ-469 can run. Each of the 55 uncovered keyable claims now keys one
question. The other 17 questions key a claim with four free slots a second
time: `-01`, `-02`, `-03`, `-06`, `-07`, `-08`, `-10`, `-16`, `-22`, `-23`,
`-24`, `-27`, `-31`, `-33`, `-35`, `-36` and `-37`. Each asks a facet that the
first question on that claim does not. Of the 84 keyable claims, 56 key one
question and 28 key two, and `claim-usage.mjs` reports zero at the ceiling of
five in every line. **9 new questions record a folklore distractor** (`-05`,
`-20`, `-26`, `-28`, `-34`, `-59`, `-64`, and `-66` twice), so 10 of the 11
live folklore rows now serve a question. `-54` serves none. The ledger's
`## Open gaps` now says that no keyable claim is uncovered.

**The scripts ran the round.** A scratch builder checked each draft against
the friction budget before the append, and the append refused nothing.
QUIZ-296 fired again: each tier file's tenth question ended without a comma
and was fixed after the append. The first gate run flagged 3 lengths (a key
of one word against two-word distractors), 20 short-form shapes and 7
parallelism openings. All were fixed in the draft, and the round was appended
again from a clean tree. `level-answers.mjs` was not needed. Length, short
form, friction, parallelism and stems now read 0 on all 112 questions, and no
file holds an em or en dash. The hand read changed four things. Mid `#16`
offered `Plain headings` and `Background colors` against interaction, and
`-96` does not rule out a visual element as the worst failure, so it now asks
static page against interactive behavior. Junior `#22` said that all 2,500
queries were about debugging, which `-82` does not say. Mid `#17` dropped a
`:distractor` reference on `-15`, a `moderate` row. Four second tags reused a
category word and were renamed. Entry diff **72 added, 0 changed, 0
removed**.
**Discovered by:** planning E36 on 2026-11-01.

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it takes every line past ten answerable questions so that
the picker can open. QUIZ-290 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in
  this diff
- The floor is ratcheted to the new minimum
- Any answer that QUIZ-461 flagged for length is levelled in place, with no
  key touched
- Every question is appended, none inserted, and the citation entry diff
  reads 72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-469 · Offer the Vibe Coding topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-468

**Shipped:** 2026-11-11. `vibe-coding-quiz.definition.ts` gains
`topicsPickable: true` and `UNDER_CONVERSION` is empty again, its resting
state. `bank-grid.mjs` shows every category at 21 or more and no empty cell.
Server 331 and frontend 959 passing, and `vue-tsc -b` is clean. No component
work: the picker is one component since QUIZ-162. The rebuilt `server/public`
bundle is not part of this commit.
**Discovered by:** planning E36 on 2026-11-01.

QUIZ-291 is the template.

**Acceptance Criteria:**
- `frontend/src/quizzes/vibe-coding/vibe-coding-quiz.definition.ts` gains
  `topicsPickable: true`
- `'vibe-coding'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-470 · Grow the Vibe Coding bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-468

**Shipped:** 2026-11-11. **72 questions appended, 18 a tier, taking the bank
from 112 to 184.** The floor is ratcheted from 21 to 36. Domain 643 and
server 331 passing, the domain build is clean and the domain linter reports 0
errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Builders & Skills | 9 | 9 | 9 | 9 | 36 |
| Whole-App Generation | 8 | 9 | 9 | 12 | 38 |
| Checking Unread Code | 9 | 9 | 9 | 9 | 36 |
| Iteration & Repair | 10 | 10 | 9 | 8 | 37 |
| Prototype to Production | 10 | 9 | 10 | 8 | 37 |

**Zero empty cells of 20, floor 36, tier spread 1.00x.** Each cell took about
a quarter of its remaining gap to 20. Each of the 56 claims at one question
now keys a second. The other 16 questions key a claim a third time: `-02`,
`-06`, `-07`, `-08`, `-10`, `-12`, `-19`, `-21`, `-22`, `-23`, `-24`, `-25`,
`-29`, `-31`, `-33` and `-35`, each on a facet that its first two questions
do not ask. Of the 84 keyable claims, 68 key two questions and 16 key three,
and `claim-usage.mjs` reports zero at the ceiling in every line. The three
16-claim lines sit at two or three a claim. **6 new questions record a
folklore distractor:** `-54` for the first time, on junior `#38`, then `-26`,
`-30`, `-34`, `-64` and `-66`. All 11 live folklore rows now serve a question.

**The scripts ran the round.** The scratch builder flagged 8 drafts before the
append: 2 stems over 10 words, 2 option shapes, 3 `c` openings and 1 long `c`.
All were fixed in the draft. The first gate run after the append flagged mid
`#42`, where `About 1.1 times` and `About 11 times` read as one answer, 4
pairs that may ask the same thing, and 2 stems with 2 commas or clauses. The
tree was reverted, the drafts were fixed, and the round was appended again.
One pair stayed, mid `#37` against staff `#20` on `-101`, because the setups
shared their wording. A new setup cleared it on a third append from a clean
tree. QUIZ-296 did not fire. `level-answers.mjs` was not needed. Length, short
form, friction, parallelism and stems read 0 on all 184 questions, and no file
holds an em or en dash. The hand read changed one thing: mid `#33`, keyed to
`-43`, cited the Claude 3.7 Sonnet rate that belongs to `-41`, and now gives
only the Web-Bench and RAL-Bench findings that `-43` holds. Entry diff **72
added, 0 changed, 0 removed**.
**Discovered by:** planning E36 on 2026-11-01.

About 72 appended, to about 184. The criteria of QUIZ-468 apply, less the
guard, and the floor ratchets.

---

### QUIZ-471 · Grow the Vibe Coding bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-470

**Shipped:** 2026-11-12. **72 questions appended, 18 a tier, taking the bank
from 184 to 256.** The floor is ratcheted from 36 to 51. Domain 643 and
server 331 passing, the domain build is clean and the domain linter reports 0
errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Builders & Skills | 13 | 13 | 13 | 12 | 51 |
| Whole-App Generation | 13 | 13 | 12 | 14 | 52 |
| Checking Unread Code | 12 | 13 | 13 | 13 | 51 |
| Iteration & Repair | 13 | 13 | 13 | 12 | 51 |
| Prototype to Production | 13 | 12 | 13 | 13 | 51 |

**Zero empty cells of 20, floor 51, tier spread 1.00x.** Each cell took about
a third of its remaining gap to 20. Whole-App staff took 2 and Whole-App
junior took 5. Each of the 15 Builders claims at two questions now keys a
third. 14 of the 19 Whole-App claims key a third, and `-16`, `-17`, `-41`,
`-42` and `-96` stay at two. In the three 16-claim lines, every claim at two
keys a third, and nine claims key a fourth: `-06`, `-19`, `-21`, `-24`,
`-25`, `-33`, `-08`, `-10` and `-31`. Each new question asks a facet that the
earlier questions on its claim do not. Of the 84 keyable claims, 5 key two
questions, 70 key three and 9 key four, and `claim-usage.mjs` reports zero at
the ceiling in every line. The 16-claim lines sit at three or four a claim.
**8 new questions record a folklore distractor:** `-05`, `-11`, `-20`, `-26`,
`-28`, `-34`, `-64` and `-66`.

**The scripts ran the round.** The scratch builder flagged 11 drafts before the
append: 2 options over three words, 1 stem over 10 words, 5 long `c` options
and 3 `c` openings. All were fixed in the draft. The first gate run after the
append flagged one pair that may ask the same thing: junior `#20` and senior
`#56`, both on `-53`, asked about confidence in the check. The tree was
reverted, senior `#56` now asks which population the survey describes, and
the round was appended again from a clean tree. QUIZ-296 did not fire.
`level-answers.mjs` was not needed. Length, short form, friction, parallelism
and stems read 0 on all 256 questions, and no file holds an em or en dash.
The hand read changed eight things before the final append. Mid `#53` asked
what the agents did "better than verify runtime behavior", which did not
parse, and now asks which part the agents handled best. Mid `#50` and mid
`#58` named details that their rows do not hold (study length, auditors
clicking), and mid `#56` said the pages were checked "in two ways". Junior
`#61` worded the recovered failures loosely. Mid `#52` called the budgets a
ceiling, which the row does not say. Two possessives were restored, in mid
`#63` and senior `#53`. Entry diff **72 added, 0 changed, 0 removed**.

The round found one defect in an earlier question, filed as QUIZ-652.
**Discovered by:** planning E36 on 2026-11-01.

About 72 appended, to about 256. The criteria of QUIZ-468 apply, less the
guard, and the floor ratchets.

---

### QUIZ-472 · Grow the Vibe Coding bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-471

**Shipped:** 2026-11-12. **72 questions appended, 18 a tier, taking the bank
from 256 to 328.** The floor is ratcheted from 51 to 64. Domain 643 and
server 331 passing, the domain build is clean and the domain linter reports 0
errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Builders & Skills | 17 | 17 | 17 | 17 | 68 |
| Whole-App Generation | 17 | 17 | 17 | 17 | 68 |
| Checking Unread Code | 16 | 16 | 16 | 16 | 64 |
| Iteration & Repair | 16 | 16 | 16 | 16 | 64 |
| Prototype to Production | 16 | 16 | 16 | 16 | 64 |

**Zero empty cells of 20, floor 64, tier spread 1.00x.** Each cell took about
half of its remaining gap to 20. Round 5 needs 3 a cell in Builders and
Whole-App, and 4 a cell in the three 16-claim lines. Each of the 17 Builders
claims keys a fourth question. In Whole-App, `-16`, `-17`, `-41`, `-42` and
`-96` each key two more, and `-14`, `-18`, `-37`, `-65`, `-97` and `-98` key
a fourth. In the three 16-claim lines, every claim at three keys a fourth, and
the nine claims already at four take nothing. Each new question asks a facet
that the earlier questions on its claim do not. Of the 84 keyable claims, 8
key three questions and 76 key four, and none is at the ceiling. The 8 at
three are all Whole-App claims: `-13`, `-15`, `-43`, `-44`, `-62`, `-63`,
`-81` and `-99`. **3 new questions record a folklore distractor:** `-05`,
`-20` and `-34`. On every new question about a numeric finding, `c` was
checked against the number in its row.

**The scripts ran the round.** The scratch builder flagged 16 drafts before the
append: 7 `c` options too long or too short, 2 stems over 10 words, 1 option
over three words, 2 option shape mismatches, 3 `c` openings and 1 more `c`
length after a fix. All were fixed in the draft. The first gate run after the
append flagged three pairs that may ask the same thing: mid `#77` and senior
`#40` on `-49`, junior `#68` and senior `#30` on `-85`, and mid `#73` and
staff `#2` on `-36`. The tree was reverted. Mid `#77` now sets its scene in
the workload study, junior `#68` now asks about the reflective cycle of
high-resilience students, and mid `#73` now asks how low the weakest evaluator
pair scored. The round was appended again from a clean tree. QUIZ-296 did not
fire. `level-answers.mjs` was not needed. Length, short form, friction,
parallelism and stems read 0 on all 328 questions, and no file holds an em or
en dash. The hand read changed two things before the final append. Junior
`#69` on `-16` offered "Partial drafts", which the row does not rule out, and
now offers "Random snippets". The setup and explanation of junior `#68` were
rewritten for its new facet. Entry diff **72 added, 0 changed, 0 removed**.

QUIZ-652 stays open. This round did not touch senior `#34`.

**Discovered by:** planning E36 on 2026-11-01.

About 72 appended, to about 328. The criteria of QUIZ-468 apply, less the
guard, and the floor ratchets.

---

### QUIZ-473 · Grow the Vibe Coding bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-472
**Discovered by:** planning E36 on 2026-11-01.

**Shipped:** 2026-11-12. **72 questions appended, 18 a tier, taking the bank
from 328 to 400.** The floor is ratcheted from 64 to 80. Domain 643 and
server 331 passing, the domain build is clean and the domain linter reports 0
errors.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Builders & Skills | 20 | 20 | 20 | 20 | 80 |
| Whole-App Generation | 20 | 20 | 20 | 20 | 80 |
| Checking Unread Code | 20 | 20 | 20 | 20 | 80 |
| Iteration & Repair | 20 | 20 | 20 | 20 | 80 |
| Prototype to Production | 20 | 20 | 20 | 20 | 80 |

**Zero empty cells of 20, floor 80, tier spread 1.00x.** Every cell landed on
exactly 20. Each of the 48 claims in the three 16-claim lines keys a fifth
question. In Builders, `-02`, `-04`, `-29`, `-39`, `-40`, `-69`, `-84`,
`-85`, `-87`, `-93`, `-94` and `-95` key a fifth. In Whole-App, the eight
claims at three key a fourth, and `-14`, `-41`, `-97` and `-98` key a fifth.
Each new question asks a facet that the earlier questions on its claim do
not. Of the 84 keyable claims, 64 key five questions and 20 key four, and
none is over the ceiling. The 20 at four are `-01`, `-03`, `-38`, `-68`,
`-70` in Builders and the other 15 Whole-App claims. **5 new questions record
a folklore distractor:** `-11`, `-20`, `-26`, `-54` and `-64`. On every new
question about a numeric finding, `c` was checked against the number in its
row.

**The scripts ran the round.** The scratch builder flagged 16 drafts before
the append: 12 option shape mismatches, 4 `c` options too long or too short,
and 1 `c` opening, with one draft flagged twice. All were fixed in the draft. The dry run refused one stem
that appeared twice in the batch, and both stems were reworded. The first gate
run after the append flagged five pairs that may ask the same thing, each a
new question that reused the setup wording of an earlier question on the same
claim: mid `#84` and junior `#49` on `-84`, mid `#83` and mid `#49` on `-40`,
junior `#85` and senior `#30` on `-85`, mid `#87` and senior `#15` on `-62`,
and staff `#84` and junior `#30` on `-69`. The tree was reverted, the five
new setups and stems were rewritten, and the round was appended again from a
clean tree. QUIZ-296 did not fire. `level-answers.mjs` was not needed.
Length, short form, friction, parallelism and stems read 0 on all 400
questions, and no file holds an em or en dash. The hand read changed three
things before the final append. Junior `#93` on `-25` offered "Switched
tasks", which the row does not rule out, and now offers "Solved it quickly".
Its stem was ungrammatical and was rewritten. Junior `#88` on `-98` set an
Android app in 2026, but the Android evidence is from 2025, so the setup now
names a mobile app with no year. Entry diff **72 added, 0 changed, 0
removed**.

QUIZ-652 stays open. This round did not touch senior `#34`. The hand read
found a second wrong key, filed as QUIZ-653.

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E36 row
in the epics table record the completion date. The E36 header gains a
completion paragraph with the final questions a claim and the line nearest
its ceiling, which is where the next pass on this bank starts.

---

### QUIZ-652 · Rekey the MirrorCode question in the Vibe Coding senior tier
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-12 in the E36 key review. `b` and `c` of senior `#34` swapped places: `c` reads `About half`, which matches the 56 percent in `-63`, and `b` reads `Almost none`. The stem is unchanged, so the citation entry is unchanged.
**Discovered by:** QUIZ-471 on 2026-11-12, reading the questions on `-63`
before writing a new one.

`domain/src/vibe_coding_questions/senior.ts` `#34` asks how much of the
MirrorCode work the best agent solved and keys `c: 'Almost none'`. Its own
explanation and the `-63` row say 56 percent, which is `b: 'About half'`. A
player who knows the evidence is marked wrong. The fix edits an existing key,
so it needs its own diff, and the citation entry diff will read 1 changed.

**Acceptance Criteria:**
- Senior `#34` keys an answer that `-63` supports, with `c` still the key
- The citation entry diff reads 0 added, 1 changed, 0 removed
- Domain and server tests pass

---

### QUIZ-653 · Rekey the pasted-task question in the Vibe Coding senior tier
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-12 in the E36 key review. `b` and `c` of senior `#55` swapped places: `c` reads `About a third`, which matches `-45`, and `b` reads `About 5 percent`. The stem is unchanged, so the citation entry is unchanged.
**Discovered by:** QUIZ-473 on 2026-11-12, reading the questions on `-45`
before writing a fifth one.

`domain/src/vibe_coding_questions/senior.ts` `#55` asks how often 15 CS1
students pasted the full task into ChatGPT and keys `c: 'About 5 percent'`.
Its own explanation and the `-45` row say about a third of cases, which is
`b: 'About a third'`. A player who knows the evidence is marked wrong. The fix
edits an existing key, so it needs its own diff, and the citation entry diff
will read 1 changed.

**Acceptance Criteria:**
- Senior `#55` keys an answer that `-45` supports, with `c` still the key
- The citation entry diff reads 0 added, 1 changed, 0 removed
- Domain and server tests pass

---

## E37 — Agent Specs & Planning Bank Depth

Filed on 2026-11-01, when the user asked to build out the AI-Assisted
Developer banks. This epic takes `domain/src/agent_specs_questions/` from 40 questions to 400 on
the arc that E16 to E23 ran. E23 is the template, ticket for ticket.
The rules in E26 apply here unchanged.

Measured on 2026-11-01, before any change:

| | Agent Specs & Planning today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger maturity | **L2** |
| Claims | **48**: 4 `strong`, 34 `moderate`, 8 `folklore` |
| Keyable claims | **38** |

**E37 is complete, 2026-11-11.** The bank holds 400 questions, 100 a tier,
across six categories of 66 or 67 each. The ledger holds 128 rows at L4,
with 111 keyable, 14 folklore and 3 contested. It started at 38 keyable and
8 folklore, and seven research passes ran 38 queries. Every one of the 400
questions keys a `strong` or `moderate` claim, at **3.60 questions a claim**
over 111 keyed claims. 46 of the 360 new questions record a folklore
distractor. All three sharpening gates read 0 on all 400 questions. Four
reviewers read every new key against its claim before the rounds were
appended, and the review fixed 54 questions, 12 of them wrong keys. Three
claims sit at the ceiling of five. **Plans & Decomposition is nearest its
ceiling**, with 18 free slots over 17 claims. It is where the next pass on
this bank starts, and it needs research first.

The tier order is junior, mid, senior, staff, which is the order
`AgentSpecsQuestioner` passes to `TieredQuestioner` as easy, medium, hard and
extreme. The ledger sits at L2 and its claims spread over every candidate
line, so the order is E23's: **retag first, then research.**

### The boundary with the other banks

ADR 0003 applies. Every neighbouring `*-categories.ts` was read, and the header
of every other AI ledger, before the lines below were drawn. E33, E35 and E36
ran at the same time in other worktrees, so their lines were read from their
ledger headers on `main`.

| Subject | Goes to | On the count |
|---|---|---|
| The wording and format of one prompt, test cases inside one prompt, requirements delivered over the turns of a chat | **prompting** | `prompting-13` to `-17`, `-30`, `-58` to `-62`. This ledger's own header cedes them |
| Checkpoints and guidance during the run, context and rule files, verifier gaming | **agentic_coding** | `agentic_coding-14` to `-19`, `-42`, `-47`, `-50`. That ledger cedes the document written before the run here |
| Reviewing generated code, and tests that clarify intent for a reviewer | **ai_code_review** | `ai_code_review-23`, `-39`. This bank keeps tests as the acceptance criteria handed to the agent |
| Self-correction without outside feedback | **llm_fundamentals** | `llm_fundamentals-31` |
| Building from prompts without reading the code | **vibe_coding** | that ledger's own header |
| How an agent finds repository context | **context_retrieval** | Code & Repository Context. `agent_specs-31` stays here, because it measures the plan as the hand-off |

### The vocabulary

Six lines, cut by what a developer decides before an agent run: what the
specification says and how it is laid out, what it leaves out and how the gap
gets filled, how the work is planned and split, how success is checked, who
drafts and reviews the document, and how a team runs spec-first work. Each
line passes the three tests in `CONTEXT.md`. The counts are a hand read of the
ledger's keyable rows.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Spec Content & Structure | does a longer bug report help a repair agent? | the module level balances quality, stability and token use | **7**, -01, -02, -05 to -07, -09, -13 |
| Gaps & Clarification | will an agent ask when the ticket leaves a gap? | an 8B clarifier matched GPT-5 while asking 41 percent fewer questions | **7**, -14 to -20 |
| Plans & Decomposition | plan first, or code directly? | a language model alone rarely produces an executable plan | **7**, -29 to -32, -34, -36, -37 |
| Acceptance Criteria & Tests | does telling the agent to write tests help? | a formal specification removes test-passing patches that admit counterexamples | **7**, -24, -28, -38 to -40, -42, -43 |
| Drafting & Reviewing Specs | can an agent write the spec it builds to? | agents matched under half of the critiques maintainers raised on RFCs | **3**, -23, -25, -27 |
| Spec-Driven Workflow | do experienced developers hand off whole tasks? | with the spec fixed, reasoning effort decides first-try success | **7**, -03, -04, -11, -12, -44, -46, -47 |

**Prompt Wording, Checkpoints & Oversight, Reviewing Agent Output,
Self-Correction and Prompt-Only Building were rejected** under ADR 0003, as the
table above says.

**Spec Kit was rejected.** It names a toolkit, the second test.

**Formal Specifications and Model Choice were rejected as lines.** Each is one
facet of a line above.

**Detail Beats Length was rejected.** It states a finding, the third test.

### The claim budget

400 over six categories is 67 each. **The gate is 16** keyable claims a line
(`--target 80`), 96 in all, and the aim is 20. The gate is **58 keyable claims
away from 38**. Drafting & Reviewing Specs, at 3, is the line that can sink
the epic. Folklore buys no budget.

### The rounds

Five rounds of 72, 18 a tier, over 24 cells, as E23 ran them. Drafting &
Reviewing Specs holds three questions, so it takes more of round 1 than the
other five lines.

**The tickets below are in dependency order.**

---

### QUIZ-474 · Group the Agent Specs & Planning bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-11. `agent-specs-categories.ts` declares the six lines
and the ten rejected ones, the questioner exposes them, and all forty questions
carry the category first and a descriptive tag second. Five second tags were
renamed, where the old one repeated a category name or the old first tag
(`Clarification`, `Planning`, `Decomposition`, `Structure`, `Quality`).
`'agent-specs'` is in `UNDER_CONVERSION`. Domain 642 and server 331 passing.
The citation dry run reports 40 questions cited, and the entry diff reads
0 added, 0 changed, 0 removed.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Spec Content & Structure | 1 | 5 | **0** | 2 | 8 |
| Gaps & Clarification | 4 | 1 | 1 | 2 | 8 |
| Plans & Decomposition | 2 | 1 | 3 | 1 | 7 |
| Acceptance Criteria & Tests | 2 | 3 | 2 | **0** | 7 |
| Drafting & Reviewing Specs | **0** | **0** | 1 | 2 | 3 |
| Spec-Driven Workflow | 1 | **0** | 3 | 3 | 7 |

**Five empty cells of 24, a per-category floor of 3, tier spread 1.00x.**

**`claim-budget.mjs --target 80`:** Spec Content & Structure 7 claims, Gaps &
Clarification 7, Plans & Decomposition 7, Acceptance Criteria & Tests 7,
Drafting & Reviewing Specs 3, Spec-Driven Workflow 7. Short of the gate by 58.

**`answer-length-stats.mjs`:** junior 1 of 10 (`#9`), mid 0, senior 1 (`#7`),
staff 1 (`#6`). `option-parallelism.mjs` and `question-friction.mjs` flag none.
Round 1 levels all three.

**Discovered by:** planning E37 on 2026-11-01.

Draw the category lines for `domain/src/agent_specs_questions/`, declare them, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-282 is the template.

**Acceptance Criteria:**
- Every neighbouring `*-categories.ts` and every other AI ledger is read
  first, and the E37 header records the boundary table and the vocabulary
  table, with an entry rung, a top rung and a keyable count for each line
- Each rejected line is recorded with the `CONTEXT.md` test that it failed
- `domain/src/agent_specs_questions/agent-specs-categories.ts` declares the categories `as const`, a
  derived type, and the rejected lines
- The questioner exposes `readonly categories`
- Every question carries exactly two tags, the category first
- `'agent-specs'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The `Shipped:` note carries the grid that `bank-grid.mjs` measures, the
  claim budget per line, and the `answer-length-stats.mjs` flags per tier file
- `generate-citations.mjs --area agent_specs --dry-run` reports 40 references,
  unchanged from before the retag
- `server/src/domain/dist` is rebuilt, and domain and server tests pass

---

### QUIZ-475 · Hold the Agent Specs & Planning tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-474

**Shipped:** 2026-11-11. `domain/tests/agent-specs-bank.test.ts`, six tests:
two tags, a known category, the category first only, no empty category, a
floor of 3 and the tiers within a tenth. No-empty-cell is left for QUIZ-481.
Domain 642 passing, and the domain linter reports 0 errors.

**Discovered by:** planning E37 on 2026-11-01.

`domain/tests/agent-specs-bank.test.ts`, modelled on
`domain/tests/security-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum that QUIZ-474 measured
- The tiers within a tenth, with the tolerance a named constant
- No no-empty-cell guard, which ships with round 1
- Domain tests pass

---

### QUIZ-476 · Take the Agent Specs & Planning ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-11-11. Pass 3, 5 queries, Spec-Driven Workflow: 11
keyable claims (`-49` to `-59`) and 1 folklore row (`-60`), **2.2 keyable
claims a query**. Every `strong` and `moderate` row carries a Boundary, and
the validator passes at L3. `-10` keeps contested: the boundary is now two
conditions, where the specification came from and how strong the consuming
model is. `-48` keeps contested: no study compares a toolkit against the same
specification without it, and the nearest ablation did not replicate.
Boundaries were added to `-12`, `-44` and `-45`.

**Discovered by:** planning E37 on 2026-11-01.

L3 needs a Boundary on every keyable row. QUIZ-285 is the template.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/agent_specs.md` carries a Boundary
- Every `contested` row is settled, or keeps its grade with the reason
  logged
- Every keyable claim that the boundary queries return is graded and added.
  The exit is the boundaries, never a claim count
- The research log records the pass and its verbatim queries
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes at L3

---

### QUIZ-477 · Harvest the folklore the Agent Specs & Planning distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-11-11. One belief-aimed query closed each of passes 3 to
9, seven queries in all, and they returned **6 folklore rows**: Spec-Driven
Workflow 1 (`-60`), Drafting & Reviewing Specs 2 (`-79`, `-80`), Gaps &
Clarification 1 (`-85`), Plans & Decomposition 1 (`-104`), Acceptance
Criteria & Tests 1 (`-123`), Spec Content & Structure 0. Folklore per line
after the pass: Spec Content & Structure 1 (`-08`), Gaps & Clarification 3,
Plans & Decomposition 3, Acceptance Criteria & Tests 2, Drafting & Reviewing
Specs 3, Spec-Driven Workflow 2. No row was manufactured: Spec Content &
Structure got none because no returned source both documents a belief and
contradicts it. `validate-ledger.mjs` passes.

**Discovered by:** planning E37 on 2026-11-01.

8 folklore rows serve forty questions today, and 400 questions need
more wrong answers that practitioners actually believe. QUIZ-286 is the template.

**Acceptance Criteria:**
- A practitioner-belief pass, graded as the literature returns it and never
  manufactured to fill a quota
- Each new folklore row names the line that it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-478 · Evidence for the thinnest Agent Specs & Planning categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-474, QUIZ-476

**Shipped:** 2026-11-11. Pass 4, 6 queries, aimed at Drafting & Reviewing
Specs, the line at 3: 18 keyable claims (`-61` to `-78`, one `strong`) and 2
folklore rows, **3.0 keyable claims a query**. The line went from 3 to 21,
past the gate in one pass, so the next ticket needed no re-slice. Subjects
that other ledgers grade went to them: judging code against a requirement to
`ai_code_review-13`, few-shot ambiguity detection to `prompting-94` and
`-96`. `validate-ledger.mjs` passes.

**Discovered by:** planning E37 on 2026-11-01.

Aimed by `claim-budget.mjs` after the retag. QUIZ-287 is the template.

**Acceptance Criteria:**
- The lines furthest from the gate gain keyable claims
- The ticket reports the measured claims a query, and re-slices the next
  ticket if the rate is too low to reach the gate in one more
- A claim that another ledger owns under ADR 0003 goes to that ledger
- `validate-ledger.mjs` passes

---

### QUIZ-479 · Take the remaining Agent Specs & Planning categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-478

**Shipped:** 2026-11-11. Passes 5 to 9, 27 queries, 44 keyable claims,
**1.63 keyable claims a query**. Gaps & Clarification 11 (`-81` to `-93`,
with `-83` contested), Plans & Decomposition 10 (`-94` to `-103`, one
`strong`), Spec Content & Structure 7 then 5 more after a re-slice
(`-105` to `-111`, `-124` to `-128`), Acceptance Criteria & Tests 11 (`-112`
to `-122`). Spec Content & Structure stood at 14 after pass 7, under the
gate, so pass 9 was re-sliced and run on it alone.

**`claim-budget.mjs` cannot report the new rows** until questions key them,
so the gate count is a hand read of the keyable rows per line:

| Category | Keyable claims |
|---|---|
| Spec Content & Structure | 19 |
| Gaps & Clarification | 18 |
| Plans & Decomposition | 17 |
| Acceptance Criteria & Tests | 18 |
| Drafting & Reviewing Specs | 21 |
| Spec-Driven Workflow | 18 |

Every line is at the gate of 16, 111 keyable claims in all.
`validate-ledger.mjs` passes.

**Discovered by:** planning E37 on 2026-11-01.

QUIZ-288 is the template.

**Acceptance Criteria:**
- `claim-budget.mjs` reports every line at the gate
- The ticket reports the measured claims a query
- `validate-ledger.mjs` passes

---

### QUIZ-480 · Map the Agent Specs & Planning ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-477, QUIZ-479

**Shipped:** 2026-11-11. Pass 10 maps the ledger to the bank at L4. All 40
questions key a `strong` or `moderate` claim, and none keys a `folklore` or
`contested` row, so no question needed a rewrite. The 38 keyable claims of
passes 1 and 2 each carry a question. The 73 claims of passes 3 to 9 are
listed as uncovered in `## Open gaps`, by line, and the rounds draw from
them. `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs`
passes. `citation-entry-diff.mjs --area agent_specs` reads 0 added,
0 changed, 0 removed.

**Discovered by:** planning E37 on 2026-11-01.

The mapping pass. QUIZ-289 is the template.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered in
  `## Open gaps`, which is what the rounds draw from
- A question that keys a claim regraded below `moderate` is rewritten in
  place, never moved
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area agent_specs` reads 0 changed and 0 removed

---

### QUIZ-481 · Grow the Agent Specs & Planning bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-475, QUIZ-480

**Shipped:** 2026-11-11. 72 questions appended, 18 a tier, to 112. Every
category-by-tier cell holds at least 3, so the no-empty-cell guard ships in
this diff, and the floor ratchets from 3 to 18. The three answers that
QUIZ-474 flagged for length (`junior.ts#9`, `senior.ts#7`, `staff.ts#6`)
were levelled in their wrong answers, with no key touched. The citation
entry diff reads 72 added, 0 changed, 0 removed. `answer-length-stats.mjs`
reads 0 on every tier file, and `option-parallelism.mjs`,
`short-form-stats.mjs` and `question-friction.mjs` read 0 of 112. 18 of the
72 record a folklore distractor. Every question of the five rounds was
hand-read against its ledger row by a reviewer who did not write it, before
any round was appended: see QUIZ-486. QUIZ-296 bit as expected: the old last
question in each tier file had no comma and was fixed by hand. Domain 643 and
server 331 passing.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Spec Content & Structure | 3 | 7 | 3 | 5 | 18 |
| Gaps & Clarification | 7 | 4 | 3 | 5 | 19 |
| Plans & Decomposition | 5 | 4 | 6 | 4 | 19 |
| Acceptance Criteria & Tests | 5 | 6 | 5 | 3 | 19 |
| Drafting & Reviewing Specs | 4 | 4 | 5 | 6 | 19 |
| Spec-Driven Workflow | 4 | 3 | 6 | 5 | 18 |

**Discovered by:** planning E37 on 2026-11-01.

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it takes every line past ten answerable questions so that
the picker can open. QUIZ-290 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in
  this diff
- The floor is ratcheted to the new minimum
- Any answer that QUIZ-474 flagged for length is levelled in place, with no
  key touched
- Every question is appended, none inserted, and the citation entry diff
  reads 72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-482 · Offer the Agent Specs & Planning topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-481

**Shipped:** 2026-11-11. `agent-specs-quiz.definition.ts` gains
`topicsPickable: true`, and `'agent-specs'` leaves `UNDER_CONVERSION`, which
is empty again. `bank-grid.mjs` after round 1 shows every category at 18 or
19, past ten, and no empty cell. Frontend 959 and server 331 passing.

**Discovered by:** planning E37 on 2026-11-01.

QUIZ-291 is the template.

**Acceptance Criteria:**
- `frontend/src/quizzes/agent-specs/agent-specs-quiz.definition.ts` gains
  `topicsPickable: true`
- `'agent-specs'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-483 · Grow the Agent Specs & Planning bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-481

**Shipped:** 2026-11-11. 72 questions appended, 18 a tier, to 184. The
citation entry diff reads 72 added, 0 changed, 0 removed.
`answer-length-stats.mjs` reads 0 on every tier file, and
`option-parallelism.mjs`, `short-form-stats.mjs` and
`question-friction.mjs` read 0 of 184. 11 of the 72 record a folklore
distractor. The floor ratchets to 30. Domain 643 and server 331 passing.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Spec Content & Structure | 6 | 10 | 6 | 8 | 30 |
| Gaps & Clarification | 10 | 7 | 6 | 8 | 31 |
| Plans & Decomposition | 8 | 7 | 9 | 7 | 31 |
| Acceptance Criteria & Tests | 8 | 9 | 8 | 6 | 31 |
| Drafting & Reviewing Specs | 7 | 7 | 8 | 9 | 31 |
| Spec-Driven Workflow | 7 | 6 | 9 | 8 | 30 |

**Discovered by:** planning E37 on 2026-11-01.

About 72 appended, to about 184. The criteria of QUIZ-481 apply, less the
guard, and the floor ratchets.

---

### QUIZ-484 · Grow the Agent Specs & Planning bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-483

**Shipped:** 2026-11-11. 72 questions appended, 18 a tier, to 256. The
citation entry diff reads 72 added, 0 changed, 0 removed.
`answer-length-stats.mjs` reads 0 on every tier file, and
`option-parallelism.mjs`, `short-form-stats.mjs` and
`question-friction.mjs` read 0 of 256. 5 of the 72 record a folklore
distractor. The floor ratchets to 42. Domain 643 and server 331 passing.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Spec Content & Structure | 9 | 13 | 9 | 11 | 42 |
| Gaps & Clarification | 13 | 10 | 9 | 11 | 43 |
| Plans & Decomposition | 11 | 10 | 12 | 10 | 43 |
| Acceptance Criteria & Tests | 11 | 12 | 11 | 9 | 43 |
| Drafting & Reviewing Specs | 10 | 10 | 11 | 12 | 43 |
| Spec-Driven Workflow | 10 | 9 | 12 | 11 | 42 |

**Discovered by:** planning E37 on 2026-11-01.

About 72 appended, to about 256. The criteria of QUIZ-481 apply, less the
guard, and the floor ratchets.

---

### QUIZ-485 · Grow the Agent Specs & Planning bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-484

**Shipped:** 2026-11-11. 72 questions appended, 18 a tier, to 328. The
citation entry diff reads 72 added, 0 changed, 0 removed.
`answer-length-stats.mjs` reads 0 on every tier file, and
`option-parallelism.mjs`, `short-form-stats.mjs` and
`question-friction.mjs` read 0 of 328. 4 of the 72 record a folklore
distractor. The floor ratchets to 54. Domain 643 and server 331 passing.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Spec Content & Structure | 12 | 16 | 12 | 14 | 54 |
| Gaps & Clarification | 16 | 13 | 12 | 14 | 55 |
| Plans & Decomposition | 14 | 13 | 15 | 13 | 55 |
| Acceptance Criteria & Tests | 14 | 15 | 14 | 12 | 55 |
| Drafting & Reviewing Specs | 13 | 13 | 14 | 15 | 55 |
| Spec-Driven Workflow | 13 | 12 | 15 | 14 | 54 |

**Discovered by:** planning E37 on 2026-11-01.

About 72 appended, to about 328. The criteria of QUIZ-481 apply, less the
guard, and the floor ratchets.

---

### QUIZ-486 · Grow the Agent Specs & Planning bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-485

**Shipped:** 2026-11-11. 72 questions appended, 18 a tier, to exactly 400,
100 a tier. The citation entry diff reads 72 added, 0 changed, 0 removed.
`answer-length-stats.mjs` reads 0 on every tier file, and
`option-parallelism.mjs`, `short-form-stats.mjs` and
`question-friction.mjs` read 0 of 400. 8 of the 72 record a folklore
distractor. The floor ratchets to 66. Domain 643, server 331 and frontend
959 passing.

**The key review read happened before any round was appended.** Four
reviewers, none of whom wrote the questions they read, read every option of
all 360 new questions against its ledger row. They failed 54 and fixed each
in place in the batch: 12 wrong keys, 12 defensible distractors, 19
explanations that said more than the row, 9 setups that left out the regime
the claim needs, and 2 option-shape faults. One question moved its key from
`-105` to `-126`, the claim that measured what it asks. A gate pass after the
fixes changed 14 more questions in form only, no key touched.

**The grid, measured by `bank-grid.mjs`:**

| | junior | mid | senior | staff | total |
|---|---|---|---|---|---|
| Spec Content & Structure | 15 | 19 | 15 | 17 | 66 |
| Gaps & Clarification | 19 | 16 | 15 | 17 | 67 |
| Plans & Decomposition | 17 | 16 | 18 | 16 | 67 |
| Acceptance Criteria & Tests | 17 | 18 | 17 | 15 | 67 |
| Drafting & Reviewing Specs | 16 | 16 | 17 | 18 | 67 |
| Spec-Driven Workflow | 16 | 15 | 18 | 17 | 66 |

**Discovered by:** planning E37 on 2026-11-01.

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E37 row
in the epics table record the completion date. The E37 header gains a
completion paragraph with the final questions a claim and the line nearest
its ceiling, which is where the next pass on this bank starts.

---

## Summary Table

| ID | Title                                                                                                                         | Epic                                           | Priority | Complete? |
|----|-------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------|----------|-----------|
| QUIZ-332 | Group the Prompting bank into categories                                                                                      | E26 Prompting Bank Depth                       | P2 | Yes       |
| QUIZ-333 | Hold the Prompting tiers level and ratchet a per-category floor                                                               | E26 Prompting Bank Depth                       | P2 | Yes       |
| QUIZ-334 | Take the Prompting ledger to L3                                                                                               | E26 Prompting Bank Depth                       | P1 | Yes       |
| QUIZ-335 | Harvest the folklore the Prompting distractors need                                                                           | E26 Prompting Bank Depth                       | P2 | Yes       |
| QUIZ-336 | Evidence for the thinnest Prompting categories                                                                                | E26 Prompting Bank Depth                       | P2 | Yes       |
| QUIZ-337 | Take the remaining Prompting categories to the gate                                                                           | E26 Prompting Bank Depth                       | P2 | Yes       |
| QUIZ-338 | Map the Prompting ledger to the bank at L4                                                                                    | E26 Prompting Bank Depth                       | P1 | Yes       |
| QUIZ-339 | Grow the Prompting bank, round 1 of five                                                                                      | E26 Prompting Bank Depth                       | P2 | Yes       |
| QUIZ-340 | Offer the Prompting topics in the picker                                                                                      | E26 Prompting Bank Depth                       | P2 | Yes       |
| QUIZ-341 | Grow the Prompting bank, round 2 of five                                                                                      | E26 Prompting Bank Depth                       | P2 | Yes       |
| QUIZ-342 | Grow the Prompting bank, round 3 of five                                                                                      | E26 Prompting Bank Depth                       | P2 | Yes       |
| QUIZ-343 | Grow the Prompting bank, round 4 of five                                                                                      | E26 Prompting Bank Depth                       | P2 | Yes       |
| QUIZ-344 | Grow the Prompting bank, round 5 of five                                                                                      | E26 Prompting Bank Depth                       | P2 | Yes       |
| QUIZ-345 | Group the How LLMs Work bank into categories                                                                                  | E27 How LLMs Work Bank Depth                   | P2 | Yes       |
| QUIZ-346 | Hold the How LLMs Work tiers level and ratchet a per-category floor                                                           | E27 How LLMs Work Bank Depth                   | P2 | Yes       |
| QUIZ-347 | Take the How LLMs Work ledger to L3                                                                                           | E27 How LLMs Work Bank Depth                   | P1 | Yes       |
| QUIZ-348 | Harvest the folklore the How LLMs Work distractors need                                                                       | E27 How LLMs Work Bank Depth                   | P2 | Yes       |
| QUIZ-349 | Evidence for the thinnest How LLMs Work categories                                                                            | E27 How LLMs Work Bank Depth                   | P2 | Yes       |
| QUIZ-350 | Take the remaining How LLMs Work categories to the gate                                                                       | E27 How LLMs Work Bank Depth                   | P2 | Yes       |
| QUIZ-351 | Map the How LLMs Work ledger to the bank at L4                                                                                | E27 How LLMs Work Bank Depth                   | P1 | Yes       |
| QUIZ-352 | Grow the How LLMs Work bank, round 1 of five                                                                                  | E27 How LLMs Work Bank Depth                   | P2 | Yes       |
| QUIZ-353 | Offer the How LLMs Work topics in the picker                                                                                  | E27 How LLMs Work Bank Depth                   | P2 | Yes       |
| QUIZ-354 | Grow the How LLMs Work bank, round 2 of five                                                                                  | E27 How LLMs Work Bank Depth                   | P2 | Yes       |
| QUIZ-355 | Grow the How LLMs Work bank, round 3 of five                                                                                  | E27 How LLMs Work Bank Depth                   | P2 | Yes       |
| QUIZ-356 | Grow the How LLMs Work bank, round 4 of five                                                                                  | E27 How LLMs Work Bank Depth                   | P2 | Yes       |
| QUIZ-357 | Grow the How LLMs Work bank, round 5 of five                                                                                  | E27 How LLMs Work Bank Depth                   | P2 | Yes       |
| QUIZ-358 | Group the Context & Retrieval bank into categories                                                                            | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-359 | Hold the Context & Retrieval tiers level and ratchet a per-category floor                                                     | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-360 | Take the Context & Retrieval ledger to L3                                                                                     | E28 Context & Retrieval Bank Depth             | P1 | Yes       |
| QUIZ-361 | Harvest the folklore the Context & Retrieval distractors need                                                                 | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-362 | Evidence for the thinnest Context & Retrieval categories                                                                      | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-363 | Take the remaining Context & Retrieval categories to the gate                                                                 | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-364 | Map the Context & Retrieval ledger to the bank at L4                                                                          | E28 Context & Retrieval Bank Depth             | P1 | Yes       |
| QUIZ-365 | Grow the Context & Retrieval bank, round 1 of five                                                                            | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-366 | Offer the Context & Retrieval topics in the picker                                                                            | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-367 | Grow the Context & Retrieval bank, round 2 of five                                                                            | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-368 | Grow the Context & Retrieval bank, round 3 of five                                                                            | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-369 | Grow the Context & Retrieval bank, round 4 of five                                                                            | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-370 | Grow the Context & Retrieval bank, round 5 of five                                                                            | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-371 | Group the Evaluating LLM Output bank into categories                                                                          | E29 Evaluating LLM Output Bank Depth           | P2 | Yes       |
| QUIZ-372 | Hold the Evaluating LLM Output tiers level and ratchet a per-category floor                                                   | E29 Evaluating LLM Output Bank Depth           | P2 | Yes       |
| QUIZ-373 | Take the Evaluating LLM Output ledger to L3                                                                                   | E29 Evaluating LLM Output Bank Depth           | P1 | Yes       |
| QUIZ-374 | Harvest the folklore the Evaluating LLM Output distractors need                                                               | E29 Evaluating LLM Output Bank Depth           | P2 | Yes       |
| QUIZ-375 | Evidence for the thinnest Evaluating LLM Output categories                                                                    | E29 Evaluating LLM Output Bank Depth           | P2 | Yes       |
| QUIZ-376 | Take the remaining Evaluating LLM Output categories to the gate                                                               | E29 Evaluating LLM Output Bank Depth           | P2 | Yes       |
| QUIZ-377 | Map the Evaluating LLM Output ledger to the bank at L4                                                                        | E29 Evaluating LLM Output Bank Depth           | P1 | Yes       |
| QUIZ-378 | Grow the Evaluating LLM Output bank, round 1 of five                                                                          | E29 Evaluating LLM Output Bank Depth           | P2 | Yes       |
| QUIZ-379 | Offer the Evaluating LLM Output topics in the picker                                                                          | E29 Evaluating LLM Output Bank Depth           | P2 | Yes       |
| QUIZ-380 | Grow the Evaluating LLM Output bank, round 2 of five                                                                          | E29 Evaluating LLM Output Bank Depth           | P2 | Yes       |
| QUIZ-381 | Grow the Evaluating LLM Output bank, round 3 of five                                                                          | E29 Evaluating LLM Output Bank Depth           | P2 | Yes       |
| QUIZ-382 | Grow the Evaluating LLM Output bank, round 4 of five                                                                          | E29 Evaluating LLM Output Bank Depth           | P2 | Yes       |
| QUIZ-383 | Grow the Evaluating LLM Output bank, round 5 of five                                                                          | E29 Evaluating LLM Output Bank Depth           | P2 | Yes       |
| QUIZ-384 | Group the Building on LLM APIs bank into categories                                                                           | E30 Building on LLM APIs Bank Depth            | P2 | Yes       |
| QUIZ-385 | Hold the Building on LLM APIs tiers level and ratchet a per-category floor                                                    | E30 Building on LLM APIs Bank Depth            | P2 | Yes       |
| QUIZ-386 | Take the Building on LLM APIs ledger to L3                                                                                    | E30 Building on LLM APIs Bank Depth            | P1 | Yes       |
| QUIZ-387 | Harvest the folklore the Building on LLM APIs distractors need                                                                | E30 Building on LLM APIs Bank Depth            | P2 | Yes       |
| QUIZ-388 | Evidence for the thinnest Building on LLM APIs categories                                                                     | E30 Building on LLM APIs Bank Depth            | P2 | Yes       |
| QUIZ-389 | Take the remaining Building on LLM APIs categories to the gate                                                                | E30 Building on LLM APIs Bank Depth            | P2 | Yes       |
| QUIZ-390 | Map the Building on LLM APIs ledger to the bank at L4                                                                         | E30 Building on LLM APIs Bank Depth            | P1 | Yes       |
| QUIZ-391 | Grow the Building on LLM APIs bank, round 1 of five                                                                           | E30 Building on LLM APIs Bank Depth            | P2 | Yes       |
| QUIZ-392 | Offer the Building on LLM APIs topics in the picker                                                                           | E30 Building on LLM APIs Bank Depth            | P2 | Yes       |
| QUIZ-393 | Grow the Building on LLM APIs bank, round 2 of five                                                                           | E30 Building on LLM APIs Bank Depth            | P2 | Yes       |
| QUIZ-394 | Grow the Building on LLM APIs bank, round 3 of five                                                                           | E30 Building on LLM APIs Bank Depth            | P2 | Yes       |
| QUIZ-395 | Grow the Building on LLM APIs bank, round 4 of five                                                                           | E30 Building on LLM APIs Bank Depth            | P2 | Yes       |
| QUIZ-396 | Grow the Building on LLM APIs bank, round 5 of five                                                                           | E30 Building on LLM APIs Bank Depth            | P2 | Yes       |
| QUIZ-397 | Group the Reviewing AI-Generated Code bank into categories                                                                    | E31 Reviewing AI-Generated Code Bank Depth     | P2 | Yes       |
| QUIZ-398 | Hold the Reviewing AI-Generated Code tiers level and ratchet a per-category floor                                             | E31 Reviewing AI-Generated Code Bank Depth     | P2 | Yes       |
| QUIZ-399 | Take the Reviewing AI-Generated Code ledger to L3                                                                             | E31 Reviewing AI-Generated Code Bank Depth     | P1 | Yes       |
| QUIZ-400 | Harvest the folklore the Reviewing AI-Generated Code distractors need                                                         | E31 Reviewing AI-Generated Code Bank Depth     | P2 | Yes       |
| QUIZ-401 | Evidence for the thinnest Reviewing AI-Generated Code categories                                                              | E31 Reviewing AI-Generated Code Bank Depth     | P2 | Yes       |
| QUIZ-402 | Take the remaining Reviewing AI-Generated Code categories to the gate                                                         | E31 Reviewing AI-Generated Code Bank Depth     | P2 | Yes       |
| QUIZ-403 | Map the Reviewing AI-Generated Code ledger to the bank at L4                                                                  | E31 Reviewing AI-Generated Code Bank Depth     | P1 | Yes       |
| QUIZ-404 | Grow the Reviewing AI-Generated Code bank, round 1 of five                                                                    | E31 Reviewing AI-Generated Code Bank Depth     | P2 | Yes       |
| QUIZ-405 | Offer the Reviewing AI-Generated Code topics in the picker                                                                    | E31 Reviewing AI-Generated Code Bank Depth     | P2 | Yes       |
| QUIZ-406 | Grow the Reviewing AI-Generated Code bank, round 2 of five                                                                    | E31 Reviewing AI-Generated Code Bank Depth     | P2 | Yes       |
| QUIZ-407 | Grow the Reviewing AI-Generated Code bank, round 3 of five                                                                    | E31 Reviewing AI-Generated Code Bank Depth     | P2 | Yes       |
| QUIZ-408 | Grow the Reviewing AI-Generated Code bank, round 4 of five                                                                    | E31 Reviewing AI-Generated Code Bank Depth     | P2 | Yes       |
| QUIZ-409 | Grow the Reviewing AI-Generated Code bank, round 5 of five                                                                    | E31 Reviewing AI-Generated Code Bank Depth     | P2 | Yes       |
| QUIZ-410 | Group the AI-Assisted Workflow bank into categories                                                                           | E32 AI-Assisted Workflow Bank Depth            | P2 | Yes       |
| QUIZ-411 | Hold the AI-Assisted Workflow tiers level and ratchet a per-category floor                                                    | E32 AI-Assisted Workflow Bank Depth            | P2 | Yes       |
| QUIZ-412 | Take the AI-Assisted Workflow ledger to L3                                                                                    | E32 AI-Assisted Workflow Bank Depth            | P1 | Yes       |
| QUIZ-413 | Harvest the folklore the AI-Assisted Workflow distractors need                                                                | E32 AI-Assisted Workflow Bank Depth            | P2 | Yes       |
| QUIZ-414 | Evidence for the thinnest AI-Assisted Workflow categories                                                                     | E32 AI-Assisted Workflow Bank Depth            | P2 | Yes       |
| QUIZ-415 | Take the remaining AI-Assisted Workflow categories to the gate                                                                | E32 AI-Assisted Workflow Bank Depth            | P2 | Yes       |
| QUIZ-416 | Map the AI-Assisted Workflow ledger to the bank at L4                                                                         | E32 AI-Assisted Workflow Bank Depth            | P1 | Yes       |
| QUIZ-417 | Grow the AI-Assisted Workflow bank, round 1 of five                                                                           | E32 AI-Assisted Workflow Bank Depth            | P2 | Yes       |
| QUIZ-418 | Offer the AI-Assisted Workflow topics in the picker                                                                           | E32 AI-Assisted Workflow Bank Depth            | P2 | Yes       |
| QUIZ-419 | Grow the AI-Assisted Workflow bank, round 2 of five                                                                           | E32 AI-Assisted Workflow Bank Depth            | P2 | Yes       |
| QUIZ-420 | Grow the AI-Assisted Workflow bank, round 3 of five                                                                           | E32 AI-Assisted Workflow Bank Depth            | P2 | Yes       |
| QUIZ-421 | Grow the AI-Assisted Workflow bank, round 4 of five                                                                           | E32 AI-Assisted Workflow Bank Depth            | P2 | Yes       |
| QUIZ-422 | Grow the AI-Assisted Workflow bank, round 5 of five                                                                           | E32 AI-Assisted Workflow Bank Depth            | P2 | Yes       |
| QUIZ-423 | Group the Responsible AI bank into categories                                                                                 | E33 Responsible AI Bank Depth                  | P2 | Yes       |
| QUIZ-424 | Hold the Responsible AI tiers level and ratchet a per-category floor                                                          | E33 Responsible AI Bank Depth                  | P2 | Yes       |
| QUIZ-425 | Take the Responsible AI ledger to L3                                                                                          | E33 Responsible AI Bank Depth                  | P1 | Yes       |
| QUIZ-426 | Harvest the folklore the Responsible AI distractors need                                                                      | E33 Responsible AI Bank Depth                  | P2 | Yes       |
| QUIZ-427 | Evidence for the thinnest Responsible AI categories                                                                           | E33 Responsible AI Bank Depth                  | P2 | Yes       |
| QUIZ-428 | Take the remaining Responsible AI categories to the gate                                                                      | E33 Responsible AI Bank Depth                  | P2 | Yes       |
| QUIZ-429 | Map the Responsible AI ledger to the bank at L4                                                                               | E33 Responsible AI Bank Depth                  | P1 | Yes       |
| QUIZ-430 | Grow the Responsible AI bank, round 1 of five                                                                                 | E33 Responsible AI Bank Depth                  | P2 | Yes       |
| QUIZ-431 | Offer the Responsible AI topics in the picker                                                                                 | E33 Responsible AI Bank Depth                  | P2 | Yes       |
| QUIZ-432 | Grow the Responsible AI bank, round 2 of five                                                                                 | E33 Responsible AI Bank Depth                  | P2 | Yes       |
| QUIZ-433 | Grow the Responsible AI bank, round 3 of five                                                                                 | E33 Responsible AI Bank Depth                  | P2 | Yes       |
| QUIZ-434 | Grow the Responsible AI bank, round 4 of five                                                                                 | E33 Responsible AI Bank Depth                  | P2 | Yes       |
| QUIZ-435 | Grow the Responsible AI bank, round 5 of five                                                                                 | E33 Responsible AI Bank Depth                  | P2 | Yes       |
| QUIZ-436 | Group the Agents & Tool Use bank into categories                                                                              | E34 Agents & Tool Use Bank Depth               | P2 | Yes       |
| QUIZ-437 | Hold the Agents & Tool Use tiers level and ratchet a per-category floor                                                       | E34 Agents & Tool Use Bank Depth               | P2 | Yes       |
| QUIZ-438 | Harvest the folklore the Agents & Tool Use distractors need                                                                   | E34 Agents & Tool Use Bank Depth               | P2 | Yes       |
| QUIZ-439 | Evidence for the thinnest Agents & Tool Use categories                                                                        | E34 Agents & Tool Use Bank Depth               | P2 | Yes       |
| QUIZ-440 | Take the remaining Agents & Tool Use categories to the gate                                                                   | E34 Agents & Tool Use Bank Depth               | P2 | Yes       |
| QUIZ-441 | Map the Agents & Tool Use ledger to the bank at L4                                                                            | E34 Agents & Tool Use Bank Depth               | P1 | Yes       |
| QUIZ-442 | Grow the Agents & Tool Use bank, round 1 of five                                                                              | E34 Agents & Tool Use Bank Depth               | P2 | Yes       |
| QUIZ-443 | Offer the Agents & Tool Use topics in the picker                                                                              | E34 Agents & Tool Use Bank Depth               | P2 | Yes       |
| QUIZ-444 | Grow the Agents & Tool Use bank, round 2 of five                                                                              | E34 Agents & Tool Use Bank Depth               | P2 | Yes       |
| QUIZ-445 | Grow the Agents & Tool Use bank, round 3 of five                                                                              | E34 Agents & Tool Use Bank Depth               | P2 | Yes       |
| QUIZ-446 | Grow the Agents & Tool Use bank, round 4 of five                                                                              | E34 Agents & Tool Use Bank Depth               | P2 | Yes       |
| QUIZ-447 | Grow the Agents & Tool Use bank, round 5 of five                                                                              | E34 Agents & Tool Use Bank Depth               | P2 | Yes       |
| QUIZ-448 | Group the AI Security bank into categories                                                                                    | E35 AI Security Bank Depth                     | P2 | Yes       |
| QUIZ-449 | Hold the AI Security tiers level and ratchet a per-category floor                                                             | E35 AI Security Bank Depth                     | P2 | Yes       |
| QUIZ-450 | Take the AI Security ledger to L3                                                                                             | E35 AI Security Bank Depth                     | P1 | Yes       |
| QUIZ-451 | Harvest the folklore the AI Security distractors need                                                                         | E35 AI Security Bank Depth                     | P2 | Yes       |
| QUIZ-452 | Evidence for the thinnest AI Security categories                                                                              | E35 AI Security Bank Depth                     | P2 | Yes       |
| QUIZ-453 | Take the remaining AI Security categories to the gate                                                                         | E35 AI Security Bank Depth                     | P2 | Yes       |
| QUIZ-454 | Map the AI Security ledger to the bank at L4                                                                                  | E35 AI Security Bank Depth                     | P1 | Yes       |
| QUIZ-455 | Grow the AI Security bank, round 1 of five                                                                                    | E35 AI Security Bank Depth                     | P2 | Yes       |
| QUIZ-456 | Offer the AI Security topics in the picker                                                                                    | E35 AI Security Bank Depth                     | P2 | Yes       |
| QUIZ-457 | Grow the AI Security bank, round 2 of five                                                                                    | E35 AI Security Bank Depth                     | P2 | Yes       |
| QUIZ-458 | Grow the AI Security bank, round 3 of five                                                                                    | E35 AI Security Bank Depth                     | P2 | Yes       |
| QUIZ-459 | Grow the AI Security bank, round 4 of five                                                                                    | E35 AI Security Bank Depth                     | P2 | Yes       |
| QUIZ-460 | Grow the AI Security bank, round 5 of five                                                                                    | E35 AI Security Bank Depth                     | P2 | Yes       |
| QUIZ-461 | Group the Vibe Coding bank into categories                                                                                    | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-462 | Hold the Vibe Coding tiers level and ratchet a per-category floor                                                             | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-463 | Take the Vibe Coding ledger to L3                                                                                             | E36 Vibe Coding Bank Depth                     | P1 | Yes       |
| QUIZ-464 | Harvest the folklore the Vibe Coding distractors need                                                                         | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-465 | Evidence for the thinnest Vibe Coding categories                                                                              | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-466 | Take the remaining Vibe Coding categories to the gate                                                                         | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-467 | Map the Vibe Coding ledger to the bank at L4                                                                                  | E36 Vibe Coding Bank Depth                     | P1 | Yes       |
| QUIZ-468 | Grow the Vibe Coding bank, round 1 of five                                                                                    | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-469 | Offer the Vibe Coding topics in the picker                                                                                    | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-470 | Grow the Vibe Coding bank, round 2 of five                                                                                    | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-471 | Grow the Vibe Coding bank, round 3 of five                                                                                    | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-472 | Grow the Vibe Coding bank, round 4 of five                                                                                    | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-473 | Grow the Vibe Coding bank, round 5 of five                                                                                    | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-474 | Group the Agent Specs & Planning bank into categories                                                                         | E37 Agent Specs & Planning Bank Depth          | P2 | Yes        |
| QUIZ-475 | Hold the Agent Specs & Planning tiers level and ratchet a per-category floor                                                  | E37 Agent Specs & Planning Bank Depth          | P2 | Yes        |
| QUIZ-476 | Take the Agent Specs & Planning ledger to L3                                                                                  | E37 Agent Specs & Planning Bank Depth          | P1 | Yes        |
| QUIZ-477 | Harvest the folklore the Agent Specs & Planning distractors need                                                              | E37 Agent Specs & Planning Bank Depth          | P2 | Yes        |
| QUIZ-478 | Evidence for the thinnest Agent Specs & Planning categories                                                                   | E37 Agent Specs & Planning Bank Depth          | P2 | Yes        |
| QUIZ-479 | Take the remaining Agent Specs & Planning categories to the gate                                                              | E37 Agent Specs & Planning Bank Depth          | P2 | Yes        |
| QUIZ-480 | Map the Agent Specs & Planning ledger to the bank at L4                                                                       | E37 Agent Specs & Planning Bank Depth          | P1 | Yes        |
| QUIZ-481 | Grow the Agent Specs & Planning bank, round 1 of five                                                                         | E37 Agent Specs & Planning Bank Depth          | P2 | Yes        |
| QUIZ-482 | Offer the Agent Specs & Planning topics in the picker                                                                         | E37 Agent Specs & Planning Bank Depth          | P2 | Yes        |
| QUIZ-483 | Grow the Agent Specs & Planning bank, round 2 of five                                                                         | E37 Agent Specs & Planning Bank Depth          | P2 | Yes        |
| QUIZ-484 | Grow the Agent Specs & Planning bank, round 3 of five                                                                         | E37 Agent Specs & Planning Bank Depth          | P2 | Yes        |
| QUIZ-485 | Grow the Agent Specs & Planning bank, round 4 of five                                                                         | E37 Agent Specs & Planning Bank Depth          | P2 | Yes        |
| QUIZ-486 | Grow the Agent Specs & Planning bank, round 5 of five                                                                         | E37 Agent Specs & Planning Bank Depth          | P2 | Yes        |
| QUIZ-487 | Two AI ledgers grade the same long-context and retrieval findings                                                             | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-488 | Stems written before E27 and E28 exceed the friction budget                                                                   | E28 Context & Retrieval Bank Depth             | P3 | Yes       |
| QUIZ-489 | A Context & Retrieval question keys the wrong answer                                                                          | E28 Context & Retrieval Bank Depth             | P2 | Yes       |
| QUIZ-490 | A citation test fails at random although every question it draws is cited                                                     | E28 Context & Retrieval Bank Depth             | P3 | No        |
| QUIZ-493 | Three AI ledgers grade findings that the AI workflow ledger also grades                                                       | E31 Reviewing AI-Generated Code Bank Depth     | P2 | Yes       |
| QUIZ-494 | Four AI ledgers grade findings that a neighbouring AI ledger also grades                                                      | E31 Reviewing AI-Generated Code Bank Depth     | P2 | No        |
| QUIZ-495 | The friction gate does not read a setup split across string parts                                                             | E31 Reviewing AI-Generated Code Bank Depth     | P3 | No        |
| QUIZ-496 | The option gate flags "is often" as a passive verb                                                                            | E31 Reviewing AI-Generated Code Bank Depth     | P3 | No        |
| QUIZ-497 | The grade-the-claim questioner test exceeds the test timeout                                                                  | E31 Reviewing AI-Generated Code Bank Depth     | P3 | No        |
| QUIZ-552 | Research the next Agents & Tool Use pass before the bank grows past 400                                                       | E34 Agents & Tool Use Bank Depth               | P3 | Yes       |
| QUIZ-651 | Take Checking, Production and Whole-App Vibe Coding lines to the gate                                                         | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-652 | Rekey the MirrorCode question in the Vibe Coding senior tier                                                                  | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
| QUIZ-653 | Rekey the pasted-task question in the Vibe Coding senior tier                                                                 | E36 Vibe Coding Bank Depth                     | P2 | Yes       |
