# Backlog — Bank Depth, The Last Seven Banks

> Epics: E70, E71, E72, E73, E74, E75, E76. The index of all epics and the rules are in [README.md](README.md).

---

## E70 — Customer Discovery Bank Depth

Filed on 2026-12-20, when the user asked to take the banks that still hold 40 questions to 400. This epic takes `domain/src/customer-discovery-questions/` from 40 questions to 400 across declared categories, on an L4 ledger. E26 is the template, ticket for ticket. The rules of E26 apply.

**Closed:** 2026-12-20. The bank holds 400 questions, 80 in each of five categories and 20 in each cell, on an L4 ledger of 188 claims. The adversarial review found two minor defects in `citation-entry-diff.mjs`, fixed in `28c60f84`. A fresh read of all 360 new keys found nine wrong keys and ten weaker questions, fixed in `39037d41`. The new questions key claims that no Customer Discovery lesson teaches yet. E77 writes the lessons for those claims.

Measured on 2026-12-20, before any change:

| | Customer Discovery today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger | `docs/research/practice/customer_discovery.md`, L2, 54 rows |
| Track | Forward Deployment Engineer |

This bank is the free first branch on the Forward Deployment Engineer track (`isPaidWhere` in `domain/src/paid-branch.ts`). No ticket here may change which branch is free. Run this epic first. The bank already has lessons (QUIZ-989 to QUIZ-992). Growth keys claims that no lesson teaches. `domain/scripts/check-lessons.ts` only reports them, so the build stays green. The closing note of this epic names a lesson epic for those claims.

---

### QUIZ-1011 · Group the Customer Discovery bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** none

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Declare the categories in `customer-discovery-categories.ts` with `converting-a-bank-to-categories`, as QUIZ-332 did. Each of the 40 questions carries its category first and a descriptive tag second.

**Acceptance Criteria:**
- The categories file declares the lines and the rejected ones
- Every question carries the category as its first tag
- `bank-grid.mjs` prints the grid
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. `customer-discovery-categories.ts` declares five lines and records the merged and rejected ones: Elicitation Techniques, Interviewing & Analyst Skill, Stakeholders & Users, Problem Framing and Validating Demand. The questioner exposes them, and all forty questions carry the category first and their old descriptive tag second. `'customer-discovery'` is in `UNDER_CONVERSION`. The grid from `bank-grid.mjs`: Elicitation Techniques 11, Interviewing & Analyst Skill 11, Stakeholders & Users 8, Problem Framing 5, Validating Demand 5, with 4 empty cells of 20, floor 5 and tier spread 1.00x. The citation entry diff reads 0 added, 0 changed, 0 removed, after a fix to `citation-entry-diff.mjs` for the per-area citation files. Domain 1109 and server 446 tests pass.

---

### QUIZ-1012 · Hold the Customer Discovery tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1011

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the tier-level guard and the per-category floor, as QUIZ-333 did.

**Acceptance Criteria:**
- A test fails when the tiers differ by more than a tenth
- A test fails when a category falls below the floor
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. `domain/tests/customer-discovery-bank.test.ts` holds six tests, on the QUIZ-333 model: two tags a question, a known category first, a category nowhere but the first tag, no unused category, a per-category floor of 5, and the tiers within a tenth. The no-empty-cell test is left for round 1, which makes it pass. The floor fails at 6 and passes at 5.

---

### QUIZ-1013 · Take the Customer Discovery ledger to L3
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1011

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research pass with `evidence-based-practice-questions`, as QUIZ-334 did.

**Acceptance Criteria:**
- The ledger is at L3 and `validate-ledger.mjs` passes

**Shipped:** 2026-12-20. Pass 3 took `customer_discovery.md` to L3. 52 of the 54 earlier rows now carry a boundary. The other two are folklore rows with no measured setting. The pass ran 68 queries in five parallel sets, one for each category of QUIZ-1011, all through the Consensus connector. `validate-ledger.mjs` passes.

---

### QUIZ-1014 · Harvest the folklore the Customer Discovery distractors need
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1013

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the folklore rows that the distractors of the later rounds need, as QUIZ-335 did.

**Acceptance Criteria:**
- Each new folklore row cites the source that shows the belief is common
- `validate-ledger.mjs` passes

**Shipped:** 2026-12-20. Pass 3 added 24 folklore rows, from 4 to 5 for each category, each with a source that records the belief or contradicts it. The ledger now holds 35 folklore rows for distractors.

---

### QUIZ-1015 · Evidence for the thinnest Customer Discovery categories
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1013

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the categories with the fewest keyable claims, as QUIZ-336 did.

**Acceptance Criteria:**
- Each thin category holds enough keyable claims for about 66 questions at five or fewer questions a claim

**Shipped:** 2026-12-20. Problem Framing and Validating Demand, the two thinnest lines at 5 keyable claims each, now hold 29 and 26 keyable claims. Two rows were dropped before the merge under ADR 0003: A/B testing as a firm practice goes to `agile`, and a duplicate willingness-to-pay row was cut.

---

### QUIZ-1016 · Take the remaining Customer Discovery categories to the gate
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1015

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the other categories to the same gate, as QUIZ-337 did.

**Acceptance Criteria:**
- Every category passes the gate
- `validate-ledger.mjs` passes

**Shipped:** 2026-12-20. Elicitation Techniques holds 29 keyable claims, Interviewing & Analyst Skill 30 and Stakeholders & Users 27, so every line is past the gate of 16 and the aim of 22. The on-site customer row of XP was left to `agile`, and a lead-user row that repeats a Validating Demand row was cut. The ledger holds 188 claims: 26 strong, 115 moderate, 9 contested, 35 folklore and 3 unsupported. `## Open gaps` lists the claim ranges of each category.

---

### QUIZ-1017 · Map the Customer Discovery ledger to the bank at L4
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1014, QUIZ-1016

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Map every keyable claim to the bank and list the uncovered claims that the rounds will key, as QUIZ-338 did, with `keying-a-bank-to-its-ledger`.

**Acceptance Criteria:**
- The ledger is at L4
- The uncovered-claim list exists for the rounds

**Shipped:** 2026-12-20 as pass 4. Maturity reads L4. All forty questions already keyed a `strong` or `moderate` claim and none keyed a folklore or contested row, so nothing was rewritten and no index moved. **101 keyable claims are uncovered** and listed by line in `## Open gaps`: Elicitation Techniques 18, Interviewing & Analyst Skill 19, Stakeholders & Users 19, Problem Framing 24, Validating Demand 21. `validate-ledger.mjs` and `validate-citation-wiring.mjs` pass. The entry diff reports four changed entries, and a field-by-field comparison shows that only their `boundary` changed, which is the L3 pass at work. The same commit repairs row `-27`, which the pass-3 merge had split in two and moved, and puts rows `-28` to `-54` back in order.

---

### QUIZ-1018 · Grow the Customer Discovery bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1012, QUIZ-1017

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 112, as QUIZ-339 did. Round 1 fills the empty cells and takes every category past ten questions, so the picker can open.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in this diff
- The floor is ratcheted to the new minimum
- `answer-length-stats.mjs` is clean per tier file
- The citation entry diff reads 72 added, 0 changed, 0 removed
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 40 to 112.** The no-empty-cell guard ships in this diff and the floor is ratcheted to 17. Grid from `bank-grid.mjs`: Elicitation Techniques 27, Interviewing & Analyst Skill 27, Stakeholders & Users 24, Problem Framing 17, Validating Demand 17, with **0 empty cells of 20** and tier spread 1.00x. Five agents authored all 360 questions of E70 at once, one for each category, each keying only its own line, and a checker split them into five rounds of 18 a tier. A hand read of ten round-1 keys against their claims found no miskey. The gates caught ten length flags and four `c` keys that opened with a negation, and all were levelled or reworded with the key kept. Length and friction read 0 on the new questions, and one wrong-answer shape flag remains. QUIZ-296 fired as filed on each tier file. `lessons.test.ts` pins the boss-fight counts and the bank size, and both literals moved with the round. Entry diff **72 added, 0 changed, 0 removed**. Domain 1116 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1019 · Offer the Customer Discovery topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1018

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Turn on `topicsPickable` for the bank, as QUIZ-340 did.

**Acceptance Criteria:**
- The lobby offers the categories of the bank
- `server/tests/drafted-topics.test.js` covers the bank
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. `customer-discovery-quiz.definition.ts` sets `topicsPickable: true`, and `customer-discovery` leaves `UNDER_CONVERSION`. After round 1 every category holds 17 or more questions and no cell is empty, so the picker opens honestly. `server/tests/drafted-topics.test.js` passes 18, frontend 1518 tests pass, the build passes and lint reports 0 errors. The interface review found no actionable finding: the flag turns on the shared picker and no component changed. The free first branch of the FDE track is unchanged.

---

### QUIZ-1020 · Grow the Customer Discovery bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1018

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 184, as QUIZ-341 did.

**Acceptance Criteria:**
- The bank holds about 184 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 112 to 184.** The floor is ratcheted to 33. Grid: Elicitation Techniques 43, Interviewing & Analyst Skill 39, Stakeholders & Users 36, Problem Framing 33, Validating Demand 33, with 0 empty cells and tier spread 1.00x. The gates caught four length flags, four `c` keys whose opening shape stood out and one pair of identical option sets. All were levelled or reworded with the key kept. Length, friction and opening shape read 0 on the new questions. The boss-fight counts and the bank size in `lessons.test.ts` moved with the round. Entry diff **72 added, 0 changed, 0 removed**. Domain 1116 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1021 · Grow the Customer Discovery bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1020

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 256, as QUIZ-342 did.

**Acceptance Criteria:**
- The bank holds about 256 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 184 to 256.** The floor is ratcheted to 45. Grid totals by line, in category order: 55 55 52 49 45 , with 0 empty cells and tier spread 1.00x. The gates caught five length flags, seven `c` keys whose shape stood out and one pair of identical option sets. All were levelled or reworded with the key kept. Length, friction and opening shape read 0 on the new questions. The boss-fight counts and the bank size in `lessons.test.ts` moved with the round. Entry diff **72 added, 0 changed, 0 removed**. Domain 1116 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1022 · Grow the Customer Discovery bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1021

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 328, as QUIZ-343 did.

**Acceptance Criteria:**
- The bank holds about 328 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 256 to 328.** The floor is ratcheted to 61. Grid totals by line, in category order: 71 71 64 61 61 , with 0 empty cells and tier spread 1.00x. The gates caught six length flags and three `c` keys whose shape stood out. All were levelled or reworded with the key kept. Length, friction and opening shape read 0 on the new questions. The bank size in `lessons.test.ts` moved with the round. Entry diff **72 added, 0 changed, 0 removed**. Domain 1116 and server 446 tests pass, and the domain linter reports 0 errors. One full domain run failed `game.test.ts` 'awards a Staff Developer question its higher MMR', which draws from the developer bank. Three runs alone passed, and QUIZ-498 already covers the test.

