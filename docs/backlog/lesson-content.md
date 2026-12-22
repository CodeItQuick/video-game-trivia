# Backlog — Lesson Content

> Epics: E39, E41, E42, E52, E53, E54, E55, E56, E57, E58, E59. The index of all epics and the rules are in [README.md](README.md).

---

## E39 — Prompting Lessons

**E39 is complete, 2026-11-08.** Prompting has 35 lessons. Only the eight claims held for QUIZ-493 and ADR 0003 have no lesson. QUIZ-565 to QUIZ-576 wrote them in twelve batches, and the coordinator read each flagged sentence against its claim row. The runs added 15 gaps to `writing-a-lesson`, most on how to date a finding whose row names no model. They also found two lesson list defects, QUIZ-577 and QUIZ-578, and sixteen ledger rows with no model, QUIZ-579. All three are fixed. QUIZ-580 named the model behind the last such row, `-130`, from a paper that cites its source.

Filed on 2026-11-08, after E38 finished the Agents & Tool Use lessons. The user
asked for a plan to write lessons for the Prompting bank.

**The measure.** `claims-without-lesson.mjs prompting` lists 163 claims, and
Prompting has no lesson. Eight claims stay out: `-20`, `-21`, `-23`, `-24`,
`-26` and `-28` wait on QUIZ-493, and `-73` and `-74` belong to other
ledgers under ADR 0003. That leaves 155 claims in 35 lessons and 12 batches.
`docs/notes/2026-11-08-prompting-lesson-plan.md` holds the lessons, the
claims, the myths and the risks.

**Rules.** Each batch follows `writing-a-lesson` as E38 did. The batches stay
local, and the user reads them before the push, as the user decided for E38
(lesson decision log, entry 67). Each sentence keeps the model generation of its
row, because the prompting ledger requires one on every claim.

**Value:** a Prompting player can read a lesson before a sitting, and each
question on a lesson claim links to its lesson.

---

### QUIZ-565 · Write the chain of thought lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `027e19e` and `abbe27c`. Three `prompting` lessons in the new `domain/src/lessons/prompting.ts`: `when-chain-of-thought-helps` (table, claims -01, -02, -03, -04, -80, -82, myth -33, 784 words), `asking-a-modern-model-to-reason` (flow, -07, -78, -79, -84, 660 words) and `what-inside-a-chain-matters` (table, -05, -06, -81, -83, 718 words). -04 moved from lesson 2 to lesson 1. The batch changed eleven sentences in its own read, and the coordinator read changed three (log entries 160 to 174). The Prompting branch lists the lessons, and a question on -07 links to its lesson. `writing-a-lesson` carries the three gaps of this run. No page scrolls sideways at 375 px. The look found QUIZ-577 and QUIZ-578 on the lesson list, and the read found QUIZ-579 in the ledger.
**Discovered by:** planning the Prompting lessons on 2026-11-08, after E38.

Lessons 1, 2 and 3 of `docs/notes/2026-11-08-prompting-lesson-plan.md`: When chain of thought helps, Asking a modern model to reason, and What inside a chain matters. The plan table names the claims and the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**This batch opens a new area file.** Add `domain/src/lessons/prompting.ts`,
wire it into `domain/src/lessons/index.ts`, and check that a Prompting
question links to its lesson on the page.

**Value alone:** Prompting gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation of its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A Prompting question on a lesson claim links to that lesson
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found

**Commit:** `! C Add the chain of thought lessons`

---

### QUIZ-566 · Write the self-consistency and faithfulness lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `e5b48ee` and `68478c4`. Three `prompting` lessons: `sampling-many-chains` (table, claims -08, -186, -187, 624 words), `is-the-stated-reason-the-real-reason` (bars, -47, -48, -49, -182, -184, myth -51, 795 words) and `can-training-make-reasoning-faithful` (table, -50, -152, -179, -183, 674 words). No claim moved. The batch changed thirteen sentences in its own read, and the coordinator read changed one (log entries 175 to 188). `writing-a-lesson` carries the one gap of this run. No page scrolls sideways at 375 px. `-49` and `-50` joined QUIZ-579, because they give a study year and no model.
**Depends on:** QUIZ-565
**Discovered by:** planning the Prompting lessons on 2026-11-08, after E38.

Lessons 4, 5 and 6 of `docs/notes/2026-11-08-prompting-lesson-plan.md`: Sampling many chains, Is the stated reason the real reason, and Can training make reasoning faithful. The plan table names the claims and the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Prompting gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation of its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found

**Commit:** `! C Add the self-consistency and faithfulness lessons`

---

### QUIZ-567 · Write the reasoning trace and format lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `5df7285` and `81932ef`. Three `prompting` lessons: `reading-a-models-reasoning` (bars, claims -151, -177, -180, -181, -185, myth -124, 888 words), `how-much-format-moves-a-model` (table, -13, -14, -36, -154, -155, myth -170, 899 words) and `same-request-different-words` (table, -19, -107, -108, -109, -110, 831 words). No claim moved. The coordinator read changed one sentence (log entries 189 to 201). `writing-a-lesson` carries the two gaps of this run. No page scrolls sideways at 375 px. `-14`, `-19` and `-185` joined QUIZ-579.
**Depends on:** QUIZ-566
**Discovered by:** planning the Prompting lessons on 2026-11-08, after E38.

Lessons 7, 8 and 9 of `docs/notes/2026-11-08-prompting-lesson-plan.md`: Reading a model's reasoning, How much format moves a model, and Same request, different words. The plan table names the claims and the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Prompting gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation of its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found

**Commit:** `! C Add the reasoning trace and format lessons`

---

### QUIZ-568 · Write the prompt sensitivity lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `e1748d2` and `af40966`. Three `prompting` lessons: `what-sensitivity-does-to-a-score` (table, claims -16, -71, -72, -111, -114, 812 words), `making-a-prompt-less-fragile` (flow, -113, -115, -153, 674 words) and `wording-and-structure-that-help` (table, -112, -156, -171, -172, -173, 784 words). -111 moved from lesson 11 to lesson 10. The coordinator read changed one sentence (log entries 202 to 216). `writing-a-lesson` carries the one gap of this run. No page scrolls sideways at 375 px. `-16` joined QUIZ-579.
**Depends on:** QUIZ-567
**Discovered by:** planning the Prompting lessons on 2026-11-08, after E38.

Lessons 10, 11 and 12 of `docs/notes/2026-11-08-prompting-lesson-plan.md`: What sensitivity does to a score, Making a prompt less fragile, and Wording and structure that help. The plan table names the claims and the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Prompting gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation of its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found

**Commit:** `! C Add the prompt sensitivity lessons`

---

### QUIZ-569 · Write the few-shot example lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `edc83a4` and `6682983`. Three `prompting` lessons: `choosing-few-shot-examples` (table, claims -93, -94, -95, -98, -146, 804 words), `what-examples-teach` (flow, -17, -142, -143, -150, 639 words) and `how-many-examples` (table, -96, -97, -141, -144, -145, -157, myth -125, 843 words). -93 moved from lesson 14 to 13, and -141 from lesson 13 to 15. The first agent stalled and was stopped, and a second run wrote the batch. The coordinator read changed one sentence (log entries 217 to 228). `writing-a-lesson` carries the one gap of this run. No page scrolls sideways at 375 px. `-17` joined QUIZ-579.
**Depends on:** QUIZ-568
**Discovered by:** planning the Prompting lessons on 2026-11-08, after E38.

Lessons 13, 14 and 15 of `docs/notes/2026-11-08-prompting-lesson-plan.md`: Choosing few-shot examples, What examples teach, and How many examples. The plan table names the claims and the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Prompting gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation of its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found

**Commit:** `! C Add the few-shot example lessons`

---

### QUIZ-570 · Write the instruction lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `488d1c7` and `cbd5136`. Three `prompting` lessons: `how-many-rules-a-prompt-holds` (table, claims -35, -174, -175, -176, 787 words), `specific-is-not-the-same-as-long` (table, -34, -37, -38, -149, -178, myth -77, 797 words) and `prompts-for-code` (table, -30, -147, -148, 633 words). No claim moved. The batch changed four sentences in its own read, and the coordinator read changed none (log entries 229 to 240). `writing-a-lesson` carries the one gap of this run. No page scrolls sideways at 375 px. `-30` joined QUIZ-579.
**Depends on:** QUIZ-569
**Discovered by:** planning the Prompting lessons on 2026-11-08, after E38.

Lessons 16, 17 and 18 of `docs/notes/2026-11-08-prompting-lesson-plan.md`: How many rules a prompt holds, Specific is not the same as long, and Prompts for code. The plan table names the claims and the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Prompting gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation of its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found

**Commit:** `! C Add the instruction lessons`

---

### QUIZ-571 · Write the persona lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `f3c2b9f` and `27d620e`. Three `prompting` lessons: `what-an-expert-persona-does` (table, claims -39, -41, -85, -87, -131, myth -42, 875 words), `when-a-persona-hurts` (flow, -40, -86, -89, -90, 798 words) and `persona-wording-and-simulated-people` (table, -88, -91, -92, 698 words). No claim moved. Lesson 20 states -86 and -90 with their models and picks neither. The coordinator read changed one sentence (log entries 241 to 254). `writing-a-lesson` carries the one gap of this run. No page scrolls sideways at 375 px.
**Depends on:** QUIZ-570
**Discovered by:** planning the Prompting lessons on 2026-11-08, after E38.

Lessons 19, 20 and 21 of `docs/notes/2026-11-08-prompting-lesson-plan.md`: What an expert persona does, When a persona hurts, and Persona wording and simulated people. The plan table names the claims and the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Prompting gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation of its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found

**Commit:** `! C Add the persona lessons`

---

### QUIZ-572 · Write the tone lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commit `28348f0`. Three `prompting` lessons: `politeness-and-tone` (table, claims -43, -44, -130, myth -46, 740 words), `emotion-tips-and-threats` (table, -116, -117, -119, -120, -126, myth -121, 799 words) and `pressure-and-authority` (table, -127, -128, -129, myth -122, 717 words). No claim moved. The coordinator read changed one sentence (log entries 255 to 268). No new skill gap. No page scrolls sideways at 375 px. `-130` joined QUIZ-579.
**Depends on:** QUIZ-571
**Discovered by:** planning the Prompting lessons on 2026-11-08, after E38.

Lessons 22, 23 and 24 of `docs/notes/2026-11-08-prompting-lesson-plan.md`: Politeness and tone, Emotion, tips and threats, and Pressure and authority. The plan table names the claims and the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Prompting gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation of its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found

**Commit:** `! C Add the tone lessons`

---

### QUIZ-573 · Write the multi-turn lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commit `0749188`. Three `prompting` lessons: `lost-across-turns` (flow, claims -58, -59, -61, -100, -104, myth -62, 865 words), `instructions-fade-over-turns` (bars, -60, -99, -158, -160, -161, 737 words) and `feedback-topics-and-stale-requirements` (table, -101, -106, -159, -162, -163, 747 words). No claim moved, and no claim repeats `later-turn-breaks` or `rules-fade-in-session`. The coordinator read changed no sentence (log entries 269 to 282). No new skill gap. No page scrolls sideways at 375 px.
**Depends on:** QUIZ-572
**Discovered by:** planning the Prompting lessons on 2026-11-08, after E38.

Lessons 25, 26 and 27 of `docs/notes/2026-11-08-prompting-lesson-plan.md`: Lost across turns, Instructions fade over turns, and Feedback, topics and stale requirements. The plan table names the claims and the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Prompting gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation of its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found

**Commit:** `! C Add the multi-turn lessons`

---

### QUIZ-574 · Write the long run and technique age lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `5a622aa` and `a8fe304`. Three `prompting` lessons: `agent-drift-over-long-runs` (flow, claims -64, -65, -67, -68, -69, myth -70, 765 words), `retrieval-handoffs-and-branches` (table, -63, -102, -105, 699 words) and `prompting-techniques-age` (table, -09, -10, -118, -165, -191, 897 words). No claim moved, and no claim repeats an `agentic_coding` lesson. The coordinator read cut one sentence (log entries 283 to 297). `writing-a-lesson` carries the one gap of this run. No page scrolls sideways at 375 px. `-09` and `-10` joined QUIZ-579.
**Depends on:** QUIZ-573
**Discovered by:** planning the Prompting lessons on 2026-11-08, after E38.

Lessons 28, 29 and 30 of `docs/notes/2026-11-08-prompting-lesson-plan.md`: Agent drift over long runs, Retrieval, handoffs and branches, and Prompting techniques age. The plan table names the claims and the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Prompting gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation of its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found

**Commit:** `! C Add the long run and technique age lessons`

---

### QUIZ-575 · Write the portability lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `b827669` and `79a9392`. Three `prompting` lessons: `prompts-do-not-travel-between-models` (table, claims -15, -56, -139, -140, myth -32, 785 words), `a-model-upgrade-breaks-prompts` (flow, -164, -166, -167, -168, myth -169, 850 words) and `prompting-or-fine-tuning` (table, -11, -188, -189, -190, -192, 849 words). No claim moved. Lesson 33 states -11 and -189 with their models and picks no winner. The coordinator read changed no sentence (log entries 298 to 312). `writing-a-lesson` carries the one gap of this run. No page scrolls sideways at 375 px. `-15` joined QUIZ-579.
**Depends on:** QUIZ-574
**Discovered by:** planning the Prompting lessons on 2026-11-08, after E38.

Lessons 31, 32 and 33 of `docs/notes/2026-11-08-prompting-lesson-plan.md`: Prompts do not travel between models, A model upgrade breaks prompts, and Prompting or fine-tuning. The plan table names the claims and the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Prompting gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation of its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found

**Commit:** `! C Add the portability lessons`

---

### QUIZ-576 · Write the prompt authorship lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `deb6059` and `db4b12a`. Two `prompting` lessons: `machine-written-prompts` (table, claims -12, -137, -138, -193, 786 words) and `what-makes-someone-good-at-prompting` (table, -29, -132, -133, -134, -135, -136, myth -123, 891 words). -133 moved from lesson 34 to lesson 35. The coordinator read changed no sentence (log entries 313 to 325). `writing-a-lesson` carries the one gap of this run. No page scrolls sideways at 375 px. `claims-without-lesson.mjs prompting` now lists only the eight claims held for QUIZ-493 and ADR 0003.
**Depends on:** QUIZ-575
**Discovered by:** planning the Prompting lessons on 2026-11-08, after E38.

Lessons 34 and 35 of `docs/notes/2026-11-08-prompting-lesson-plan.md`: Machine-written prompts and What makes someone good at prompting. The plan table names the claims and the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Prompting gains two lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation of its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found

**Commit:** `! C Add the prompt authorship lessons`

---

### QUIZ-577 · Put a space before the question count on the lesson list
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Shipped:** commits `8ac9367` and `e59289d` (bundle). The question count in `LessonList.vue` carries `ml-2`, so it sits 8 px from its title at 1280 and 375 px. A test fails without the class. The frontend has 872 tests, and all pass. The build passes.
**Discovered by:** the QUIZ-565 screenshots on 2026-11-08. On the lesson list, the question count runs into the lesson title with no space: "When chain of thought helps17 questions". It shows at 1280 px and at 375 px. The template in `frontend/src/features/lessons/LessonList.vue` puts the space inside the span, and the space is lost in rendering.

**Value alone:** a reader can read the title and the count of each lesson as two items.

**Acceptance Criteria:**
- The lesson list shows a gap between each title and its question count at 1280 px and at 375 px
- A test fails if the gap is removed

---

### QUIZ-578 · Center the lesson list like the lesson page
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Shipped:** commits `8ac9367` and `e59289d` (bundle). The lesson list uses the `max-w-3xl mx-auto` column of the lesson page: 768 px wide and centered at 1280 px, and 343 px at 375 px with no sideways scroll. A test fails without the classes.
**Discovered by:** the QUIZ-565 screenshots on 2026-11-08. At desktop width the lesson list sits on the left of the page, and the lesson page sits in a centered column (`a0536b2`). A reader moves between a left list and a centered page.

**Value alone:** the list and the lessons share one column at desktop width.

**Acceptance Criteria:**
- At 1280 px the lesson list uses the same centered column as the lesson page
- At 375 px nothing changes, and no page scrolls sideways

---

### QUIZ-579 · Name the model generation on the prompting rows that lack one
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commit `4a2bdd3`. Sixteen prompting boundaries now name the models that their sources measured, each confirmed from a fetched paper or abstract: -02 to -06, -09, -10, -14 to -17, -19, -30, -49, -50 and -185. -49 says what its source gives, RLHF-tuned dialog models from 810M to 175B parameters. The lessons name these models in place of a publication year. `validate-ledger.mjs` passes, and `citation-entry-diff.mjs --area prompting` reads 0 added, 40 changed and 0 removed, all on boundary lines. Domain 527/527, server 329/329, lint 0 (log entries 326 and 327). -130 is unchanged, because its source text could not be fetched, and QUIZ-580 holds it.
**Discovered by:** QUIZ-565 on 2026-11-08. The prompting ledger requires that every claim names the model generation it was measured on (`evidence-based-practice-questions`, Scope). `prompting-02`, `-03`, `-04`, `-05` and `-06` name none, and `-06` says only "two frontier models of the time". QUIZ-566 found two more: `-49` and `-50` give a study year and no model. QUIZ-567 found three more: `-14` says only "open models", `-19` says only "seven models", and `-185` gives a year and no model. QUIZ-568 found `-16`, which gives neither a model nor a year. QUIZ-569 found `-17`, which says only "open models". QUIZ-570 found `-30`, which says only "eight models". QUIZ-572 found `-130`, which gives a year and no model. QUIZ-574 found `-09` and `-10`, which give neither, and QUIZ-575 found `-15`. The lessons date these findings by the year that the source was published (lesson decision log, entry 164).

**The cost:** a reader cannot tell whether these findings still hold on current models, and a lesson can give only a publication year.

**Value alone:** each of the five rows says which models it measured, and the lessons can name them.

**Acceptance Criteria:**
- Each of these boundaries names the models or the model generation, from the source
- `validate-ledger.mjs` passes for `prompting.md`
- `citation-entry-diff.mjs --area prompting` reads 0 removed
- Any lesson sentence that gives a publication year for these rows is updated to the model generation

---

### QUIZ-580 · Name the models behind prompting-130
**Type:** Tech Debt | **Priority:** P4 | **Status:** ✅ Done
**Shipped:** commit `fe35506`. The `-130` boundary names DistilGPT2, from a 2026 paper that cites the study (arXiv 2604.16275, section II), because the primary text could not be fetched. The boundary says where the model name comes from. `politeness-and-tone` names DistilGPT2 and says that the result covers it only. `validate-ledger.mjs` passes, and `citation-entry-diff.mjs --area prompting` reads 0 added, 3 changed and 0 removed, all on the boundary of the three questions that key `-130` (log entries 328 and 329).
**Discovered by:** QUIZ-579 on 2026-11-08. `prompting-130` (polite prompts mainly change the style of the answer) gives a year and no model. Its source [137] names no model in the Consensus abstract, and the IEEE and DOI pages returned empty, so QUIZ-579 left the row unchanged. The lesson `politeness-and-tone` dates the finding as a 2025 study.

**Value alone:** the last prompting row without a model generation gets one, or a recorded reason why the source names none.

**Acceptance Criteria:**
- The `-130` boundary names the models from the full text of [137], or says that the source names none
- `validate-ledger.mjs` passes for `prompting.md`
- `citation-entry-diff.mjs --area prompting` reads 0 removed

---

## E41 — Prompting Lesson Order

**E41 is complete, 2026-11-09.** The user accepted the reading order. The Prompting list shows six groups in a reading order: Prompt Format & Wording, Instructions & Examples, Personas & Tone, Chain of Thought & Faithfulness, Multi-Turn & Long Runs, and Technique Choice & Portability. `groups.ts` holds the order, so a new order is one edit. Two sentences that named a neighbor changed.

Filed on 2026-11-09, after E40. The user asked for the Prompting lessons to be
grouped, and then put in a logical order.

**The measure.** The Prompting list shows 35 cards in one run, in the order of
`domain/src/lessons/prompting.ts`. That order is the plan order of E39, which
followed the batches. `docs/notes/2026-11-08-prompting-lesson-plan.md` already
gives each lesson one of the six bank categories of
`domain/src/prompting_questions/prompting-categories.ts`, from Chain of Thought
& Faithfulness to Technique Choice & Portability. The page does not show them.

**The cost of an order.** The lesson text refers to its neighbors. In
`prompting.ts`, 7 sentences open with "The previous lesson" or "The last
lesson", and about 28 close with "the next lesson covers that". Each one is true
only in the present order, so a new order must read each one again.

**Order.** QUIZ-584 groups the lessons and keeps the present order inside each
group, so no sentence changes. QUIZ-585 decides the order of the groups and of
the lessons in each group, and the user reads it before it is applied. QUIZ-586
applies it and fixes each sentence that names a neighbor.

**Not in scope.** The Agents & Tool Use list stays as it is, because the user
asked for Prompting. A "Next lesson" link on the lesson page is a separate
feature.

**Value:** a player reads the Prompting lessons as six topics in a path, in
place of 35 cards in batch order.

---

### QUIZ-584 · Group the Prompting lessons under their categories
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `0e93410`, `aa7e44b` and `ef6eb17` (bundle). `domain/src/lessons/groups.ts` holds the six Prompting groups, each titled from `PROMPTING_CATEGORIES`. `LessonSummary` carries `group`, and `lessonSummaries` returns the lessons in group order. `LessonList.vue` draws a heading where the group changes. The domain build fails a lesson in no group, a lesson in two, and an unknown id. The Agents & Tool Use list has no group and draws 26 cards under no heading. At 1280 px and 375 px no page scrolls sideways. `0e93410` used `Array.prototype.at`, which the frontend lib target does not type, so `npm run build` failed there while the tests passed. `aa7e44b` fixes it.
**Discovered by:** the user, on 2026-11-09, after E40 put the 35 Prompting lessons on cards.

Add `domain/src/lessons/groups.ts`: for each area that has groups, a list of
groups, each with a title and its lesson ids in order. Prompting gets the six
groups of the plan table, with the lessons in their present order. The lesson
list endpoint returns the groups with the summaries, and `LessonList.vue`
draws a heading for each group above its cards. An area with no groups, such
as `agentic_coding`, draws one run of cards as today.

