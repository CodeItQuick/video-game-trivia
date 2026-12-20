# Lesson batches for the Forward Deployment Engineer banks

The lessons that the FDE bank depth epics need after their banks grow. `lesson-content.md` is an archive: each of its epics is complete.

## E77 — Customer Discovery Lessons

Filed on 2026-12-20, when the user asked for the follow-up lesson epic that the E70 closing note named. E70 took the Customer Discovery bank to 400 questions on an L4 ledger. Its new questions key 101 claims that no lesson teaches, so those questions link to no lesson.

**The measure.** `npx tsx scripts/check-lessons.ts` in `domain/` prints "customer_discovery: 101 claims have no lesson". `domain/src/lessons/customer-discovery.ts` holds 12 lessons from QUIZ-989, and `groups.ts` has no Customer Discovery entry, so the 12 lessons show in one flat list.

**Rules.** E55 is the template. Each batch follows `writing-a-lesson`, so each lesson is in the build order from its first commit. Each sentence keeps the sample and setting of its row: many rows come from students, police interviewers or one firm, not from engineers on a customer site. The user reads each batch before its ticket is marked done.

**How the batches run.** QUIZ-1104 writes the plan, and the user reads it. QUIZ-1105 opens the groups and lands on the working branch first. Each later batch runs in its own git worktree on its own ticket branch and merges into the working branch with a real merge commit. Each batch carries its rebuilt `server/src/domain/dist`, and the domain build runs again after each merge. A fresh agent reads each batch against its ledger rows. If the read finds a sentence that states more than its row, the batch fixes it and a second read runs. If the second read still finds one, the work stops and the user gets a report.

**Close.** QUIZ-1114 closes the epic, as QUIZ-791 closed E55.

**Value:** a Customer Discovery player can read a lesson before a sitting, the lesson list shows five groups in a reading order, and each question on a lesson claim links to its lesson.

---

### QUIZ-1104 · Plan the Customer Discovery lessons for the 101 new claims
**Type:** Spike | **Priority:** P2
**Discovered by:** closing E70 on 2026-12-20. `check-lessons.ts` reports 101 Customer Discovery claims with no lesson.

Write `docs/notes/2026-12-20-customer-discovery-lesson-plan.md`, on the shape of `docs/notes/2026-11-22-vibe-coding-lesson-plan.md`. It names about 30 new lessons, the claims of each, the folklore row that is the myth of each, and the games of each. It places the 12 existing lessons and the new ones in five groups, one for each line of `CUSTOMER_DISCOVERY_CATEGORIES`, in a reading order. It splits the new lessons into ten batches of about three, each batch inside one group where it can. It lists the risks, for example rows that name only students or one firm.

The 101 claims by line: Elicitation Techniques 18, Interviewing & Analyst Skill 19, Stakeholders & Users 19, Problem Framing 24, Validating Demand 21. 27 folklore rows are free to be a myth.

**Value alone:** the batches can start, and the user can change the grouping before any lesson text exists. The cost without it: each batch draws its own lines, and the reading order is decided by accident.

**Acceptance Criteria:**
- The plan lists each of the 101 claims in exactly one lesson, or names why a claim gets none
- Each new lesson has at least one folklore row as its myth, or the plan says why it has none
- Each of the 12 existing lessons has a group and a place in the reading order
- The ten batches are numbered, and each names its lessons
- The user read the plan

**Commit:** `. s Plan the Customer Discovery lessons for the E70 claims`

---

### QUIZ-1105 · Write batch 1 of ten of the new Customer Discovery lessons
**Type:** Content | **Priority:** P2
**Depends on:** QUIZ-1104
**Discovered by:** closing E70 on 2026-12-20. `check-lessons.ts` reports 101 Customer Discovery claims with no lesson.

Batch 1 of `docs/notes/2026-12-20-customer-discovery-lesson-plan.md`. The plan table names the lessons, the claims, the myth and the games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Append the lessons to `domain/src/lessons/customer-discovery.ts`, and never insert one between existing lessons.