---

### QUIZ-1023 · Grow the Customer Discovery bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1022

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of 400, as QUIZ-344 did. Close the epic with `adversarial-pr-review` and write the closing note.

**Acceptance Criteria:**
- The bank holds 400 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 328 to 400.** The floor is ratcheted to 80. Every category holds 80 questions and every cell 20, with tier spread 1.00x. The gates caught eight length flags, eight `c` keys whose shape stood out and one pair of identical option sets. All were levelled or reworded with the key kept. Length, friction and opening shape read 0 on the new questions. One claim, `-51`, carries the ceiling of five questions, and no claim carries more. The bank size in `lessons.test.ts` moved with the round. Entry diff **72 added, 0 changed, 0 removed**. Domain 1116 and server 446 tests pass, and the domain linter reports 0 errors.

---

## E71 — Solution Scoping Bank Depth

Filed on 2026-12-20, when the user asked to take the banks that still hold 40 questions to 400. This epic takes `domain/src/solution-scoping-questions/` from 40 questions to 400 across declared categories, on an L4 ledger. E26 is the template, ticket for ticket. The rules of E26 apply.

**Closed:** 2026-12-20. The bank holds 400 questions, 80 in each of five categories and 20 in each cell, on an L4 ledger of 207 rows. A fresh read of all 360 authored keys before the append fixed two wrong keys and two distractor roles. The adversarial review found no defect in the code and two stale comments, fixed in `e7d5220d`. A fresh read of the 360 final keys found one wrong key and six weaker questions, five of them from levelling edits during the rounds, fixed in `6302092c`. Round 2 gave `adding-people-to-a-late-project` a boss fight in place of its close. QUIZ-984 had authored every tier at 100 points, fixed in `22c80bb1`. The new questions key 126 claims that no Solution Scoping lesson teaches yet. A follow-up lesson epic for those claims is not filed yet.

Measured on 2026-12-20, before any change:

| | Solution Scoping today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger | `docs/research/practice/solution_scoping.md`, L2, 56 rows |
| Track | Forward Deployment Engineer |

This epic can run in a parallel worktree beside E72 and E73 once E70 is complete. The bank already has lessons (QUIZ-989 to QUIZ-992). Growth keys claims that no lesson teaches. `domain/scripts/check-lessons.ts` only reports them, so the build stays green. The closing note of this epic names a lesson epic for those claims.

---

### QUIZ-1024 · Group the Solution Scoping bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** none

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Declare the categories in `solution-scoping-categories.ts` with `converting-a-bank-to-categories`, as QUIZ-332 did. Each of the 40 questions carries its category first and a descriptive tag second.

**Acceptance Criteria:**
- The categories file declares the lines and the rejected ones
- Every question carries the category as its first tag
- `bank-grid.mjs` prints the grid
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20 in `fa5cf3b7`. `solution-scoping-categories.ts` declares five lines: Overruns & Failure Rates, Contracts & Bidding, Scope Change & Prioritization, Build or Buy, Proofs of Concept & Prototypes. It records three merges and three rejected lines (Technical Debt and Estimation fail ADR 0003, and Prototype to Production is a vibe_coding name). Each question took the line of the claim it keys. Grid: 7, 8, 9, 10, 6, with 5 empty cells of 20. `solution-scoping` sits in `UNDER_CONVERSION` until the picker ticket. Entry diff 0/0/0. Domain 1116 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1025 · Hold the Solution Scoping tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1024

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the tier-level guard and the per-category floor, as QUIZ-333 did.

**Acceptance Criteria:**
- A test fails when the tiers differ by more than a tenth
- A test fails when a category falls below the floor
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20 in `32439bbf`. `domain/tests/solution-scoping-bank.test.ts` holds six tests, copied from the E70 guard: two tags a question, a known category first, a category only in the first tag, no unused category, a per-category floor, and the tiers within a tenth. The floor is 6, the whole of Proofs of Concept & Prototypes. A floor of 7 fails and 6 passes. The no-empty-cell guard ships with round 1, because 5 cells are empty today. Domain 1122 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1026 · Take the Solution Scoping ledger to L3
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1024

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research pass with `evidence-based-practice-questions`, as QUIZ-334 did.

**Acceptance Criteria:**
- The ledger is at L3 and `validate-ledger.mjs` passes

**Shipped:** 2026-12-20 in `15ce5c24`, one pass for QUIZ-1026 to QUIZ-1029. Five research agents, one a category, ran 74 Consensus queries. 151 claims added: 123 keyable, 30 folklore in all, 9 contested and 2 unsupported in the ledger. 12 existing boundaries narrowed. Keyable claims by line: Overruns & Failure Rates 36, Contracts & Bidding 36, Scope Change & Prioritization 36, Build or Buy 32, Proofs of Concept & Prototypes 26. Every line is past the gate of 16. `validate-ledger.mjs` passes.

---

### QUIZ-1027 · Harvest the folklore the Solution Scoping distractors need
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1026

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the folklore rows that the distractors of the later rounds need, as QUIZ-335 did.

**Acceptance Criteria:**
- Each new folklore row cites the source that shows the belief is common
- `validate-ledger.mjs` passes

**Shipped:** 2026-12-20 in `15ce5c24`, one pass for QUIZ-1026 to QUIZ-1029. Five research agents, one a category, ran 74 Consensus queries. 151 claims added: 123 keyable, 30 folklore in all, 9 contested and 2 unsupported in the ledger. 12 existing boundaries narrowed. Keyable claims by line: Overruns & Failure Rates 36, Contracts & Bidding 36, Scope Change & Prioritization 36, Build or Buy 32, Proofs of Concept & Prototypes 26. Every line is past the gate of 16. `validate-ledger.mjs` passes.

---

### QUIZ-1028 · Evidence for the thinnest Solution Scoping categories
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1026

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the categories with the fewest keyable claims, as QUIZ-336 did.

**Acceptance Criteria:**
- Each thin category holds enough keyable claims for about 66 questions at five or fewer questions a claim

**Shipped:** 2026-12-20 in `15ce5c24`, one pass for QUIZ-1026 to QUIZ-1029. Five research agents, one a category, ran 74 Consensus queries. 151 claims added: 123 keyable, 30 folklore in all, 9 contested and 2 unsupported in the ledger. 12 existing boundaries narrowed. Keyable claims by line: Overruns & Failure Rates 36, Contracts & Bidding 36, Scope Change & Prioritization 36, Build or Buy 32, Proofs of Concept & Prototypes 26. Every line is past the gate of 16. `validate-ledger.mjs` passes.

---

### QUIZ-1029 · Take the remaining Solution Scoping categories to the gate
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1028

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the other categories to the same gate, as QUIZ-337 did.

**Acceptance Criteria:**
- Every category passes the gate
- `validate-ledger.mjs` passes

**Shipped:** 2026-12-20 in `15ce5c24`, one pass for QUIZ-1026 to QUIZ-1029. Five research agents, one a category, ran 74 Consensus queries. 151 claims added: 123 keyable, 30 folklore in all, 9 contested and 2 unsupported in the ledger. 12 existing boundaries narrowed. Keyable claims by line: Overruns & Failure Rates 36, Contracts & Bidding 36, Scope Change & Prioritization 36, Build or Buy 32, Proofs of Concept & Prototypes 26. Every line is past the gate of 16. `validate-ledger.mjs` passes.

---

### QUIZ-1030 · Map the Solution Scoping ledger to the bank at L4
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1027, QUIZ-1029

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Map every keyable claim to the bank and list the uncovered claims that the rounds will key, as QUIZ-338 did, with `keying-a-bank-to-its-ledger`.

**Acceptance Criteria:**
- The ledger is at L4
- The uncovered-claim list exists for the rounds

**Shipped:** 2026-12-20. Mapping pass, no queries. All 40 questions key a `strong` or `moderate` claim, and none rests on folklore. 126 keyable claims are uncovered: Overruns & Failure Rates 29, Contracts & Bidding 28, Scope Change & Prioritization 27, Build or Buy 22, Proofs of Concept & Prototypes 20. `## Open gaps` lists them by line. The ledger is L4 at pass 4, and `validate-ledger.mjs` passes.

---

### QUIZ-1031 · Grow the Solution Scoping bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1025, QUIZ-1030

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 112, as QUIZ-339 did. Round 1 fills the empty cells and takes every category past ten questions, so the picker can open.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in this diff
- The floor is ratcheted to the new minimum
- `answer-length-stats.mjs` is clean per tier file
- The citation entry diff reads 72 added, 0 changed, 0 removed
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 40 to 112.** A fresh agent read all 360 authored keys against their claims before the append and fixed two wrong keys and two distractor roles, and one stem was cut back to its claim. The floor is ratcheted to 18, and the no-empty-cell guard ships in this diff. Grid totals by line, in category order: 23 24 25 22 18 , with 0 empty cells and tier spread 1.00x. The gates caught eight length flags, six `c` keys whose shape stood out and one pair of identical option sets. All were levelled or reworded with the key kept. The boss-fight counts and the bank size in `lessons.test.ts` moved with the round. Entry diff **72 added, 0 changed, 0 removed**. Domain 1129 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1032 · Offer the Solution Scoping topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1031

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Turn on `topicsPickable` for the bank, as QUIZ-340 did.

**Acceptance Criteria:**
- The lobby offers the categories of the bank
- `server/tests/drafted-topics.test.js` covers the bank
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. `solution-scoping-quiz.definition.ts` sets `topicsPickable: true`, and `solution-scoping` leaves `UNDER_CONVERSION`. Every line holds 18 or more questions and no cell is empty, so each pick fills a sitting. `drafted-topics.test.js` passes 18 tests. Frontend 1518 tests pass, the build passes and the frontend lint reports 0 errors. The interface review found no actionable finding: the picker is shared, and its longest label (30 characters) is shorter than labels it already shows.

---

### QUIZ-1033 · Grow the Solution Scoping bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1031

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 184, as QUIZ-341 did.

**Acceptance Criteria:**
- The bank holds about 184 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 112 to 184.** Floor ratcheted to 34. Grid totals by line, in category order: 39 36 37 38 34 , with 0 empty cells. The gates caught three length flags, eleven `c` keys whose shape stood out and three pairs of identical option sets, all levelled or reworded with the key kept. The growth gave `adding-people-to-a-late-project` four boss questions, so `boss-fight.test.ts` failed its close: the close became a `bossFight` in this commit (decision log QUIZ-1033-1). Entry diff **72 added, 0 changed, 0 removed**. Domain 1130 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1034 · Grow the Solution Scoping bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1033

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 256, as QUIZ-342 did.