**One list holds both the group and the order**, so QUIZ-586 changes the order
by editing this list alone.

**Value alone:** the Prompting list reads as six topics, with no change to any
lesson text.

**Acceptance Criteria:**
- Each Prompting lesson is in exactly one group, and the domain build fails a lesson in no group or in two
- The six group titles are the six category names of `prompting-categories.ts`
- The list draws each group heading above its cards, in the order of the list
- The Agents & Tool Use list does not change
- At 375 px and 1280 px the page has no sideways scroll

**Commit:** `! F Group the Prompting lessons under their categories`

---

### QUIZ-585 · Decide the reading order of the Prompting lessons
**Type:** Spike | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `d72c751`, `334aeaf` and `6269911`. "The reading order" in `docs/notes/2026-11-08-prompting-lesson-plan.md` puts Prompt Format & Wording first and moves Chain of Thought & Faithfulness from first to fourth, with one reason for each move. The order inside each group stays, because each group runs as a chain of "the next lesson covers that" sentences. The note lists the 47 sentences that name another lesson, and 7 more that QUIZ-586 found. Two become false. QUIZ-586 applied the order before the user read it, so commit `abb21d3` reopened this ticket. The user accepted the order on 2026-11-09.
**Depends on:** QUIZ-584
**Discovered by:** planning E41 on 2026-11-09. The present order follows the E39 batches, not what a reader needs first.

Write the order in a new section of
`docs/notes/2026-11-08-prompting-lesson-plan.md`: the six groups in order, and
the lessons in order in each group. Give one reason for each move. A lesson
that the text of another lesson builds on comes first. List each sentence of
`prompting.ts` that names a neighbor, and say whether the new order keeps it
true.

**Stop here.** The user reads the order before QUIZ-586 applies it, as the user
read each lesson batch in E39.

**Value alone:** the user can accept or change the order before any file
changes.

**Acceptance Criteria:**
- The note gives the order of the six groups and of the lessons in each group
- Each move from the present order has one reason
- The note lists each sentence that names a neighbor, with its new state: true, false or changed
- The user accepts the order

**Commit:** `. s Decide the reading order of the Prompting lessons`

---

### QUIZ-586 · Put the Prompting lessons in their reading order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commit `50febc7`. The Chain of Thought group moves to fourth in `groups.ts`. Two closing sentences now name the right neighbor: `pressure-and-authority` names when chain of thought helps, and `reading-a-models-reasoning` names long multi-turn conversations. The first wording put that lesson at 901 words, so it was cut. No lesson id or claim changed. Domain 533/533, server 329/329, frontend 876/876, lint 0. The list draws the six headings in the new order at 1280 px and 375 px, with no sideways scroll.
**Depends on:** QUIZ-585
**Discovered by:** planning E41 on 2026-11-09.

Apply the order of QUIZ-585 to the Prompting groups in `groups.ts`. Change each
sentence that the note marks false, so that it names the right neighbor, or
names no neighbor. Do not move the lessons in `prompting.ts`, because the
groups list holds the order.

**Value alone:** the Prompting list reads in a path, and each sentence that
names a neighbor is true.

**Acceptance Criteria:**
- The list shows the groups and lessons in the order of the note
- Each sentence that names a neighbor is true in the new order
- `npm run build` in `domain/` exits 0, so each changed lesson stays within 600 to 900 words and 3 to 5 sentences a paragraph
- The lesson ids and the claims of each lesson do not change
- At 375 px and 1280 px the page has no sideways scroll

**Commit:** `! C Put the Prompting lessons in their reading order`

---

## E42 — Agents & Tool Use Lesson Order

**E42 is complete, 2026-11-09.** The Agents & Tool Use list shows six groups in a reading order that follows one agent run, from Agent Loops & Tools to Multi-Agent Coordination. The user accepted the order before it was applied, and no lesson text changed.

Filed on 2026-11-09, after E41. The user asked for the same grouping and order
for the Agents & Tool Use lessons that E41 gave the Prompting lessons.

**The measure.** The Agents & Tool Use list shows 26 cards under no heading, in
the order of `domain/src/lessons/agentic_coding.ts`. E41 already built the
mechanism: `domain/src/lessons/groups.ts` holds the groups and their order, the
summary carries its group, the list draws a heading for each group, and the
domain build fails a lesson in no group or in two. So this epic changes data
and lesson text, and no code.

`docs/notes/2026-11-08-agentic-coding-lesson-plan.md` gives 23 of the 26
lessons one of the six categories of
`domain/src/agentic_coding_questions/agentic-coding-categories.ts`. The three
lessons of QUIZ-542 and QUIZ-550 came before that plan and have none:
`tool-selection` (claims -26, -31 and `llm_apis-01`), `later-turn-breaks` (-12
and -13) and `group-of-agents` (-21 to -23 and -25).

**The cost of an order.** 51 sentences in `agentic_coding.ts` name a lesson.
Most say "this lesson" or name another lesson by its topic, so they stay true
in any order. Two name a position: `what-a-benchmark-score-hides` says the next
lesson in the branch audits a benchmark, and `enforce-it-do-not-ask-for-it`
says "The next lesson, on monitors and confinement". The order decides
whether those two stay true.

**Order.** As E41: QUIZ-587 groups, QUIZ-588 decides the order and stops for
the user, and QUIZ-589 applies it.

**Value:** a player reads the Agents & Tool Use lessons as six topics in a path,
in place of 26 cards in batch order.

---

### QUIZ-587 · Group the Agents & Tool Use lessons under their categories
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commit `cd7f8a0`. An `agentic_coding` entry in `domain/src/lessons/groups.ts` holds the six groups in the order of `AGENTIC_CODING_CATEGORIES`, with the lessons in plan order. `tool-selection` goes under Agent Loops & Tools (1 keyed question), `later-turn-breaks` under Delegation & Oversight (5 of its 8 keyed questions), and `group-of-agents` under Multi-Agent Coordination (13 of 13), each logged in "The groups" of the plan note. A domain test checks the six titles on real data. The server test of `/api/lessons` read the first lesson and now finds `tool-selection` by id. Domain 534/534, server 329/329, frontend 876/876. At 1280 px and 375 px the list shows six headings and no sideways scroll.
**Discovered by:** the user, on 2026-11-09, after E41 grouped the Prompting lessons.

Add an `agentic_coding` entry to `lessonGroups` in `domain/src/lessons/groups.ts`,
with the six groups in the order of `AGENTIC_CODING_CATEGORIES` and the lessons
in plan order. Place the three lessons that the plan does not name in the
category that the first tag of their keyed questions names, and log each
placement in the plan note.

**Value alone:** the Agents & Tool Use list reads as six topics, with no change
to any lesson text.

**Acceptance Criteria:**
- Each of the 26 lessons is in exactly one group, so the domain build passes
- The six group titles are the six names of `agentic-coding-categories.ts`
- `tool-selection`, `later-turn-breaks` and `group-of-agents` each sit in a group, with the reason in the plan note
- A domain test checks the six titles in order on real data
- At 375 px and 1280 px the list shows six headings and no sideways scroll

**Commit:** `! C Group the Agents & Tool Use lessons under their categories`

---

### QUIZ-588 · Decide the reading order of the Agents & Tool Use lessons
**Type:** Spike | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `9855cd4` and `ce4e354`. "The reading order" in `docs/notes/2026-11-08-agentic-coding-lesson-plan.md` follows one agent run: Agent Loops & Tools, Context Files & Memory, Delegation & Oversight, Verification & Benchmarks, Guardrails & Permissions, and Multi-Agent Coordination. Three groups reorder inside, each with one reason. Four sentences name another lesson, and all four stay true. The user accepted the order on 2026-11-09, before QUIZ-589 applied it.
**Depends on:** QUIZ-587
**Discovered by:** planning E42 on 2026-11-09. The present order follows the category order of the bank, not what a reader needs first.

Write the order in a new section of
`docs/notes/2026-11-08-agentic-coding-lesson-plan.md`, as E41 did for
Prompting: the six groups in order, the lessons in order in each group, one
reason for each move, and the state of each sentence that names a position.
Search for other phrases that name a lesson too, such as "The lesson on", as
QUIZ-586 found seven that a first search missed.

**Stop here.** The user reads the order before QUIZ-589 applies it. Do not
apply it in the same run, as E41 did.

**Value alone:** the user can accept or change the order before any file
changes.

**Acceptance Criteria:**
- The note gives the order of the six groups and of the lessons in each group
- Each move from the present order has one reason
- The note lists each sentence that names a position, with its new state: true, false or changed
- The user accepts the order in a message

**Commit:** `. s Decide the reading order of the Agents & Tool Use lessons`

---

### QUIZ-589 · Put the Agents & Tool Use lessons in their reading order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commit `df55b77`. The `agentic_coding` groups in `groups.ts` follow the accepted order, and `/api/lessons?area=agentic_coding` serves the 26 lessons in it. No lesson text, id or claim changed: `what-a-benchmark-score-hides` still comes before `auditing-an-agent-benchmark`, and `enforce-it-do-not-ask-for-it` before `monitors-confinement-and-their-cost`. Domain 534/534, server 329/329, frontend 876/876, lint 0. At 1280 px and 375 px the list shows the six headings in the new order with no sideways scroll.
**Depends on:** QUIZ-588
**Discovered by:** planning E42 on 2026-11-09.

Apply the accepted order to the `agentic_coding` groups in `groups.ts`. Change
each sentence that the note marks false, so that it names the right neighbor or
no neighbor. Keep each changed lesson within 600 to 900 words: QUIZ-586 put a
lesson at 901 words with a longer close.

**Value alone:** the Agents & Tool Use list reads in a path, and each sentence
that names a position is true.

**Acceptance Criteria:**
- The list shows the groups and lessons in the accepted order
- Each sentence that names a position is true in the new order
- `npm run build` in `domain/` exits 0
- The lesson ids and the claims of each lesson do not change
- At 375 px and 1280 px the page has no sideways scroll

**Commit:** `! C Put the Agents & Tool Use lessons in their reading order`

---

### QUIZ-590 · The prompting ledger still grades the quality of AI-written code
**Type:** Tech Debt | **Priority:** P2
**Discovered by:** QUIZ-493 on 2026-11-09, while it settled the productivity
rows. Its ticket named only the rows that duplicate `ai_workflow`.

ADR 0003 says that two banks may not own one subject. These `prompting` rows
grade the quality of AI-written code, which `ai_code_review` and
`code_quality` own:

- `prompting-73` grades the same finding as `ai_code_review-06`: 22.7 percent
  of AI-introduced issues survive, from the same 302,600 commits.
- `prompting-74` and `-76` grade agent code survival, which
  `ai_code_review-56` grades as `contested` from the same survival analysis.
- `prompting-26`, `-27` and `-75` grade repository quality costs,
  evolvability and code-level differences. `ai_code_review` left out a
  finding in pass 8 because `prompting-26` grades it.

**The cost:** a regrade in one ledger leaves the other unchanged, and
`prompting-73` and `ai_code_review-06` can show a player two grades for one
finding. Three prompting questions, `senior.ts#9` and `#10` and
`staff.ts#4`, stay tagged provisionally.

**Acceptance Criteria:**
- Each row has one owning ledger, recorded in both ledger headers
- The other ledger retires its row. Its questions are rewritten in place,
  never moved
- `citation-entry-diff.mjs` reads 0 changed for each touched area
- `validate-ledger.mjs` passes for every touched ledger

---

### QUIZ-591 · The ai_governance ledger header still gives productivity to prompting
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** QUIZ-410 on 2026-11-09, while it read every AI ledger
header before it drew the AI-Assisted Workflow lines.

The header of `docs/research/practice/ai_governance.md` says that the
productivity and quality effects of AI-assisted coding belong to `prompting`
and `code_quality`. QUIZ-493 gave measured productivity to `ai_workflow` and
retired the `prompting` rows. **The cost:** the next author who reads that
header to draw a seam under ADR 0003 sends a productivity claim to the wrong
ledger.

**Acceptance Criteria:**
- The header names `ai_workflow` as the owner of measured productivity
- `validate-ledger.mjs` passes for `ai_governance`

---

### QUIZ-592 · The game citation test failed once in a full domain run
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-10. The senior tester stem at index 30 read "What did the data show?", the same as a stem in `software_craftsperson.ts`. The citation file keys on the stem, so the Code Quality entry overwrote the senior tester's own claim. The stem now reads "What did the data on hard-to-test classes show?", and the regenerated citations give it `software_testing-77`. 20 consecutive runs of `game.test.ts` pass. The other shared stems belong to QUIZ-247.
**Discovered by:** QUIZ-410 on 2026-11-09. One full `npm test -- --run` in
`domain/` failed it, and the next full run and a run of the test alone passed.

`domain/tests/game.test.ts`, "getLastQuestionDetails() carries citations for
a researched bank", asks until a cited question comes up, at most 200 times.
The failure output was not kept, so the cause is not known.

**Cause, found 2026-11-10 (QUIZ-622):** the test is right, and the product is wrong. `senior_tester.ts` and `code_quality_questions/software_craftsperson.ts` share four generic stems, among them "How large was the study?". Citations key on the stem, so a senior tester question with that stem shows `code_quality-79` as its evidence, and the test fails whenever the random draw picks it first. This is the QUIZ-247 defect in one more pair of banks. A fix is to reword the four senior tester stems, or to key citations by bank as well as stem. **The cost:** a
red domain suite that is not a product failure, as QUIZ-490 and QUIZ-497.

**Acceptance Criteria:**
- The cause of the failure is found and written in the Shipped note
- The test passes in 50 consecutive full domain runs

---

### QUIZ-650 · The game citation test still fails one full domain run in three
**Type:** Bug | **Priority:** P3
**Discovered by:** QUIZ-462 on 2026-11-11. Three full `npx vitest run` passes
in `domain/` on branch `claude/e36-vibe-coding-depth-2b5b94`: one failed
`game.test.ts`, "getLastQuestionDetails() carries citations for a researched
bank", and two passed. QUIZ-592 is marked done with 20 clean runs, so a cause
remains. The likeliest one is a further `senior_tester.ts` stem shared with
another bank, the QUIZ-247 class, which keys the drawn question to another
area's claim. Not checked. **The cost:** a red domain suite that is not a
product failure, so every depth epic reruns the suite and learns to ignore
red.

**Acceptance Criteria:**
- The cause is found and written in the Shipped note
- The test passes in 50 consecutive full domain runs

---

### QUIZ-593 · Deepen the AI-Assisted Workflow ledger before rounds 2 to 5
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-09 as pass 8 of `docs/research/practice/ai_workflow.md`.
Twelve queries, 30 sources (`[122]` to `[151]`), **30 keyable claims**
(`-99` to `-128`, all moderate). Keyable claims per line, by hand count:
Productivity & Measurement 22, Task & Setting Fit 23, Learning & Skill
Formation 24, Comprehension & Onboarding 22, Workload & Reliance 22. Every
line is past 21. Keyable 113 (3 strong, 110 moderate), folklore 9, contested
4. **Rate 2.5 keyable claims a query.** At 113 claims, the remaining 288
questions average 2.5 a claim. No folklore row and no regrade. The rung stays
L4. Sources already cited in `agentic_coding`, `prompting`, `ai_code_review`
and `ai_governance` were left there, and no other ledger was edited. No
question file changed. `validate-ledger.mjs` passes at L4.
`citation-entry-diff.mjs --area ai_workflow` 0 added, 0 changed, 0 removed.
Domain 541 and server 329 passing, the domain build is clean and the domain
linter reports 0 errors.
**Discovered by:** the coordinator after round 1 (commit 9220d41). Four of
five lines hold 16 or 17 keyable claims against a ceiling of 5 questions a
claim, so 80 questions a line would put every claim at the ceiling,
including one-study rows such as `-38` that its boundary limits to a
direction.

Hand counts after round 1: Productivity & Measurement 17, Task & Setting
Fit 16, Learning & Skill Formation 18, Comprehension & Onboarding 16,
Workload & Reliance 16. The remaining 288 questions need at least 21
keyable claims a line to average under 4 a claim. It is a deepening pass at
L4, as `evidence-based-practice-questions` defines it.

**Acceptance Criteria:**
- Every line holds at least 21 keyable claims, or the ticket reports the
  count and the queries run for a line that cannot reach it
- No query in `### Queries already run` is repeated
- A claim that another ledger owns under ADR 0003 goes to that ledger
- No question file changes, and `citation-entry-diff.mjs --area ai_workflow`
  reads 0 changed, 0 removed
- `validate-ledger.mjs` passes at L4

---

### QUIZ-594 · An AI-Assisted Workflow question keys a Boundary finding of `-118`
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-09. `staff.ts#40` is rewritten in place and keeps its index and its `ai_workflow-118:key` reference. It now tells the player that LLM-written code tours carry an AI-generated label and asks what happens to trust against a human-author label. The key is `Lower trust`, which is the claim text of `-118`. The distractors are `Higher trust`, `Equal trust` and `Accuracy alone decides`. The old stem keyed the unreliable LLM ratings, which appear only in the Boundary. `citation-entry-diff.mjs --area ai_workflow` reads 1 added, 0 changed, 1 removed. The one removed entry is the old stem and the one added entry is the new stem of the same question, so no reference moved. Length, short form, parallelism, friction and stems read 0 on `staff.ts`, and no near-duplicate pair is reported across the bank. Domain 541 and server 329 passing, the domain build is clean and the domain linter reports 0 errors.
**Discovered by:** the coordinator's read of round 2 (QUIZ-419), filed during
QUIZ-420 on 2026-11-09.

`staff.ts#40` asks how reliable LLM ratings of tour quality were, and keys
`ai_workflow-118`. That row's claim is about trust in descriptions that
developers believed human-written. The unreliable LLM ratings appear only in
its Boundary. **The cost:** the Evidence panel shows a claim that does not
state the keyed answer. The index cannot move, so the fix is a rewrite in
place.

**Acceptance Criteria:**
- `staff.ts#40` is rewritten in place to ask what the claim text of `-118`
  states, and keeps its index
- `citation-entry-diff.mjs --area ai_workflow` reads 0 removed

---

## E52 — Evaluating LLM Output Lessons

**E52 is complete, 2026-11-13.** Evaluating LLM Output has 24 lessons in six groups, in the reading order of the plan. `-20`, `-22` and `-98` have no lesson. The user waived the read of the batches.

Filed on 2026-11-13, after E51 put every lesson in the build order. The user
asked for lessons for the Evaluating LLM Output bank.

**The measure.** `claims-without-lesson.mjs llm_evaluation` lists 108 claims,
and the area has no lesson. Three claims stay out. `-20` and `-22` duplicate
`llm_fundamentals-08` and `-57` under ADR 0003, and key no new question. `-98`
grades the finding of `prompting-164` and `-167`, which the lesson
`a-model-upgrade-breaks-prompts` already teaches. That leaves 105 claims in 24
lessons, four for each of the six categories, in 8 batches of three. `docs/notes/2026-11-13-llm-evaluation-lesson-plan.md`
holds the lessons, the claims, the myths, the games of each lesson, the reading
order and the risks.

**Rules.** Each batch follows `writing-a-lesson`, so each lesson is in the
build order from its first commit: a hook, a guess before any figure, one
finding a page with its check and badge, asides, the table as a recap and a
ship-it payoff. Each sentence keeps the model generation or year of its row.
Sixteen rows name no model, and the plan lists them. The user reads each batch
before its ticket is marked done (`writing-a-lesson`, step 8).

**Open decisions.** Which ledger keeps the `-98` finding, and whether `-20`,
`-22` and the folklore row `-42` stay out for good. Until the user decides,
all three stay out. Lesson 12 then holds two claims, and QUIZ-748 can merge it
into lesson 9.

**Value:** an Evaluating LLM Output player can read a lesson before a sitting,
and each question on a lesson claim links to its lesson.

---

### QUIZ-745 · Write the judge position and surface bias lessons
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** merged in `549f8f27`, and ordered in `66ef71d5`. The setup is in `ff31f412` and `ef88011a`. The tests, builds, lint and the 375 px render check passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences flagged for that read are in `docs/notes/2026-11-13-e52-review-items.md`.
**Discovered by:** planning the Evaluating LLM Output lessons on 2026-11-13, after E51.

Lessons 1 Order, template and baseline, 2 Surface over substance, and 3 What a judge knows about the author of `docs/notes/2026-11-13-llm-evaluation-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**This batch opens a new area.** Add `domain/src/lessons/llm_evaluation.ts`,
wire it into `domain/src/lessons/index.ts`, add an `llm_evaluation` entry to
`domain/src/lessons/groups.ts` built from `LLM_EVALUATION_CATEGORIES`, and set
the per-area count literal in `server/tests/role-track.test.js`. Check that
`areaOf` of the Evaluating LLM Output branch gives `llm_evaluation`, so that
the branch lists its lessons.

**Value alone:** Evaluating LLM Output gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the judge position and surface bias lessons`

---

### QUIZ-746 · Write the judge fix and judge validation lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `6b0cadf3`, and ordered in `66ef71d5`. The tests, builds, lint and the 375 px render check passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences flagged for that read are in `docs/notes/2026-11-13-e52-review-items.md`.
**Depends on:** QUIZ-745
**Discovered by:** planning the Evaluating LLM Output lessons on 2026-11-13, after E51.

Lessons 4 Fixes for judge bias, 5 A judge or an overlap metric, and 6 A judge against human labels of `docs/notes/2026-11-13-llm-evaluation-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Evaluating LLM Output gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the judge fix and judge validation lessons`

---

### QUIZ-747 · Write the judge agreement and run variance lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `f2a65393`, and ordered in `66ef71d5`. The tests, builds, lint and the 375 px render check passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences flagged for that read are in `docs/notes/2026-11-13-e52-review-items.md`.
**Depends on:** QUIZ-746
**Discovered by:** planning the Evaluating LLM Output lessons on 2026-11-13, after E51.

Lessons 7 Can a judge grade correctness, 8 When judges agree with each other, and 9 Same input, different result of `docs/notes/2026-11-13-llm-evaluation-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Evaluating LLM Output gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the judge agreement and run variance lessons`

---