**This batch opens the groups.** Customer Discovery has no entry in `domain/src/lessons/groups.ts` today. Add one built from `CUSTOMER_DISCOVERY_CATEGORIES`, give each of the 12 existing lessons its group and `order` from the plan, and update the group-title literals in `domain/tests/lessons.test.ts`. Commit the groups on their own, and land this batch on the working branch before any other batch branches from it.

**Value alone:** Customer Discovery gains about three lessons, and the lesson list shows groups. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states more than its row
- Each sentence keeps the sample and setting of its row, for example students, police interviewers or one firm
- Each lesson has `findings`, a group and an `order`, and no page before a guess game shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add batch 1 of the new Customer Discovery lessons`

---

### QUIZ-1106 · Write batch 2 of ten of the new Customer Discovery lessons
**Type:** Content | **Priority:** P3
**Depends on:** QUIZ-1105
**Discovered by:** closing E70 on 2026-12-20. `check-lessons.ts` reports 101 Customer Discovery claims with no lesson.

Batch 2 of `docs/notes/2026-12-20-customer-discovery-lesson-plan.md`. The plan table names the lessons, the claims, the myth and the games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Append the lessons to `domain/src/lessons/customer-discovery.ts`, and never insert one between existing lessons. Write the batch in its own worktree on `quiz-1106-customer-discovery`, and merge it into the working branch with a real merge commit.

**Value alone:** Customer Discovery gains about three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states more than its row
- Each sentence keeps the sample and setting of its row, for example students, police interviewers or one firm
- Each lesson has `findings`, a group and an `order`, and no page before a guess game shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add batch 2 of the new Customer Discovery lessons`

---

### QUIZ-1107 · Write batch 3 of ten of the new Customer Discovery lessons
**Type:** Content | **Priority:** P3
**Depends on:** QUIZ-1105
**Discovered by:** closing E70 on 2026-12-20. `check-lessons.ts` reports 101 Customer Discovery claims with no lesson.

Batch 3 of `docs/notes/2026-12-20-customer-discovery-lesson-plan.md`. The plan table names the lessons, the claims, the myth and the games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Append the lessons to `domain/src/lessons/customer-discovery.ts`, and never insert one between existing lessons. Write the batch in its own worktree on `quiz-1107-customer-discovery`, and merge it into the working branch with a real merge commit.

**Value alone:** Customer Discovery gains about three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states more than its row
- Each sentence keeps the sample and setting of its row, for example students, police interviewers or one firm
- Each lesson has `findings`, a group and an `order`, and no page before a guess game shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add batch 3 of the new Customer Discovery lessons`

---

### QUIZ-1108 · Write batch 4 of ten of the new Customer Discovery lessons
**Type:** Content | **Priority:** P3
**Depends on:** QUIZ-1105
**Discovered by:** closing E70 on 2026-12-20. `check-lessons.ts` reports 101 Customer Discovery claims with no lesson.

Batch 4 of `docs/notes/2026-12-20-customer-discovery-lesson-plan.md`. The plan table names the lessons, the claims, the myth and the games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Append the lessons to `domain/src/lessons/customer-discovery.ts`, and never insert one between existing lessons. Write the batch in its own worktree on `quiz-1108-customer-discovery`, and merge it into the working branch with a real merge commit.

**Value alone:** Customer Discovery gains about three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states more than its row
- Each sentence keeps the sample and setting of its row, for example students, police interviewers or one firm
- Each lesson has `findings`, a group and an `order`, and no page before a guess game shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add batch 4 of the new Customer Discovery lessons`

---

### QUIZ-1109 · Write batch 5 of ten of the new Customer Discovery lessons
**Type:** Content | **Priority:** P3
**Depends on:** QUIZ-1105
**Discovered by:** closing E70 on 2026-12-20. `check-lessons.ts` reports 101 Customer Discovery claims with no lesson.