**Acceptance Criteria:**
- The bank holds about 256 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 184 to 256.** Floor ratcheted to 46. Grid totals by line, in category order: 51 52 53 54 46 , with 0 empty cells. The gates caught four length flags, two `c` keys whose shape stood out and seven pairs of identical option sets. The contract-type questions got their own option wording each, so no two share a set. One pair stays at 65 percent shared wording, because it asks about client against vendor monitoring with different keys. Entry diff **72 added, 0 changed, 0 removed**. Domain 1130 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1035 · Grow the Solution Scoping bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1034

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 328, as QUIZ-343 did.

**Acceptance Criteria:**
- The bank holds about 328 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 256 to 328.** Floor ratcheted to 62. Grid totals by line, in category order: 67 68 65 66 62 , with 0 empty cells. The gates caught six length flags, two `c` keys whose shape stood out and two pairs of identical option sets, all levelled or reworded with the key kept. One pair stays at 55 percent shared wording: `mid.ts#73` and `staff.ts#6` key one claim on field evaluation from two sides. Entry diff **72 added, 0 changed, 0 removed**. Domain 1130 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1036 · Grow the Solution Scoping bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1035

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of 400, as QUIZ-344 did. Close the epic with `adversarial-pr-review` and write the closing note.

**Acceptance Criteria:**
- The bank holds 400 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 328 to 400**, 100 a tier. Floor ratcheted to 80. Grid totals by line, in category order: 80 80 80 80 80 , with 0 empty cells. The gates caught five length flags, six `c` keys whose shape stood out and two pairs of identical option sets, all levelled or reworded with the key kept. Entry diff **72 added, 0 changed, 0 removed**. Domain 1130 and server 446 tests pass, and the domain linter reports 0 errors.

---

## E72 — Systems Integration Bank Depth

Filed on 2026-12-20, when the user asked to take the banks that still hold 40 questions to 400. This epic takes `domain/src/systems-integration-questions/` from 40 questions to 400 across declared categories, on an L4 ledger. E26 is the template, ticket for ticket. The rules of E26 apply.

**Closed:** 2026-12-20. The bank holds 400 questions, 80 in each of five categories and 20 in each cell, on an L4 ledger of 200 rows. A fresh read of all 360 authored keys before the append found no wrong key, and fixed eight distractor roles and two second right answers. The adversarial review found no defect in the code. A fresh read of the 360 final keys found no wrong key and six weaker questions, four of them from levelling edits during the rounds, fixed in `abb379d8`. The first full run of the close failed one domain test, the known flake QUIZ-490, and it came back once in three later domain runs on an unchanged tree. The next full run passed every suite. The rounds gave no lesson a boss fight, because no Systems Integration game lesson keeps a close. The new questions key 119 claims that no Systems Integration lesson teaches yet. A follow-up lesson epic for those claims is not filed yet.

Measured on 2026-12-20, before any change:

| | Systems Integration today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger | `docs/research/practice/systems_integration.md`, L2, 69 rows |
| Track | Forward Deployment Engineer |

This epic can run in a parallel worktree beside E71 and E73 once E70 is complete. The bank already has lessons (QUIZ-989 to QUIZ-992). Growth keys claims that no lesson teaches. `domain/scripts/check-lessons.ts` only reports them, so the build stays green. The closing note of this epic names a lesson epic for those claims.

---

### QUIZ-1037 · Group the Systems Integration bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** none

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Declare the categories in `systems-integration-categories.ts` with `converting-a-bank-to-categories`, as QUIZ-332 did. Each of the 40 questions carries its category first and a descriptive tag second.

**Acceptance Criteria:**
- The categories file declares the lines and the rejected ones
- Every question carries the category as its first tag
- `bank-grid.mjs` prints the grid
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20 in `9735b3ed`. `systems-integration-categories.ts` declares five lines: Provider APIs & Documentation, Standards & Data Exchange, Legacy Modernization, Organizations & Partners, Integration Failures. It records three merges and two rejected lines (Resilience Patterns and Authentication Attacks fail ADR 0003). Each question took the line of the claim it keys. Grid: 15, 8, 4, 5, 8, with 7 empty cells of 20. `systems-integration` sits in `UNDER_CONVERSION` until the picker ticket. Entry diff 0/0/0. Domain 1122 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1038 · Hold the Systems Integration tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1037

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the tier-level guard and the per-category floor, as QUIZ-333 did.

**Acceptance Criteria:**
- A test fails when the tiers differ by more than a tenth
- A test fails when a category falls below the floor
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20 in `0c4061f1`. `domain/tests/systems-integration-bank.test.ts` holds six tests, copied from the E70 guard: two tags a question, a known category first, a category only in the first tag, no unused category, a per-category floor, and the tiers within a tenth. The floor is 4, the whole of Legacy Modernization. A floor of 5 fails and 4 passes. The no-empty-cell guard ships with round 1, because 7 cells are empty today. Domain 1128 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1039 · Take the Systems Integration ledger to L3
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1037

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research pass with `evidence-based-practice-questions`, as QUIZ-334 did.

**Acceptance Criteria:**
- The ledger is at L3 and `validate-ledger.mjs` passes

**Shipped:** 2026-12-20 in `290648bf`, one pass for QUIZ-1039 to QUIZ-1042. Five research agents, one a category, ran 73 Consensus queries. 131 claims added: 103 keyable, 24 folklore and 3 unsupported among them. 19 existing boundaries narrowed. Keyable claims by line: Provider APIs & Documentation 33, Standards & Data Exchange 33, Legacy Modernization 31, Organizations & Partners 37, Integration Failures 25. Every line is past the gate of 16. `validate-ledger.mjs` passes.

---

### QUIZ-1040 · Harvest the folklore the Systems Integration distractors need
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1039

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the folklore rows that the distractors of the later rounds need, as QUIZ-335 did.

**Acceptance Criteria:**
- Each new folklore row cites the source that shows the belief is common
- `validate-ledger.mjs` passes

**Shipped:** 2026-12-20 in `290648bf`, one pass for QUIZ-1039 to QUIZ-1042. Five research agents, one a category, ran 73 Consensus queries. 131 claims added: 103 keyable, 24 folklore and 3 unsupported among them. 19 existing boundaries narrowed. Keyable claims by line: Provider APIs & Documentation 33, Standards & Data Exchange 33, Legacy Modernization 31, Organizations & Partners 37, Integration Failures 25. Every line is past the gate of 16. `validate-ledger.mjs` passes.

---

### QUIZ-1041 · Evidence for the thinnest Systems Integration categories
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1039

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the categories with the fewest keyable claims, as QUIZ-336 did.

**Acceptance Criteria:**
- Each thin category holds enough keyable claims for about 66 questions at five or fewer questions a claim

**Shipped:** 2026-12-20 in `290648bf`, one pass for QUIZ-1039 to QUIZ-1042. Five research agents, one a category, ran 73 Consensus queries. 131 claims added: 103 keyable, 24 folklore and 3 unsupported among them. 19 existing boundaries narrowed. Keyable claims by line: Provider APIs & Documentation 33, Standards & Data Exchange 33, Legacy Modernization 31, Organizations & Partners 37, Integration Failures 25. Every line is past the gate of 16. `validate-ledger.mjs` passes.

---

### QUIZ-1042 · Take the remaining Systems Integration categories to the gate
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1041

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the other categories to the same gate, as QUIZ-337 did.

**Acceptance Criteria:**
- Every category passes the gate
- `validate-ledger.mjs` passes

**Shipped:** 2026-12-20 in `290648bf`, one pass for QUIZ-1039 to QUIZ-1042. Five research agents, one a category, ran 73 Consensus queries. 131 claims added: 103 keyable, 24 folklore and 3 unsupported among them. 19 existing boundaries narrowed. Keyable claims by line: Provider APIs & Documentation 33, Standards & Data Exchange 33, Legacy Modernization 31, Organizations & Partners 37, Integration Failures 25. Every line is past the gate of 16. `validate-ledger.mjs` passes.

---

### QUIZ-1043 · Map the Systems Integration ledger to the bank at L4
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1040, QUIZ-1042

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Map every keyable claim to the bank and list the uncovered claims that the rounds will key, as QUIZ-338 did, with `keying-a-bank-to-its-ledger`.

**Acceptance Criteria:**
- The ledger is at L4
- The uncovered-claim list exists for the rounds

**Shipped:** 2026-12-20. Mapping pass, no queries. All 40 questions key a `strong` or `moderate` claim, and none rests on folklore. 119 keyable claims are uncovered: Provider APIs & Documentation 18, Standards & Data Exchange 25, Legacy Modernization 27, Organizations & Partners 32, Integration Failures 17. `## Open gaps` lists them by line. The ledger is L4 at pass 4, and `validate-ledger.mjs` passes.

---

### QUIZ-1044 · Grow the Systems Integration bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1038, QUIZ-1043

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 112, as QUIZ-339 did. Round 1 fills the empty cells and takes every category past ten questions, so the picker can open.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in this diff
- The floor is ratcheted to the new minimum
- `answer-length-stats.mjs` is clean per tier file
- The citation entry diff reads 72 added, 0 changed, 0 removed
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 40 to 112.** A fresh agent read all 360 authored keys against their claims before the append. It found no wrong key, fixed eight distractor roles and two second right answers, and two stems were cut back to their claims. The floor is ratcheted to 17, and the no-empty-cell guard ships in this diff: seven of 20 cells were empty after the retag. Grid totals by line, in category order: 31 24 20 17 20 , with 0 empty cells and tier spread 1.00x. The gates caught six length flags and two `c` keys whose shape stood out, all levelled with the key kept. One pair stays at 55 percent shared wording: `junior.ts#13` and `staff.ts#8` key one claim on legacy value. Entry diff **72 added, 0 changed, 0 removed**. Domain 1131 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1045 · Offer the Systems Integration topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1044

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Turn on `topicsPickable` for the bank, as QUIZ-340 did.

**Acceptance Criteria:**
- The lobby offers the categories of the bank
- `server/tests/drafted-topics.test.js` covers the bank
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. `systems-integration-quiz.definition.ts` sets `topicsPickable: true`, and `systems-integration` leaves `UNDER_CONVERSION`, which is empty again. Every line holds 17 or more questions and no cell is empty, so each pick fills a sitting. `drafted-topics.test.js` passes 18 tests. Frontend 1518 tests pass, the build passes and the frontend lint reports 0 errors. The interface review found no actionable finding: the picker is shared, and its longest label (29 characters) is shorter than labels it already shows.

---

### QUIZ-1046 · Grow the Systems Integration bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1044

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 184, as QUIZ-341 did.

**Acceptance Criteria:**
- The bank holds about 184 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 112 to 184.** Floor ratcheted to 32. Grid totals by line, in category order: 47 36 32 33 36 , with 0 empty cells. The gates caught five length flags and four `c` keys whose shape stood out, all levelled with the key kept. Entry diff **72 added, 0 changed, 0 removed**. Domain 1131 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1047 · Grow the Systems Integration bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1046

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 256, as QUIZ-342 did.