### QUIZ-748 · Write the pass rate and model ranking lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `f2ca4ada`, and ordered in `66ef71d5`. The tests, builds, lint and the 375 px render check passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences flagged for that read are in `docs/notes/2026-11-13-e52-review-items.md`.
**Depends on:** QUIZ-747
**Discovered by:** planning the Evaluating LLM Output lessons on 2026-11-13, after E51.

Lessons 10 What a pass rate counts, 11 How to rank close models, and 12 The model changes under its name of `docs/notes/2026-11-13-llm-evaluation-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

Lesson 12 holds two claims while `-98` stays out. Merge it into lesson 9 if it cannot carry two games, and log the merge.

**Value alone:** Evaluating LLM Output gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the pass rate and model ranking lessons`

---

### QUIZ-749 · Write the contamination lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `5acd5755`, and ordered in `66ef71d5`. The tests, builds, lint and the 375 px render check passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences flagged for that read are in `docs/notes/2026-11-13-e52-review-items.md`.
**Depends on:** QUIZ-748
**Discovered by:** planning the Evaluating LLM Output lessons on 2026-11-13, after E51.

Lessons 13 How test items leak into training, 14 What contamination does to a score, and 15 How to detect a leak in a trained model of `docs/notes/2026-11-13-llm-evaluation-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Evaluating LLM Output gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the contamination lessons`

---

### QUIZ-750 · Write the fresh item and benchmark validity lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `b9bc01d3`, and ordered in `66ef71d5`. The tests, builds, lint and the 375 px render check passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences flagged for that read are in `docs/notes/2026-11-13-e52-review-items.md`.
**Depends on:** QUIZ-749
**Discovered by:** planning the Evaluating LLM Output lessons on 2026-11-13, after E51.

Lessons 16 Fresh and rewritten test items, 17 What a benchmark measures, and 18 What a reported gap says of `docs/notes/2026-11-13-llm-evaluation-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Evaluating LLM Output gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the fresh item and benchmark validity lessons`

---

### QUIZ-751 · Write the answer key, arena and practice lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `466cc794`, and ordered in `66ef71d5`. The tests, builds, lint and the 375 px render check passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences flagged for that read are in `docs/notes/2026-11-13-e52-review-items.md`.
**Depends on:** QUIZ-750
**Discovered by:** planning the Evaluating LLM Output lessons on 2026-11-13, after E51.

Lessons 19 Errors in the answer key, 20 Arena leaderboards, and 21 How teams evaluate today of `docs/notes/2026-11-13-llm-evaluation-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Evaluating LLM Output gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the answer key, arena and practice lessons`

---

### QUIZ-752 · Write the eval set construction lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `d61a88dd`, and ordered in `66ef71d5`. The tests, builds, lint and the 375 px render check passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences flagged for that read are in `docs/notes/2026-11-13-e52-review-items.md`.
**Depends on:** QUIZ-751
**Discovered by:** planning the Evaluating LLM Output lessons on 2026-11-13, after E51.

Lessons 22 Criteria and reference labels, 23 Where the items come from, and 24 How many items, and how sure of `docs/notes/2026-11-13-llm-evaluation-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Evaluating LLM Output gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the eval set construction lessons`

---

## E53 — How LLMs Work Lessons

**E53 is complete, 2026-11-17.** How LLMs Work has 29 lessons in six groups, in the reading order of the plan. `-58`, `-117` and `-47` have no lesson until the user decides which ledger keeps each one. The user read the batches.

Filed on 2026-11-15, after E52. The user asked for lessons for the How LLMs
Work track, with this backlog as the record.

**The measure.** `claims-without-lesson.mjs llm_fundamentals` lists 106
claims, and the area has no lesson. The contested rows `-37` and `-64` and the
five retired rows `-01` to `-05` are in no lesson as a finding, a myth or an
aside. Three listed claims stay out under ADR 0003: `-58` grades the study of
`llm_evaluation-21`, `-117` grades the self-consistency of `prompting-08`, and
`-47` grades the user wording of `prompting-129`. That leaves 103 claims in 29
lessons under the six categories, in 10 batches. `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`
holds the lessons, the claims, the myths, the games of each lesson, the reading
order and the risks.

**Rules.** Each batch follows `writing-a-lesson`, so each lesson is in the
build order from its first commit: a hook, a guess before any figure, one
finding a page with its check and badge, asides, the table as a recap and a
ship-it payoff. Each sentence keeps the model generation or year of its row.
Thirty-three rows name no model, and the plan lists them. The user reads each
batch before its ticket is marked done (`writing-a-lesson`, step 8).

**Open decisions.** Which ledger keeps the findings of `-58`, `-117` and
`-47`. Until the user decides, all three stay out. Lesson 25 then holds two
claims.

**Value:** a How LLMs Work player can read a lesson before a sitting, and each
question on a lesson claim links to its lesson.

---

### QUIZ-753 · Write the temperature and run variance lessons
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** planning the How LLMs Work lessons on 2026-11-15, after E52.

Lessons 1 What temperature changes, 2 Temperature zero still varies, and 3 One run is one draw of `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**This batch opens a new area.** Add `domain/src/lessons/llm_fundamentals.ts`,
wire it into `domain/src/lessons/index.ts`, add an `llm_fundamentals` entry to
`domain/src/lessons/groups.ts` built from `LLM_FUNDAMENTALS_CATEGORIES`, add the
four `llm_fundamentals` tiers to `lessonBanks` in `domain/src/lessons/boss-fight.ts`,
and set the per-area count literal in `server/tests/role-track.test.js`. Check
that `areaOf` of the How LLMs Work branch gives `llm_fundamentals`, so that the
branch lists its lessons.

**Value alone:** How LLMs Work gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the temperature and run variance lessons`

**Shipped:** 2026-11-15. `domain/src/lessons/llm_fundamentals.ts` holds
`what-temperature-changes`, `temperature-zero-still-varies` and
`one-run-is-one-draw` over claims `-06` to `-10`, `-41`, `-57` and `-59` to
`-62`. The area is wired into `index.ts`, `groups.ts` and `boss-fight.ts`.
`domain/tests/lessons.test.ts` has 6 new tests, and the domain build and its
lesson check exit 0. The page check at 375 px showed no sideways scroll. The
user read the batch on 2026-11-15.

---

### QUIZ-754 · Write the sampling choice and token lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-753
**Discovered by:** planning the How LLMs Work lessons on 2026-11-15, after E52.

Lessons 4 Many attempts and a way to pick, 5 Choosing each token, and 6 How text becomes tokens of `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** How LLMs Work gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the sampling choice and token lessons`

**Shipped:** 2026-11-17 in `33713009`. `domain/src/lessons/llm_fundamentals.ts`
holds `many-attempts-and-a-way-to-pick`, `choosing-each-token` and `how-text-becomes-tokens`. The domain build and
its lesson check exit 0. A fresh read against the ledger rows and a page check
at 1280 px and 375 px ran on the whole of E53. The user read the batch on
2026-11-17.

---

### QUIZ-755 · Write the probable text, fact frequency and reversal lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-754
**Discovered by:** planning the How LLMs Work lessons on 2026-11-15, after E52.

Lessons 7 Likely text over right text, 8 How often a fact was seen, and 9 A is B, but not B is A of `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** How LLMs Work gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the probable text, fact frequency and reversal lessons`

**Shipped:** 2026-11-17 in `33713009`. `domain/src/lessons/llm_fundamentals.ts`
holds `likely-text-over-right-text`, `how-often-a-fact-was-seen` and `a-is-b-but-not-b-is-a`. The domain build and
its lesson check exit 0. A fresh read against the ledger rows and a page check
at 1280 px and 375 px ran on the whole of E53. The user read the batch on
2026-11-17.

---

### QUIZ-756 · Write the memorization, package and old API lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-755
**Discovered by:** planning the How LLMs Work lessons on 2026-11-15, after E52.

Lessons 10 Memorized or generalized, 11 Packages that do not exist, and 12 Code for an old API of `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** How LLMs Work gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the memorization, package and old API lessons`

**Shipped:** 2026-11-17 in `33713009`. `domain/src/lessons/llm_fundamentals.ts`
holds `memorized-or-generalized`, `packages-that-do-not-exist` and `code-for-an-old-api`. The domain build and
its lesson check exit 0. A fresh read against the ledger rows and a page check
at 1280 px and 375 px ran on the whole of E53. The user read the batch on
2026-11-17.

---

### QUIZ-757 · Write the project API, abstention and reference lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-756
**Discovered by:** planning the How LLMs Work lessons on 2026-11-15, after E52.

Lessons 13 APIs your project does not have, 14 Saying "I do not know", and 15 References that do not exist of `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** How LLMs Work gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the project API, abstention and reference lessons`

**Shipped:** 2026-11-17 in `33713009`. `domain/src/lessons/llm_fundamentals.ts`
holds `apis-your-project-does-not-have`, `saying-i-do-not-know` and `references-that-do-not-exist`. The domain build and
its lesson check exit 0. A fresh read against the ledger rows and a page check
at 1280 px and 375 px ran on the whole of E53. The user read the batch on
2026-11-17.

---

### QUIZ-758 · Write the reader belief and stated confidence lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-757
**Discovered by:** planning the How LLMs Work lessons on 2026-11-15, after E52.

Lessons 16 What the reader believes, 17 How sure a model says it is, and 18 Probabilities or words of `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** How LLMs Work gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the reader belief and stated confidence lessons`

**Shipped:** 2026-11-17 in `33713009`. `domain/src/lessons/llm_fundamentals.ts`
holds `what-the-reader-believes`, `how-sure-a-model-says-it-is` and `probabilities-or-words`. The domain build and
its lesson check exit 0. A fresh read against the ledger rows and a page check
at 1280 px and 375 px ran on the whole of E53. The user read the batch on
2026-11-17.

---

### QUIZ-759 · Write the confidence signal and self-correction lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-758
**Discovered by:** planning the How LLMs Work lessons on 2026-11-15, after E52.

Lessons 19 Better signals of confidence, 20 Checking its own work, and 21 Where agreement comes from of `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** How LLMs Work gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the confidence signal and self-correction lessons`

**Shipped:** 2026-11-17 in `33713009`. `domain/src/lessons/llm_fundamentals.ts`
holds `better-signals-of-confidence`, `checking-its-own-work` and `where-agreement-comes-from`. The domain build and
its lesson check exit 0. A fresh read against the ledger rows and a page check
at 1280 px and 375 px ran on the whole of E53. The user read the batch on
2026-11-17.

---

### QUIZ-760 · Write the pushback and debate lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-759
**Discovered by:** planning the How LLMs Work lessons on 2026-11-15, after E52.

Lessons 22 Pushback across turns, 23 What makes a model give way, and 24 Debating models of `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** How LLMs Work gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the pushback and debate lessons`

**Shipped:** 2026-11-17 in `33713009`. `domain/src/lessons/llm_fundamentals.ts`
holds `pushback-across-turns`, `what-makes-a-model-give-way` and `debating-models`. The domain build and
its lesson check exit 0. A fresh read against the ledger rows and a page check
at 1280 px and 375 px ran on the whole of E53. The user read the batch on
2026-11-17.

---

### QUIZ-761 · Write the model drift and scale lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-760
**Discovered by:** planning the How LLMs Work lessons on 2026-11-15, after E52.

Lessons 25 The same name, a different model, 26 Abilities that seem to jump, and 27 Bigger is not better at everything of `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** How LLMs Work gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the model drift and scale lessons`

**Shipped:** 2026-11-17 in `33713009`. `domain/src/lessons/llm_fundamentals.ts`
holds `the-same-name-a-different-model`, `abilities-that-seem-to-jump` and `bigger-is-not-better-at-everything`. The domain build and
its lesson check exit 0. A fresh read against the ledger rows and a page check
at 1280 px and 375 px ran on the whole of E53. The user read the batch on
2026-11-17.

---

### QUIZ-762 · Write the reasoning length lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-761
**Discovered by:** planning the How LLMs Work lessons on 2026-11-15, after E52.

Lessons 28 How long to let it think, and 29 Where reasoning models break of `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** How LLMs Work gains two lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the reasoning length lessons`

**Shipped:** 2026-11-17 in `33713009`. `domain/src/lessons/llm_fundamentals.ts`
holds `how-long-to-let-it-think` and `where-reasoning-models-break`. The domain build and
its lesson check exit 0. A fresh read against the ledger rows and a page check
at 1280 px and 375 px ran on the whole of E53. The user read the batch on
2026-11-17.

---

## E54 — Context & Retrieval Lessons

**E54 is complete, 2026-11-21.** Context & Retrieval has 37 lessons in six groups, in the reading order of the plan, and the claims script lists no claim without a lesson. The user read the lessons. The `adversarial-pr-review` left one finding, filed as QUIZ-782. QUIZ-779 to QUIZ-782 shipped on 2026-11-21.

Filed on 2026-11-21, after E53. The user asked for lessons for the Context &
Retrieval branch, with this backlog as the record.

**The measure.** `claims-without-lesson.mjs context_retrieval` lists 119
claims, and the area has no lesson. The contested rows `-53`, `-87` and
`-116`, the unsupported row `-54`, and the rows `-145` and `-146` are in no
lesson as a finding, a myth or an aside. All 119 listed claims go into 37
lessons under the six categories, in 13 batches. Each of the 21 folklore rows
is the myth of one lesson. `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`
holds the lessons, the claims, the myths, the games of each lesson, the reading
order and the risks.

**Rules.** Each batch follows `writing-a-lesson`, so each lesson is in the
build order from its first commit: a hook, a guess before any figure, one
finding a page with its check and badge, asides, the table as a recap and a
ship-it payoff. Each sentence keeps the model generation or year of its row.
The plan lists 63 rows that name no model and three rows that grade no model.
The user reads each batch before its ticket is marked done (`writing-a-lesson`,
step 8).

**How the batches run.** QUIZ-766 opens the area and lands on
`aws-dlc-workflow` first, after a fresh agent read. Each later batch runs in
its own git worktree on its own ticket branch, and merges into
`aws-dlc-workflow` with a real merge commit as soon as it is done. Each batch
carries its rebuilt `server/src/domain/dist`, and the domain build runs again
after each merge, so the merge result carries the rebuilt output. The claims
script runs after each merge. A fresh agent reads each batch against its
ledger rows. If the read finds a sentence that states more than its row, the
batch fixes the sentence and a second read runs. If the second read still
finds one, the work stops and the user gets a report.

**Close.** QUIZ-778 closes the epic. The pass test runs over the whole area:
the claims script prints 0, each lesson has a group and an `order` that
`groups.ts` reads, and a fresh agent read finds no overclaim. Then
`adversarial-pr-review` runs on the epic diff from its merge base. The tickets
and the epic are marked done in the same change as `NOW.md`. The user gets one
report.

**Open decisions.** None. Every listed claim has a lesson.

**Value:** a Context & Retrieval player can read a lesson before a sitting, and
each question on a lesson claim links to its lesson.

---

### QUIZ-766 · Write the retrieval gain and hallucination lessons
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 1 What retrieval buys, 2 Fewer made-up answers, not none, and 3 When retrieval makes it worse of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**This batch opens a new area.** Add `domain/src/lessons/context_retrieval.ts`,
with a marked section for each batch, and wire it into
`domain/src/lessons/index.ts`. Add a `context_retrieval` entry to
`domain/src/lessons/groups.ts` built from `CONTEXT_RETRIEVAL_CATEGORIES`, add
the four `context_retrieval` tiers to `lessonBanks` in
`domain/src/lessons/boss-fight.ts`, and set the per-area count literal in
`server/tests/role-track.test.js`. Update the literals in
`domain/tests/lessons.test.ts`. Check that `areaOf` of the Context & Retrieval
branch gives `context_retrieval`, so that the branch lists its lessons. Commit
the area opening on its own, and merge this batch into `aws-dlc-workflow`
before any other batch branches from it.

**Value alone:** Context & Retrieval gains three lessons, and the area exists
for the parallel batches. The cost without it: the questions on these claims
link to no lesson, and no other batch can start.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- The full test suite exits 0, and the branch lists the three lessons
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-21 in commit `971a86ca` on `aws-dlc-workflow`. `what-retrieval-buys`, `fewer-made-up-answers-not-none`, `when-retrieval-makes-it-worse` in `domain/src/lessons/context_retrieval.ts`. The first fresh read found 3 overclaims, and the second read after one fix found 1 more. The work stopped there, and the user chose one more fix with no third read. The user read the area on 2026-11-21.

**Commit:** `! C Add the retrieval gain and hallucination lessons`

---

### QUIZ-767 · Write the unanswerable source and citation lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-766
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 4 When the sources cannot answer, 5 Citations that do not back the answer, and 6 Checking the citations of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the
batch in its own worktree on `quiz-767-context-retrieval`, and merge it into
`aws-dlc-workflow` with a real merge commit.

**Value alone:** Context & Retrieval gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-21 in merge `b01691c0` on `aws-dlc-workflow`. `when-the-sources-cannot-answer`, `citations-that-do-not-back-the-answer`, `checking-the-citations` in `domain/src/lessons/context_retrieval.ts`. A fresh agent read failed it once. The second read after one fix found no overclaim, and one more fix closed its minor findings. The user read the area on 2026-11-21.

**Commit:** `! C Add the unanswerable source and citation lessons`

---

### QUIZ-768 · Write the system evaluation and keyword search lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-766
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 7 How to judge a retrieval system, 8 Keyword search as the baseline, and 9 Keyword and dense together of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 8
opens the Search & Ranking group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-768-context-retrieval`, and merge it into
`aws-dlc-workflow` with a real merge commit.

**Value alone:** Context & Retrieval gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-21 in merge `bb46464f` on `aws-dlc-workflow`. `how-to-judge-a-retrieval-system`, `keyword-search-as-the-baseline`, `keyword-and-dense-together` in `domain/src/lessons/context_retrieval.ts`. A fresh agent read failed it once. The second read after one fix found no overclaim, and one more fix closed its minor findings. The user read the area on 2026-11-21.

**Commit:** `! C Add the system evaluation and keyword search lessons`

---

### QUIZ-769 · Write the retrieval effort and embedding limit lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-766
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 10 Where retrieval effort pays, 11 What an embedding misses, and 12 The limit of one vector of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the
batch in its own worktree on `quiz-769-context-retrieval`, and merge it into
`aws-dlc-workflow` with a real merge commit.

**Value alone:** Context & Retrieval gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-21 in merge `dd776d8a` on `aws-dlc-workflow`. `where-retrieval-effort-pays`, `what-an-embedding-misses`, `the-limit-of-one-vector` in `domain/src/lessons/context_retrieval.ts`. A fresh agent read failed it once. The second read after one fix found no overclaim, and one more fix closed its minor findings. The user read the area on 2026-11-21.

**Commit:** `! C Add the retrieval effort and embedding limit lessons`

---

### QUIZ-770 · Write the vector index and document preparation lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-766
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 13 The index sets speed, not quality, 14 Reading a vector search benchmark, and 15 Preparation before the chunker of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 15
opens the Chunking & Document Preparation group, so the batch grows the
group-title and boss-count literals of `domain/tests/lessons.test.ts`. Write
the batch in its own worktree on `quiz-770-context-retrieval`, and merge it
into `aws-dlc-workflow` with a real merge commit.

**Value alone:** Context & Retrieval gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-21 in merge `806de267` on `aws-dlc-workflow`. `the-index-sets-speed-not-quality`, `reading-a-vector-search-benchmark`, `preparation-before-the-chunker` in `domain/src/lessons/context_retrieval.ts`. A fresh agent read failed it once. The second read after one fix found no overclaim, and one more fix closed its minor findings. The user read the area on 2026-11-21.

**Commit:** `! C Add the vector index and document preparation lessons`

---

### QUIZ-771 · Write the chunk size and chunk structure lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-766
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 16 No best chunk size, 17 Chunking moves the score, and 18 Splits that follow structure of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the
batch in its own worktree on `quiz-771-context-retrieval`, and merge it into
`aws-dlc-workflow` with a real merge commit.

**Value alone:** Context & Retrieval gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-21 in merge `630d6a80` on `aws-dlc-workflow`. `no-best-chunk-size`, `chunking-moves-the-score`, `splits-that-follow-structure` in `domain/src/lessons/context_retrieval.ts`. A fresh agent read passed it. The user read the area on 2026-11-21.

**Commit:** `! C Add the chunk size and chunk structure lessons`

---

### QUIZ-772 · Write the semantic chunking, chunk context and passage count lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-766
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 19 Is semantic chunking worth it, 20 What each chunk carries, and 21 More passages, then worse answers of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 21
opens the Context Selection group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-772-context-retrieval`, and merge it into
`aws-dlc-workflow` with a real merge commit.

**Value alone:** Context & Retrieval gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-21 in merge `d1b80515` on `aws-dlc-workflow`. `is-semantic-chunking-worth-it`, `what-each-chunk-carries`, `more-passages-then-worse-answers` in `domain/src/lessons/context_retrieval.ts`. A fresh agent read passed it. The user read the area on 2026-11-21.

**Commit:** `! C Add the semantic chunking, chunk context and passage count lessons`

---

### QUIZ-773 · Write the distractor, selection and compression lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-766
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 22 Near misses hurt most, 23 Fewer tokens, better answers, and 24 Compressing what you retrieved of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the
batch in its own worktree on `quiz-773-context-retrieval`, and merge it into
`aws-dlc-workflow` with a real merge commit.

**Value alone:** Context & Retrieval gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-21 in merge `da47512c` on `aws-dlc-workflow`. `near-misses-hurt-most`, `fewer-tokens-better-answers`, `compressing-what-you-retrieved` in `domain/src/lessons/context_retrieval.ts`. A fresh agent read failed it once. The second read after one fix found no overclaim, and one more fix closed its minor findings. The user read the area on 2026-11-21.

**Commit:** `! C Add the distractor, selection and compression lessons`

---

### QUIZ-774 · Write the duplicate, retrieve-less and lost-in-the-middle lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-766
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 25 Duplicates and diversity, 26 Retrieve less, attach less, and 27 Lost in the middle of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 27
opens the Long Context & Placement group, so the batch grows the group-title
and boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in
its own worktree on `quiz-774-context-retrieval`, and merge it into
`aws-dlc-workflow` with a real merge commit.