Batch 5 of `docs/notes/2026-12-20-customer-discovery-lesson-plan.md`. The plan table names the lessons, the claims, the myth and the games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Append the lessons to `domain/src/lessons/customer-discovery.ts`, and never insert one between existing lessons. Write the batch in its own worktree on `quiz-1109-customer-discovery`, and merge it into the working branch with a real merge commit.

**Value alone:** Customer Discovery gains about three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states more than its row
- Each sentence keeps the sample and setting of its row, for example students, police interviewers or one firm
- Each lesson has `findings`, a group and an `order`, and no page before a guess game shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add batch 5 of the new Customer Discovery lessons`

---

### QUIZ-1110 · Write batch 6 of ten of the new Customer Discovery lessons
**Type:** Content | **Priority:** P3
**Depends on:** QUIZ-1105
**Discovered by:** closing E70 on 2026-12-20. `check-lessons.ts` reports 101 Customer Discovery claims with no lesson.

Batch 6 of `docs/notes/2026-12-20-customer-discovery-lesson-plan.md`. The plan table names the lessons, the claims, the myth and the games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Append the lessons to `domain/src/lessons/customer-discovery.ts`, and never insert one between existing lessons. Write the batch in its own worktree on `quiz-1110-customer-discovery`, and merge it into the working branch with a real merge commit.

**Value alone:** Customer Discovery gains about three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states more than its row
- Each sentence keeps the sample and setting of its row, for example students, police interviewers or one firm
- Each lesson has `findings`, a group and an `order`, and no page before a guess game shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add batch 6 of the new Customer Discovery lessons`

---

### QUIZ-1111 · Write batch 7 of ten of the new Customer Discovery lessons
**Type:** Content | **Priority:** P3
**Depends on:** QUIZ-1105
**Discovered by:** closing E70 on 2026-12-20. `check-lessons.ts` reports 101 Customer Discovery claims with no lesson.

Batch 7 of `docs/notes/2026-12-20-customer-discovery-lesson-plan.md`. The plan table names the lessons, the claims, the myth and the games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Append the lessons to `domain/src/lessons/customer-discovery.ts`, and never insert one between existing lessons. Write the batch in its own worktree on `quiz-1111-customer-discovery`, and merge it into the working branch with a real merge commit.

**Value alone:** Customer Discovery gains about three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states more than its row
- Each sentence keeps the sample and setting of its row, for example students, police interviewers or one firm
- Each lesson has `findings`, a group and an `order`, and no page before a guess game shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add batch 7 of the new Customer Discovery lessons`

---

### QUIZ-1112 · Write batch 8 of ten of the new Customer Discovery lessons
**Type:** Content | **Priority:** P3
**Depends on:** QUIZ-1105
**Discovered by:** closing E70 on 2026-12-20. `check-lessons.ts` reports 101 Customer Discovery claims with no lesson.

Batch 8 of `docs/notes/2026-12-20-customer-discovery-lesson-plan.md`. The plan table names the lessons, the claims, the myth and the games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Append the lessons to `domain/src/lessons/customer-discovery.ts`, and never insert one between existing lessons. Write the batch in its own worktree on `quiz-1112-customer-discovery`, and merge it into the working branch with a real merge commit.

**Value alone:** Customer Discovery gains about three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states more than its row
- Each sentence keeps the sample and setting of its row, for example students, police interviewers or one firm
- Each lesson has `findings`, a group and an `order`, and no page before a guess game shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add batch 8 of the new Customer Discovery lessons`

---

### QUIZ-1113 · Write batch 9 of ten of the new Customer Discovery lessons
**Type:** Content | **Priority:** P3
**Depends on:** QUIZ-1105
**Discovered by:** closing E70 on 2026-12-20. `check-lessons.ts` reports 101 Customer Discovery claims with no lesson.

Batch 9 of `docs/notes/2026-12-20-customer-discovery-lesson-plan.md`. The plan table names the lessons, the claims, the myth and the games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Append the lessons to `domain/src/lessons/customer-discovery.ts`, and never insert one between existing lessons. Write the batch in its own worktree on `quiz-1113-customer-discovery`, and merge it into the working branch with a real merge commit.