**Acceptance Criteria:**
- The bank holds about 256 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 184 to 256.** Floor ratcheted to 48. Grid totals by line, in category order: 59 52 48 49 48 , with 0 empty cells. The gates caught eight length flags and three `c` keys whose shape stood out, all levelled with the key kept. Entry diff **72 added, 0 changed, 0 removed**. Domain 1131 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1048 · Grow the Systems Integration bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1047

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 328, as QUIZ-343 did.

**Acceptance Criteria:**
- The bank holds about 328 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 256 to 328.** Floor ratcheted to 62. Grid totals by line, in category order: 72 68 62 62 64 , with 0 empty cells. The gates caught ten length flags and five `c` keys whose shape stood out, all levelled with the key kept. Entry diff **72 added, 0 changed, 0 removed**. Domain 1131 and server 446 tests pass, and the domain linter reports 0 errors.

---

### QUIZ-1049 · Grow the Systems Integration bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1048

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of 400, as QUIZ-344 did. Close the epic with `adversarial-pr-review` and write the closing note.

**Acceptance Criteria:**
- The bank holds 400 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 2026-12-20. **72 questions appended, 18 a tier, taking the bank from 328 to 400**, 100 a tier. Floor ratcheted to 80. Grid totals by line, in category order: 80 80 80 80 80 , with 0 empty cells. The gates caught three `c` keys whose shape stood out, all reworded with the key kept. Entry diff **72 added, 0 changed, 0 removed**. Domain 1131 and server 446 tests pass, and the domain linter reports 0 errors.

---

## E73 — Pilots & Handover Bank Depth

**Closed:** 2026-12-21. The bank holds 400 questions, 80 in each of five categories and 20 in each cell, on an L4 ledger of 211 rows. A fresh read of all 360 authored keys before the append found no wrong key and made 43 fixes. The adversarial review found no defect in the code. A fresh read of the 360 final keys found two wrong keys and ten weaker questions, fixed in `6c68c1b8`. Both wrong keys came from levelling edits during the rounds. The full `npm test` passed. The new questions key 132 claims that no Pilots & Handover lesson teaches yet. A follow-up lesson epic for those claims is not filed yet.

Filed on 2026-12-20, when the user asked to take the banks that still hold 40 questions to 400. This epic takes `domain/src/pilot-delivery-questions/` from 40 questions to 400 across declared categories, on an L4 ledger. E26 is the template, ticket for ticket. The rules of E26 apply.

Measured on 2026-12-20, before any change:

| | Pilots & Handover today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger | `docs/research/practice/pilot_delivery.md`, L2, 50 rows |
| Track | Forward Deployment Engineer |

This epic can run in a parallel worktree beside E71 and E72 once E70 is complete. The bank already has lessons (QUIZ-989 to QUIZ-992). Growth keys claims that no lesson teaches. `domain/scripts/check-lessons.ts` only reports them, so the build stays green. The closing note of this epic names a lesson epic for those claims.

---

### QUIZ-1050 · Group the Pilots & Handover bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** none

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Declare the categories in `pilot-delivery-categories.ts` with `converting-a-bank-to-categories`, as QUIZ-332 did. Each of the 40 questions carries its category first and a descriptive tag second.

**Acceptance Criteria:**
- The categories file declares the lines and the rejected ones
- Every question carries the category as its first tag
- `bank-grid.mjs` prints the grid
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `pilot-delivery-categories.ts` declares Pilots & Success Criteria, Go-Live & Adoption, Handover & Knowledge Transfer, Handover Documentation and Path to Production, with five rejected lines. Every question carries its category first. The grid reads 7, 4, 16, 8 and 5, with 5 of 20 cells empty, and the bank waits in `UNDER_CONVERSION`.

---

### QUIZ-1051 · Hold the Pilots & Handover tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1050

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the tier-level guard and the per-category floor, as QUIZ-333 did.

**Acceptance Criteria:**
- A test fails when the tiers differ by more than a tenth
- A test fails when a category falls below the floor
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `domain/tests/pilot-delivery-bank.test.ts` holds six guards: two tags a question, a known category, the category in the first tag only, no unused category, a per-category floor of 4, and the tiers within a tenth. The no-empty-cell guard waits for QUIZ-1057.

---

### QUIZ-1052 · Take the Pilots & Handover ledger to L3
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1050

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research pass with `evidence-based-practice-questions`, as QUIZ-334 did.

**Acceptance Criteria:**
- The ledger is at L3 and `validate-ledger.mjs` passes

**Shipped:** The ledger is at L3, Passes 3, with 161 new rows from 90 queries, one query set a category. `validate-ledger.mjs` passes.

---

### QUIZ-1053 · Harvest the folklore the Pilots & Handover distractors need
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1052

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the folklore rows that the distractors of the later rounds need, as QUIZ-335 did.

**Acceptance Criteria:**
- Each new folklore row cites the source that shows the belief is common
- `validate-ledger.mjs` passes

**Shipped:** 25 folklore rows were added, five a category, each with the source that documents or contradicts the belief. Two rest on contradiction only, and the grading notes say so.

---

### QUIZ-1054 · Evidence for the thinnest Pilots & Handover categories
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1052

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the categories with the fewest keyable claims, as QUIZ-336 did.

**Acceptance Criteria:**
- Each thin category holds enough keyable claims for about 66 questions at five or fewer questions a claim

**Shipped:** The thinnest lines at L2 were Go-Live & Adoption (4 keyable) and Path to Production (5). They now hold 36 and 32.

---

### QUIZ-1055 · Take the remaining Pilots & Handover categories to the gate
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1054

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the other categories to the same gate, as QUIZ-337 did.

**Acceptance Criteria:**
- Every category passes the gate
- `validate-ledger.mjs` passes

**Shipped:** Every category passes the gate of 24 keyable claims: Pilots & Success Criteria 36, Go-Live & Adoption 36, Handover & Knowledge Transfer 35, Handover Documentation 33, Path to Production 32.

---

### QUIZ-1056 · Map the Pilots & Handover ledger to the bank at L4
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1053, QUIZ-1055

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Map every keyable claim to the bank and list the uncovered claims that the rounds will key, as QUIZ-338 did, with `keying-a-bank-to-its-ledger`.

**Acceptance Criteria:**
- The ledger is at L4
- The uncovered-claim list exists for the rounds

**Shipped:** The ledger reads L4. All 40 keyed questions key a `strong` or `moderate` claim, none rests on folklore, and the 132 keyable claims from L3 are listed in `## Open gaps` as uncovered, by line, for the rounds.

---

### QUIZ-1057 · Grow the Pilots & Handover bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1051, QUIZ-1056

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 112, as QUIZ-339 did. Round 1 fills the empty cells and takes every category past ten questions, so the picker can open.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in this diff
- The floor is ratcheted to the new minimum
- `answer-length-stats.mjs` is clean per tier file
- The citation entry diff reads 72 added, 0 changed, 0 removed
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 112. No cell is empty: the grid reads 23, 20, 32, 20 and 17, and the no-empty-cell guard ships in this diff. The floor is ratcheted from 4 to 17. A pre-append key review of all 360 authored questions by five fresh agents found no wrong key and made 43 fixes: 5 defensible distractors, 7 folklore roles dropped, 8 overclaims and 25 giveaways, with two questions fixed twice. All gates read 0 flagged after 13 form fixes. The entry diff reads 72 added, 0 changed, 0 removed.

---

### QUIZ-1058 · Offer the Pilots & Handover topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1057

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Turn on `topicsPickable` for the bank, as QUIZ-340 did.

**Acceptance Criteria:**
- The lobby offers the categories of the bank
- `server/tests/drafted-topics.test.js` covers the bank
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `pilot-delivery-quiz.definition.ts` sets `topicsPickable: true`, and the bank leaves `UNDER_CONVERSION`, so `drafted-topics.test.js` now covers it. Every category holds 17 or more questions after round 1, and no cell is empty. The interface review found no finding: the shared picker renders the five labels, and no component code changed.

---

### QUIZ-1059 · Grow the Pilots & Handover bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1057

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 184, as QUIZ-341 did.

**Acceptance Criteria:**
- The bank holds about 184 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 184. The grid reads 39, 32, 44, 36, 33, and the floor is ratcheted to 32. No claim carries more than five questions. All gates read 0 flagged after 26 form fixes. The entry diff reads 72 added, 0 changed, 0 removed.

---

### QUIZ-1060 · Grow the Pilots & Handover bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1059

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 256, as QUIZ-342 did.

**Acceptance Criteria:**
- The bank holds about 256 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 256. The grid reads 51, 48, 60, 52, 45, and the floor is ratcheted to 45. No claim carries more than five questions. All gates read 0 flagged after 28 form fixes. The entry diff reads 72 added, 0 changed, 0 removed.

---

### QUIZ-1061 · Grow the Pilots & Handover bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1060

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 328, as QUIZ-343 did.

**Acceptance Criteria:**
- The bank holds about 328 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 328. The grid reads 67, 64, 72, 64, 61, and the floor is ratcheted to 61. No claim carries more than five questions. All gates read 0 flagged after 10 form fixes. The entry diff reads 72 added, 0 changed, 0 removed.

---

### QUIZ-1062 · Grow the Pilots & Handover bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1061

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of 400, as QUIZ-344 did. Close the epic with `adversarial-pr-review` and write the closing note.

**Acceptance Criteria:**
- The bank holds 400 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 400. The grid reads 80, 80, 80, 80, 80, and the floor is ratcheted to 80. No claim carries more than five questions. All gates read 0 flagged after 14 form fixes, one of them a repeated option set. The entry diff reads 72 added, 0 changed, 0 removed.

---

## E74 — APIs & HTTP Bank Depth

**Closed:** 2026-12-21. The bank holds 400 questions, 100 in each of four categories and 25 in each cell, on an L4 ledger of 164 rows. QUIZ-1070 rewrote the 40 old vocabulary questions in place onto ledger claims. A fresh read of all 400 authored keys before the append found 18 wrong keys and made 33 other fixes. Fifteen of the wrong keys came from one author script that put the right answer in a wrong slot, so a second reader read that batch again and found one more. The adversarial review found no defect in the code. A fresh read of the 400 final keys against their claims found no wrong key and fixed twelve weaker questions, in `076d7241`. In the first close run, domain and server passed, and one frontend test failed against an uncommitted edit to the topic pass by another session. A second run passed the frontend (1518) and 54 of 55 e2e tests. The one failure was the known flake QUIZ-796, a branch play-through in `role-track.spec.ts`, and that spec then passed three times in a row. A full e2e run from a clean worktree at `7b3bfd05`, without the other session's edits, passed 55 tests with 1 skipped. The adversarial review ran one hunter on the 264-line code diff, which found no defect, so the refute stage had nothing to test. The new questions key 131 claims that no lesson teaches, because this bank has no lessons yet. No lesson epic is filed.

Filed on 2026-12-20, when the user asked to take the banks that still hold 40 questions to 400. This epic takes `domain/src/api-design-questions/` from 40 questions to 400 across declared categories, on an L4 ledger. E26 is the template, ticket for ticket. E22 is the template for the first ticket, which opens the ledger. The rules of E26 apply.