**Value alone:** Context & Retrieval gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-21 in merge `37898738` on `aws-dlc-workflow`. `duplicates-and-diversity`, `retrieve-less-attach-less`, `lost-in-the-middle` in `domain/src/lessons/context_retrieval.ts`. A fresh agent read passed it. The user read the area on 2026-11-21.

**Commit:** `! C Add the duplicate, retrieve-less and lost-in-the-middle lessons`

---

### QUIZ-775 · Write the effective window, placement and needle test lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-766
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 28 The advertised window and the real one, 29 Placement in a real pipeline, and 30 What a needle test misses of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the
batch in its own worktree on `quiz-775-context-retrieval`, and merge it into
`aws-dlc-workflow` with a real merge commit.

**Value alone:** Context & Retrieval gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-21 in merge `b02f4e5d` on `aws-dlc-workflow`. `the-advertised-window-and-the-real-one`, `placement-in-a-real-pipeline`, `what-a-needle-test-misses` in `domain/src/lessons/context_retrieval.ts`. A fresh agent read failed it once. The second read after one fix found no overclaim, and one more fix closed its minor findings. The user read the area on 2026-11-21.

**Commit:** `! C Add the effective window, placement and needle test lessons`

---

### QUIZ-776 · Write the long context choice and repository context lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-766
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 31 Long context or retrieval, 32 What long context costs, and 33 Context from the rest of the repository of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 33
opens the Code & Repository Context group, so the batch grows the group-title
and boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in
its own worktree on `quiz-776-context-retrieval`, and merge it into
`aws-dlc-workflow` with a real merge commit.

**Value alone:** Context & Retrieval gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-21 in merge `f2b7c5b8` on `aws-dlc-workflow`. `long-context-or-retrieval`, `what-long-context-costs`, `context-from-the-rest-of-the-repository` in `domain/src/lessons/context_retrieval.ts`. A fresh agent read passed it. The user read the area on 2026-11-21.

**Commit:** `! C Add the long context choice and repository context lessons`

---

### QUIZ-777 · Write the whole repository and code structure lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-766
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 34 The whole repository is too much, and 35 Structure over similar code of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the
batch in its own worktree on `quiz-777-context-retrieval`, and merge it into
`aws-dlc-workflow` with a real merge commit.

**Value alone:** Context & Retrieval gains two lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-21 in merge `211789ee` on `aws-dlc-workflow`. `the-whole-repository-is-too-much`, `structure-over-similar-code` in `domain/src/lessons/context_retrieval.ts`. A fresh agent read passed it. The user read the area on 2026-11-21.

**Commit:** `! C Add the whole repository and code structure lessons`

---

### QUIZ-778 · Write the code chunking and library documentation lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-766
**Discovered by:** planning the Context & Retrieval lessons on 2026-11-21, after E53.

Lessons 36 Cutting and ordering code context, and 37 Documentation for an unfamiliar library of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the
batch in its own worktree on `quiz-778-context-retrieval`, and merge it into
`aws-dlc-workflow` with a real merge commit.

**Value alone:** Context & Retrieval gains two lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch
- The epic close runs after this batch merges: the claims script prints 0
  for `context_retrieval`, each of the 37 lessons has a group and an `order`,
  and a fresh agent read of the whole area finds no overclaim
- `adversarial-pr-review` runs on the E54 diff from its merge base, and each
  surviving finding is fixed, filed or accepted by the user
- QUIZ-766 to QUIZ-778 and E54 are marked done, with `Shipped:` notes, in the
  same change as `NOW.md`
- The user gets one report: the claims script result, the lesson and ticket
  counts, and the read results

**Shipped:** 2026-11-21 in merge `8c574a64` on `aws-dlc-workflow`. `cutting-and-ordering-code-context`, `documentation-for-an-unfamiliar-library` in `domain/src/lessons/context_retrieval.ts`. A fresh agent read passed it. The user read the area on 2026-11-21.

**Commit:** `! C Add the code chunking and library documentation lessons`

---

### QUIZ-779 · Three Context & Retrieval ledger rows hide a year or a model
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the fresh agent read of QUIZ-766 on 2026-11-21. Three rows of
`docs/research/practice/context_retrieval.md` leave out a fact that a lesson
must give, so the lessons on them stay vague.
- `-02` gives two results, one from 2022 and one from 2024, and does not say
  which is which. Source [5] (Izacard et al., 2022) suggests that the 540B
  result is the 2022 one. The row also does not name the 540B model.
- `-71` names GPT-4 in its claim, but its boundary lists GPT-4o among the ten
  models. A reader cannot tell which model scored 96.4 percent. Source [96] is
  Ke et al., 2025.
- `-05` names GPT-4 and GPT-3.5 but gives no year, and the skill asks for the
  year that the source was published.

The cost: `what-retrieval-buys` and `fewer-made-up-answers-not-none` cannot give
the year or the model of these results, so a reader cannot place them.

**Value alone:** each of the three rows gives its year and its model, and the
two lessons can say them.

**Acceptance Criteria:**
- Read sources [5], [96] and the source of `-05`, and correct the three rows
- No row changes its grade or its claim unless the source requires it
- The two lessons are updated to match, and the domain build exits 0

**Commit:** `. d Give three Context & Retrieval rows their year and model`

**Shipped:** 2026-11-21 in `867ee0ac` on `aws-dlc-workflow`. Read from the sources: `-02` names PaLM, beaten by the 11B Atlas in 2022, with the medical result from 2024. `-71` is GPT-4, not GPT-4o. `-05` is a 2025 study, and its 0 and 6 percent are on the questions that the curated source covers. `what-retrieval-buys` and `fewer-made-up-answers-not-none` say this. The commit took `! C`, because it changes 9 lesson strings.

### QUIZ-780 · A gap guesser round fails on a figure with a thousands comma
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the QUIZ-772 batch on 2026-11-21. Row `context_retrieval-136`
writes "2,500", and `gapGuesserProblems` in `domain/src/lessons/lesson-check.ts`
compares `String(2500)` with the claim text. The domain build then fails the
round with "value 2500 is not in the text". The skill `writing-a-lesson` does
not say this.

The cost: a claim whose figure has a thousands comma cannot take a gap guesser
round. Lesson 21, `more-passages-then-worse-answers`, dropped its `-136` round
for this reason.

**Value alone:** a gap guesser round can use a figure that its row writes with a
thousands comma.

**Acceptance Criteria:**
- `gapGuesserProblems` accepts a value that the claim text writes with thousands commas
- A test in `domain/tests/` covers a value with a comma and a value that is missing from the text
- The domain build exits 0

**Commit:** `^ B Let a gap guesser round match a figure with a thousands comma`

**Shipped:** 2026-11-21 in `0e852113`, `c9f333a3` and `4b756a9b` on `aws-dlc-workflow`. `hasValue` in `domain/src/lessons/lesson-check.ts` accepts the plain or the comma form, in the gap guesser, game and bars checks, because the three shared the defect. The test covers a comma value, and the existing tests cover a missing value. Lesson 21 does not get its `-136` round back here.

---

### QUIZ-781 · Ledger row `-37` says "doubling" for a fourfold change
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the E54 close on 2026-11-21. The boundary of
`context_retrieval-37` in `docs/research/practice/context_retrieval.md` says
"Doubling cross-file context from 2,048 to 8,192 tokens". 8,192 is four times
2,048. No lesson repeats the word, so the lessons are not wrong.

The cost: a later lesson or question that copies the boundary states a twofold
change that the source does not measure.

**Value alone:** the `-37` boundary states the change that the source measured.

**Acceptance Criteria:**
- The `-37` boundary names the change from 2,048 to 8,192 tokens without "doubling", or with the step that the source doubled
- The domain build exits 0

**Commit:** `. d Correct the context change in ledger row context_retrieval-37`

**Shipped:** 2026-11-21 in `06d6bd82` on `aws-dlc-workflow`. The `-37` boundary now says "Raising cross-file context fourfold, from 2,048 to 8,192 tokens", and the regenerated citations carry it.

---

### QUIZ-782 · No test pins the reading order inside a lesson group
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the `adversarial-pr-review` of E54 on 2026-11-21. A hunter
raised it, and a refuter could not disprove it. `groupProblems` in
`domain/src/lessons/lesson-check.ts` checks only that each lesson is in one
group. `domain/tests/lessons.test.ts` pins the group titles of
`context_retrieval` and the `allLessons` order from `index.ts`, not the order
of the ids in `groups.ts`. The real-data tests in
`domain/tests/lesson-view.test.ts` cover only `prompting` and `agentic_coding`,
and they compare group titles. `llm_fundamentals` and `llm_evaluation` have
the same gap.

The cost: two lessons that change places inside one group change the reading
order and the "Next lesson" link, and every test still passes.

**Value alone:** a change to the reading order of any lesson area fails a test.

**Acceptance Criteria:**
- A test pins `lessonGroups[area]!.map(group => group.lessonIds)` as a literal for `context_retrieval`, `llm_fundamentals` and `llm_evaluation`
- A swap of two ids inside one group fails that test
- `npm test` passes

**Commit:** `. t Pin the lesson reading order inside each group`

**Shipped:** 2026-11-21 in `b29be3c1` on `aws-dlc-workflow`. `the lesson reading order inside each group` in `domain/tests/lessons.test.ts` pins the `lessonIds` of each group for the three areas.

---

## E55 — Vibe Coding Lessons

**E55 is complete, 2026-11-22.** Vibe Coding has 26 lessons in five groups, in the reading order of the plan, and the claims script lists no claim without a lesson. The user read the lessons. The `adversarial-pr-review` left no finding. QUIZ-792 to QUIZ-796 stay open from the run.

Filed on 2026-11-22, after E54. The user asked for lessons for the Vibe Coding
branch, with this backlog as the record.

**The measure.** `claims-without-lesson.mjs vibe_coding` lists 84 claims, and
the area has no lesson. The contested row `-32` and the seven retired rows
`-48`, `-55`, `-56`, `-57`, `-58`, `-60` and `-91` are in no lesson as a
finding. All 84 listed claims go into 26 lessons under the five categories, in
9 batches. Each of the 11 folklore rows is the myth of one lesson.
`docs/notes/2026-11-22-vibe-coding-lesson-plan.md` holds the lessons, the
claims, the myths, the games of each lesson, the reading order and the risks.

**Rules.** Each batch follows `writing-a-lesson`, so each lesson is in the
build order from its first commit: a hook, a guess before any figure, one
finding a page with its check and badge, asides, the table as a recap and a
ship-it payoff. Each sentence keeps the model generation or year of its row.
The plan lists 52 rows that name no model, seven rows that name only a product
and two rows that grade no model. The user reads each batch before its ticket
is marked done (`writing-a-lesson`, step 8).

**How the batches run.** QUIZ-783 opens the area and lands on
`more-lessons-available` first, after a fresh agent read. Each later batch
runs in its own git worktree on its own ticket branch, `quiz-<n>-vibe-coding`,
and merges into `more-lessons-available` with a real merge commit as soon as
it is done. Each batch carries its rebuilt `server/src/domain/dist`, and the
domain build runs again after each merge, so the merge result carries the
rebuilt output. The claims script runs after each merge. A fresh agent reads
each batch against its ledger rows. If the read finds a sentence that states
more than its row, the batch fixes the sentence and a second read runs. If the
second read still finds one, the work stops and the user gets a report.

**Close.** QUIZ-791 closes the epic. The pass test runs over the whole area:
the claims script prints 0, each lesson has a group and an `order` that
`groups.ts` reads, and a fresh agent read finds no overclaim. Then
`adversarial-pr-review` runs on the epic diff from its merge base. The tickets
and the epic are marked done in the same change as `NOW.md`. The user gets one
report.

**Open decisions.** None. Every listed claim has a lesson.

**Value:** a Vibe Coding player can read a lesson before a sitting, and each
question on a lesson claim links to its lesson.

---

### QUIZ-783 · Write the builder, programming knowledge and intent lessons
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** planning the Vibe Coding lessons on 2026-11-22, after E54.

Lessons 1 Who vibe codes, 2 Programming knowledge still counts, and 3 Saying what you want of `docs/notes/2026-11-22-vibe-coding-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**This batch opens a new area.** Add `domain/src/lessons/vibe_coding.ts`,
with a marked section for each batch, and wire it into
`domain/src/lessons/index.ts`. Add a `vibe_coding` entry to
`domain/src/lessons/groups.ts` built from `VIBE_CODING_CATEGORIES`, add the
four `vibe_coding` tiers to `lessonBanks` in
`domain/src/lessons/boss-fight.ts`, and set the per-area count literal in
`server/tests/role-track.test.js`. Update the literals in
`domain/tests/lessons.test.ts`. Check that `areaOf` of the Vibe Coding branch
gives `vibe_coding`, so that the branch lists its lessons. Commit the area
opening on its own, and land this batch on `more-lessons-available` before any
other batch branches from it.

**Value alone:** Vibe Coding gains three lessons, and the area exists for the
parallel batches. The cost without it: the questions on these claims link to
no lesson, and no other batch can start.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- The full test suite exits 0, and the branch lists the three lessons
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-22 in commit `78137d06` on `more-lessons-available`. `who-vibe-codes`, `programming-knowledge-still-counts`, `saying-what-you-want` in `domain/src/lessons/vibe_coding.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Commit:** `! C Add the builder, programming knowledge and intent lessons`

---

### QUIZ-784 · Write the tool skill, build leadership and whole-app lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-783
**Discovered by:** planning the Vibe Coding lessons on 2026-11-22, after E54.

Lessons 4 What predicts skill with the tools, 5 Who leads the build, and 6 A whole app from a specification of `docs/notes/2026-11-22-vibe-coding-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 6
opens the Whole-App Generation group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-784-vibe-coding`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Vibe Coding gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-22 in merge `d1fe3fe1` on `more-lessons-available`. `what-predicts-skill-with-the-tools`, `who-leads-the-build`, `a-whole-app-from-a-spec` in `domain/src/lessons/vibe_coding.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Commit:** `! C Add the tool skill, build leadership and whole-app lessons`

---

### QUIZ-785 · Write the benchmark transfer, missing backend and code extension lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-783
**Discovered by:** planning the Vibe Coding lessons on 2026-11-22, after E54.

Lessons 7 Benchmark scores do not carry over, 8 A frontend over an empty backend, and 9 Extending code versus building it of `docs/notes/2026-11-22-vibe-coding-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the
batch in its own worktree on `quiz-785-vibe-coding`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Vibe Coding gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-22 in merge `f2091ab7` on `more-lessons-available`. `benchmark-scores-do-not-carry-over`, `a-frontend-over-an-empty-backend`, `extending-code-versus-building-it` in `domain/src/lessons/vibe_coding.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Commit:** `! C Add the benchmark transfer, missing backend and code extension lessons`

---

### QUIZ-786 · Write the build success, working build and run-the-app lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-783
**Discovered by:** planning the Vibe Coding lessons on 2026-11-22, after E54.

Lessons 10 It builds, but does it do the job, 11 What a working build needs, and 12 Checking by running the app of `docs/notes/2026-11-22-vibe-coding-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 12
opens the Checking Unread Code group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-786-vibe-coding`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Vibe Coding gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-22 in merge `c5864d08` on `more-lessons-available`. `it-builds-but-does-it-do-the-job`, `what-a-working-build-needs`, `checking-by-running-the-app` in `domain/src/lessons/vibe_coding.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Commit:** `! C Add the build success, working build and run-the-app lessons`

---

### QUIZ-787 · Write the unread code, silent failure and no-reading check lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-783
**Discovered by:** planning the Vibe Coding lessons on 2026-11-22, after E54.

Lessons 13 Cannot read it, cannot check it, 14 Silent failures, and 15 Checking without reading the code of `docs/notes/2026-11-22-vibe-coding-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the
batch in its own worktree on `quiz-787-vibe-coding`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Vibe Coding gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-22 in merge `4ec06ccf` on `more-lessons-available`. `cannot-read-cannot-check`, `silent-failures`, `checking-without-reading-the-code` in `domain/src/lessons/vibe_coding.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Commit:** `! C Add the unread code, silent failure and no-reading check lessons`

---

### QUIZ-788 · Write the check tool, prompt loop and re-prompting lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-783
**Discovered by:** planning the Vibe Coding lessons on 2026-11-22, after E54.

Lessons 16 Handing the check to a tool, 17 A loop, not one prompt, and 18 When re-prompting stops working of `docs/notes/2026-11-22-vibe-coding-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 17
opens the Iteration & Repair group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-788-vibe-coding`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Vibe Coding gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-22 in merge `a015e385` on `more-lessons-available`. `handing-the-check-to-a-tool`, `a-loop-not-one-prompt`, `when-re-prompting-stops-working` in `domain/src/lessons/vibe_coding.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Commit:** `! C Add the check tool, prompt loop and re-prompting lessons`

---

### QUIZ-789 · Write the error explanation, fix loop and waiting lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-783
**Discovered by:** planning the Vibe Coding lessons on 2026-11-22, after E54.

Lessons 19 Explaining the error, 20 Fixing it or asking again, and 21 Where the waiting sits of `docs/notes/2026-11-22-vibe-coding-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the
batch in its own worktree on `quiz-789-vibe-coding`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Vibe Coding gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-22 in merge `3f75cbea` on `more-lessons-available`. `explaining-the-error`, `fixing-it-or-asking-again`, `where-the-waiting-sits` in `domain/src/lessons/vibe_coding.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Commit:** `! C Add the error explanation, fix loop and waiting lessons`

---

### QUIZ-790 · Write the evidence limit, readiness cliff and non-coder lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-783
**Discovered by:** planning the Vibe Coding lessons on 2026-11-22, after E54.

Lessons 22 Where the evidence stops, 23 The production-readiness cliff, and 24 Non-coders past the prototype of `docs/notes/2026-11-22-vibe-coding-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 22
opens the Prototype to Production group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-790-vibe-coding`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Vibe Coding gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Shipped:** 2026-11-22 in merge `641e9ec8` on `more-lessons-available`. `where-the-evidence-stops`, `the-production-readiness-cliff`, `non-coders-past-the-prototype` in `domain/src/lessons/vibe_coding.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Commit:** `! C Add the evidence limit, readiness cliff and non-coder lessons`

---

### QUIZ-791 · Write the deployment and accessibility lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-783
**Discovered by:** planning the Vibe Coding lessons on 2026-11-22, after E54.