**Value alone:** Customer Discovery gains about three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states more than its row
- Each sentence keeps the sample and setting of its row, for example students, police interviewers or one firm
- Each lesson has `findings`, a group and an `order`, and no page before a guess game shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch

**Commit:** `! C Add batch 9 of the new Customer Discovery lessons`

---

### QUIZ-1114 · Write batch 10 of ten of the new Customer Discovery lessons
**Type:** Content | **Priority:** P3
**Depends on:** QUIZ-1105
**Discovered by:** closing E70 on 2026-12-20. `check-lessons.ts` reports 101 Customer Discovery claims with no lesson.

Batch 10 of `docs/notes/2026-12-20-customer-discovery-lesson-plan.md`. The plan table names the lessons, the claims, the myth and the games of each lesson. Follow `writing-a-lesson` from step 1 to step 9. Append the lessons to `domain/src/lessons/customer-discovery.ts`, and never insert one between existing lessons. Write the batch in its own worktree on `quiz-1114-customer-discovery`, and merge it into the working branch with a real merge commit.

**Value alone:** Customer Discovery gains about three lessons. The cost without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states more than its row
- Each sentence keeps the sample and setting of its row, for example students, police interviewers or one firm
- Each lesson has `findings`, a group and an `order`, and no page before a guess game shows the figure that it asks for
- A claim moves to another lesson of the plan only with a log line, and the plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- A question on a lesson claim links to that lesson
- Each lesson draws at desktop width and at 375 px, with no sideways scroll
- A fresh agent reads the batch against its ledger rows
- The claims script runs after the merge, and lists none of the batch claims
- `writing-a-lesson` carries each gap that this run found
- The user read the batch
- The epic close runs after this batch merges: the claims script prints 0 for `customer_discovery`, each lesson has a group and an `order`, and a fresh agent read of the whole area finds no overclaim
- `adversarial-pr-review` runs on the E77 diff from its merge base, and each surviving finding is fixed, filed or accepted by the user
- QUIZ-1104 to QUIZ-1114 and E77 are marked done, with `Shipped:` notes, in the same change as `NOW.md`
- The user gets one report: the claims script result, the lesson and ticket counts, and the read results

**Commit:** `! C Add batch 10 of the new Customer Discovery lessons`

---

## Summary Table

| ID | Title | Epic | Priority | Complete? |
|----|-------|------|----------|-----------|
| QUIZ-1104 | Plan the Customer Discovery lessons for the 101 new claims | E77 Customer Discovery Lessons | P2 | No        |
| QUIZ-1105 | Write batch 1 of ten of the new Customer Discovery lessons | E77 Customer Discovery Lessons | P2 | No        |
| QUIZ-1106 | Write batch 2 of ten of the new Customer Discovery lessons | E77 Customer Discovery Lessons | P3 | No        |
| QUIZ-1107 | Write batch 3 of ten of the new Customer Discovery lessons | E77 Customer Discovery Lessons | P3 | No        |
| QUIZ-1108 | Write batch 4 of ten of the new Customer Discovery lessons | E77 Customer Discovery Lessons | P3 | No        |
| QUIZ-1109 | Write batch 5 of ten of the new Customer Discovery lessons | E77 Customer Discovery Lessons | P3 | No        |
| QUIZ-1110 | Write batch 6 of ten of the new Customer Discovery lessons | E77 Customer Discovery Lessons | P3 | No        |
| QUIZ-1111 | Write batch 7 of ten of the new Customer Discovery lessons | E77 Customer Discovery Lessons | P3 | No        |
| QUIZ-1112 | Write batch 8 of ten of the new Customer Discovery lessons | E77 Customer Discovery Lessons | P3 | No        |
| QUIZ-1113 | Write batch 9 of ten of the new Customer Discovery lessons | E77 Customer Discovery Lessons | P3 | No        |
| QUIZ-1114 | Write batch 10 of ten of the new Customer Discovery lessons | E77 Customer Discovery Lessons | P3 | No        |