Measured on 2026-12-20, before any change:

| | APIs & HTTP today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger | **none** |
| Track | Backend Developer and Forward Deployment Engineer |

The bank sits on two tracks. Each round ticket runs `server/tests/role-track.test.js` and the e2e branch play-through for both tracks. This epic can run beside E71 to E73.

---

### QUIZ-1063 · Open an APIs & HTTP evidence ledger and take it to L2
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** none

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Open `docs/research/practice/api_design.md` with `evidence-based-practice-questions` and take it to L2, as QUIZ-266 did for databases. Settle the ADR 0003 lines against `system_design` and `systems_integration` before any row is written. Then key the 40 questions to the ledger with `keying-a-bank-to-its-ledger`.

**Acceptance Criteria:**
- The ledger exists at L2 and `validate-ledger.mjs` passes
- Every one of the 40 questions keys a `strong` or `moderate` claim
- The ADR 0003 lines are written in the ledger scope
- The citations regenerate, and the entry diff reads 0 added, 0 changed, 0 removed
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `docs/research/practice/api_design.md` at L2 over two passes and 29 queries: 68 rows, 53 keyable (3 `strong`, 50 `moderate`), 10 folklore, 3 contested and 2 unsupported. The ADR 0003 lines against `systems_integration`, `system_design`, `security` and `software_testing` are in the header. `api_design` is in the research skill's Scope. **The keying moved to QUIZ-1070**, as QUIZ-272 found for databases: 13 of the 40 questions are vocabulary that no claim can reach and 3 sit on neighbour ground, so the map would record references that the rewrite replaces. No question keys anything yet.

---

### QUIZ-1064 · Group the APIs & HTTP bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1063

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Declare the categories in `api-design-categories.ts` with `converting-a-bank-to-categories`, as QUIZ-332 did. Each of the 40 questions carries its category first and a descriptive tag second.

**Acceptance Criteria:**
- The categories file declares the lines and the rejected ones
- Every question carries the category as its first tag
- `bank-grid.mjs` prints the grid
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `api-design-categories.ts` declares REST Design & Usability, HTTP Semantics & Caching, Query Styles and Contracts, Limits & Evolution, with four rejected or merged lines. **Four lines, not five**: the L2 ledger held 53 keyable claims, and the two thinnest candidate lines could not reach 16 because systems_integration and security own most of their literature. The grid reads 10, 12, 2 and 16, with 4 of 16 cells empty, and the bank waits in `UNDER_CONVERSION`.

---

### QUIZ-1065 · Hold the APIs & HTTP tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1064

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the tier-level guard and the per-category floor, as QUIZ-333 did.

**Acceptance Criteria:**
- A test fails when the tiers differ by more than a tenth
- A test fails when a category falls below the floor
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `domain/tests/api-design-bank.test.ts` holds six guards: two tags a question, a known category, the category in the first tag only, no unused category, a per-category floor of 2, and the tiers within a tenth. The no-empty-cell guard waits for QUIZ-1071.

---

### QUIZ-1066 · Take the APIs & HTTP ledger to L3
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1064

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research pass with `evidence-based-practice-questions`, as QUIZ-334 did.

**Acceptance Criteria:**
- The ledger is at L3 and `validate-ledger.mjs` passes

**Shipped:** The ledger is at L3, Passes 3, with 96 new rows from 68 queries, one query set a category, and boundaries on all 33 older keyable rows that had none. `validate-ledger.mjs` passes.

---

### QUIZ-1067 · Harvest the folklore the APIs & HTTP distractors need
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1066

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the folklore rows that the distractors of the later rounds need, as QUIZ-335 did.

**Acceptance Criteria:**
- Each new folklore row cites the source that shows the belief is common
- `validate-ledger.mjs` passes

**Shipped:** 14 folklore rows were added, three to five a category. No source documents a belief about rate limits, so that line has none new.

---

### QUIZ-1068 · Evidence for the thinnest APIs & HTTP categories
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1066

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the categories with the fewest keyable claims, as QUIZ-336 did.

**Acceptance Criteria:**
- Each thin category holds enough keyable claims for about 66 questions at five or fewer questions a claim

**Shipped:** The thinnest lines at L2 were Query Styles (10 keyable) and REST Design & Usability (12). They now hold 29 each.

---

### QUIZ-1069 · Take the remaining APIs & HTTP categories to the gate
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1068

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the other categories to the same gate, as QUIZ-337 did.

**Acceptance Criteria:**
- Every category passes the gate
- `validate-ledger.mjs` passes

**Shipped:** Every category passes a gate of 28 keyable claims: REST Design & Usability 29, HTTP Semantics & Caching 35, Query Styles 29, Contracts, Limits & Evolution 38.

---

### QUIZ-1070 · Map the APIs & HTTP ledger to the bank at L4
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1067, QUIZ-1069

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Map every keyable claim to the bank and list the uncovered claims that the rounds will key, as QUIZ-338 did, with `keying-a-bank-to-its-ledger`.

**Acceptance Criteria:**
- The ledger is at L4
- The uncovered-claim list exists for the rounds

**Shipped:** All 40 questions were rewritten in place onto 40 distinct keyable claims, each in its own category, at the same index, so no reference moved. `api_design` is in `ENABLED_AREAS`, and the baseline is 40 questions cited in `domain/src/generated/citations/api-design.ts`. Five questions on neighbour ground (timeouts, retries, a size limit, contract testing and an idempotency key) now key rate-limit and change-detection claims of this ledger.

---

### QUIZ-1071 · Grow the APIs & HTTP bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1065, QUIZ-1070

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 112, as QUIZ-339 did. Round 1 fills the empty cells and takes every category past ten questions, so the picker can open.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in this diff
- The floor is ratcheted to the new minimum
- `answer-length-stats.mjs` is clean per tier file
- The citation entry diff reads 72 added, 0 changed, 0 removed
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 112. The grid reads 30, 32, 18, 32, and the floor is ratcheted to 18. No claim carries more than five questions. All gates read 0 flagged after 17 form fixes. The guard that every category has all four tiers lands here. The entry diff reads 72 added, 0 changed, 0 removed.

---

### QUIZ-1072 · Offer the APIs & HTTP topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1071

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Turn on `topicsPickable` for the bank, as QUIZ-340 did.

**Acceptance Criteria:**
- The lobby offers the categories of the bank
- `server/tests/drafted-topics.test.js` covers the bank
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `api-design-quiz.definition.ts` sets `topicsPickable: true`, and `api-design` left `UNDER_CONVERSION`, so `UNDER_CONVERSION` is empty and `drafted-topics.test.js` covers the bank (18 passed). Each category held at least 18 questions after round 1, with no empty cell. The interface review found no actionable finding, because the shared picker already renders longer labels.

---

### QUIZ-1073 · Grow the APIs & HTTP bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1071

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 184, as QUIZ-341 did.

**Acceptance Criteria:**
- The bank holds about 184 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 184. The grid reads 46, 48, 38, 52, and the floor is ratcheted to 38. No claim carries more than five questions. All gates read 0 flagged after 14 form fixes. One question moved to the second-place method set, because a rewrite in its tier already asked for the first. One stem was reworded, because a rewrite already used it. The entry diff reads 72 added, 0 changed, 0 removed.

---

### QUIZ-1074 · Grow the APIs & HTTP bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1073

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 256, as QUIZ-342 did.

**Acceptance Criteria:**
- The bank holds about 256 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 256. The grid reads 66, 68, 54, 68, and the floor is ratcheted to 54. No claim carries more than five questions. All gates read 0 flagged after 21 form fixes. The entry diff reads 72 added, 0 changed, 0 removed.

---

### QUIZ-1075 · Grow the APIs & HTTP bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1074

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 328, as QUIZ-343 did.

**Acceptance Criteria:**
- The bank holds about 328 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 328. The grid reads 82, 84, 74, 88, and the floor is ratcheted to 74. No claim carries more than five questions. All gates read 0 flagged after 9 form fixes. The entry diff reads 72 added, 0 changed, 0 removed.

---

### QUIZ-1076 · Grow the APIs & HTTP bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1075

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of 400, as QUIZ-344 did. Close the epic with `adversarial-pr-review` and write the closing note.

**Acceptance Criteria:**
- The bank holds 400 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 400. The grid reads 100, 100, 100, 100, and the floor is ratcheted to 100. No claim carries more than five questions. All gates read 0 flagged after 14 form fixes, one of them on a rewritten question. The entry diff reads 72 added, 0 changed, 0 removed.

---

## E75 — Concurrency Bank Depth

**Closed:** 2026-12-21. The bank holds 400 questions, 100 in each tier, in six categories of 68, 65, 68, 65, 66 and 68, with no empty cell, on an L4 ledger of 139 rows. Locks & Deadlock and Async & Message Passing ran out of claims with a fresh facet in round 5, each two questions short, so four questions went to the other categories, one a tier. A research pass for those two categories, QUIZ-1144, waits on the Consensus quota, which ran out during E76. Each round got a fresh key read before its commit. They fixed six wrong keys, all in round 5, and about 30 near-copies and overstated questions. A fresh read of the 400 final keys, one agent a tier, found no wrong key and fixed twelve weaker questions, in `097e5da0`. Two of those rewrites copied a stem in another tier, which the citation generator caught. The adversarial review ran three hunters on the 370-line code diff. Three findings survived refutation. The move of `drafted-topics.test.js` off Frontend left no test on the tag fallback of a bank with no categories, fixed in `6fad462b` with a test that a first-tag-only mutant fails. A comment cited the wrong ticket, fixed in the same commit. `append-questions.mjs` writes invalid TypeScript after a trailing comment, filed as QUIZ-1143. The full `npm test` passed before the final key read, and the domain and server suites passed after it and after the test fix. The bank has no lessons, so the 139 claims have no lesson that teaches them. No lesson epic is filed.

Filed on 2026-12-20, when the user asked to take the banks that still hold 40 questions to 400. This epic takes `domain/src/concurrency-questions/` from 40 questions to 400 across declared categories, on an L4 ledger. E26 is the template, ticket for ticket. E22 is the template for the first ticket, which opens the ledger. The rules of E26 apply.

Measured on 2026-12-20, before any change:

| | Concurrency today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger | **none** |
| Track | Backend Developer |

This epic can run beside E71 to E74.

---

### QUIZ-1077 · Open a Concurrency evidence ledger and take it to L2
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** none

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Open `docs/research/practice/concurrency.md` with `evidence-based-practice-questions` and take it to L2, as QUIZ-266 did for databases. Settle the ADR 0003 lines against `system_design` and `databases` before any row is written. Then key the 40 questions to the ledger with `keying-a-bank-to-its-ledger`.