Lessons 25 What fails on the way live, and 26 Accessibility of generated apps of `docs/notes/2026-11-22-vibe-coding-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the
batch in its own worktree on `quiz-791-vibe-coding`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Vibe Coding gains two lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch
- The epic close runs after this batch merges: the claims script prints 0
  for `vibe_coding`, each of the 26 lessons has a group and an `order`, and a
  fresh agent read of the whole area finds no overclaim
- `adversarial-pr-review` runs on the E55 diff from its merge base, and each
  surviving finding is fixed, filed or accepted by the user
- QUIZ-783 to QUIZ-791 and E55 are marked done, with `Shipped:` notes, in the
  same change as `NOW.md`
- The user gets one report: the claims script result, the lesson and ticket
  counts, and the read results

**Shipped:** 2026-11-22 in merge `21d74233` on `more-lessons-available`. `what-fails-on-the-way-live`, `accessibility-of-generated-apps` in `domain/src/lessons/vibe_coding.ts`. A fresh agent read passed it after at most one fix round. The epic close ran after it: the claims script prints 0, a fresh read of the whole area found slips that `be7f0f10` fixed, and `adversarial-pr-review` left no finding. The user read the area on 2026-11-22.

**Commit:** `! C Add the deployment and accessibility lessons`

---

### QUIZ-792 · Two Vibe Coding claim counts on disk are stale
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** planning the Vibe Coding lessons on 2026-11-22. The header
of `domain/src/vibe_coding_questions/vibe-coding-categories.ts` says at line 16
"Five and not six, because the ledger holds 29 keyable claims". Pass 8 of the
research log in `docs/research/practice/vibe_coding.md` says "40 of 40
questions key a strong or moderate claim". On 2026-11-22 the claims script
lists 84 keyable claims, and the bank holds 400 questions. No lesson repeats
either count.

The cost: a reader who trusts the header or the log draws a line or plans a
pass on a count that is three times too small.

**Value alone:** both files state the counts that are on disk, or say the date
of the count that they give.

**Acceptance Criteria:**
- The header of `vibe-coding-categories.ts` gives the current count of
  keyable claims, or dates the count of 29
- The research log gives the current mapping, or a new pass row records it
- The domain build exits 0

**Shipped:** 2026-11-22 in `4d8927a4`. The header of `vibe-coding-categories.ts` dates the count of 29 to 2026-11-11 and gives 84 keyable claims on 2026-11-22. Pass 9 of the research log records the count of 400 questions and 84 claims.

**Commit:** `. d Correct the stale Vibe Coding claim counts`

### QUIZ-793 · Two Vibe Coding rows give one study two sample sizes
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the fresh read of the QUIZ-790 lessons on 2026-11-22. Rows
`vibe_coding-10` and `vibe_coding-51` describe source [17] as a 2026 study of
85 surveyed users. Row `vibe_coding-09` describes the same source [17] as a
2026 mixed-methods study of 124 users. Each lesson copies its row, so the
lesson `where-the-evidence-stops` now gives two sample sizes for one study.

The cost: a reader sees two numbers for one study and cannot tell which is true.
A question keyed on either row can state the wrong sample.

**Value alone:** the three rows give source [17] one sample size, or say which
part of the study each number counts.

**Acceptance Criteria:**
- Rows `-09`, `-10` and `-51` agree on the sample of source [17], from a read
  of the source
- Each lesson string that gives the sample matches the corrected row
- The domain build exits 0

**Shipped:** 2026-11-22 in `ce9b5964`. The source surveyed 85 users and interviewed 31 hackathon participants and 8 practitioners, 124 people in all. Row `-09` now gives the parts, as `-10` and `-51` do, and so does `where-the-evidence-stops`.

**Commit:** `. d Give the Vibe Coding source [17] one sample size`

### QUIZ-794 · A gap guesser unit of "percent" reads as "50percent"
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the QUIZ-784 batch of E55 on 2026-11-22. `GapGuesser.vue`
joins the guess and the unit with no space (`${guess}${round.unit}`, lines 54,
55, 102 and 113). A round with `unit: 'percent'` therefore shows "50percent" on
the slider, in its value text for screen readers, and in the answer line. On
2026-11-22, 14 rounds in `domain/src/lessons/context_retrieval.ts` use that
unit. E55 changed its own 28 rounds to `%`, as about 107 other rounds do.

The cost: 14 shipped rounds show a malformed number to the reader and to a
screen reader.

**Value alone:** no gap guesser shows a number joined to a word.

**Acceptance Criteria:**
- No round in `domain/src/lessons/` has `unit: 'percent'`, or the component
  puts a space before a unit that starts with a letter
- The frontend lesson tests pass

**Shipped:** 2026-11-22 in `f9c88b3f`. The 14 rounds in `context_retrieval.ts` use `unit: '%'`, and no round in `domain/src/lessons/` uses 'percent'. The frontend tests pass.

**Commit:** `. b Show the percent unit of the gap guesser with a sign`

---

### QUIZ-795 · writing-a-lesson does not state the 8-word badge limit
**Type:** Process | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** E55 on 2026-11-22. `check-lessons.mjs` fails a finding badge
of more than 8 words (`MAX_BADGE_WORDS`), but `writing-a-lesson` names no badge
limit. Batch 1 and the QUIZ-784, QUIZ-785, QUIZ-787 and QUIZ-788 batches each
wrote a badge over the limit, then cut it after the build failed. A read fix
also added words to badges, which pushed two more over.

The cost: one build failure and one rewrite for each badge, and a model note
that the cut drops from the badge.

**Value alone:** a lesson writer knows the badge limit before the build.

**Acceptance Criteria:**
- `writing-a-lesson` states the 8-word badge limit next to the 20-word check
  limit, with the rule for which note to drop when a badge does not fit
- The skill names `MAX_BADGE_WORDS` as the source of the limit

**Shipped:** 2026-11-22 in `c5645d15`. `writing-a-lesson` states the 8-word badge limit next to the 20-word check limit, names `MAX_BADGE_WORDS`, and says to drop a sample count first.

**Commit:** `. p State the badge limit in writing-a-lesson`

### QUIZ-796 · A branch play-through in role-track.spec.ts failed once and passed on rerun
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-22 in `6ff2820f`. The cause: `playwright.config.ts` sets no `actionTimeout`, so in `waitForNextQuestion` of `e2e/support/candidate.ts` the read `positionInSitting(page).textContent()` had no time limit. After the last answer the counter "Question N of M" is gone, so the read waited past the 15 seconds of `toPass` and never looked at the completion banner again. It failed only when the banner came after the first look, which is why a loaded machine showed it. The read now gives up after one second, and `toPass` tries again. Evidence: the full run failed 4 of 63 and then 3 of 63 with "Timeout 15000ms exceeded while waiting on the predicate" at `candidate.ts:110`, while 23 review agents loaded the machine. With the fix, under the same load, `npx playwright test e2e/accessibility.spec.ts e2e/role-track.spec.ts e2e/progress.spec.ts e2e/motion.spec.ts --repeat-each=2` passed 98 of 98. A full `npm test` after the fix passed, with 63 of 63 in e2e.
**Seen again:** 2026-11-29, in the E63 full run (47 of 48) and in 1 of 72 runs of `--repeat-each=3`. The failed assertion is `e2e/role-track.spec.ts:100`, `expect(await positionInSitting(page).textContent()).not.toBe(previousPosition)`: the position line did not change after an answer within the wait.
**Seen again:** 2026-12-19, in the E69 run, in `e2e/motion.spec.ts:60` ("the results screen enters in three staged chunks"), which plays the Backend Developer `fundamentals` branch. It failed in the full run and in 1 of 3 runs of `--repeat-each=3`. The failed wait is `e2e/support/candidate.ts:101`, the same position check, at "Question 10 of 10": after the last answer the helper waited for a next question. So the fault sits in `waitForNextQuestion` or in the last answer, not in one spec.
**Discovered by:** the E55 Build and Test run on 2026-11-22. The full `npm test`
failed one Playwright test in `e2e/role-track.spec.ts`, from the
"every branch plays end to end" block ("<branch> reaches its own results
screen", line 77). The report folder was
`test-results/role-track-every-branch-pl-d31cb-ches-its-own-results-screen-chromium`,
so the branch name is cut off. A rerun of `npx playwright test e2e/role-track`
passed 28 of 28. An earlier full run on the same day passed all 46. E55
changed only lesson data, which no branch play-through reads.

The cost: a green change reads as a broken quiz, as QUIZ-301 describes for two
other specs. The cause is not known. It can be the QUIZ-301 heading wait or a
different timing fault.

**Value alone:** the failing branch and the failed wait are named, so the
flake can be fixed or tied to QUIZ-301.

**Acceptance Criteria:**
- The failing branch and the line of the failed wait are recorded, from a rerun
  with `--repeat-each` or the trace
- The flake is fixed, or this ticket is closed into QUIZ-301 with that evidence

**Not reproduced, 2026-11-22.** `npx playwright test e2e/role-track --repeat-each=5 --retries=0` passed 140 of 140 in 11.6 minutes. The trace of the first failure is lost, because each run clears `test-results/`. The next failure must keep its trace: run with `--output` set to a new folder. The ticket stays open until a failure names the branch.

**Commit:** `. t Name the flaky branch play-through in role-track.spec.ts`

**Seen again:** 2026-12-17, in the E67 review run, 2 of 48 failed, while six
review agents loaded the machine: "a branch is startable from its lessons and
the track shows it rated" and "llm-apis reaches its own results screen". Both
timed out in `waitForNextQuestion`, the second at `Question 10 of 10`. On a
quiet machine, `npx playwright test e2e/role-track.spec.ts --repeat-each 2`
passed 60 of 60.

---

## E56 — Agent Specs & Planning Lessons

**E56 is complete, 2026-11-22.** Agent Specs & Planning has 35 lessons in six groups, in the reading order of the plan, and the claims script lists no claim without a lesson. A whole-area read and a second read fixed 19 sentences (`e9a58d5f`, `b29748cd`, `adf29122`). Each step page draws at 375 px and 1280 px with no sideways scroll. The user read the lessons. The `adversarial-pr-review` left no finding. QUIZ-810 stays open from the run.

Filed on 2026-11-22, after E55. The user asked for lessons for the Agent
Specs & Planning branch, the same way as E55, with this backlog as the
record.

**The measure.** `claims-without-lesson.mjs agent_specs` lists 111 claims,
and the area has no lesson. The contested rows `-10`, `-48` and `-83` are in
no lesson as a finding. All 111 listed claims go into 35 lessons under the
six categories, in 12 batches. Each of the 14 folklore rows is the myth of
one lesson. `docs/notes/2026-11-22-agent-specs-lesson-plan.md` holds the lessons,
the claims, the myths, the games and the boss count of each lesson, the
reading order and the risks.

**Rules.** Each batch follows `writing-a-lesson`, so each lesson is in the
build order from its first commit: a hook, a guess before any figure, one
finding a page with its check and badge, asides, the table as a recap and a
ship-it payoff. Each sentence keeps the model generation or year of its row.
The plan lists 45 rows that name no model, 8 that name some models, 8 that
name only a product or a tool and 5 that name only a model family. A badge
holds at most 8 words, and a guess round uses the unit `%`. Forty-one claims
key fewer than four questions, so the plan pairs them, and each lesson fills
its five boss slots. The user reads each batch before its ticket is marked
done (`writing-a-lesson`, step 8).

**How the batches run.** QUIZ-797 opens the area and lands on
`more-lessons-available` first, after a fresh agent read. Each later batch
runs in its own git worktree on its own ticket branch, `quiz-<n>-agent-specs`,
and merges into `more-lessons-available` with a real merge commit as soon as
it is done. Each batch carries its rebuilt `server/src/domain/dist`, and the
domain build runs again after each merge, so the merge result carries the
rebuilt output. The claims script runs after each merge. A fresh agent reads
each batch against its ledger rows. If the read finds a sentence that states
more than its row, the batch fixes the sentence and a second read runs. If the
second read still finds one, the work stops and the user gets a report.

**Close.** QUIZ-808 closes the epic. The pass test runs over the whole area:
the claims script prints 0, each lesson has a group and an `order` that
`groups.ts` reads, and a fresh agent read finds no overclaim. Then
`adversarial-pr-review` runs on the epic diff from its merge base. The tickets
and the epic are marked done in the same change as `NOW.md`. The user gets one
report.

**Open decisions.** None. Every listed claim has a lesson.

**Value:** an Agent Specs & Planning player can read a lesson before a
sitting, and each question on a lesson claim links to its lesson.

---

### QUIZ-797 · Open the area, and write the issue, spec shape and detail lessons
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in commit `3d2b80b5` on `more-lessons-available`. `what-an-issue-needs-for-an-agent`, `the-shape-of-a-spec`, `the-right-detail-not-more-detail` in `domain/src/lessons/agent_specs.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Discovered by:** planning the Agent Specs & Planning lessons on 2026-11-22, after E55.

Lessons 1 What an issue needs for an agent, 2 The shape of a spec, and 3 The right detail, not more detail of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**This batch opens a new area.** Add `domain/src/lessons/agent_specs.ts`,
with a marked section for each batch, and wire it into
`domain/src/lessons/index.ts`. Add an `agent_specs` entry to
`domain/src/lessons/groups.ts` built from `AGENT_SPECS_CATEGORIES`, add the
four `agent_specs` tiers to `lessonBanks` in
`domain/src/lessons/boss-fight.ts`, and set the per-area count literal in
`server/tests/role-track.test.js`. Update the literals in
`domain/tests/lessons.test.ts`. Check that `areaOf('agent-specs')` gives
`agent_specs`, so that the branch lists its lessons. Commit the area opening
on its own, and land this batch on `more-lessons-available` before any other
batch branches from it.

**Value alone:** Agent Specs & Planning gains three lessons, and the area
exists for the parallel batches. The cost without it: the questions on these
claims link to no lesson, and no other batch can start.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- The full test suite exits 0, and the branch lists the three lessons
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the issue, spec shape and detail lessons`

---

### QUIZ-798 · Write the quality instruction, task security and constraint lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `07a3ea7d` on `more-lessons-available`. `generic-and-specific-quality-instructions`, `security-starts-with-a-clear-task`, `constraints-a-spec-can-carry` in `domain/src/lessons/agent_specs.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Depends on:** QUIZ-797
**Discovered by:** planning the Agent Specs & Planning lessons on 2026-11-22, after E55.

Lessons 4 Generic and specific quality instructions, 5 Security starts with a clear task, and 6 Constraints a spec can carry of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-798-agent-specs`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Agent Specs & Planning gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the quality instruction, task security and constraint lessons`

---

### QUIZ-799 · Write the asking, silent guess and consistent output lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `a69fd853` on `more-lessons-available`. `agents-rarely-ask`, `a-gap-becomes-a-silent-guess`, `consistent-output-is-not-a-clear-task` in `domain/src/lessons/agent_specs.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Depends on:** QUIZ-797
**Discovered by:** planning the Agent Specs & Planning lessons on 2026-11-22, after E55.

Lessons 7 Agents rarely ask, 8 A gap becomes a silent guess, and 9 Consistent output is not a clear task of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 7
opens the Gaps & Clarification group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-799-agent-specs`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Agent Specs & Planning gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the asking, silent guess and consistent output lessons`

---

### QUIZ-800 · Write the asking payoff, question choice and requirements document lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `4284ab9e` on `more-lessons-available`. `when-asking-pays-off`, `which-questions-to-ask`, `from-questions-to-a-requirements-document` in `domain/src/lessons/agent_specs.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Depends on:** QUIZ-797
**Discovered by:** planning the Agent Specs & Planning lessons on 2026-11-22, after E55.

Lessons 10 When asking pays off, 11 Which questions to ask, and 12 From questions to a requirements document of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-800-agent-specs`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Agent Specs & Planning gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the asking payoff, question choice and requirements document lessons`

---

### QUIZ-801 · Write the planning, unfollowed plan and bad plan lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `78e13073` on `more-lessons-available`. `planning-before-the-code`, `a-plan-the-agent-does-not-follow`, `a-bad-plan-is-worse-than-none` in `domain/src/lessons/agent_specs.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Depends on:** QUIZ-797
**Discovered by:** planning the Agent Specs & Planning lessons on 2026-11-22, after E55.

Lessons 13 Planning before the code, 14 A plan the agent does not follow, and 15 A bad plan is worse than none of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 13
opens the Plans & Decomposition group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-801-agent-specs`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Agent Specs & Planning gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the planning, unfollowed plan and bad plan lessons`

---

### QUIZ-802 · Write the adaptive plan, repository plan and independent test lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `f402033b` on `more-lessons-available`. `fixed-plans-and-plans-that-adapt`, `planning-a-whole-repository`, `tests-written-apart-from-the-code` in `domain/src/lessons/agent_specs.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Depends on:** QUIZ-797
**Discovered by:** planning the Agent Specs & Planning lessons on 2026-11-22, after E55.

Lessons 16 Fixed plans and plans that adapt, 17 Planning a whole repository, and 18 Tests written apart from the code of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 18
opens the Acceptance Criteria & Tests group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-802-agent-specs`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Agent Specs & Planning gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the adaptive plan, repository plan and independent test lessons`

---

### QUIZ-803 · Write the test instruction, regression suite and tests-as-spec lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `518c0f69` on `more-lessons-available`. `telling-the-agent-to-write-tests`, `the-regression-suite-as-done`, `tests-as-the-specification` in `domain/src/lessons/agent_specs.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Depends on:** QUIZ-797
**Discovered by:** planning the Agent Specs & Planning lessons on 2026-11-22, after E55.

Lessons 19 Telling the agent to write tests, 20 The regression suite as the definition of done, and 21 Tests as the specification of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-803-agent-specs`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Agent Specs & Planning gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the test instruction, regression suite and tests-as-spec lessons`

---

### QUIZ-804 · Write the formal contract, Gherkin and self-written spec lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `1bac8df3` on `more-lessons-available`. `formal-contracts-in-the-spec`, `gherkin-scenarios-as-acceptance-criteria`, `a-model-writing-its-own-spec` in `domain/src/lessons/agent_specs.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Depends on:** QUIZ-797
**Discovered by:** planning the Agent Specs & Planning lessons on 2026-11-22, after E55.

Lessons 22 Formal contracts in the spec, 23 Gherkin scenarios as acceptance criteria, and 24 A model writing its own spec of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 24
opens the Drafting & Reviewing Specs group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-804-agent-specs`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Agent Specs & Planning gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the formal contract, Gherkin and self-written spec lessons`

---

### QUIZ-805 · Write the document review, user story and model draft lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `18918971` on `more-lessons-available`. `reviewing-a-requirements-document`, `checking-user-stories`, `drafting-requirements-with-a-model` in `domain/src/lessons/agent_specs.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Depends on:** QUIZ-797
**Discovered by:** planning the Agent Specs & Planning lessons on 2026-11-22, after E55.

Lessons 25 Reviewing a requirements document, 26 Checking user stories, and 27 Drafting requirements with a model of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-805-agent-specs`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Agent Specs & Planning gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the document review, user story and model draft lessons`

---

### QUIZ-806 · Write the elicitation, formal logic and practitioner lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `2b5f82b7` on `more-lessons-available`. `eliciting-requirements-with-a-model`, `from-requirements-to-formal-logic`, `how-experienced-developers-use-specs` in `domain/src/lessons/agent_specs.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Depends on:** QUIZ-797
**Discovered by:** planning the Agent Specs & Planning lessons on 2026-11-22, after E55.

Lessons 28 Eliciting requirements with a model, 29 From requirements to formal logic, and 30 How experienced developers use specs of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 30
opens the Spec-Driven Workflow group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-806-agent-specs`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Agent Specs & Planning gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the elicitation, formal logic and practitioner lessons`

---

### QUIZ-807 · Write the upstream effort, model choice and spec transfer lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `c18eca8c` on `more-lessons-available`. `spec-first-moves-the-effort`, `the-model-behind-the-spec`, `one-spec-two-agents` in `domain/src/lessons/agent_specs.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Depends on:** QUIZ-797
**Discovered by:** planning the Agent Specs & Planning lessons on 2026-11-22, after E55.

Lessons 31 Spec-first work moves the effort, 32 The model behind the spec, and 33 One spec, two agents of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-807-agent-specs`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Agent Specs & Planning gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the upstream effort, model choice and spec transfer lessons`

---

### QUIZ-808 · Write the spec drift and spec tool lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `aa259c89` on `more-lessons-available`. `when-the-spec-and-the-code-drift`, `what-spec-driven-tools-deliver` in `domain/src/lessons/agent_specs.ts`. A fresh agent read passed it after at most one fix round. The user read the area on 2026-11-22.

**Depends on:** QUIZ-797
**Discovered by:** planning the Agent Specs & Planning lessons on 2026-11-22, after E55.

Lessons 34 When the spec and the code drift, and 35 What spec-driven tools deliver of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-808-agent-specs`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Agent Specs & Planning gains two lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch
- The epic close runs after this batch merges: the claims script prints 0
  for `agent_specs`, each of the 35 lessons has a group and an `order`, and a
  fresh agent read of the whole area finds no overclaim
- `adversarial-pr-review` runs on the E56 diff from its merge base, and each
  surviving finding is fixed, filed or accepted by the user
- QUIZ-797 to QUIZ-808 and E56 are marked done, with `Shipped:` notes, in the
  same change as `NOW.md`
- The user gets one report: the claims script result, the lesson and ticket
  counts, and the read results

**Commit:** `! C Add the spec drift and spec tool lessons`

---

### QUIZ-809 · The Agent Specs research log counts the bank at 40 questions
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the Reverse Engineering scan of E56 on 2026-11-22. Pass 10
of the research log in `docs/research/practice/agent_specs.md` says "40 of 40
questions" and "73 keyable claims". On 2026-11-22 the bank holds 400
questions, and the claims script lists 111 keyable claims. QUIZ-792 found the
same stale count in the Vibe Coding ledger.

The cost: a reader who trusts the log plans a pass on a count that is ten
times too small.

**Value alone:** the log states the counts that are on disk, or dates the
count that it gives.

**Acceptance Criteria:**
- The research log gives the current counts in a new pass row, or dates the
  old counts
- `validate-ledger.mjs` passes on the ledger
- The domain build exits 0

**Commit:** `. d Correct the stale Agent Specs claim counts`

**Shipped:** 2026-11-22 in `d6fb17b5`. The ledger has pass 11 in the research log of `docs/research/practice/agent_specs.md`, a count check with no research: 400 questions, and 111 strong or moderate claims key a question. `validate-ledger.mjs` passes, and the domain build exits 0.

---

### QUIZ-810 · The lesson-check test passes the 5 second timeout under load
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the E56 pass test on 2026-11-22. The full `npm test`
failed one test, `domain/tests/lesson-check.test.ts` "the shipped lessons >
have no problems", at 9303 ms against the 5000 ms default. Two fresh-read
agents ran at the same time. The same test passed alone in 3350 ms. It checks
every shipped lesson, so it grows with each lesson batch, and E56 added 35.
`tests/folklore-questioner.test.ts` failed the same way once in the coverage
run and passed alone in 1348 ms.

The cost: a lesson batch that is correct fails the full suite on a busy
machine, and the next lesson batches make the test slower.

**Value alone:** the full `npm test` passes on lesson data that is correct,
whatever other work runs on the machine.

**Acceptance Criteria:**
- The test runs in less than half its timeout alone, or it has its own
  timeout with the reason in a comment
- The full `npm test` passes twice in a row with two other test runs active

---

## E57 — Building on LLM APIs Lessons

**E57 is complete, 2026-11-22.** Building on LLM APIs has 40 lessons in six groups, in the reading order of the plan, and the claims script lists no claim without a lesson. A whole-area pass and two fresh reads fixed about 35 short strings (`b9078b82`). Each lesson draws at 375 px and 1280 px with no sideways scroll. The user read the lessons. The `adversarial-pr-review` left no finding. QUIZ-825 and QUIZ-826 stay open from the run: 11 of the 13 folklore rows are myths, because `-78` and `-82` key no question.

Filed on 2026-11-22, after E56. The user asked for lessons for the Building
on LLM APIs branch, the same way as Vibe Coding and Agent Specs & Planning,
with this backlog as the record.

**The measure.** `claims-without-lesson.mjs llm_apis` lists 116 claims,
and the area has no lesson. `llm_apis-01` stays in the Agents & Tool Use
lesson `tool-selection`, so the script leaves it out. The contested row `-24`
is in no lesson as a finding. All 116 listed claims go into 40 lessons under
the six categories, in 14 batches. Each of the 13 folklore rows is the myth of
one lesson. `docs/notes/2026-11-22-llm-apis-lesson-plan.md` holds the lessons,
the claims, the myths, the games and the boss count of each lesson, the
reading order, the links and the risks.

**Rules.** Each batch follows `writing-a-lesson`, so each lesson is in the
build order from its first commit: a hook, a guess before any figure, one
finding a page with its check and badge, asides, the table as a recap and a
ship-it payoff. Each sentence keeps the model generation or year of its row.
The plan lists 83 rows that name no model, 19 that name only a product, a
provider, a family or an engine, and 9 that name some models and count the
rest. Four folklore rows, `-13`, `-20`, `-40` and `-44`, name no model and no
year. A badge holds at most 8 words, and a guess round uses the unit `%`.
Each claim keys three or four questions and each lesson holds two claims or
more, so each lesson fills its five boss slots. The user reads each batch
before its ticket is marked done (`writing-a-lesson`, step 8).

**How the batches run.** QUIZ-811 opens the area and lands on
`more-lessons-available` first, after a fresh agent read. Each later batch
runs in its own git worktree on its own ticket branch, `quiz-<n>-llm-apis`,
branched from the tip of `more-lessons-available` after QUIZ-811. Each batch
checks its base commit before its first edit, because E56 worktrees started
from `main`. It merges into `more-lessons-available` with a real merge commit
as soon as it is done. Each batch carries its rebuilt `server/src/domain/dist`,
and the domain build runs again after each merge, so the merge result carries
the rebuilt output. The claims script runs after each merge. A fresh agent
reads each batch against its ledger rows. If the read finds a sentence that
states more than its row, the batch fixes the sentence and a second read runs.
If the second read still finds one, the work stops and the user gets a
report. QUIZ-810 is still open, so a test that times out under load is rerun
with a longer timeout and logged, not changed.

**Close.** QUIZ-824 closes the epic. The pass test runs over the whole area:
the claims script prints 0, each lesson has a group and an `order` that
`groups.ts` reads, and a fresh agent read finds no overclaim. Then
`adversarial-pr-review` runs on the epic diff from its merge base. The tickets
and the epic are marked done in the same change as `NOW.md`. The user gets one
report.

**Open decisions.** None. Every listed claim has a lesson.

**Value:** a Building on LLM APIs player can read a lesson before a sitting,
and each question on a lesson claim links to its lesson.

---

### QUIZ-811 · Open the area, and write the tool list, call load and dependent call lessons
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in commit `fc300d6e` on `more-lessons-available`. `fewer-tools-in-front-of-the-model`, `what-makes-one-call-harder`, `calls-that-depend-on-calls` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 1 Fewer tools in front of the model, 2 What makes one call harder, and 3 Calls that depend on calls of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**This batch opens a new area.** Add `domain/src/lessons/llm_apis.ts`,
with a marked section for each batch, and wire it into
`domain/src/lessons/index.ts`. Add an `llm_apis` entry to
`domain/src/lessons/groups.ts` built from `LLM_APIS_CATEGORIES`, add the
four `llm_apis` tiers to `lessonBanks` in
`domain/src/lessons/boss-fight.ts`, and set the per-area count literal in
`server/tests/role-track.test.js`. Update the literals in
`domain/tests/lessons.test.ts`. Check that `areaOf('llm-apis')` gives
`llm_apis`, so that the branch lists its lessons. Commit the area opening
on its own, and land this batch on `more-lessons-available` before any other
batch branches from it. Lesson 1 takes `seeLessonId: 'tool-selection'`, the
Overlap link of the plan.

**Value alone:** Building on LLM APIs gains three lessons, and the area
exists for the parallel batches. The cost without it: the questions on these
claims link to no lesson, and no other batch can start.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- The full test suite exits 0, and the branch lists the three lessons
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the tool list, call load and dependent call lessons`