**Acceptance Criteria:**
- The ledger exists at L2 and `validate-ledger.mjs` passes
- Every one of the 40 questions keys a `strong` or `moderate` claim
- The ADR 0003 lines are written in the ledger scope
- The citations regenerate, and the entry diff reads 0 added, 0 changed, 0 removed
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `docs/research/practice/concurrency.md` at L2 over two passes and 18 queries: 52 rows, 39 keyable (6 `strong`, 33 `moderate`), 11 folklore and 2 contested, on 61 sources. The ADR 0003 lines against `databases`, `system_design`, `software_testing`, `systems_integration` and `observability` are in the header. `concurrency` is in the research skill's Scope. The citations regenerate with an entry diff of 0 added, 0 changed, 0 removed. **The keying moves to QUIZ-1084**, as QUIZ-1063 did for APIs & HTTP: most of the 40 questions are vocabulary that no claim can reach and three sit on neighbour ground, so the map would record references that the rewrite replaces. No question keys anything yet. Six folklore rows (`-30`, `-37`, `-42`, `-46`, `-50`, `-52`) are contradicted but lack a source that documents the belief, which the L3 pass must find or regrade.

---

### QUIZ-1078 · Group the Concurrency bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1077

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Declare the categories in `concurrency-categories.ts` with `converting-a-bank-to-categories`, as QUIZ-332 did. Each of the 40 questions carries its category first and a descriptive tag second.

**Acceptance Criteria:**
- The categories file declares the lines and the rejected ones
- Every question carries the category as its first tag
- `bank-grid.mjs` prints the grid
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `concurrency-categories.ts` declares Races & Atomicity, Locks & Deadlock, Memory Model & Lock-Free, Async & Message Passing, Testing Concurrent Code and Performance & Scaling, with Distributed Coordination and Transactions rejected under ADR 0003, Fundamentals rejected as a difficulty band, and Scheduling and Backpressure merged. The grid reads 7, 10, 8, 3, 1 and 11, with 5 of 24 cells empty, and the bank waits in `UNDER_CONVERSION`. The lease lock and retry jitter questions sit on neighbour ground and carry the nearest line until the rounds replace them. Memory Model & Lock-Free is the thinnest line in the L2 ledger, at about three keyable claims, so QUIZ-1080 aims there first. `domain/tests/player-questioner.test.ts` filtered the old free tags of this bank and now drafts two of the new categories, 17 questions.

---

### QUIZ-1079 · Hold the Concurrency tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1078

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the tier-level guard and the per-category floor, as QUIZ-333 did.

**Acceptance Criteria:**
- A test fails when the tiers differ by more than a tenth
- A test fails when a category falls below the floor
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `domain/tests/concurrency-bank.test.ts`, on the `api-design-bank.test.ts` model: two tags a question, a known category, the category in the first tag only, no unused category, a per-category floor of 1 (the whole of Testing Concurrent Code after the retag), and the tiers within a tenth (`TOLERANCE = 1.1`). Raising the floor to 2 and the tolerance to 0.9 each made its test fail, then both were put back. The no-empty-cell guard is left out on purpose and ships with round 1 (QUIZ-1085), because 5 of 24 cells are empty today.

---

### QUIZ-1080 · Take the Concurrency ledger to L3
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1078

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research pass with `evidence-based-practice-questions`, as QUIZ-334 did.

**Acceptance Criteria:**
- The ledger is at L3 and `validate-ledger.mjs` passes

**Shipped:** `docs/research/practice/concurrency.md` at L3, Passes 3, with 7 new rows (`-53` to `-59`: 1 strong, 6 moderate) from 6 bounded queries on 17 new sources. Every keyable row carries a boundary, and `validate-ledger.mjs` passes. The pass aimed at the thinnest line and the open gaps: Memory Model & Lock-Free gained memory ordering misuse (`-53`) and safe reclamation (`-54`), and thread pools (`-55`), backpressure (`-56`), professional developers (`-57`, `-58`) and race detectors (`-59`) now have rows. The ledger has 59 rows, 46 keyable. Memory Model & Lock-Free still holds only about five keyable claims and Testing Concurrent Code about eight, against a gate of 16, which aims QUIZ-1082.

---

### QUIZ-1081 · Harvest the folklore the Concurrency distractors need
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1080

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the folklore rows that the distractors of the later rounds need, as QUIZ-335 did.

**Acceptance Criteria:**
- Each new folklore row cites the source that shows the belief is common
- `validate-ledger.mjs` passes

**Shipped:** 10 new folklore rows in `docs/research/practice/concurrency.md`, one to three a category, each citing a source that documents the belief and one that contradicts it. Examples: the GIL makes Python thread-safe (`-112`), a passing stress test means no bug (`-124`). No source documented five other beliefs, such as "volatile makes an operation atomic", so they have no row. The six pass 2 folklore rows still lack a documenting source, which the ledger's Open gaps records.

---

### QUIZ-1082 · Evidence for the thinnest Concurrency categories
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1080

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the categories with the fewest keyable claims, as QUIZ-336 did.

**Acceptance Criteria:**
- Each thin category holds enough keyable claims for about 66 questions at five or fewer questions a claim

**Shipped:** The thinnest lines at L3 were Memory Model & Lock-Free (5 keyable) and Locks & Deadlock (7). They now hold 19 and 18. Pass 4 ran 51 queries in three parallel sets, one set a category pair.

---

### QUIZ-1083 · Take the remaining Concurrency categories to the gate
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1082

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the other categories to the same gate, as QUIZ-337 did.

**Acceptance Criteria:**
- Every category passes the gate
- `validate-ledger.mjs` passes

**Shipped:** Every category passes the gate of 16 keyable claims: Races & Atomicity 20, Locks & Deadlock 18, Memory Model & Lock-Free 19, Async & Message Passing 19, Testing Concurrent Code 20, Performance & Scaling 18. The ledger holds 139 rows (12 strong, 102 moderate, 21 folklore, 4 contested), and its Open gaps lists the claims by category for the rounds.

---

### QUIZ-1084 · Map the Concurrency ledger to the bank at L4
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1081, QUIZ-1083

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Map every keyable claim to the bank and list the uncovered claims that the rounds will key, as QUIZ-338 did, with `keying-a-bank-to-its-ledger`.

**Acceptance Criteria:**
- The ledger is at L4
- The uncovered-claim list exists for the rounds

**Shipped:** All 40 questions were rewritten in place onto 40 distinct keyable claims, each in its own category, at the same index, so no reference moved. `concurrency` is in `ENABLED_AREAS`, and the baseline is 40 questions cited in `domain/src/generated/citations/concurrency.ts`. 13 distractors encode folklore rows. A fresh key read found no wrong key and fixed four overstated keys and one ambiguous one. The ledger is at L4, and its Open gaps lists the 74 uncovered keyable claims by category for the rounds.

---

### QUIZ-1085 · Grow the Concurrency bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1079, QUIZ-1084

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 112, as QUIZ-339 did. Round 1 fills the empty cells and takes every category past ten questions, so the picker can open.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in this diff
- The floor is ratcheted to the new minimum
- `answer-length-stats.mjs` is clean per tier file
- The citation entry diff reads 72 added, 0 changed, 0 removed
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 112. The grid reads 20, 18, 17, 20, 20, 17, with no empty cell, and the floor is ratcheted to 17. No claim carries more than two questions. All gates read 0 flagged after 12 form fixes. The guard that every category has all four tiers lands here. The entry diff reads 72 added, 0 changed, 0 removed. A fresh key read found no wrong key and fixed four ambiguous questions and one overstated one. Two tests pinned the bank at 40 and now read the fixed APIs & HTTP bank (`8be08bb7`), and `append-questions.mjs` now adds the comma that an old last element without one needs (`f8f2d9dd`).

---

### QUIZ-1086 · Offer the Concurrency topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1085

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Turn on `topicsPickable` for the bank, as QUIZ-340 did.

**Acceptance Criteria:**
- The lobby offers the categories of the bank
- `server/tests/drafted-topics.test.js` covers the bank
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `concurrency-quiz.definition.ts` sets `topicsPickable: true`, and `concurrency` left `UNDER_CONVERSION`, so `UNDER_CONVERSION` is empty and `drafted-topics.test.js` covers the bank (18 passed). Each category held at least 17 questions after round 1, with no empty cell. The interface review found no actionable finding, because the shared picker already renders longer labels.

---

### QUIZ-1087 · Grow the Concurrency bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1085

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 184, as QUIZ-341 did.

**Acceptance Criteria:**
- The bank holds about 184 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 184. The grid reads 31, 31, 31, 31, 30, 30, and the floor is ratcheted to 30. No claim carries more than two questions, and every keyable claim now carries at least one. All gates read 0 flagged after 5 form fixes. The entry diff reads 72 added, 0 changed, 0 removed. A fresh key read found no wrong key and fixed three overstated questions and two ambiguous ones.

---

### QUIZ-1088 · Grow the Concurrency bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1087

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 256, as QUIZ-342 did.

**Acceptance Criteria:**
- The bank holds about 256 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 256. The grid reads 43, 43, 43, 43, 42, 42, and the floor is ratcheted to 42. No claim carries more than three questions. All gates read 0 flagged after 7 form fixes. The entry diff reads 72 added, 0 changed, 0 removed. A fresh key read found no wrong key, rewrote six near-copies of earlier questions onto other facets of their claims, and fixed one overstated explanation.

---

### QUIZ-1089 · Grow the Concurrency bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1088

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 328, as QUIZ-343 did.

**Acceptance Criteria:**
- The bank holds about 328 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 328. The grid reads 55, 55, 55, 55, 54, 54, and the floor is ratcheted to 54. No claim carries more than four questions. All gates read 0 flagged. The entry diff reads 72 added, 0 changed, 0 removed. A fresh key read found no wrong key, rewrote six near-copies onto other facets and replaced two defensible distractors.

---

### QUIZ-1090 · Grow the Concurrency bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1089

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of 400, as QUIZ-344 did. Close the epic with `adversarial-pr-review` and write the closing note.

**Acceptance Criteria:**
- The bank holds 400 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 400. The grid reads 68, 65, 68, 65, 66, 68, and the floor is ratcheted to 65. Locks & Deadlock and Async & Message Passing ran out of claims with a fresh facet, each two questions short, so four questions went to Races, Memory Model and Performance, one a tier. No near-copy filled the gap. Ten claims carry five questions, the ceiling. A fresh key read found six wrong keys, the most of any round, all swapped so that `c` is correct, and fixed two near-copies and one overstated setup. The entry diff reads 72 added, 0 changed, 0 removed. A research pass for Locks and Async waits on the Consensus quota.

---

### QUIZ-1144 · Fill four short Concurrency slots from gaps in practice
**Type:** Content | **Priority:** P3
**Depends on:** QUIZ-1333

**Discovered by:** QUIZ-1090 on 2026-12-21. Round 5 ran out of claims with an unasked fact in Locks & Deadlock and in Async & Message Passing, two questions short in each, so four questions went to Races & Atomicity, Memory Model & Lock-Free and Performance & Scaling. The categories end at 68, 65, 68, 65, 66 and 68. A deepening pass aimed at those two lines can add the claims that even the split. Revisit when the Consensus quota resets.

**Changed 2026-12-25:** E105 wins over this story. It asked for fresh claims first, and one question for each. One finding can
now support questions in different situations, so a short category needs an objective and not always a new claim.

**Acceptance Criteria:**
- The objectives that Locks & Deadlock and Async & Message Passing lack are listed, as QUIZ-1324 plans a bank
- Research runs only for an objective that no graded claim supports, and a new claim is graded in `docs/research/practice/concurrency.md`
- Four questions on those objectives, each in a situation that the bank does not have, so no category holds fewer than 66 questions
- The final key read of the new questions finds no wrong key

---

## E76 — Frontend Bank Depth

**Closed:** 2026-12-21. The bank holds 396 questions, 100, 100, 98 and 98 a tier, in six categories of 75, 75, 63, 62, 60 and 61, with no empty cell, on an L4 ledger of 132 rows. QUIZ-1097 rewrote the 40 old questions in place onto ledger claims. Round 5 ran out of facts that no question asks in four categories, and a bounded fill from Accessibility and Load & Field Performance stopped four short of 400. The four slots, and the research that can fill them, are QUIZ-1145, which waits on the Consensus quota. Each round got a fresh key read before its commit. They found no wrong key in a committed round, and the round 4 author swapped one before its check. They rewrote about 50 near-copies and overstated questions. The final read of all 396 keys, one agent a tier, found no wrong key. Each reader fixed its own tier, and their fixes leaked keys into the others, so one agent then swept all four files until a pass made no change. Together they fixed about 50 questions, in `9503c319`. The adversarial review ran one hunter on the E76 code and found no defect. The server tests that E76 moved to the APIs & HTTP bank were reviewed with E75, and the coverage they lost is restored in `6fad462b`. The full `npm test` passed on the final tree: domain 1159, server 477, frontend 1571, and e2e 57 with 1 skipped. The bank has no lessons, so the 132 claims have no lesson that teaches them. No lesson epic is filed.

Filed on 2026-12-20, when the user asked to take the banks that still hold 40 questions to 400. This epic takes `domain/src/frontend-questions/` from 40 questions to 400 across declared categories, on an L4 ledger. E26 is the template, ticket for ticket. The rules of E26 apply.

Measured on 2026-12-20, before any change:

| | Frontend today |
|---|---|
| Questions | **40**, 10 a tier |
| Categories | **none**, free tags, picker off |
| Ledger | `docs/research/practice/frontend.md`, L2, 29 rows |
| Track | none (a standalone quiz) |

The tier files are `ui-developer.ts`, `frontend-developer.ts`, `senior-frontend.ts` and `principal-frontend.ts`, not `junior.ts` to `staff.ts`. The first ticket checks that `bank-grid.mjs`, the floor guard and the append script accept these names before any regrouping. Run this epic last, because no track carries the bank.

---

### QUIZ-1091 · Group the Frontend bank into categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** none

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Declare the categories in `frontend-categories.ts` with `converting-a-bank-to-categories`, as QUIZ-332 did. Each of the 40 questions carries its category first and a descriptive tag second.

**Acceptance Criteria:**
- The categories file declares the lines and the rejected ones
- Every question carries the category as its first tag
- `bank-grid.mjs` prints the grid
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `domain/src/frontend-questions/frontend-categories.ts` declares six lines: Accessibility, Load & Field Performance, Rendering & Runtime Performance, JavaScript & the DOM, CSS & Layout, Frameworks & Tooling. It records five rejected lines (HTML, Browser APIs, Web Components, Testing, Security) and why Performance split in two. The L2 ledger held claims in only two of the six lines, so the L3 pass probed the empty lines first, as `converting-a-bank-to-categories` asks, and every line reached 16 keyable claims before the retag. `bank-grid.mjs` accepts the tier file names and reads 9, 6, 3, 9, 9, 4, with 6 of 24 cells empty. `frontend` is in `UNDER_CONVERSION`. The server tests that read the bank's free tags now read the category, and `drafted-topics.test.js` moved to the Concurrency bank. Moving it there found QUIZ-1142.

---

### QUIZ-1092 · Hold the Frontend tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1091

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the tier-level guard and the per-category floor, as QUIZ-333 did.

**Acceptance Criteria:**
- A test fails when the tiers differ by more than a tenth
- A test fails when a category falls below the floor
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `domain/tests/frontend-bank.test.ts` holds the two-tag, known-category, first-tag-only and no-unused-category tests, the tier balance within a tenth (`TOLERANCE = 1.1`) and a floor of 3, the size of Rendering & Runtime Performance after the retag. The no-empty-cell guard ships with round 1 (QUIZ-1098).

---

### QUIZ-1093 · Take the Frontend ledger to L3
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1091

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research pass with `evidence-based-practice-questions`, as QUIZ-334 did.

**Acceptance Criteria:**
- The ledger is at L3 and `validate-ledger.mjs` passes

**Shipped:** `docs/research/practice/frontend.md` is at L3, Passes 3. One pass of 47 queries in three parallel sets added 103 rows (`-30` to `-132`): 92 keyable, 10 folklore, 1 contested. Every existing keyable row already carried a boundary. `validate-ledger.mjs` passes. The Consensus allowance ran out at the end of the pass, so three planned queries did not run.

---

### QUIZ-1094 · Harvest the folklore the Frontend distractors need
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1093

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Add the folklore rows that the distractors of the later rounds need, as QUIZ-335 did.

**Acceptance Criteria:**
- Each new folklore row cites the source that shows the belief is common
- `validate-ledger.mjs` passes

**Shipped:** The L3 pass added 10 folklore rows, each citing a source that documents the belief, for example that accessibility helps only disabled users, that Web Workers make any page faster and that TypeScript removes most bugs. No source documented three more beliefs (ARIA always helps, a Lighthouse 100 means accessible, speed matters only for search ranking), so they have no row.

---

### QUIZ-1095 · Evidence for the thinnest Frontend categories
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1093

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the categories with the fewest keyable claims, as QUIZ-336 did.

**Acceptance Criteria:**
- Each thin category holds enough keyable claims for about 66 questions at five or fewer questions a claim

**Shipped:** The thinnest lines at L2 were Rendering & Runtime Performance and Frameworks & Tooling, with no claims, and CSS & Layout, with one. They now hold 18, 17 and 16 keyable claims. The same pass ran this ticket, QUIZ-1093 and QUIZ-1096, because the probe had to come before the lines were drawn.

---

### QUIZ-1096 · Take the remaining Frontend categories to the gate
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1095

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Research the other categories to the same gate, as QUIZ-337 did.

**Acceptance Criteria:**
- Every category passes the gate
- `validate-ledger.mjs` passes

**Shipped:** Every line passes the gate of 16 keyable claims: Accessibility 24, Load & Field Performance 22, Rendering & Runtime Performance 18, JavaScript & the DOM 20, CSS & Layout 16, Frameworks & Tooling 17. The ledger's Open gaps lists the claims by category for the L4 map and the rounds.

---

### QUIZ-1097 · Map the Frontend ledger to the bank at L4
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1094, QUIZ-1096

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Map every keyable claim to the bank and list the uncovered claims that the rounds will key, as QUIZ-338 did, with `keying-a-bank-to-its-ledger`.

**Acceptance Criteria:**
- The ledger is at L4
- The uncovered-claim list exists for the rounds

**Shipped:** All 40 questions key 40 distinct keyable claims, each in its own category, at the same index, so no reference moved. The 30 vocabulary questions of the three lower tiers were rewritten, and the 10 principal questions kept their keys with form fixes. One stale key reference was removed, and 8 distractors now encode folklore or contested rows. The entry diff reads 30 added, 1 changed, 1 removed, which the rewritten stems account for. A fresh key read found no wrong key and fixed five overstated questions. The ledger is at L4, and its Open gaps lists the 77 uncovered keyable claims by category for the rounds.

---

### QUIZ-1098 · Grow the Frontend bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1092, QUIZ-1097

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 112, as QUIZ-339 did. Round 1 fills the empty cells and takes every category past ten questions, so the picker can open.

**Acceptance Criteria:**
- The bank holds about 112 questions, and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in this diff
- The floor is ratcheted to the new minimum
- `answer-length-stats.mjs` is clean per tier file
- The citation entry diff reads 72 added, 0 changed, 0 removed
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 112. The grid reads 20, 19, 19, 19, 18, 17, with no empty cell, and the floor is ratcheted to 17. No claim carries more than two questions. All gates read 0 flagged after 26 form fixes. The guard that every category has all four tiers lands here. The entry diff reads 72 added, 0 changed, 0 removed. A fresh key read found no wrong key and fixed one near-copy and one overstated explanation. `returning-player.test.js` pinned the bank at 40 and now reads the fixed APIs & HTTP bank (`fda012b8`).

---

### QUIZ-1099 · Offer the Frontend topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1098

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

Turn on `topicsPickable` for the bank, as QUIZ-340 did.

**Acceptance Criteria:**
- The lobby offers the categories of the bank
- `server/tests/drafted-topics.test.js` covers the bank
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** `frontend-quiz.definition.ts` sets `topicsPickable: true`, and `frontend` left `UNDER_CONVERSION`, so `UNDER_CONVERSION` is empty again. `drafted-topics.test.js` covers every categorized bank through that set (18 passed). Each category held at least 17 questions after round 1, with no empty cell. The interface review found no actionable finding: the longest label, Rendering & Runtime Performance, is shorter than labels the shared picker already shows, such as Decomposition & Service Boundaries. The rendered picker was not checked.

---

### QUIZ-1100 · Grow the Frontend bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1098

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 184, as QUIZ-341 did.

**Acceptance Criteria:**
- The bank holds about 184 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 184. The grid reads 31, 31, 31, 31, 30, 30, and the floor is ratcheted to 30. The eight claims left uncovered after round 1 now key a question. -100 is skipped on purpose, because it repeats -55. No claim carries more than two questions. All gates read 0 flagged after 10 form fixes. The entry diff reads 72 added, 0 changed, 0 removed. A fresh key read found no wrong key, rewrote four near-copies onto other facets and fixed one stem that gave its answer away.

---

### QUIZ-1101 · Grow the Frontend bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1100

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 256, as QUIZ-342 did.

**Acceptance Criteria:**
- The bank holds about 256 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 256. The grid reads 43, 43, 43, 43, 42, 42, and the floor is ratcheted to 42. No claim carries more than three questions. All gates read 0 length flags after 15 form fixes. The entry diff reads 72 added, 0 changed, 0 removed. A fresh key read found no wrong key, rewrote six near-copies onto other facets and fixed two overstated questions.

---

### QUIZ-1102 · Grow the Frontend bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1101

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of about 328, as QUIZ-343 did.