---

### QUIZ-812 · Write the argument, tool failure and call form lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `cd725924` on `more-lessons-available`. `getting-the-arguments-right`, `when-a-tool-call-goes-wrong`, `how-the-call-is-made` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 4 Getting the arguments right, 5 When a tool call goes wrong, and 6 How the call is made of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-812-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the argument, tool failure and call form lessons`

---

### QUIZ-813 · Write the format tax, reason-first and model reversal lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `85971757` on `more-lessons-available`. `the-format-tax`, `reason-first-format-second`, `the-same-format-on-another-model` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 7 The format tax, 8 Reason first, format second, and 9 The same format on another model of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 7
opens the Structured Output & Schemas group, so the batch grows the group-title
and boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-813-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the format tax, reason-first and model reversal lessons`

---

### QUIZ-814 · Write the valid output, constrained decoding and schema wording lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `995a128e` on `more-lessons-available`. `a-valid-output-can-be-wrong`, `what-constrained-decoding-fixes`, `the-schema-is-a-prompt-too` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 10 A valid output can be wrong, 11 What constrained decoding fixes, and 12 The schema is a prompt too of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-814-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the valid output, constrained decoding and schema wording lessons`

---

### QUIZ-815 · Write the output format, output speed and provider cache lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `d89f2461` on `more-lessons-available`. `picking-an-output-format`, `the-speed-and-repair-of-structured-output`, `prompt-caching-at-the-provider` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 13 Picking an output format, 14 The speed and repair of structured output, and 15 Prompt caching at the provider of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 15
opens the Caching & Reuse group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-815-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the output format, output speed and provider cache lessons`

---

### QUIZ-816 · Write the prefix hit, cache eviction and repeat traffic lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `cee44513` on `more-lessons-available`. `what-breaks-a-prefix-cache-hit`, `cache-memory-and-eviction`, `how-much-traffic-repeats` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 16 What breaks a prefix cache hit, 17 Cache memory and eviction, and 18 How much traffic repeats of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-816-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the prefix hit, cache eviction and repeat traffic lessons`

---

### QUIZ-817 · Write the wrong cache answer, similarity model and wider match lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `8aecec93` on `more-lessons-available`. `when-a-semantic-cache-is-wrong`, `choosing-the-similarity-model`, `caches-that-match-more` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 19 When a semantic cache is wrong, 20 Choosing the similarity model, and 21 Caches that match more of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-817-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the wrong cache answer, similarity model and wider match lessons`

---

### QUIZ-818 · Write the routing, router signal and router limit lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `3232d674` on `more-lessons-available`. `routing-between-cheap-and-expensive-models`, `what-a-router-decides-on`, `routers-that-fall-short` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 22 Routing between cheap and expensive models, 23 What a router decides on, and 24 Routers that fall short of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 22
opens the Cost & Model Selection group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-818-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the routing, router signal and router limit lessons`

---

### QUIZ-819 · Write the small model, model size and reasoning effort lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `e8250229` on `more-lessons-available`. `a-small-model-with-more-tries`, `is-the-bigger-model-better`, `how-much-reasoning-to-pay-for` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 25 A small model with more tries, 26 Is the bigger model better?, and 27 How much reasoning to pay for of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-819-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the small model, model size and reasoning effort lessons`

---

### QUIZ-820 · Write the batch work, perceived wait and output token lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `21eeed4e` on `more-lessons-available`. `batching-the-work`, `how-the-wait-feels`, `output-tokens-set-the-time` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 28 Batching the work, 29 How the wait feels, and 30 Output tokens set the time of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 29
opens the Latency & Streaming group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-820-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the batch work, perceived wait and output token lessons`

---

### QUIZ-821 · Write the server wait, long tail and streaming lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `0fe83011` on `more-lessons-available`. `where-the-server-wait-comes-from`, `the-long-tail-of-output`, `what-streaming-fixes` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 31 Where the server wait comes from, 32 The long tail of output, and 33 What streaming fixes of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-821-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the server wait, long tail and streaming lessons`

---

### QUIZ-822 · Write the parallel tool call, rate limit and safe retry lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `ec1450ae` on `more-lessons-available`. `not-waiting-on-each-tool-call`, `rate-limits-and-retries`, `retrying-without-doing-it-twice` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 34 Not waiting on each tool call, 35 Rate limits and retries, and 36 Retrying without doing it twice of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 35
opens the Failures & Maintenance group, so the batch grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-822-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the parallel tool call, rate limit and safe retry lessons`

---

### QUIZ-823 · Write the silent failure and model retirement lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `0062ba8c` on `more-lessons-available`. `failures-you-do-not-see`, `when-the-model-is-retired` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 37 Failures you do not see, and 38 When the model is retired of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-823-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains two lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the silent failure and model retirement lessons`

---

### QUIZ-824 · Write the model upgrade and maintenance cost lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-22 in merge `814f63ba` on `more-lessons-available`. `an-upgrade-that-regresses`, `what-an-integration-costs-to-keep` in `domain/src/lessons/llm_apis.ts`. A fresh agent read passed it after at most one fix round, and the whole-area pass (`b9078b82`) fixed the rest. The user read the area on 2026-11-22.

**Depends on:** QUIZ-811
**Discovered by:** planning the Building on LLM APIs lessons on 2026-11-22, after E56.

Lessons 39 An upgrade that regresses, and 40 What an integration costs to keep of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-824-llm-apis`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Building on LLM APIs gains two lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the model generation or year of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch
- The epic close runs after this batch merges: the claims script prints 0
  for `llm_apis`, each of the 40 lessons has a group and an `order`, and a
  fresh agent read of the whole area finds no overclaim
- `adversarial-pr-review` runs on the E57 diff from its merge base, and each
  surviving finding is fixed, filed or accepted by the user
- QUIZ-811 to QUIZ-824 and E57 are marked done, with `Shipped:` notes, in the
  same change as `NOW.md`
- The user gets one report: the claims script result, the lesson and ticket
  counts, and the read results

**Commit:** `! C Add the model upgrade and maintenance cost lessons`

---

### QUIZ-825 · The LLM APIs research log counts the bank at 40 questions
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24. Pass 8 of the research log in `docs/research/practice/llm_apis.md` gives the current counts: 400 questions, 117 strong or moderate claims that key a question. `validate-ledger.mjs` passes.
**Discovered by:** the Reverse Engineering scan of E57 on 2026-11-22. Pass 7
of the research log in `docs/research/practice/llm_apis.md` says "40 of 40
questions key a `strong` or `moderate` claim, 77 keyable claims listed as
uncovered by line". On 2026-11-22 the bank holds 400 questions, and 117
strong or moderate claims key them. The paragraph "After E30" in the same
ledger gives the current count, but the pass table does not. QUIZ-809 found
the same stale count in the Agent Specs ledger.

The cost: a reader who trusts the pass table plans a pass on a count that is
ten times too small.

**Value alone:** the log states the counts that are on disk, or dates the
count that it gives.

**Acceptance Criteria:**
- The research log gives the current counts in a new pass row, or dates the
  old counts
- `validate-ledger.mjs` passes on the ledger
- The domain build exits 0

**Commit:** `. d Correct the stale LLM APIs claim counts`

---

### QUIZ-826 · Two LLM APIs folklore rows cannot be the myth of a lesson
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24. `writing-a-lesson` says that a myth must key a distractor, and why the build fails a folklore row that keys none. The plan note says that `-78` and `-82` key no question. Lessons 7 and 26 keep no myth, by the choice of the doc fix over a check change.
**Discovered by:** E57 batches QUIZ-813 and QUIZ-819 on 2026-11-22. The E57
plan made each of the 13 folklore rows of `docs/research/practice/llm_apis.md`
the myth of one lesson (Requirements Q2, answer A). The domain build refused
two of them: `the-format-tax: unknown claim llm_apis-82` and
`is-the-bigger-model-better: unknown claim llm_apis-78`. `check-lessons.mjs`
reads the known claims from the generated citations, and a folklore row is
known only when it keys a distractor. The other 11 folklore rows key a
distractor. `-78` and `-82` key no question. Both batches dropped the myth
and logged it (QUIZ-813-1, QUIZ-819-1). The plan note also says that all 13
folklore rows key no question, which is wrong for 11 of them.

The cost: lessons 7 and 26 ship with no myth, so E57 meets FR1.2 for 11 of
its 13 folklore rows. The same gap waits for any area whose folklore row keys
no question.

**Value alone:** a folklore row that keys no question can be the myth of a
lesson, or the rule that it cannot is written in `writing-a-lesson`.

**Acceptance Criteria:**
- Either `check-lessons.mjs` accepts a folklore row of the area ledger as a
  myth, or `writing-a-lesson` says that a myth must key a distractor
- If the check changes, lessons 7 and 26 carry the `-82` and `-78` myths
- The domain build exits 0

**Commit:** `! B Accept a folklore row that keys no question as a myth`

### QUIZ-827 · The inert-background end-to-end test fails under a full run
**Type:** Bug | **Priority:** P3
**Discovered by:** the E57 Build and Test run on 2026-11-22. The root
`npm test` failed one end-to-end test, "the result modals are real dialogs >
the background is inert while it is open" in `e2e/accessibility.spec.ts:88`
(45 passed, 1 failed, artifact `test-failed-1.png`). The same spec run alone
passed 9 of 9 at once. E57 changed lesson data only, so the failure is timing,
not the change. QUIZ-796 and QUIZ-810 are the same class in other tests.

On 2026-11-24, three full end-to-end runs with `--trace retain-on-failure`
passed 46 of 46 each, so no trace exists yet. The first failure message was
not kept. A read of `QuestionHistory.vue` finds no gap: the modal content is
visible only when the dialog is open, and `showModal()` makes it modal at the
same moment. So the failure can also be a timeout in `openHistory` under load,
not the inert check. The next run that fails must keep its message and trace.

The cost: a full run that goes red on an unchanged modal reads as a product
bug, and each epic close pays a rerun to tell the difference.

**Value alone:** a red full run means a real defect.

**Acceptance Criteria:**
- The cause of the failure under a full run is named
- The test passes in five full `npm test` runs in a row, with no longer
  timeout as the only change

**Commit:** `! B Make the inert-background test wait for the open modal`

---

## E58 — AI-Assisted Workflow Lessons

**E58 is complete, 2026-11-24.** AI-Assisted Workflow has 35 lessons in five groups, in the reading order of the plan, and the claims script lists no claim without a lesson. The whole-area read fixed one overclaim (`94ce0b37`). Each lesson draws at 375 px and 1280 px with no sideways scroll. The user read the lessons. The `adversarial-pr-review` left no finding. QUIZ-841 and QUIZ-842 came from the run and closed on 2026-11-25.

Filed on 2026-11-24, after E57. The user asked for lessons for the
AI-Assisted Workflow branch, the same way as the other lesson epics, with
this backlog as the record.

**The measure.** `claims-without-lesson.mjs ai_workflow` lists 113 claims,
and the area has no lesson. No lesson of another area names an `ai_workflow`
claim. The four contested rows `-05`, `-13`, `-21` and `-35` and the two
retired rows `-22` and `-31` are in no lesson. All 113 listed claims go into
35 lessons under the five categories, in 12 batches. Each of the 9 folklore
rows keys a distractor, so each one is the myth of one lesson. Task & Setting
Fit has no folklore row, so its seven lessons have no myth.
`docs/notes/2026-11-24-ai-workflow-lesson-plan.md` holds the lessons, the
claims, the myths, the games and the boss count of each lesson, the reading
order, the links and the risks.

**Rules.** Each batch follows `writing-a-lesson`, so each lesson is in the
build order from its first commit: a hook, a guess before any figure, one
finding a page with its check and badge, asides, the table as a recap and a
ship-it payoff. Each sentence keeps the tool, model generation or year and
the population of its row. Many rows measure students, novices or learners,
and no sentence applies such a finding to professional developers. The plan
lists 58 rows that name no tool and no model, and the folklore row `-28`
names no model and no year. A product such as Copilot or ChatGPT is not a
model. A badge holds at most 8 words, and a guess round uses the unit `%`.
Each claim keys three or four questions and each lesson holds two claims or
more, so each lesson fills its five boss slots. A lesson states no finding
that ADR 0003 gives to `code_quality`, `security`, `ai_code_review`,
`prompting`, `agentic_coding` or `vibe_coding`. The user reads each batch
before its ticket is marked done (`writing-a-lesson`, step 8).

**How the batches run.** QUIZ-828 opens the area and lands on
`more-lessons-available` first, after a fresh agent read. Each later batch
runs in its own git worktree on its own ticket branch,
`quiz-<n>-ai-workflow`, branched from the tip of `more-lessons-available`
after QUIZ-828. Each batch checks its base commit before its first edit,
because E56 worktrees started from `main`. It merges into
`more-lessons-available` with a real merge commit as soon as it is done. Each
batch carries its rebuilt `server/src/domain/dist`, and the domain build runs
again after each merge, so the merge result carries the rebuilt output. The
claims script runs after each merge. A fresh agent reads each batch against
its ledger rows. If the read finds a sentence that states more than its row,
the batch fixes the sentence and a second read runs. If the second read still
finds one, the work stops and the user gets a report. QUIZ-810 is still open,
so a test that times out under load is rerun with a longer timeout and
logged, not changed.

**Close.** QUIZ-840 closes the epic after the last batch merges. The pass
test runs over the whole area: the claims script prints 0, each lesson has a
group and an `order` that `groups.ts` reads, each lesson draws at 1280 px and
375 px with no sideways scroll, and a fresh agent read finds no overclaim.
Then `adversarial-pr-review` runs on the epic diff from its merge base. The
tickets and the epic are marked done in the same change as `NOW.md`. The user
gets one report.

**Open decisions.** None. Every listed claim has a lesson, and every folklore
row is a myth.

**Value:** an AI-Assisted Workflow player can read a lesson before a sitting,
and each question on a lesson claim links to its lesson.

---

### QUIZ-828 · Open the area, and write the gain size, self-estimate and production chain lessons
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-24 in `0151f061` (the area opening), `e4493b61` and `a0cc0ba6` on `more-lessons-available`. `the-size-of-the-speed-gain`, `what-developers-think-they-gained`, `from-task-gains-to-shipped-work` in `domain/src/lessons/ai_workflow.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`94ce0b37`). The user read the area on 2026-11-24.
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Lessons 1 The size of the speed gain, 2 What developers think they gained, and 3 From task gains to shipped work of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**This batch opens a new area.** Add `domain/src/lessons/ai_workflow.ts`,
with a marked section for each batch, and wire it into
`domain/src/lessons/index.ts`. Add an `ai_workflow` entry to
`domain/src/lessons/groups.ts` built from `AI_WORKFLOW_CATEGORIES`, add the
four `ai_workflow` tiers to `lessonBanks` in
`domain/src/lessons/boss-fight.ts`, and set the per-area count literal in
`server/tests/role-track.test.js`. Update the literals in
`domain/tests/lessons.test.ts`. Check that `areaOf('ai-workflow')` gives
`ai_workflow`, so that the branch lists its lessons. Commit the area opening
on its own, and land this batch on `more-lessons-available` before any other
batch branches from it.

**Value alone:** AI-Assisted Workflow gains three lessons, and the area
exists for the parallel batches. The cost without it: the questions on these
claims link to no lesson, and no other batch can start.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- The full test suite exits 0, and the branch lists the three lessons
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the gain size, self-estimate and production chain lessons`

---

### QUIZ-829 · Write the telemetry, measurement and team value lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24 in merge `7ec1a5e0` on `more-lessons-available`. `counting-output-in-telemetry`, `why-one-measure-is-not-enough`, `the-team-decides-the-value` in `domain/src/lessons/ai_workflow.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`94ce0b37`). The user read the area on 2026-11-24.

**Depends on:** QUIZ-828
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Lessons 4 Counting output in telemetry, 5 Why one measure is not enough, and 6 The team decides the value of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-829-ai-workflow`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** AI-Assisted Workflow gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the telemetry, measurement and team value lessons`

---

### QUIZ-830 · Write the adoption, expert slowdown and harder task lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24 in merge `4daecfed` on `more-lessons-available`. `who-adopts-the-tool-and-why`, `experts-on-code-they-know`, `when-the-task-gets-harder` in `domain/src/lessons/ai_workflow.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`94ce0b37`). The user read the area on 2026-11-24.

**Depends on:** QUIZ-828
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Lessons 7 Who adopts the tool, and why, 8 Experts on code they know, and 9 When the task gets harder of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 8
opens the Task & Setting Fit group, so the batch grows the group-title
and boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-830-ai-workflow`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** AI-Assisted Workflow gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the adoption, expert slowdown and harder task lessons`

---

### QUIZ-831 · Write the handed-over task, interaction mode and known work lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24 in merge `8fa94e22` on `more-lessons-available`. `the-tasks-developers-hand-over`, `completion-or-chat`, `faster-at-what-you-already-know` in `domain/src/lessons/ai_workflow.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`94ce0b37`). The user read the area on 2026-11-24.

**Depends on:** QUIZ-828
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Lessons 10 The tasks developers hand over, 11 Completion or chat, and 12 Faster at what you already know of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-831-ai-workflow`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** AI-Assisted Workflow gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the handed-over task, interaction mode and known work lessons`

---

### QUIZ-832 · Write the delegation, niche setting and learning gap lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24 in merge `fc7abfa7` on `more-lessons-available`. `what-developers-want-to-delegate`, `niche-languages-and-other-work`, `higher-scores-without-more-learning` in `domain/src/lessons/ai_workflow.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`94ce0b37`). The user read the area on 2026-11-24.

**Depends on:** QUIZ-828
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Lessons 13 What developers want to delegate, 14 Niche languages and other work, and 15 Higher scores without more learning of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 15
opens the Learning & Skill Formation group, so the batch grows the group-title
and boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-832-ai-workflow`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** AI-Assisted Workflow gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the delegation, niche setting and learning gap lessons`

---

### QUIZ-833 · Write the retention, preferred assistant and usage pattern lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24 in merge `4efa222f` on `more-lessons-available`. `what-students-keep-afterwards`, `the-assistant-learners-like-best`, `how-the-assistant-is-used` in `domain/src/lessons/ai_workflow.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`94ce0b37`). The user read the area on 2026-11-24.

**Depends on:** QUIZ-828
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Lessons 16 What students keep afterwards, 17 The assistant learners like best, and 18 How the assistant is used of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-833-ai-workflow`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** AI-Assisted Workflow gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the retention, preferred assistant and usage pattern lessons`

---

### QUIZ-834 · Write the teaching structure, self-assessment and pair partner lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24 in merge `36a4df54` on `more-lessons-available`. `structure-around-the-tool`, `what-learners-think-they-learned`, `a-human-partner-or-an-ai-partner` in `domain/src/lessons/ai_workflow.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`94ce0b37`). The user read the area on 2026-11-24.

**Depends on:** QUIZ-828
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Lessons 19 Structure around the tool, 20 What learners think they learned, and 21 A human partner or an AI partner of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-834-ai-workflow`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** AI-Assisted Workflow gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the teaching structure, self-assessment and pair partner lessons`

---

### QUIZ-835 · Write the unfamiliar code, onboarding explanation and richer explanation lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24 in merge `b115ccbf` on `more-lessons-available`. `fast-work-in-code-you-do-not-know`, `ai-explanations-as-onboarding`, `explanations-that-do-more` in `domain/src/lessons/ai_workflow.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`94ce0b37`). The user read the area on 2026-11-24.

**Depends on:** QUIZ-828
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Lessons 22 Fast work in code you do not know, 23 AI explanations as onboarding, and 24 Explanations that do more of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 22
opens the Comprehension & Onboarding group, so the batch grows the group-title
and boss-count literals of `domain/tests/lessons.test.ts`. Lesson 22 takes
`seeLessonId: 'cannot-read-cannot-check'`, the Overlap link of the plan. Write the batch in its
own worktree on `quiz-835-ai-workflow`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** AI-Assisted Workflow gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the unfamiliar code, onboarding explanation and richer explanation lessons`

---

### QUIZ-836 · Write the codebase tool, novice reading and teammate question lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24 in merge `df95165d` on `more-lessons-available`. `tools-for-a-new-codebase`, `where-novices-look-with-ai-help`, `asking-the-ai-instead-of-a-teammate` in `domain/src/lessons/ai_workflow.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`94ce0b37`). The user read the area on 2026-11-24.

**Depends on:** QUIZ-828
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Lessons 25 Tools for a new codebase, 26 Where novices look with AI help, and 27 Asking the AI instead of a teammate of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-836-ai-workflow`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** AI-Assisted Workflow gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the codebase tool, novice reading and teammate question lessons`

---

### QUIZ-837 · Write the newcomer, time shift and verification load lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24 in merge `bb492c81` on `more-lessons-available`. `newcomers-juniors-and-agents`, `where-the-time-goes`, `the-verification-load` in `domain/src/lessons/ai_workflow.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`94ce0b37`). The user read the area on 2026-11-24.

**Depends on:** QUIZ-828
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Lessons 28 Newcomers, juniors and agents, 29 Where the time goes, and 30 The verification load of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 29
opens the Workload & Reliance group, so the batch grows the group-title
and boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-837-ai-workflow`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** AI-Assisted Workflow gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the newcomer, time shift and verification load lessons`

---

### QUIZ-838 · Write the added load, trust and code check lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24 in merge `f19ddce0` on `more-lessons-available`. `what-adds-to-the-load`, `trust-in-the-assistant`, `how-ai-code-gets-checked` in `domain/src/lessons/ai_workflow.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`94ce0b37`). The user read the area on 2026-11-24.

**Depends on:** QUIZ-828
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Lessons 31 What adds to the load, 32 Trust in the assistant, and 33 How AI code gets checked of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-838-ai-workflow`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** AI-Assisted Workflow gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the added load, trust and code check lessons`

---

### QUIZ-839 · Write the offloaded thinking and critical thinking lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24 in merge `f039d4c6` on `more-lessons-available`. `handing-the-thinking-to-the-ai`, `confidence-and-critical-thinking` in `domain/src/lessons/ai_workflow.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`94ce0b37`). The user read the area on 2026-11-24.

**Depends on:** QUIZ-828
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Lessons 34 Handing the thinking to the AI, and 35 Confidence and critical thinking of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 35
is the last lesson of the area, so it sets no `seeLessonId`. Write the batch in its
own worktree on `quiz-839-ai-workflow`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** AI-Assisted Workflow gains two lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the offloaded thinking and critical thinking lessons`

---

### QUIZ-840 · Close E58 with the pass test and the review
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-24 on `more-lessons-available`. `claims-without-lesson.mjs ai_workflow` prints 0. The whole-area read found one overclaim, on `-16`, fixed in `94ce0b37`. All 308 step pages draw at 1280 px and 375 px with no sideways scroll. `npm test`, the domain build and `npm run lint:domain` pass, and domain line coverage is 97.78 percent against the 97.72 percent baseline. `adversarial-pr-review` left no finding. The user read the lessons on 2026-11-24.

**Depends on:** QUIZ-828
**Discovered by:** planning the AI-Assisted Workflow lessons on 2026-11-24, after E57.

Run after the last batch merges into `more-lessons-available`. E57 put the
close on its last batch ticket. E58 gives it its own ticket, because the
close reads the whole area and not one batch.

**Value alone:** the area is checked as one piece, and the epic closes on a
record. The cost without it: each batch passes its own read, and nothing
checks the links, the groups and the reading order across all 35 lessons.

**Acceptance Criteria:**
- QUIZ-829 to QUIZ-839 are merged into `more-lessons-available`
- The claims script prints 0 for `ai_workflow`
- Each of the 35 lessons has a group and an `order` that `groups.ts` reads
- Each lesson draws at 1280 px and at 375 px, with no sideways scroll
- A fresh agent read of the whole area finds no overclaim
- `npm test`, `npm run build` in `domain/` and `npm run lint:domain` exit 0,
  and domain line coverage does not go down from the baseline that the E58
  Code Generation run recorded
- `adversarial-pr-review` runs on the E58 diff from its merge base, and each
  surviving finding is fixed, filed or accepted by the user
- The user read the lessons
- QUIZ-828 to QUIZ-840 and E58 are marked done, with `Shipped:` notes, in the
  same change as `NOW.md`
- The user gets one report: the claims script result, the lesson and ticket
  counts, and the read results

**Commit:** `. d Close E58 AI-Assisted Workflow Lessons`

---

### QUIZ-841 · The AI-Assisted Workflow categories comment and Open gaps give stale claim counts
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25. The `ai-workflow-categories.ts` comment dates the count of 22 to QUIZ-410 and gives 113. A new Open gaps paragraph and pass 9 of the research log in `docs/research/practice/ai_workflow.md` give the counts on disk: 400 questions, and all 113 strong or moderate claims key a question. The pass 8 paragraph dates its count. `validate-ledger.mjs` passes, and the domain build exits 0.
**Discovered by:** the Reverse Engineering scan of E58 on 2026-11-24.
`domain/src/ai_workflow_questions/ai-workflow-categories.ts:16-17` says "Five
and not six, because the ledger holds 22 keyable claims". The ledger
`docs/research/practice/ai_workflow.md` now holds 113 keyable claims. Its
Open gaps say "The 30 new rows key no question yet. Round 2 is where they
first key", and "All 40 questions key a `strong` or `moderate` claim". On
2026-11-24 the bank holds 400 questions, and all 113 keyable claims key them.
Research log pass 7 says "40 of 40 questions" and "61 keyable claims
uncovered", with no date on the count. QUIZ-809 and QUIZ-825 found the same
stale counts in the Agent Specs and LLM APIs ledgers.

The cost: a reader who trusts the comment or the Open gaps plans on a count
that is five times too small, or looks for 30 claims that key no question.

**Value alone:** the comment and the ledger state the counts that are on
disk, or date the counts that they give.

**Acceptance Criteria:**
- The categories comment gives the current count, or dates the old count as
  history, and the five lines stay
- The Open gaps and the research log give the current counts in a new
  paragraph or pass row, or date the old counts
- `validate-ledger.mjs` passes on the ledger
- The domain build exits 0

**Commit:** `. d Correct the stale AI-Assisted Workflow claim counts`

### QUIZ-842 · The role-track backend test fails under load
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25. The cause: the first test's `beforeEach` loads `src/app.js` and the domain build cold, inside the 10 s hook timeout. With `--hookTimeout=100` the first test failed with `Hook timed out in 100ms.` and the other 8 took 3 to 16 ms. A `beforeAll` in `server/tests/role-track.test.js` now loads the app once with a 60 s timeout. The same 100 ms run passes 9 of 9, and the test passed 3 runs in a row beside the frontend suite and the domain suite. Fifteen runs under load before the fix did not reproduce the 21.6 s failure, so the lost error text is assumed to be this hook timeout.
**Discovered by:** the E58 batch runs on 2026-11-24.
`server/tests/role-track.test.js` "GET /api/track > serves the backend
developer track" failed once in four of the eleven parallel batch worktrees
(QUIZ-829, QUIZ-835, QUIZ-837 and QUIZ-832). Each failure came while the
frontend lesson suite or another worktree ran at the same time. One failing
run took 21.6 s, and the same test passed in 1.6 s alone. No agent kept the
error text. The test does not read the lesson data, so the batches did not
cause it. QUIZ-810 and QUIZ-796 are the same class in other tests.

The cost: a correct lesson batch fails its unit-scoped check on a busy
machine, and each author must judge whether a rerun is safe.

**Value alone:** the role-track test passes on a correct tree whatever other
work runs on the machine, or it fails with a message that names the cause.

**Acceptance Criteria:**
- The cause of the slow run is named from a captured failure
- The test passes three times in a row with two other test runs active

---

## E59 — Reviewing AI-Generated Code Lessons

**E59 is complete, 2026-11-26.** Reviewing AI-Generated Code has 35 lessons in six groups, in the reading order of the plan, and the claims script lists no claim without a lesson. The whole-area read fixed four problems (`b3e6d7c4`) and sent one ledger defect to QUIZ-856. Each lesson draws at 375 px and 1280 px with no sideways scroll. The full suite failed only on known flaky tests, and the user accepted that failure. The `adversarial-pr-review` left no finding. QUIZ-856 and QUIZ-857 came from the run and stay open.

Filed on 2026-11-25, after E58. The user asked for lessons for the Reviewing
AI-Generated Code branch, the same way as the other lesson epics, with this
backlog as the record.

**The measure.** `claims-without-lesson.mjs ai_code_review` lists 97 claims,
and the area has no lesson. No lesson of another area names an
`ai_code_review` claim. The seven contested rows `-28`, `-37`, `-42`, `-56`,
`-65`, `-77` and `-89` and the retired row `-24` are in no lesson. All 97
listed claims go into 35 lessons under the six categories, in 12 batches. Each
of the 13 folklore rows keys a distractor, so each one is the myth of one
lesson. Generated Code Defects has no folklore row, so its six lessons have no
myth. `docs/notes/2026-11-25-ai-code-review-lesson-plan.md` holds the
lessons, the claims, the myths, the games and the boss count of each lesson,
the reading order, the links and the risks.

**Rules.** Each batch follows `writing-a-lesson`, so each lesson is in the
build order from its first commit: a hook, a guess before any figure, one
finding a page with its check and badge, asides, the table as a recap and a
ship-it payoff. Each sentence keeps the tool, model generation or year and
the population of its row. `-93` and `-108` measure students, and `-38`,
`-81`, `-82` and `-85` measure tasks that are not code. No sentence applies
such a finding to professional reviewers. A product such as Copilot, Claude
Code or RevMate is not a model. A badge holds at most 8 words, and a guess
round uses the unit `%`. Each lesson keys eight questions or more, so each
lesson fills its five boss slots. A lesson states no finding that ADR 0003
gives to `security`, `code_quality`, `prompting` or `ai_workflow`. Lesson 9
links to `checking-its-own-work` for `-10`, and lesson 15 links to
`cannot-read-cannot-check` for `-93`. The user reads each batch before its
ticket is marked done (`writing-a-lesson`, step 8).

**How the batches run.** QUIZ-844 opens the area and lands on
`more-lessons-available` first, after a fresh agent read. Each later batch
runs in its own git worktree on its own ticket branch,
`quiz-<n>-ai-code-review`, branched from the tip of `more-lessons-available`
after QUIZ-844. Each batch checks its base commit before its first edit,
because E56 and E58 worktrees started from `main`. It merges into
`more-lessons-available` with a real merge commit as soon as it is done. Each
batch carries its rebuilt `server/src/domain/dist`, and the domain build runs
again after each merge, so the merge result carries the rebuilt output. The
claims script runs after each merge. A fresh agent reads each batch against
its ledger rows. If the read finds a sentence that states more than its row,
the batch fixes the sentence and a second read runs. If the second read still
finds one, the work stops and the user gets a report. QUIZ-810 is still open,
so a test that times out under load is rerun with a longer timeout and
logged, not changed.

**Close.** QUIZ-855 closes the epic after its batch merges, as E57 did on its
last batch. The pass test runs over the whole area: the claims script prints
0, each lesson has a group and an `order` that `groups.ts` reads, each lesson
draws at 1280 px and 375 px with no sideways scroll, and a fresh agent read
finds no overclaim. Then `adversarial-pr-review` runs on the epic diff from
its merge base. The tickets and the epic are marked done in the same change
as `NOW.md`. The user gets one report.

**Open decisions.** None. Every listed claim has a lesson, and every folklore
row is a myth. `-10` and `-93` each duplicate a claim of another area. Each
one stays in this epic, because the build checks for one lesson a claim
inside one area only.

**Value:** a Reviewing AI-Generated Code player can read a lesson before a
sitting, and each question on a lesson claim links to its lesson.

---

### QUIZ-844 · Open the area, and write the bug pattern, API and wrong answer lessons
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-25 in `54374d9c` (the area opening) on `more-lessons-available`. `recurring-bug-patterns`, `invented-and-misused-apis`, `wrong-answers-that-run` in `domain/src/lessons/ai_code_review.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`b3e6d7c4`). The user asked to close E59 on 2026-11-26.
**Discovered by:** planning the Reviewing AI-Generated Code lessons on 2026-11-25, after E58.

Lessons 1 Recurring bug patterns, 2 Invented and misused APIs, and 3 Wrong answers that run of `docs/notes/2026-11-25-ai-code-review-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**This batch opens a new area.** Add `domain/src/lessons/ai_code_review.ts`,
with a marked section for each batch, and wire it into
`domain/src/lessons/index.ts`. Add an `ai_code_review` entry to
`domain/src/lessons/groups.ts` built from `AI_CODE_REVIEW_CATEGORIES`, add
the four `ai_code_review` tiers to `lessonBanks` in
`domain/src/lessons/boss-fight.ts`, and set the per-area count literal in
`server/tests/role-track.test.js`. Update the literals in
`domain/tests/lessons.test.ts`. Check that `areaOf('ai-code-review')` gives
`ai_code_review`, so that the branch lists its lessons. Commit the area
opening on its own, and land this batch on `more-lessons-available` before
any other batch branches from it.

**Value alone:** Reviewing AI-Generated Code gains three lessons, and the
area exists for the parallel batches. The cost without it: the questions on
these claims link to no lesson, and no other batch can start.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- The full test suite exits 0, and the branch lists the three lessons
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the bug pattern, API and wrong answer lessons`

---

### QUIZ-845 · Write the defect profile, task size and efficiency lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25 in merge `7025b532` on `more-lessons-available`. `a-different-defect-profile`, `harder-and-wider-tasks`, `passing-but-slow` in `domain/src/lessons/ai_code_review.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`b3e6d7c4`). The user asked to close E59 on 2026-11-26.

**Depends on:** QUIZ-844
**Discovered by:** planning the Reviewing AI-Generated Code lessons on 2026-11-25, after E58.

Lessons 4 A different defect profile, 5 Harder and wider tasks, and 6 Passing but slow of `docs/notes/2026-11-25-ai-code-review-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-845-ai-code-review`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Reviewing AI-Generated Code gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the defect profile, task size and efficiency lessons`

---

### QUIZ-846 · Write the test proof, inherited bug and self-check lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25 in merge `2f5140bc` on `more-lessons-available`. `passing-tests-are-not-proof`, `tests-that-inherit-the-bug`, `asking-it-to-check-its-own-code` in `domain/src/lessons/ai_code_review.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`b3e6d7c4`). The user asked to close E59 on 2026-11-26.

**Depends on:** QUIZ-844
**Discovered by:** planning the Reviewing AI-Generated Code lessons on 2026-11-25, after E58.

Lessons 7 Passing tests are not proof, 8 Tests that inherit the bug, and 9 Asking it to check its own code of `docs/notes/2026-11-25-ai-code-review-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 7
opens the Verification & Tests group, so the batch grows the group-title
and boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-846-ai-code-review`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Reviewing AI-Generated Code gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the test proof, inherited bug and self-check lessons`

---

### QUIZ-847 · Write the feedback, coverage and broken test lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25 in merge `73128e77` on `more-lessons-available`. `feedback-that-fixes`, `coverage-is-not-strength`, `generated-tests-that-do-not-run` in `domain/src/lessons/ai_code_review.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`b3e6d7c4`). The user asked to close E59 on 2026-11-26.

**Depends on:** QUIZ-844
**Discovered by:** planning the Reviewing AI-Generated Code lessons on 2026-11-25, after E58.

Lessons 10 Feedback that fixes, 11 Coverage is not strength, and 12 Generated tests that do not run of `docs/notes/2026-11-25-ai-code-review-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-847-ai-code-review`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Reviewing AI-Generated Code gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the feedback, coverage and broken test lessons`

---

### QUIZ-848 · Write the attention, reviewer bias and judgment lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25 in merge `99e8ff29` on `more-lessons-available`. `how-closely-reviewers-look`, `what-sways-a-reviewer`, `judging-generated-code` in `domain/src/lessons/ai_code_review.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`b3e6d7c4`). The user asked to close E59 on 2026-11-26.

**Depends on:** QUIZ-844
**Discovered by:** planning the Reviewing AI-Generated Code lessons on 2026-11-25, after E58.

Lessons 13 How closely reviewers look, 14 What sways a reviewer, and 15 Judging generated code of `docs/notes/2026-11-25-ai-code-review-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 13
opens the Human Review group, so the batch grows the group-title
and boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-848-ai-code-review`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Reviewing AI-Generated Code gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the attention, reviewer bias and judgment lessons`

---

### QUIZ-849 · Write the agent review, repeat reviewer and accountability lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25 in merge `5413447b` on `more-lessons-available`. `reviewing-agent-pull-requests`, `repeat-reviewers-and-ownership`, `who-stays-accountable` in `domain/src/lessons/ai_code_review.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`b3e6d7c4`). The user asked to close E59 on 2026-11-26.

**Depends on:** QUIZ-844
**Discovered by:** planning the Reviewing AI-Generated Code lessons on 2026-11-25, after E58.

Lessons 16 Reviewing agent pull requests, 17 Repeat reviewers and ownership, and 18 Who stays accountable of `docs/notes/2026-11-25-ai-code-review-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-849-ai-code-review`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Reviewing AI-Generated Code gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the agent review, repeat reviewer and accountability lessons`

---

### QUIZ-850 · Write the acceptance, explanation and verification cost lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25 in merge `4f674bcd` on `more-lessons-available`. `what-acceptance-measures`, `explanations-and-summaries`, `cheaper-to-check` in `domain/src/lessons/ai_code_review.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`b3e6d7c4`). The user asked to close E59 on 2026-11-26.

**Depends on:** QUIZ-844
**Discovered by:** planning the Reviewing AI-Generated Code lessons on 2026-11-25, after E58.

Lessons 19 What acceptance measures, 20 Explanations and summaries, and 21 Cheaper to check of `docs/notes/2026-11-25-ai-code-review-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 19
opens the Trust & Acceptance group, so the batch grows the group-title
and boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-850-ai-code-review`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Reviewing AI-Generated Code gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the acceptance, explanation and verification cost lessons`

---

### QUIZ-851 · Write the suggestion use, review setup and AI-first review lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25 in merge `c39702eb` on `more-lessons-available`. `when-a-suggestion-gets-used`, `setting-up-the-reviewer`, `starting-from-an-ai-review` in `domain/src/lessons/ai_code_review.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`b3e6d7c4`). The user asked to close E59 on 2026-11-26.

**Depends on:** QUIZ-844
**Discovered by:** planning the Reviewing AI-Generated Code lessons on 2026-11-25, after E58.

Lessons 22 When a suggestion gets used, 23 Setting up the reviewer, and 24 Starting from an AI review of `docs/notes/2026-11-25-ai-code-review-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 24
opens the AI Reviewers group, so the batch grows the group-title
and boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-851-ai-code-review`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Reviewing AI-Generated Code gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the suggestion use, review setup and AI-first review lessons`

---

### QUIZ-852 · Write the model judge, real pull request and false alarm lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25 in merge `f3e44b79` on `more-lessons-available`. `models-judging-code`, `ai-reviewers-on-real-pull-requests`, `false-alarms-and-filters` in `domain/src/lessons/ai_code_review.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`b3e6d7c4`). The user asked to close E59 on 2026-11-26.

**Depends on:** QUIZ-844
**Discovered by:** planning the Reviewing AI-Generated Code lessons on 2026-11-25, after E58.

Lessons 25 Models judging code, 26 AI reviewers on real pull requests, and 27 False alarms and filters of `docs/notes/2026-11-25-ai-code-review-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-852-ai-code-review`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Reviewing AI-Generated Code gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the model judge, real pull request and false alarm lessons`

---

### QUIZ-853 · Write the review comment, AI suggestion and reviewer coverage lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25 in merge `3e9a7c45` on `more-lessons-available`. `comments-that-lead-to-change`, `ai-suggestions-against-human-ones`, `who-reviews-agent-pull-requests` in `domain/src/lessons/ai_code_review.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`b3e6d7c4`). The user asked to close E59 on 2026-11-26.

**Depends on:** QUIZ-844
**Discovered by:** planning the Reviewing AI-Generated Code lessons on 2026-11-25, after E58.

Lessons 28 Comments that lead to change, 29 AI suggestions against human ones, and 30 Who reviews agent pull requests of `docs/notes/2026-11-25-ai-code-review-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 30
opens the Pull Request Outcomes group, so the batch grows the group-title
and boss-count literals of `domain/tests/lessons.test.ts`. Write the batch in its
own worktree on `quiz-853-ai-code-review`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Reviewing AI-Generated Code gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the review comment, AI suggestion and reviewer coverage lessons`

---

### QUIZ-854 · Write the merge, merge proof and stalled pull request lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25 in merge `10dd32b7` on `more-lessons-available`. `why-agent-pull-requests-merge`, `merged-is-not-correct`, `pull-requests-that-stall` in `domain/src/lessons/ai_code_review.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`b3e6d7c4`). The user asked to close E59 on 2026-11-26.

**Depends on:** QUIZ-844
**Discovered by:** planning the Reviewing AI-Generated Code lessons on 2026-11-25, after E58.

Lessons 31 Why agent pull requests merge, 32 Merged is not correct, and 33 Pull requests that stall of `docs/notes/2026-11-25-ai-code-review-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Write the batch in its
own worktree on `quiz-854-ai-code-review`, and merge it into
`more-lessons-available` with a real merge commit.

**Value alone:** Reviewing AI-Generated Code gains three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add the merge, merge proof and stalled pull request lessons`

---

### QUIZ-855 · Write the revert and post-merge cost lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-25 in merge `a3bce7dc` on `more-lessons-available`. `reverts-and-follow-up-fixes`, `the-cost-after-merge` in `domain/src/lessons/ai_code_review.ts`. A fresh agent read passed it after one fix round, and the whole-area read fixed the rest (`b3e6d7c4`). The user asked to close E59 on 2026-11-26. The pass test ran over the whole area: `claims-without-lesson.mjs ai_code_review` prints 0, each of the 35 lessons has a group and an `order` that `groups.ts` reads, and 672 step pages draw at 1280 px and 375 px with no sideways scroll. The whole-area read found five problems: `b3e6d7c4` fixes four, and the fifth is a ledger defect in QUIZ-856. The domain build and `npm run lint:domain` pass, and domain line coverage is 97.87 percent against the 97.81 percent baseline. `npm test` failed in each of four full runs, each time on a different known flaky test (QUIZ-810, QUIZ-551, QUIZ-723, QUIZ-796), and each failing file passed alone. The user accepted that failure on 2026-11-26. `adversarial-pr-review` left no finding.