**Acceptance Criteria:**
- The bank holds about 328 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** 72 questions appended, 18 a tier, to 328. The grid reads 55, 55, 55, 55, 54, 54, and the floor is ratcheted to 54. All gates read 0 flagged after 5 form fixes. The entry diff reads 72 added, 0 changed, 0 removed. The author's own key read swapped one wrong key. A fresh key read found no wrong key and fixed twelve near-copies and one overstated setup. Six of them had no unused fact left on their claim and moved to another claim in the same category.

---

### QUIZ-1103 · Grow the Frontend bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1102

**Discovered by:** planning E70 to E76 on 2026-12-20, when the user asked to take the 40-question banks to 400.

About 72 questions, 18 a tier, to a bank of 400, as QUIZ-344 did. Close the epic with `adversarial-pr-review` and write the closing note.

**Acceptance Criteria:**
- The bank holds 400 questions, and the tiers stay within a tenth
- The floor is ratcheted to the new minimum
- No claim carries more than five questions
- `answer-length-stats.mjs` is clean per tier file
- Every question is appended, none inserted (QUIZ-226)
- Domain and server tests pass, the domain builds, and `npm run lint:domain` reports 0 errors

**Shipped:** Round 5 appended 52 of 72 questions, because Rendering, JavaScript & the DOM, CSS & Layout and Frameworks & Tooling ran out of facts that no question asks. A bounded fill added 16 more from Accessibility and Load & Field Performance, to 396: 100, 100, 98 and 98 a tier. The grid reads 75, 75, 63, 62, 60, 61, with no empty cell, and the floor is ratcheted to 60. A fresh key read of round 5 found no wrong key and rewrote nineteen near-copies. The final read of all 396 keys, one agent a tier and then one cross-tier sweep, found no wrong key and fixed about fifty questions whose setup stated another key or that asked a fact already asked, in `9503c319`. Four slots stay empty, filed as QUIZ-1145.

---

### QUIZ-1145 · Fill the last four Frontend slots from gaps in practice
**Type:** Content | **Priority:** P3
**Depends on:** QUIZ-1333

**Discovered by:** QUIZ-1103 on 2026-12-21. Round 5 ran out of facts that no question asks in Rendering & Runtime Performance, JavaScript & the DOM, CSS & Layout and Frameworks & Tooling, and a bounded fill from Accessibility and Load & Field Performance stopped at 396. senior-frontend and principal-frontend hold 98 each, two short of 100. The four thin categories end at 63, 62, 60 and 61 against 75 for the other two. Many late rewrites fell back to asking what limits a study, which is the sign that the ledger is spent. A deepening pass aimed at the four thin lines can add the claims that fill the slots and even the split. Revisit when the Consensus quota resets.

**Changed 2026-12-25:** E105 wins over this story. It asked for fresh claims first, and one question for each. One finding can
now support questions in different situations, so a thin category needs an objective and not always a new claim.

**Acceptance Criteria:**
- The objectives that the four thin categories lack are listed, as QUIZ-1324 plans a bank
- Research runs only for an objective that no graded claim supports, and a new claim is graded in `docs/research/practice/frontend.md`
- Four questions on those objectives, each in a situation that the bank does not have, so senior-frontend and principal-frontend hold 100 each
- The key read of the new questions finds no wrong key and no near-copy in any tier

---

## Summary Table

| ID | Title | Epic | Priority | Complete? |
|----|-------|------|----------|-----------|
| QUIZ-1011 | Group the Customer Discovery bank into categories | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1012 | Hold the Customer Discovery tiers level and ratchet a per-category floor | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1013 | Take the Customer Discovery ledger to L3 | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1014 | Harvest the folklore the Customer Discovery distractors need | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1015 | Evidence for the thinnest Customer Discovery categories | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1016 | Take the remaining Customer Discovery categories to the gate | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1017 | Map the Customer Discovery ledger to the bank at L4 | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1018 | Grow the Customer Discovery bank, round 1 of five | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1019 | Offer the Customer Discovery topics in the picker | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1020 | Grow the Customer Discovery bank, round 2 of five | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1021 | Grow the Customer Discovery bank, round 3 of five | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1022 | Grow the Customer Discovery bank, round 4 of five | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1023 | Grow the Customer Discovery bank, round 5 of five | E70 Customer Discovery Bank Depth | P2 | Yes |
| QUIZ-1024 | Group the Solution Scoping bank into categories | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1025 | Hold the Solution Scoping tiers level and ratchet a per-category floor | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1026 | Take the Solution Scoping ledger to L3 | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1027 | Harvest the folklore the Solution Scoping distractors need | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1028 | Evidence for the thinnest Solution Scoping categories | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1029 | Take the remaining Solution Scoping categories to the gate | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1030 | Map the Solution Scoping ledger to the bank at L4 | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1031 | Grow the Solution Scoping bank, round 1 of five | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1032 | Offer the Solution Scoping topics in the picker | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1033 | Grow the Solution Scoping bank, round 2 of five | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1034 | Grow the Solution Scoping bank, round 3 of five | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1035 | Grow the Solution Scoping bank, round 4 of five | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1036 | Grow the Solution Scoping bank, round 5 of five | E71 Solution Scoping Bank Depth | P2 | Yes |
| QUIZ-1037 | Group the Systems Integration bank into categories | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1038 | Hold the Systems Integration tiers level and ratchet a per-category floor | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1039 | Take the Systems Integration ledger to L3 | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1040 | Harvest the folklore the Systems Integration distractors need | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1041 | Evidence for the thinnest Systems Integration categories | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1042 | Take the remaining Systems Integration categories to the gate | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1043 | Map the Systems Integration ledger to the bank at L4 | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1044 | Grow the Systems Integration bank, round 1 of five | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1045 | Offer the Systems Integration topics in the picker | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1046 | Grow the Systems Integration bank, round 2 of five | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1047 | Grow the Systems Integration bank, round 3 of five | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1048 | Grow the Systems Integration bank, round 4 of five | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1049 | Grow the Systems Integration bank, round 5 of five | E72 Systems Integration Bank Depth | P2 | Yes |
| QUIZ-1050 | Group the Pilots & Handover bank into categories | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1051 | Hold the Pilots & Handover tiers level and ratchet a per-category floor | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1052 | Take the Pilots & Handover ledger to L3 | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1053 | Harvest the folklore the Pilots & Handover distractors need | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1054 | Evidence for the thinnest Pilots & Handover categories | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1055 | Take the remaining Pilots & Handover categories to the gate | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1056 | Map the Pilots & Handover ledger to the bank at L4 | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1057 | Grow the Pilots & Handover bank, round 1 of five | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1058 | Offer the Pilots & Handover topics in the picker | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1059 | Grow the Pilots & Handover bank, round 2 of five | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1060 | Grow the Pilots & Handover bank, round 3 of five | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1061 | Grow the Pilots & Handover bank, round 4 of five | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1062 | Grow the Pilots & Handover bank, round 5 of five | E73 Pilots & Handover Bank Depth | P2 | Yes |
| QUIZ-1063 | Open an APIs & HTTP evidence ledger and take it to L2 | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1064 | Group the APIs & HTTP bank into categories | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1065 | Hold the APIs & HTTP tiers level and ratchet a per-category floor | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1066 | Take the APIs & HTTP ledger to L3 | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1067 | Harvest the folklore the APIs & HTTP distractors need | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1068 | Evidence for the thinnest APIs & HTTP categories | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1069 | Take the remaining APIs & HTTP categories to the gate | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1070 | Map the APIs & HTTP ledger to the bank at L4 | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1071 | Grow the APIs & HTTP bank, round 1 of five | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1072 | Offer the APIs & HTTP topics in the picker | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1073 | Grow the APIs & HTTP bank, round 2 of five | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1074 | Grow the APIs & HTTP bank, round 3 of five | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1075 | Grow the APIs & HTTP bank, round 4 of five | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1076 | Grow the APIs & HTTP bank, round 5 of five | E74 APIs & HTTP Bank Depth | P2 | Yes |
| QUIZ-1077 | Open a Concurrency evidence ledger and take it to L2 | E75 Concurrency Bank Depth | P2 | Yes |
| QUIZ-1078 | Group the Concurrency bank into categories | E75 Concurrency Bank Depth | P2 | Yes |
| QUIZ-1079 | Hold the Concurrency tiers level and ratchet a per-category floor | E75 Concurrency Bank Depth | P2 | Yes |
| QUIZ-1080 | Take the Concurrency ledger to L3 | E75 Concurrency Bank Depth | P2 | Yes |
| QUIZ-1081 | Harvest the folklore the Concurrency distractors need | E75 Concurrency Bank Depth | P2 | Yes |
| QUIZ-1082 | Evidence for the thinnest Concurrency categories | E75 Concurrency Bank Depth | P2 | Yes |
| QUIZ-1083 | Take the remaining Concurrency categories to the gate | E75 Concurrency Bank Depth | P2 | Yes |
| QUIZ-1084 | Map the Concurrency ledger to the bank at L4 | E75 Concurrency Bank Depth | P2 | Yes |
| QUIZ-1085 | Grow the Concurrency bank, round 1 of five | E75 Concurrency Bank Depth | P2 | Yes |
| QUIZ-1086 | Offer the Concurrency topics in the picker | E75 Concurrency Bank Depth | P2 | Yes |
| QUIZ-1087 | Grow the Concurrency bank, round 2 of five | E75 Concurrency Bank Depth | P2 | Yes|
| QUIZ-1088 | Grow the Concurrency bank, round 3 of five | E75 Concurrency Bank Depth | P2 | Yes|
| QUIZ-1089 | Grow the Concurrency bank, round 4 of five | E75 Concurrency Bank Depth | P2 | Yes|
| QUIZ-1090 | Grow the Concurrency bank, round 5 of five | E75 Concurrency Bank Depth | P2 | Yes|
| QUIZ-1144 | Fill four short Concurrency slots from gaps in practice | E75 Concurrency Bank Depth | P3 | No |
| QUIZ-1091 | Group the Frontend bank into categories | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1092 | Hold the Frontend tiers level and ratchet a per-category floor | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1093 | Take the Frontend ledger to L3 | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1094 | Harvest the folklore the Frontend distractors need | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1095 | Evidence for the thinnest Frontend categories | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1096 | Take the remaining Frontend categories to the gate | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1097 | Map the Frontend ledger to the bank at L4 | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1098 | Grow the Frontend bank, round 1 of five | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1099 | Offer the Frontend topics in the picker | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1100 | Grow the Frontend bank, round 2 of five | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1101 | Grow the Frontend bank, round 3 of five | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1102 | Grow the Frontend bank, round 4 of five | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1103 | Grow the Frontend bank, round 5 of five | E76 Frontend Bank Depth | P2 | Yes|
| QUIZ-1145 | Fill the last four Frontend slots from gaps in practice | E76 Frontend Bank Depth | P3 | No |