**Depends on:** QUIZ-844
**Discovered by:** planning the Reviewing AI-Generated Code lessons on 2026-11-25, after E58.

Lessons 34 Reverts and follow-up fixes, and 35 The cost after merge of `docs/notes/2026-11-25-ai-code-review-lesson-plan.md`. The plan table names the claims, the myth and the
games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Lesson 35
is the last lesson of the area, so it sets no `seeLessonId`. Write the batch in its
own worktree on `quiz-855-ai-code-review`, and merge it into
`more-lessons-available` with a real merge commit.

**This batch closes E59.** After it merges, and after QUIZ-845 to QUIZ-854
merge, run the pass test over the whole area, as E57 did on its last batch.

**Value alone:** Reviewing AI-Generated Code gains two lessons, and the area
is checked as one piece. The cost without it: the questions on these claims
link to no lesson, and nothing checks the links, the groups and the reading
order across all 35 lessons.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- Each sentence keeps the tool, model generation or year and the population
  of its row
- Each lesson has `findings` and an `order`, and no page before a guess game
  shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- A question on a lesson claim links to that lesson
- A fresh agent reads the batch against its ledger rows
- `writing-a-lesson` carries each gap that this run found
- QUIZ-844 to QUIZ-854 are merged into `more-lessons-available`
- The claims script prints 0 for `ai_code_review`
- Each of the 35 lessons has a group and an `order` that `groups.ts` reads
- Each lesson draws at 1280 px and at 375 px, with no sideways scroll
- A fresh agent read of the whole area finds no overclaim
- `npm test`, `npm run build` in `domain/` and `npm run lint:domain` exit 0,
  and domain line coverage does not go down from the baseline that the E59
  Code Generation run recorded
- `adversarial-pr-review` runs on the E59 diff from its merge base, and each
  surviving finding is fixed, filed or accepted by the user
- The user read the lessons
- QUIZ-844 to QUIZ-855 and E59 are marked done, with `Shipped:` notes, in the
  same change as `NOW.md`
- The user gets one report: the claims script result, the lesson and ticket
  counts, and the read results

**Commit:** `! C Add the revert and post-merge cost lessons`, then
`. d Close E59 Reviewing AI-Generated Code Lessons`

---

### QUIZ-856 · The Reviewing AI-Generated Code Open gaps give stale claim counts
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-26. A new Open gaps paragraph and pass 10 of the research log in `docs/research/practice/ai_code_review.md` give the counts on disk: 400 questions over 97 keyable claims, 23 claims at five keys with `-92`, and Human Review 15. The pass 9 paragraphs date their counts as history. The overlap line names `-93` and `vibe_coding-22` as one study of 32 CS1 students. `-16` and `-25` describe [26] as 33 professional and student developers in a study published in 2026, from its abstract. `validate-ledger.mjs` passes, and the domain build exits 0 with the citations regenerated. QUIZ-858 holds the lesson text that still gives the old wording.
**Discovered by:** the Reverse Engineering scan of E59 on 2026-11-25.
The Open gaps of `docs/research/practice/ai_code_review.md` say "the 98
keyable claims", "Twenty-two claims carry the ceiling of five" and "Human
Review 16". The rows give 97 keyable claims, 23 claims at five keys and 15
Human Review claims. The cause is the same in each case: QUIZ-493 retired
`-24`, and it rewrote `junior.ts#9` to key `-92`, so `-92` reached five keys.
Research log pass 9 says "40 of 40 questions" and "62 keyable claims
uncovered", with a date of its own. QUIZ-809, QUIZ-825 and QUIZ-841 found
the same stale counts in other ledgers.

The E59 plan also found that `ai_code_review-93` and `vibe_coding-22` grade
the same 32 CS1 students and the same 32.5 percent figure. No ledger names
the pair.

The E59 area read found that `-16` and `-25` describe one study, [26],
two ways: "a 2025 suggestion tool with 33 participants" against "33
developers in [26], 2025-26".

The cost: a reader who trusts the Open gaps plans on one keyable claim too
many, and looks for a sixteenth Human Review claim that is not there. A
reader of either ledger does not know that the other ledger grades the same
students.

**Value alone:** the ledger states the counts that are on disk, or dates the
counts that it gives, and it names the duplicated pair.

**Acceptance Criteria:**
- The Open gaps give the current counts in a new paragraph, or date the old
  counts as history
- The overlap line of the ledger header records that `-93` and
  `vibe_coding-22` grade the same 32 CS1 students and the same 32.5 percent
- `-16` and `-25` describe [26] with one year and one population
- `validate-ledger.mjs` passes on the ledger
- The domain build exits 0

**Commit:** `. d Correct the stale Reviewing AI-Generated Code claim counts`

### QUIZ-857 · Two game.test.ts tests failed once in a full domain run
**Type:** Bug | **Priority:** P3
**Discovered by:** the QUIZ-846 merge of E59 on 2026-11-25.
One full `npm --prefix domain test -- --run` failed two tests in
`domain/tests/game.test.ts`. "plays a three-player game through GameRunner
and logs a score" got no "now has n/n correct answers" line. "getLastQuestionDetails()
carries citations for a researched bank" got `system_design-45` where it
expected a `software_testing` id. The next full run passed 958 of 958, and
five runs of `game.test.ts` alone passed 72 of 72. Both tests look like they
depend on a random draw that the test does not control.

The cost: a merge check fails with no change behind it, and the person
reruns the suite and learns to ignore a red run.

**Value alone:** the two tests control the draw, or the ticket records the
seed or the input that fails.

**Acceptance Criteria:**
- The cause of each failure is named
- Each test controls its random input, or the ticket says why it cannot
- Fifty runs of `game.test.ts` in a row pass in `domain/`

### QUIZ-858 · Two lessons still describe the [26] study the old way
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-26 in `5f7f1d7a`. Fourteen strings in `how-closely-reviewers-look` and `when-a-suggestion-gets-used` in `domain/src/lessons/ai_code_review.ts` give [26] as 33 professional and student developers in a study published in 2026. The domain build, `npm run lint:domain`, the domain tests and the server tests pass, and `game.test.ts` failed once (QUIZ-857) and passed alone. The lesson snapshot holds none of these strings, so it did not change. A fresh agent read found no problem. The user read the two lessons on 2026-11-26. The end-to-end tests did not run, because the user's server held port 3000.
**Discovered by:** QUIZ-856 on 2026-11-26.
QUIZ-856 changed rows `-16` and `-25` of
`docs/research/practice/ai_code_review.md` to the words of the abstract of
[26]: 33 professional and student developers, in a study published in 2026.
The lessons still use the old row text. `how-closely-reviewers-look` says
"33 participants with a 2025 suggestion tool" and "a suggestion tool (2025)",
and its detective clue says "a suggestion tool in 2025".
`when-a-suggestion-gets-used` says "33 developers in 2025 to 2026" in its
alt text, table row, finding, badge and gap guesser.

The cost: a lesson sentence states a year and a population that its row no
longer states, which `writing-a-lesson` forbids.

**Value alone:** both lessons describe [26] as the rows do.

**Acceptance Criteria:**
- Each sentence on [26] in `domain/src/lessons/ai_code_review.ts` keeps the
  year and the population of its row
- `npm run build` in `domain/` exits 0, and the lesson snapshot is updated
- A fresh agent reads the changed sentences against `-16` and `-25`
- The user reads the changed pages

**Commit:** `. C Describe the eye tracking study as its rows do`

---

## Summary Table

| ID | Title                                                                                                                         | Epic                                           | Priority | Complete? |
|----|-------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------|----------|-----------|
| QUIZ-565 | Write the chain of thought lessons                                                                                            | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-566 | Write the self-consistency and faithfulness lessons                                                                           | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-567 | Write the reasoning trace and format lessons                                                                                  | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-568 | Write the prompt sensitivity lessons                                                                                          | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-569 | Write the few-shot example lessons                                                                                            | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-570 | Write the instruction lessons                                                                                                 | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-571 | Write the persona lessons                                                                                                     | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-572 | Write the tone lessons                                                                                                        | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-573 | Write the multi-turn lessons                                                                                                  | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-574 | Write the long run and technique age lessons                                                                                  | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-575 | Write the portability lessons                                                                                                 | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-576 | Write the prompt authorship lessons                                                                                           | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-577 | Put a space before the question count on the lesson list                                                                      | E39 Prompting Lessons                          | P4 | Yes       |
| QUIZ-578 | Center the lesson list like the lesson page                                                                                   | E39 Prompting Lessons                          | P4 | Yes       |
| QUIZ-579 | Name the model generation on the prompting rows that lack one                                                                 | E39 Prompting Lessons                          | P3 | Yes       |
| QUIZ-580 | Name the models behind prompting-130                                                                                          | E26 Prompting Bank Depth                       | P4 | Yes       |
| QUIZ-584 | Group the Prompting lessons under their categories                                                                            | E41 Prompting Lesson Order                     | P3 | Yes       |
| QUIZ-585 | Decide the reading order of the Prompting lessons                                                                             | E41 Prompting Lesson Order                     | P3 | Yes       |
| QUIZ-586 | Put the Prompting lessons in their reading order                                                                              | E41 Prompting Lesson Order                     | P3 | Yes       |
| QUIZ-587 | Group the Agents & Tool Use lessons under their categories                                                                    | E42 Agents & Tool Use Lesson Order             | P3 | Yes       |
| QUIZ-588 | Decide the reading order of the Agents & Tool Use lessons                                                                     | E42 Agents & Tool Use Lesson Order             | P3 | Yes       |
| QUIZ-589 | Put the Agents & Tool Use lessons in their reading order                                                                      | E42 Agents & Tool Use Lesson Order             | P3 | Yes       |
| QUIZ-590 | The prompting ledger still grades the quality of AI-written code                                                              | E32 AI-Assisted Workflow Bank Depth            | P2 | No        |
| QUIZ-591 | The ai_governance ledger header still gives productivity to prompting                                                         | E32 AI-Assisted Workflow Bank Depth            | P3 | No        |
| QUIZ-592 | The game citation test failed once in a full domain run                                                                       | E32 AI-Assisted Workflow Bank Depth            | P3 | Yes       |
| QUIZ-593 | Deepen the AI-Assisted Workflow ledger before rounds 2 to 5                                                                   | E32 AI-Assisted Workflow Bank Depth            | P2 | Yes       |
| QUIZ-594 | An AI-Assisted Workflow question keys a Boundary finding of `-118`                                                            | E32 AI-Assisted Workflow Bank Depth            | P3 | Yes       |
| QUIZ-650 | The game citation test still fails one full domain run in three                                                               | E32 AI-Assisted Workflow Bank Depth            | P3 | No        |
| QUIZ-745 | Write the judge position and surface bias lessons                                                                             | E52 Evaluating LLM Output Lessons              | P2 | Yes       |
| QUIZ-746 | Write the judge fix and judge validation lessons                                                                              | E52 Evaluating LLM Output Lessons              | P3 | Yes       |
| QUIZ-747 | Write the judge agreement and run variance lessons                                                                            | E52 Evaluating LLM Output Lessons              | P3 | Yes       |
| QUIZ-748 | Write the pass rate and model ranking lessons                                                                                 | E52 Evaluating LLM Output Lessons              | P3 | Yes       |
| QUIZ-749 | Write the contamination lessons                                                                                               | E52 Evaluating LLM Output Lessons              | P3 | Yes       |
| QUIZ-750 | Write the fresh item and benchmark validity lessons                                                                           | E52 Evaluating LLM Output Lessons              | P3 | Yes       |
| QUIZ-751 | Write the answer key, arena and practice lessons                                                                              | E52 Evaluating LLM Output Lessons              | P3 | Yes       |
| QUIZ-752 | Write the eval set construction lessons                                                                                       | E52 Evaluating LLM Output Lessons              | P3 | Yes       |
| QUIZ-753 | Write the temperature and run variance lessons                                                                                | E53 How LLMs Work Lessons                      | P2 | Yes       |
| QUIZ-754 | Write the sampling choice and token lessons                                                                                   | E53 How LLMs Work Lessons                      | P3 | Yes       |
| QUIZ-755 | Write the probable text, fact frequency and reversal lessons                                                                  | E53 How LLMs Work Lessons                      | P3 | Yes       |
| QUIZ-756 | Write the memorization, package and old API lessons                                                                           | E53 How LLMs Work Lessons                      | P3 | Yes       |
| QUIZ-757 | Write the project API, abstention and reference lessons                                                                       | E53 How LLMs Work Lessons                      | P3 | Yes       |
| QUIZ-758 | Write the reader belief and stated confidence lessons                                                                         | E53 How LLMs Work Lessons                      | P3 | Yes       |
| QUIZ-759 | Write the confidence signal and self-correction lessons                                                                       | E53 How LLMs Work Lessons                      | P3 | Yes       |
| QUIZ-760 | Write the pushback and debate lessons                                                                                         | E53 How LLMs Work Lessons                      | P3 | Yes       |
| QUIZ-761 | Write the model drift and scale lessons                                                                                       | E53 How LLMs Work Lessons                      | P3 | Yes       |
| QUIZ-762 | Write the reasoning length lessons                                                                                            | E53 How LLMs Work Lessons                      | P3 | Yes       |
| QUIZ-766 | Write the retrieval gain and hallucination lessons                                                                            | E54 Context & Retrieval Lessons                | P2 | Yes       |
| QUIZ-767 | Write the unanswerable source and citation lessons                                                                            | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-768 | Write the system evaluation and keyword search lessons                                                                        | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-769 | Write the retrieval effort and embedding limit lessons                                                                        | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-770 | Write the vector index and document preparation lessons                                                                       | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-771 | Write the chunk size and chunk structure lessons                                                                              | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-772 | Write the semantic chunking, chunk context and passage count lessons                                                          | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-773 | Write the distractor, selection and compression lessons                                                                       | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-774 | Write the duplicate, retrieve-less and lost-in-the-middle lessons                                                             | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-775 | Write the effective window, placement and needle test lessons                                                                 | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-776 | Write the long context choice and repository context lessons                                                                  | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-777 | Write the whole repository and code structure lessons                                                                         | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-778 | Write the code chunking and library documentation lessons                                                                     | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-779 | Three Context & Retrieval ledger rows hide a year or a model                                                                  | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-780 | A gap guesser round fails on a figure with a thousands comma                                                                  | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-781 | Ledger row `-37` says "doubling" for a fourfold change                                                                        | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-782 | No test pins the reading order inside a lesson group                                                                          | E54 Context & Retrieval Lessons                | P3 | Yes       |
| QUIZ-783 | Write the builder, programming knowledge and intent lessons                                                                   | E55 Vibe Coding Lessons                        | P2 | Yes       |
| QUIZ-784 | Write the tool skill, build leadership and whole-app lessons                                                                  | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-785 | Write the benchmark transfer, missing backend and code extension lessons                                                      | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-786 | Write the build success, working build and run-the-app lessons                                                                | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-787 | Write the unread code, silent failure and no-reading check lessons                                                            | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-788 | Write the check tool, prompt loop and re-prompting lessons                                                                    | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-789 | Write the error explanation, fix loop and waiting lessons                                                                     | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-790 | Write the evidence limit, readiness cliff and non-coder lessons                                                               | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-791 | Write the deployment and accessibility lessons                                                                                | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-792 | Two Vibe Coding claim counts on disk are stale                                                                                | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-793 | Two Vibe Coding rows give one study two sample sizes                                                                          | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-794 | A gap guesser unit of "percent" reads as "50percent"                                                                          | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-795 | writing-a-lesson does not state the 8-word badge limit                                                                        | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-796 | A branch play-through in role-track.spec.ts failed once and passed on rerun                                                   | E55 Vibe Coding Lessons                        | P3 | Yes       |
| QUIZ-797 | Open the area, and write the issue, spec shape and detail lessons                                                             | E56 Agent Specs & Planning Lessons             | P2 | Yes       |
| QUIZ-798 | Write the quality instruction, task security and constraint lessons                                                           | E56 Agent Specs & Planning Lessons             | P3 | Yes       |
| QUIZ-799 | Write the asking, silent guess and consistent output lessons                                                                  | E56 Agent Specs & Planning Lessons             | P3 | Yes       |
| QUIZ-800 | Write the asking payoff, question choice and requirements document lessons                                                    | E56 Agent Specs & Planning Lessons             | P3 | Yes       |
| QUIZ-801 | Write the planning, unfollowed plan and bad plan lessons                                                                      | E56 Agent Specs & Planning Lessons             | P3 | Yes       |
| QUIZ-802 | Write the adaptive plan, repository plan and independent test lessons                                                         | E56 Agent Specs & Planning Lessons             | P3 | Yes       |
| QUIZ-803 | Write the test instruction, regression suite and tests-as-spec lessons                                                        | E56 Agent Specs & Planning Lessons             | P3 | Yes       |
| QUIZ-804 | Write the formal contract, Gherkin and self-written spec lessons                                                              | E56 Agent Specs & Planning Lessons             | P3 | Yes       |
| QUIZ-805 | Write the document review, user story and model draft lessons                                                                 | E56 Agent Specs & Planning Lessons             | P3 | Yes       |
| QUIZ-806 | Write the elicitation, formal logic and practitioner lessons                                                                  | E56 Agent Specs & Planning Lessons             | P3 | Yes       |
| QUIZ-807 | Write the upstream effort, model choice and spec transfer lessons                                                             | E56 Agent Specs & Planning Lessons             | P3 | Yes       |
| QUIZ-808 | Write the spec drift and spec tool lessons                                                                                    | E56 Agent Specs & Planning Lessons             | P3 | Yes       |
| QUIZ-809 | The Agent Specs research log counts the bank at 40 questions                                                                  | E56 Agent Specs & Planning Lessons             | P3 | Yes       |
| QUIZ-810 | The lesson-check test passes the 5 second timeout under load                                                                  | E56 Agent Specs & Planning Lessons             | P3 | No        |
| QUIZ-811 | Open the area, and write the tool list, call load and dependent call lessons                                                  | E57 Building on LLM APIs Lessons               | P2 | Yes       |
| QUIZ-812 | Write the argument, tool failure and call form lessons                                                                        | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-813 | Write the format tax, reason-first and model reversal lessons                                                                 | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-814 | Write the valid output, constrained decoding and schema wording lessons                                                       | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-815 | Write the output format, output speed and provider cache lessons                                                              | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-816 | Write the prefix hit, cache eviction and repeat traffic lessons                                                               | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-817 | Write the wrong cache answer, similarity model and wider match lessons                                                        | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-818 | Write the routing, router signal and router limit lessons                                                                     | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-819 | Write the small model, model size and reasoning effort lessons                                                                | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-820 | Write the batch work, perceived wait and output token lessons                                                                 | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-821 | Write the server wait, long tail and streaming lessons                                                                        | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-822 | Write the parallel tool call, rate limit and safe retry lessons                                                               | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-823 | Write the silent failure and model retirement lessons                                                                         | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-824 | Write the model upgrade and maintenance cost lessons                                                                          | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-825 | The LLM APIs research log counts the bank at 40 questions                                                                     | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-826 | Two LLM APIs folklore rows cannot be the myth of a lesson                                                                     | E57 Building on LLM APIs Lessons               | P3 | Yes       |
| QUIZ-827 | The inert-background end-to-end test fails under a full run                                                                   | E57 Building on LLM APIs Lessons               | P3 | No        |
| QUIZ-828 | Open the area, and write the gain size, self-estimate and production chain lessons                                            | E58 AI-Assisted Workflow Lessons               | P2 | Yes       |
| QUIZ-829 | Write the telemetry, measurement and team value lessons                                                                       | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-830 | Write the adoption, expert slowdown and harder task lessons                                                                   | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-831 | Write the handed-over task, interaction mode and known work lessons                                                           | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-832 | Write the delegation, niche setting and learning gap lessons                                                                  | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-833 | Write the retention, preferred assistant and usage pattern lessons                                                            | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-834 | Write the teaching structure, self-assessment and pair partner lessons                                                        | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-835 | Write the unfamiliar code, onboarding explanation and richer explanation lessons                                              | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-836 | Write the codebase tool, novice reading and teammate question lessons                                                         | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-837 | Write the newcomer, time shift and verification load lessons                                                                  | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-838 | Write the added load, trust and code check lessons                                                                            | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-839 | Write the offloaded thinking and critical thinking lessons                                                                    | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-840 | Close E58 with the pass test and the review                                                                                   | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-841 | The AI-Assisted Workflow categories comment and Open gaps give stale claim counts                                             | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-842 | The role-track backend test fails under load                                                                                  | E58 AI-Assisted Workflow Lessons               | P3 | Yes       |
| QUIZ-844 | Open the area, and write the bug pattern, API and wrong answer lessons                                                        | E59 Reviewing AI-Generated Code Lessons        | P2 | Yes       |
| QUIZ-845 | Write the defect profile, task size and efficiency lessons                                                                    | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
| QUIZ-846 | Write the test proof, inherited bug and self-check lessons                                                                    | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
| QUIZ-847 | Write the feedback, coverage and broken test lessons                                                                          | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
| QUIZ-848 | Write the attention, reviewer bias and judgment lessons                                                                       | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
| QUIZ-849 | Write the agent review, repeat reviewer and accountability lessons                                                            | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
| QUIZ-850 | Write the acceptance, explanation and verification cost lessons                                                               | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
| QUIZ-851 | Write the suggestion use, review setup and AI-first review lessons                                                            | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
| QUIZ-852 | Write the model judge, real pull request and false alarm lessons                                                              | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
| QUIZ-853 | Write the review comment, AI suggestion and reviewer coverage lessons                                                         | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
| QUIZ-854 | Write the merge, merge proof and stalled pull request lessons                                                                 | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
| QUIZ-855 | Write the revert and post-merge cost lessons                                                                                  | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
| QUIZ-856 | The Reviewing AI-Generated Code Open gaps give stale claim counts                                                             | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
| QUIZ-857 | Two game.test.ts tests failed once in a full domain run                                                                       | E59 Reviewing AI-Generated Code Lessons        | P3 | No        |
| QUIZ-858 | Two lessons still describe the [26] study the old way                                                                        | E59 Reviewing AI-Generated Code Lessons        | P3 | Yes       |
