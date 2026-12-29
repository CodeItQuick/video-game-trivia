# Backlog — Question Quality

The skills, scripts and reviews that decide whether a question is clear, fair and
true to its evidence. See `README.md` for the index of all theme files.

Filed on 2026-12-21 from a specification that the user pasted. A reviewer took a
ten-question assessment and found defects that the tooling did not catch. The
specification held about 60 features under E89 to E103. The tickets below cover
all of them, split by value.

**The goal.** Players report 20% less confusion, and no question loses factual
accuracy, difficulty or its evidence.

**Order.** These epics follow E88. Work them in this order: E89, E101, E90, E91,
E92, E93, E94, E95, E96, E99, E98, E97, E102, E100, E103. The sections below are
in that order. The user decided this on 2026-12-21.

**Rules for all 15 epics:**

- A check is a command that exits 1. CI runs only the ones in the domain build (QUIZ-044).
- A deterministic check calls no LLM, and gives the same result for the same
  input. Each script has a `*.test.mjs` beside it, as `validate-ledger.test.mjs`
  has.
- A semantic review runs in a fresh Claude Code agent. That agent never sees the
  context of the author, the key or an earlier review.
- A skill edit loads `anthropic-skills:skill-creator`. Its effect is measured in
  fresh agents, with and without the edit.
- A question is appended, or overwritten at its index. It is never inserted
  (QUIZ-226).
- A skill works on one bank file for each run.
- The quality precedence of QUIZ-1197 decides a conflict between two rules.
- By the time this work starts, the banks are in `content/` (QUIZ-1166) and the
  content is in Postgres (E82). A ticket that names a bank path means that folder.

**Changes to the specification:**

- "Fails CI" becomes "the command exits 1, and the domain build runs it". The
  pull request story E102.2 becomes a build gate on changed questions.
- The reviewer is a fresh agent, not a script on an API. The token, cost and
  concurrency limits of E102.3 are dropped. The review cache stays.
- A stable identifier is not assumed. QUIZ-1206 decides it, because the key of a
  question is a hash of its text today.
- E92.3, one defensible answer, is a criterion of QUIZ-1223. E93.4, duplicate
  answers, is a rule in QUIZ-1215 and QUIZ-1216.
- E96.5 gets no ticket of its own. QUIZ-1206, QUIZ-226, QUIZ-247 and QUIZ-1169
  cover it.
- E100.2 adds fields to `answer_event` from QUIZ-1170. E100.5 is a command that
  prints a report, because the app has one maintainer and no admin role.
- E103 files a baseline, a ranking and one pilot bank. The pilot files the
  tickets for the other banks, with its measured cost.
- The ten reviewed questions are not in the repository. QUIZ-1198 finds them by
  topic, and the user confirms each one.
- The specification said 12 epics at its start and 15 at its end. It held 15.

---

## E89 — Question Authoring Skill Maintenance

An agent that writes questions gets instructions that are valid, current and in
agreement with each other.

Five skills write or check questions today: `sharpening-quiz-questions`,
`evidence-based-practice-questions`, `keying-a-bank-to-its-ledger`,
`converting-a-bank-to-categories` and `research-backed-questions`. Nothing checks
their files, and one of them shows an answer format that the app does not have.

**The measure.** One command checks each question skill, and no worked example in
a skill fails the gate that the same skill names.

**Reviewed:** 2026-12-22, by `adversarial-pr-review` on `c23385a7..6b977412`. The report is
`docs/notes/2026-12-22-e89-e90-adversarial-review.md`. Of 44 claims, 37 survived. Fixed:
three examples of `sharpening-quiz-questions` that contradicted a rule (`1c3265f9`,
`4c467d92`, `87f7b551`). Filed: QUIZ-1255, QUIZ-1256, QUIZ-1257 and QUIZ-1261. The
author made the fixes, and no fresh agent reviewed them.

### QUIZ-1194 · Check the question skill files with one command
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22.
`.claude/skills/sharpening-quiz-questions/scripts/validate-question-skills.mjs` reads
`sharpening-quiz-questions`, `evidence-based-practice-questions`,
`keying-a-bank-to-its-ledger`, `converting-a-bank-to-categories` and
`research-backed-questions`. Its test holds one valid skill and one skill for each
failure. The first run found two descriptions with an unquoted colon and one path that
no longer exists, and all three are fixed. A skill name is found by its shape, a gerund
first or `-questions` last, so a skill with another name shape is not checked.
**Discovered by:** the user's specification on 2026-12-21, section E89.1.

A skill that names a script that does not exist fails only when an agent runs it.
A description with a bad YAML character fails to load, and nothing reports it.

**Value alone:** a broken question skill is found by a command, not by a failed
run.

**Acceptance Criteria:**
- A script reads each question skill, and the ticket lists the skills that it
  reads
- Each `SKILL.md` has YAML frontmatter that parses, with a name and a description
- A description with a special YAML character is quoted or is a multiline string
- Each script, document and skill that a `SKILL.md` names exists
- An error names the file and the problem, and the command exits 1
- The script has a test with one valid skill and one skill for each failure

---

### QUIZ-1195 · Remove the six-answer examples and the rules that disagree
**Type:** Bug | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22. Each worked example of `sharpening-quiz-questions` has four
answers, and `validate-question-skills.mjs` fails a fenced example with the slot `d` or
`f`. The three shots pass `short-form-stats.mjs` and `question-friction.mjs`, and the
prose example passes `option-parallelism.mjs`, `answer-length-stats.mjs` and
`stem-stats.mjs`. Disagreements removed: six answers in the worked example and the three
shots. 'Six cause names' and 'six magnitudes' against four answers. The schema `a`-`f`
in `evidence-based-practice-questions`. 'A stem under eight words' against the script,
which flags eight or fewer. '3+ subordinate clauses' against `stem-stats.mjs`, which
flags two. 'Tier files hold exactly 10 questions' in two skills against the appended
rounds of `converting-a-bank-to-categories`. 'Use a colon' in
`evidence-based-practice-questions` against Hard Constraint 1. The ledger role `d` is
kept, because 16 references use it, and the skill now says not to write it. Each Hard
Constraint, parallelism rule, stem rule and short-form rule has one valid and one
invalid example. The 42-word total of the Friction Budget has no script check, and
QUIZ-1203 replaces that table.
**Discovered by:** a read of `sharpening-quiz-questions/SKILL.md` on 2026-12-21,
for section E89.2 of the user's specification.

`RawQuestion` in `tiered-questioner.ts` has four answers: `a`, `b`, `c` and `e`.
The worked example and the three shots of the skill show six, with `d` and `f`.
The text also says "six cause names" and "six magnitudes on one scale". An agent
that follows the shots writes two answers that the app never shows.

**Value alone:** each example that an agent copies has the format that the app
uses.

**Acceptance Criteria:**
- Each worked example in a question skill has exactly four answers, in the slots
  `a`, `b`, `c` and `e`
- No question skill names the slot `d` or `f` as a displayed answer
- Each worked example passes the gates that its own skill names for its format
- The question formats, the evidence rules and the thresholds agree across the
  skills, and the ticket lists each disagreement that it removed
- A threshold in a skill equals the threshold in its script
- Each main authoring rule has one valid example and one invalid example

---

### QUIZ-1196 · Show the question workflow on one page, with the inputs and outputs of each skill
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `docs/question-quality/workflow.md` shows the six steps from a
research claim to a reviewed question, with the owner, the input, the output, the check
and the next step of each. Each of the five question skills has a section 'Place in the
question workflow' with the same four facts. The page names `reviewing-question-clarity`
as step 6, and says that QUIZ-1222 makes it. The two seam tables said that
`sharpening-quiz-questions` never opens the ledger, and its conversion steps read it.
The tables now say that it reads a claim and never grades one.
**Discovered by:** the user's specification on 2026-12-21, section E89.3.

The seams between the skills are in tables inside each skill. No page shows the
whole route from a research claim to a reviewed question.

**Value alone:** an agent that finishes one skill knows which skill or check is
next.

**Acceptance Criteria:**
- One document shows the route from research to a reviewed question, in order
- `research-backed-questions` says that it owns the work-style items
- `evidence-based-practice-questions` says that it owns the technical research
  claims
- `keying-a-bank-to-its-ledger` says that it owns the link from a question to its
  evidence
- `sharpening-quiz-questions` says that it owns the words of a question and its
  answers
- Each skill names its inputs, its outputs and the next skill or check
- The page names `reviewing-question-clarity` as the review step, and says that
  QUIZ-1222 makes it

---

### QUIZ-1197 · Give every question skill one quality precedence
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `docs/question-quality/precedence.md` holds the table, one
example for each of the eight neighbor pairs, the three edits that are never allowed,
and the four items of a conflict report. Each of the five question skills links to it
and gives the order in one sentence. `sharpening-quiz-questions` also lists the three
edits.
**Discovered by:** the user's specification on 2026-12-21, section E89.4. The
length gate of `sharpening-quiz-questions` already pushes a gloss out of an
answer, and its text warns against that.

Two rules of one skill can ask for opposite edits. An agent then follows the rule
that a script measures, which is the word count.

| Priority | Requirement |
|---|---|
| 1 | Factual correctness |
| 2 | Exactly one defensible answer |
| 3 | Sufficient information |
| 4 | Comprehension |
| 5 | Practical relevance |
| 6 | Distractor quality |
| 7 | Resistance to guesses |
| 8 | Brevity |
| 9 | Consistent style |

**Value alone:** an agent that meets two rules in conflict knows which one wins.

**Acceptance Criteria:**
- One document holds the table above, and each question skill links to it
- A lower requirement never overrides a higher one, and the document gives one
  example for each neighbor pair where they conflict
- An agent reports a conflict that it cannot resolve, and does not pick silently
- No skill lets an agent remove necessary context to reach a word count
- No skill lets an agent change a fact to make a sentence easier to read
- No skill lets an agent write a wrong distractor to reach an answer length

---

### QUIZ-1255 · The skill check passes frontmatter that a YAML parser rejects
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit `5c0838b0`. The script rejects the four invalid inputs and
an empty description, and passes the four valid ones, with a test for each. It keeps its own
patterns and uses no YAML parser, because no `package.json` of the repository declares one.
I compared it one time with `yaml` 2.9.1 on 30 inputs: 29 agree. An unquoted ` #` in a
description stays a problem on purpose, because YAML cuts the text there.
**Discovered by:** the adversarial review of E89 and E90 on 2026-12-22. A fresh agent
reproduced each case below.

`validate-question-skills.mjs` reads frontmatter with its own patterns. It passes
four inputs that the `yaml` package rejects: a double quote inside a double-quoted
value, a single quote inside a single-quoted value, two `name` keys, and a quote
that the next line does not close. It counts `description: ""` as a description.
It reports a problem for valid YAML: a quoted value on two lines, a comment after a
value, a nested `metadata` key and a flow list. The five skills pass both the script
and the parser today, so the defect is latent.

**Value alone:** a skill that fails to load also fails the check.

**Acceptance Criteria:**
- The script fails each of the four invalid inputs, and a test holds each one
- The script passes each of the four valid inputs, and a test holds each one
- An empty description is a problem
- The ticket says if the script uses a YAML parser, and where that parser comes from

---

### QUIZ-1256 · The skill check misses a missing file under four path forms
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit `5c0838b0`. A missing file under each of the four path forms
is a problem. An anchor, a `!` and a backticked tag are not. `--root` with no value prints
one line and exits 1. Each case has a test. The six skills give 0 problems.
**Discovered by:** the adversarial review of E89 and E90 on 2026-12-22. A fresh agent
reproduced each case below.

`missingReferences` reports no problem for a missing file when the path starts
with `examples/`, `evals/`, a skill name or `./`. Real references of two of these
forms exist: `examples/formats.ts`, and
`sharpening-quiz-questions/scripts/answer-length-stats.mjs` in
`converting-a-bank-to-categories`. The script also reports a false problem for a
path with a `#anchor`, for a path before a `!`, and for a backticked tag such as
`testing-strategy`, which it reads as a skill. `--root` with no value prints a
`TypeError` stack. The check for the slots `d` and `f` does not read a `~~~` fence,
a double-quoted value or two keys on one line. No skill uses those today.

**Value alone:** a skill that names a file that is gone fails the check, and a
valid skill does not.

**Acceptance Criteria:**
- A missing file under each of the four path forms is a problem, and a test holds
  each form
- A path with an anchor, a path before punctuation and a backticked tag are not
  problems, and a test holds each one
- `--root` with no value prints one line that says what is missing, and exits 1

---

### QUIZ-1257 · Six mutants of the skill check pass its tests
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit `5c0838b0`. Each of the six mutants fails a test, and one
test shows that a problem inside a skill file makes the command exit 1. The script has 63
tests.
**Discovered by:** the adversarial review of E89 and E90 on 2026-12-22. A fresh agent
reproduced each case below.

Six changes to `validate-question-skills.mjs` leave all 18 tests green: the slot
`f` removed from the pattern, the ` #` check removed, the `PLAIN_START` check
removed, the problem "belongs to no key" removed, `inFence &&` removed, and
`domain/scripts` removed from the script folders. The exit code test covers only a
missing `SKILL.md`, and no test shows that a problem inside a skill exits 1. The
Shipped note of QUIZ-1194 says that the test has one skill for each failure. That
is true for the failures that the acceptance criteria name, and false for these.

**Value alone:** a change that weakens the check fails a test.

**Acceptance Criteria:**
- Each of the six mutants fails one test or more
- A test shows that a problem inside a skill file makes the command exit 1

---

### QUIZ-1261 · The workflow page routes work that its own rules do not fit
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit `98e4aedd`. The page says which steps a work-style item
skips, gives `replace` and `escalate` a next step, and names the exception to "one bank
file". Each stale sentence is correct or gone.
**Discovered by:** the adversarial review of E89 and E90 on 2026-12-22. A fresh agent
reproduced each case below.

`docs/question-quality/workflow.md` sends a work-style item to step 4 and step 5
and says that each step keeps four answers. A work-style item has no answers, and
four of the five gates print `0/0` for it. Step 6 names four verdicts, and the page
routes only keep and reword. The page says "one bank file for each run", and
`converting-a-bank-to-categories` retags four tier files in one run. The diagram
shows only step 1 to 2 to 3, and the table lets step 1 go to step 3 or 4.
`precedence.md` says that the word counts measure brevity, which is false for the
band spread and the answer length. `keying-a-bank-to-its-ledger` still names "the
three-word cap". `evidence-based-practice-questions` names its output and next step
with no rung condition. `sharpening-quiz-questions/SKILL.md` says that the budget
"is read off" two bank files, and that the scripts "hold no number of their own".

**Value alone:** an agent that follows the page does not meet a step that cannot
apply to its work.

**Acceptance Criteria:**
- The page says which steps a work-style item skips
- The replace and escalate verdicts have a next step, or the page says that
  QUIZ-1233 owns them
- The "one bank file" rule names its exception
- Each stale sentence above is correct or is gone

---

### QUIZ-1263 · Two graders gave one question two verdicts on the same assertion
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit `325f3268` for the rule and the assertion. `What does this
result support?` obeys rule 3: it asks for a conclusion from evidence, and rule 3 and the
assertion both name that task now. Three fresh graders read the output of iteration 3 and
gave one verdict: fail. Their reason is a different question, `What does the model know
about the changes in version 4?`, which names no task.
**Discovered by:** the skill evaluation for QUIZ-1208 on 2026-12-22. The case
`states-necessary-facts` of `sharpening-quiz-questions` got 6 of 6 in iteration 2 and
5 of 6 in iteration 3.

The runs of iterations 1, 2 and 3 each wrote the question `What does this result
support?` for claim 1. The grader of iteration 2 passed the assertion that a reader
"can tell with the answers hidden if it wants a decision, a prediction, a cause or a
quantity". The grader of iteration 3 failed it, because the question wants a
conclusion from evidence, and the assertion does not name that type. The skill has
six assessment types, and the assertion and rule 3 of `references/structure-rules.md`
name four tasks. So the grade of this assertion depends on the grader, and a real
regression of that rule is not visible.

**Value alone:** a failed assertion of this case means that the skill got worse.

**Acceptance Criteria:**
- The ticket says if `What does this result support?` obeys rule 3 of
  `references/structure-rules.md`, with the reason
- The assertion and the rule name the same tasks, and those tasks cover the
  assessment type `evidence-interpretation`
- Three fresh graders give the same verdict on the output of iteration 3

---

## E101 — Question Quality Regression Suite

A fixed set of good and bad questions shows whether a change to the tooling finds
more defects or only prints more warnings.

This epic runs second, because each later epic needs a set to measure against.

**The measure.** A change to a rule or to the review prompt gives a precision and
a recall number against the same set as the change before it.

### QUIZ-1198 · Record the ten reviewed questions as fixtures, each with its defect and a corrected version
**Type:** Spike | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22, three files in `docs/question-quality/fixtures/`.
`reviewed-questions.ts` holds the ten originals with their defects, and the user confirmed
each match and intent. `corrected-questions.ts` holds the ten corrected versions, and the
user approved each one. `rule-exceptions.ts` holds five questions that a check flags
without a good reason, and the user accepted them. Two of the five are good as a whole.
The other three have defects that a blind review found, and the file names them.
**Discovered by:** the user's specification on 2026-12-21, section E101.2. The
review that found the ten questions is not in the repository.

| Fixture | Defect that the tooling must find |
|---|---|
| AI productivity | A statistical term with no explanation |
| API documentation | Distractors that have no relation to the question |
| Recently released API | No training cutoff, and too little to diagnose from |
| Model stability | An abstract term with no definition, and a key that alone is qualified |
| External guardrails | No statement of what was logged |
| LiveBench | A benchmark that is not identified, and numeric answers that overlap |
| Ambiguous tickets | Answers too short to carry their meaning |
| Regenerated tests | A scenario with tests that pass, on evidence about tests that fail |
| Privacy policies | Absolute words in the wrong answers only, and a different population |
| Replit debugging | A scenario that adds nothing, and a claim wider than its evidence |

A search on 2026-12-21 found "LiveBench" in the LLM evaluation bank and "Replit"
in the Vibe Coding bank. The other eight need a search by topic.

**How the fixtures were found.** QUIZ-1222 needed the fixtures, so
`docs/question-quality/fixtures/reviewed-questions.ts` holds one question for each
row, copied from its bank by position, with its defects. Each defect says if a reader
with no key can see it. Three defects are not visible to such a reader: the defect of
Regenerated tests, the "different population" of Privacy policies and the "claim
wider than its evidence" of Replit debugging. Each fixture has
`confirmedByUser` and a `matchConfidence`. The search by topic gave more than
one candidate for four rows. The alternates are `ai-workflow-questions/mid.ts#83` for
AI productivity, `context-retrieval-questions/junior.ts#64` for API documentation,
`prompting-questions/staff.ts#68` for Model stability, and
`agent-specs-questions/junior.ts#52` and `#1` for Ambiguous tickets. The user approved all
ten corrected versions on 2026-12-22 (QUIZ-1264, QUIZ-1276). Privacy policies was the last
one, and the user approved it with its known weak point: its key is the only skeptical
answer. The user confirmed the ten matches and their intents on the same day. A blind
review of ten bank questions that a check flags gave `keep` to one, so a flagged question
that is good as a whole is rare.

**Value alone:** ten known defects have a file that a check can be run against.

**Acceptance Criteria:**
- The ticket records the bank file and the text of each of the ten questions, and
  the user confirms each one
- Each fixture holds the original stem, setup, answers and explanation, as a copy
  that a bank edit does not change
- Each fixture names its expected defect categories, and explains the defect
- Each fixture has a corrected version that the user approved
- The set also holds legitimate exceptions to a rule, so that a rule can be shown
  to pass them
- The fixtures are in version control

---

### QUIZ-1199 · Keep a set of 100 questions, with a part that no rule is tuned on
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-23. `docs/question-quality/regression-set.md` describes the 106 questions and
says that no rule is tuned on the held-out part. `tuning-questions.ts` and
`held-out-questions.ts` hold 48 each, beside the ten fixtures. Two fresh agents judged each of the
96, and agreed on "good" or "not good" for 87. The user accepted all verdicts on the same day.
`domain/tests/regression-set.test.mjs` checks the coverage.
**Depends on:** QUIZ-1198
**Discovered by:** the user's specification on 2026-12-21, section E101.1.

A rule that is tuned on every example passes every example. A part of the set
that nobody tunes on shows whether the rule works on a question it never met.

**Value alone:** a person can read 100 questions with a known verdict for each.

**Acceptance Criteria:**
- The set holds 100 or more questions, as copies of the original words
- It covers all 12 branches of the AI-Assisted Developer track, each tier, and the
  short form and the scenario form
- It holds questions that are known to be good, known to confuse, known to leak
  the answer, and known to disagree with their evidence
- It holds the ten fixtures of QUIZ-1198
- Each question has a verdict and its defect categories, and the user accepted the
  list
- A held-out part is marked, and a document says that no rule is tuned on it
- The set is in version control

---

### QUIZ-1200 · Measure the deterministic checks against the set
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-23. `node domain/scripts/measure-rules.mjs` gives the true positives, the false
positives, the false negatives, the precision and the recall for each defect category, and the precision
of each rule, on the 106 questions of QUIZ-1199. The held-out part is apart. The domain tests compare
the result with `docs/question-quality/rule-baseline.json`, which also records the configuration. All
ten corrected fixtures pass the rules for their defect after QUIZ-1289. QQ024 has no measure, because
it needs a whole bank. QUIZ-1290 holds two nomination rules with no right flag.
**Depends on:** QUIZ-1198, QUIZ-1215
**Discovered by:** the user's specification on 2026-12-21, section E101.3.

**Found on 2026-12-22, for QUIZ-1198.** The scripts of `sharpening-quiz-questions` read
0 questions from `reviewed-questions.ts` and exit with no error. They read single quotes
and plain keys, and that file has double quotes. Change the form of the file first.
`rule-exceptions.ts` holds five known false flags of these scripts.

**Value alone:** a new rule comes with the number of true defects that it finds
and the number of good questions that it flags.

**Acceptance Criteria:**
- One command runs the rules on the set, and prints the true positives, the false
  positives and the false negatives
- It prints precision and recall for each defect category
- It records the rule configuration, and compares the result with a stored
  baseline
- It names each fixture that a rule found before and does not find now
- A corrected version of a fixture passes the rules for its defect
- A known good question that gets a new flag is reported as a regression
- It gives the precision of each nomination rule of QUIZ-1220 against the set of QUIZ-1199.
  This criterion came from QUIZ-1220 on 2026-12-22

---

### QUIZ-1201 · Measure the semantic review against the set
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-29. The user deleted the 106 judged questions and the scripts that measured a review. Reopen this ticket if the set returns.
**Depends on:** QUIZ-1199, QUIZ-1222, QUIZ-1325, QUIZ-1328
**Discovered by:** the user's specification on 2026-12-21, section E101.3.

A reviewer agent does not give the same answer twice. One run says little about a
change to its prompt.

**Changed 2026-12-25:** E105 wins over this story. The run on the whole set waits for the reviewer brief of QUIZ-1325, because a
result for the old brief measures rules that E105 replaces. The ten questions of `reviewer-brief-7` stay as a baseline.

**Value alone:** a change to the review prompt is kept or dropped on a measured
result.

**Acceptance Criteria:**
- The review runs on the set in fresh agents, and a second agent grades each
  result against the expected findings
- The run repeats, and the report gives the spread across the runs
- The report gives precision and recall for each defect category, apart from the
  deterministic results
- The report records the prompt version and the version of the rubric
- An expected finding that contradicts E105 changes before the run, with its reason. An answer that follows from the
  stated facts is not a defect, and a key that needs a hidden study result is one
- False passes and false rejections are counted apart
- A known good question that gets a reword or replace verdict is reported
- The report separates more defects found from more warnings printed

**Progress on 2026-12-23:** `measure-reviews.mjs` and `references/grader-brief.md` exist, and each criterion
except the first is met. The review ran on 10 of the 106 questions, two times, with one grader for each
run. The result was in `docs/question-quality/regression-set.md`, deleted on 2026-12-29.
**Open:** the run on the whole set. Two runs of 106 questions are 212 agents, and one agent used about
93,000 tokens.

---

### QUIZ-1202 · Measure reported confusion before and after
**Type:** Spike | **Priority:** P2
**Depends on:** QUIZ-1243, QUIZ-1250, QUIZ-1333
**Discovered by:** the user's specification on 2026-12-21, section E101.4.

The goal of all 15 epics is a number from players. A reviewer score is not that
number.

**Changed 2026-12-25:** E105 wins over this story. The revised questions are those of the pilot in QUIZ-1333, and leakage means
a key that the form of the answers shows. A clue in the setup is not leakage.

**Value alone:** the 20% goal has an answer of yes, no or not enough data.

**Acceptance Criteria:**
- A baseline of confusion reports for each 100 exposures is recorded before the
  revised questions ship
- An original and its revision test the same objective where they are compared
- A player does not know which version they see, and the versions are assigned at
  random
- The reports of confusion, of a second read, of two correct answers and of
  missing context are counted apart from the chosen answer
- The result gives the sample size and the uncertainty
- A relative drop of 20% in reported confusion passes, for example from 25% to 20%
- A result with too few answers is reported as inconclusive
- No factual regression is confirmed, and form-only leakage does not rise

### QUIZ-1283 · Rare inputs still get a wrong result from the question tools
**Type:** Bug | **Priority:** P3
**Discovered by:** the adversarial review of 2026-12-22 for the last tickets of E89, E90, E93, E94
and E95. Fresh agents reproduced each case. No present skill, question or review has one, except
that a reviewer can meet the last case. `docs/notes/2026-12-22-last-tickets-adversarial-review.md`
holds the list with the other findings.

- `validate-question-skills.mjs` reports valid YAML: a comment on its own line, `description: >- # folded`,
  `description: >2`, `metadata: {author: team}`, `m: {}`, and a list whose items are not indented.
- Seven mutants of that script pass its tests: the fence type check, the leading `{` before a slot, the `''`
  escape, the backslash escape, `~|null`, the comment after a flow list, and `?` at the end of a path.
- QQ032 is silent on "The correct answer is c", "B is wrong", `Option "b"`, "Option b's value",
  "Distractor d" and "This near miss".
- A second budget file with no `maxWithNoSetup` turns that check off with no error.
- The last paragraph of `reviewer-brief.md` asks for `resolvedBy` where `review-schema.mjs` does not,
  and permits an empty one where the schema rejects it. A correction needs a new version of the brief
  and a new measurement.

**Changed 2026-12-25:** QUIZ-1325 writes the next version of `reviewer-brief.md`. Correct the `resolvedBy` case in that
version, so that the fixtures run one time and not two.

**Value alone:** a tool gives no false problem and no false pass on an input that the next author writes.

**Acceptance Criteria:**
- Each case has a test, or the ticket says why the case stays
- A change of the brief has a new version, and the ten corrected fixtures have a run with it

---

### QUIZ-1335 · QQ029 asks for a claim where the guide of the assessment types does not
**Type:** Bug | **Priority:** P3
**Discovered by:** the new junior bank of QUIZ-1333 on 2026-12-25. `assessment-types.md` asks for a claim only when an
`evidence-interpretation` question shows a published study. QQ029 in `domain/scripts/checks/question-check.ts`
asks for one from each question of that type. Eight questions interpret a log or a test in their setup, with
no study. They got another type to pass the rule. The review of the objectives then said that the type of four questions,
`junior.ts#22`, `junior.ts#91`, `mid.ts#54` and `mid.ts#87`, does not fit.

**Progress on 2026-12-25:** QQ029 accepts an `evidence-interpretation` question with no claim, and two tests hold both cases (`abce02b7`).
**Open:** the types of the four questions. E106 rewrites these files, so correct a type there, or here if E106 stops.

**Value alone:** an author gives the type that the player needs, and not the type that the rule accepts.

**Acceptance Criteria:**
- QQ029 accepts an `evidence-interpretation` question with no claim. It still asks for one from `research-calibration`
- A test holds both cases
- `junior.ts#22`, `junior.ts#91`, `mid.ts#54` and `mid.ts#87` of the Vibe Coding bank have the type `evidence-interpretation` again, with a new review of the objective

### QUIZ-1351 · Correct the minor findings of the E105 review
**Type:** Bug | **Priority:** P2
**Discovered by:** the adversarial review of E105 on 2026-12-25. `docs/notes/2026-12-25-e105-adversarial-review.md` holds the place, the
evidence and the smallest correction of each finding. The three major findings and F5 are corrected. 28 minor findings are open.

Some of them change a file that an E106 story changes too. Correct those in that story:

| Findings | When |
|---|---|
| G2, E5, F2, F3, H4 | Done in QUIZ-1342 on 2026-12-25 |
| B1, B2, B3 | Done in QUIZ-1342 on 2026-12-25 |
| H2, H3, H5 | Done in QUIZ-1346 on 2026-12-25 |
| C1, D5, E3 | Before QUIZ-1347, which needs the baseline, two versions of one key and one rule for a `limits` claim |
| A1, A2, C2, C4, D3, D4, E1, E2, E4, F1, F6, G3, G4, H6 | At any time |

**Progress on 2026-12-25:** each finding of the table is corrected. The user decided E3: a `limits` claim never keys an answer. The note names the commit of each one.
Of the 21 findings that no refuter tested, 6 are corrected and 3 are dropped. 12 stay open with a reason, and 3 of those are not reproduced yet.
**Open:** the 3 findings that nobody reproduced yet, and 2 questions of E3. QUIZ-1347 corrected `mid.ts#56` and `mid.ts#71`, and `staff.ts#56`
and `staff.ts#71` wait for a rewrite of that file. E107, which planned it, is skipped.

**Value alone:** the tools and the pages of E105 say and do the same thing.

**Acceptance Criteria:**
- Each open finding of the note has a correction with a test, or a reason why it stays. The note names the commit
- The user picks the rule for E3: a `limits` claim can be behind a key, or it cannot
- Someone reproduces each finding of the part "Minor findings that no refuter tested" first, and then corrects or drops it

### QUIZ-1354 · The shares of the wrong answers are too low when a question has two versions
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-25, commit `7a2be857`. `distractorsOf` counts only the answers that saw the same four choices as the last one.
**Discovered by:** QUIZ-1351 on 2026-12-25. `distractorsOf` in `domain/src/question-metrics.ts` drops an old wrong answer whose words changed, and it
still counts the old correct answers. The share of each present wrong answer is then too low. No shipped question has two versions of one key.
QUIZ-1347 can make the first ones.
**Value alone:** the report shows which wrong answer attracts players, also after an edit of the words.
**Acceptance Criteria:**
- The shares use only answers that the player gave to the present choices
- A test holds a question with an old and a new wrong answer under one key

### QUIZ-1355 · Two bank scripts fail on an unknown claim and on a backslash
**Type:** Bug | **Priority:** P3
**Discovered by:** QUIZ-1337 on 2026-12-25. `append-questions.mjs --apply` writes the first bank files before it finds an unknown claim in a later one, so
the bank and the ledger do not agree after the error. `stemsOf` in `generate-citations.mjs` does not decode a backslash, so a question with one
loses its citation. No present question has a backslash.
**Value alone:** a failed command changes no file, and each keyed question shows its citation.
**Acceptance Criteria:**
- `append-questions.mjs --apply` with an unknown claim writes no file, and a test holds it
- A question with a backslash keeps its citation, and a test holds it

### QUIZ-1356 · A code block with an unknown language passes each check of a draft
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-26. `drafts-to-bank` runs `setupProblems`, the check that the build runs. It refuses a draft with a malformed
block, table or list, and with code that does not parse. The E106 review reported the same defect as J8, for tables and lists too.
**Discovered by:** QUIZ-1347 on 2026-12-25. `mid.ts#31` had a block with the language `text`. `drafts-to-bank`, `question-rules.mjs` and
`questions:review:blind` accepted it, and only `questions:check` failed, after all reviews. The new label needed three more reviews.
**Value alone:** an author sees the wrong label before a reviewer reads the question.
**Acceptance Criteria:**
- `drafts-to-bank` refuses a draft whose block does not close or names an unknown language, and a test holds it


### QUIZ-1357 · No check stops a limiting claim behind a key
**Type:** Bug | **Priority:** P2
**Discovered by:** QUIZ-1347 on 2026-12-25. The user decided that a claim with the role `limits` never keys an answer (E3 of QUIZ-1351). A
correction of `mid.ts#56` and `mid.ts#71` broke that rule, and the evidence review, the explanation review and `questions:check` passed.
**Value alone:** an author who names a limiting claim in `evidenceClaimIds` gets a problem, with the objective and the claim.
**Acceptance Criteria:**
- `validate-objectives.mjs` reports a question that keys a claim with the role `limits` in its own objective, and a test holds it
- `staff.ts#56` and `staff.ts#71` are correct, or a written list excludes them until a rewrite of the file

### QUIZ-1378 · Correct the author pages that contradict the rules of E106
**Type:** Bug | **Priority:** P2
**Discovered by:** the adversarial review of E106 on 2026-12-26, findings D1, D2, D3, D4, C6, K5, K6. `docs/notes/2026-12-26-e106-adversarial-review.md`
holds the place and the smallest correction of each one. `assessment-types.md` still orders a definition of each term and the study in the setup, and an author reads both pages before each question. Two more pages offer a wider format as a remedy that no longer works.

**Value alone:** an author gets one rule from all pages of the authoring and review skills.

**Acceptance Criteria:**
- Each finding of this ticket has a correction, or a reason why it stays, and the note names the commit
- The eval `keeps-context-over-word-count` offers no wider format

### QUIZ-1379 · Correct the numbers and the examples that E106 made old
**Type:** Bug | **Priority:** P3 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-29. The user deleted the pages of `docs/question-quality/` and `question-coverage.mjs`, so nothing is left to correct. Reopen this ticket if they return.
**Discovered by:** the adversarial review of E106 on 2026-12-26, findings D5, D7, D9, D10, D11, M1, M3, M4, M5, F5, L3. `docs/notes/2026-12-26-e106-adversarial-review.md`
holds the place and the smallest correction of each one. A page says that 69 of 400 questions pass Friction, and the number is 152. Two example lines never came from a command. The documented `--check` of the coverage baseline exits 1.

**Value alone:** a reader who runs a documented command gets the documented result.

**Acceptance Criteria:**
- Each finding of this ticket has a correction, or a reason why it stays, and the note names the commit
- `question-coverage.mjs --check` on the Vibe Coding bank exits 0

### QUIZ-1380 · Keep each serious finding on words in the verdict of a review
**Type:** Bug | **Priority:** P2
**Discovered by:** the adversarial review of E106 on 2026-12-26, findings K1, K2, K3, K4. `docs/notes/2026-12-26-e106-adversarial-review.md`
holds the place and the smallest correction of each one. A serious finding on `comprehension` or `brevity` is lost when it is in the review that does not decide, and the verdict is then `keep`. No stored review shows the case, and the next conflict can cause it.

**Value alone:** a question that one reviewer cannot read does not get `keep`, and a draft gets the comparison with its tier.

**Acceptance Criteria:**
- Each finding of this ticket has a correction, or a reason why it stays, and the note names the commit
- A test holds the lost finding of K1, for a cleared conflict and for two reviews that agree
- The user decides if a review that the investigation calls `odd-review` still counts for words

### QUIZ-1381 · Find the setup defects that the build accepts
**Type:** Bug | **Priority:** P3
**Discovered by:** the adversarial review of E106 on 2026-12-26, findings C1, C2, C3, C4, C5. `docs/notes/2026-12-26-e106-adversarial-review.md`
holds the place and the smallest correction of each one. The build accepts `const total;`, a table with no outer pipes and a `~~~` block, and it refuses JSX in a `typescript` block. No bank question has one of these today.

**Value alone:** an author sees a defect of a setup in the build, and a player sees no raw characters.

**Acceptance Criteria:**
- Each finding of this ticket has a correction, or a reason why it stays, and the note names the commit
- A test holds each accepted defect and each refused correct block

### QUIZ-1382 · Give the reports and the ranking one meaning for each value
**Type:** Bug | **Priority:** P3
**Discovered by:** the adversarial review of E106 on 2026-12-26, findings F2, F3, F4, F6, L1, L2, L4, L5. `docs/notes/2026-12-26-e106-adversarial-review.md`
holds the place and the smallest correction of each one. With no usage file, the JSON of the ranking gives 0 reports, and the page says that 0 is a result. The ranking excuses recall in a senior question, and rule QQ037 fails it.

**Value alone:** an author can trust an empty value and a level in the output of the report commands.

**Acceptance Criteria:**
- Each finding of this ticket has a correction, or a reason why it stays, and the note names the commit
- With no `--usage` file, the JSON gives `null` for the reports and the displays

### QUIZ-1383 · Remove the wrong word warnings of QQ010 and QQ016
**Type:** Bug | **Priority:** P2
**Discovered by:** the adversarial review of E106 on 2026-12-26, findings G1, G4, G5, G6, G7. `docs/notes/2026-12-26-e106-adversarial-review.md`
holds the place and the smallest correction of each one. 47 questions get a warning for a question sentence over 10 words, and the criteria name no such limit. QQ010 flags SSE, GGUF and GPT-4V, which a developer knows.

**Value alone:** an author gets a warning only for a limit that the criteria name.

**Acceptance Criteria:**
- Each finding of this ticket has a correction, or a reason why it stays, and the note names the commit
- No question gets QQ016 for the length of its question sentence alone
- The user decides if HL7, FHIR and EDI are known names

### QUIZ-1384 · Correct the count and the patterns of the guessing strategies
**Type:** Bug | **Priority:** P3 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-29. The user deleted `guess-keys.mjs` and its strategies. Reopen this ticket if the script returns.
**Discovered by:** the adversarial review of E106 on 2026-12-26, findings H1, H2, H3, H4, H5. `docs/notes/2026-12-26-e106-adversarial-review.md`
holds the place and the smallest correction of each one. The strategy "most careful" counts for banks with no measured choice, so two bank results and one topic say "Not proven" in place of "Revise first".

**Value alone:** the action that `guess-keys.mjs` names comes only from strategies that read a question.

**Acceptance Criteria:**
- Each finding of this ticket has a correction, or a reason why it stays, and the note names the commit
- A bank with no measured choice of "most careful" gets the same result as without that strategy

### QUIZ-1385 · Refuse a wrong draft with a clear message in each bank script
**Type:** Bug | **Priority:** P2
**Discovered by:** the adversarial review of E106 on 2026-12-26, findings J1, J2, J3, J4, J5, J6, J7, J9, J10. `docs/notes/2026-12-26-e106-adversarial-review.md`
holds the place and the smallest correction of each one. `drafts-to-bank` refuses a single draft for 49 of the 50 positions of `dev-questions/junior-developer.ts`, which QUIZ-1306 needs. `append-questions.mjs` accepts a misspelled `claim` and writes no reference. A wrong file name gives a false pass in `claims-without-question`.

**Changed 2026-12-29:** the user deleted `drafts-to-bank`, `bank-drafts.mjs` and `claims-without-question`. J1 (the row `code_quality-40` only), J5, J6 and J7 remain.

**Value alone:** a command names the draft and the defect, and it writes no bank with a wrong reference.

**Acceptance Criteria:**
- Each finding of this ticket has a correction, or a reason why it stays, and the note names the commit
- The row `code_quality-40` of its ledger holds a correct reference

### QUIZ-1386 · Cover the draw, the titles and the setup screens with tests that can fail
**Type:** Bug | **Priority:** P3
**Discovered by:** the adversarial review of E106 on 2026-12-26, findings A4, A5, A6, B1, B2, B3, H6. `docs/notes/2026-12-26-e106-adversarial-review.md`
holds the place and the smallest correction of each one. Seven behaviors are correct today, and their tests also pass when the code is wrong. For example, 19 of the 22 edited title ladders have no test, and no route test covers the mix of a drafted topic.

**Value alone:** a change that breaks one of these behaviors fails a test.

**Acceptance Criteria:**
- Each finding of this ticket has a correction, or a reason why it stays, and the note names the commit
- For each finding, the changed code that the refuter used fails a test

### QUIZ-1387 · Mutation testing does not start in the domain package
**Type:** Bug | **Priority:** P2
**Discovered by:** the correction of finding A1 of the E106 review on 2026-12-26. `npm run mutate -- src/questioners/player-questioner.ts` stops
in its first test run. Stryker copies only `domain/` into its sandbox, and nine test files import scripts from `.claude/skills/`, so each one ends
with `Cannot find module`. Nobody can measure the strength of the tests of a domain module now.

**Value alone:** `npm run mutate` gives a score for one file of `domain/src` again.

**Acceptance Criteria:**
- `npm run mutate -- src/questioners/player-questioner.ts` in `domain/` ends with a score
- `npm test` in `domain/` still runs the nine files

---

### QUIZ-1388 · The wording skill does not regenerate the citations after a question changes
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-29. Step 6 of `humanizing-question-wording/SKILL.md` runs `npm run generate:citations` at the repository root before the tests and the build. On a
trial rewording of a cited question, with its key pinned as step 1 says, the citation check fails without the step, and the domain tests and the build pass with it.
**Discovered by:** the wording pass over the four Vibe Coding files on 2026-12-29. The pass reworded 23 questions. `npm run build` in `domain/` then
stopped with "The generated citations are stale", and `tests/lessons.test.ts` failed. The citations are found by the text of the question, so a new wording
loses its citation, and a lesson loses that question from its boss fight. `humanizing-question-wording` tells you to run the build, but not the
generator that must run before it.

**Value alone:** a person who follows the skill gets a green build after a question changes.

**Acceptance Criteria:**
- The process in `humanizing-question-wording/SKILL.md` runs `npm run generate:citations` at the repository root before the tests and the build, when the text of a question changed

---

### QUIZ-1289 · QQ012 says that a benchmark has no name when the name is before "is a"
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-23. `rules/review-candidates.mjs` accepts a name before "is a" or "was a", and
not a word such as "This". On all banks QQ012 gives the same 144 issues as before.
**Discovered by:** QUIZ-1200 on 2026-12-23, on the corrected version of the fixture LiveBench. Its
setup says "LiveBench is a public benchmark for language models", and QQ012 says that 'a public benchmark'
has no name. The rule knows "HumanEval, a coding benchmark" and "a benchmark named LiveBench", and it
does not know "is a". No bank question has this form today, so the cost is one false flag on a
fixture. It also keeps the last criterion of QUIZ-1200 open.

**Value alone:** an author can introduce a benchmark in the plainest way and get no flag.

**Acceptance Criteria:**
- "LiveBench is a public benchmark" gets no QQ012, and "This is a public benchmark" still gets it
- `node domain/scripts/measure-rules.mjs` names no corrected fixture with a flag for its defect
- The number of QQ012 issues on all banks stays 144

### QUIZ-1290 · QQ011 and QQ022 name no question with their own defect in the set
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-23. QQ011 is removed. QQ022 stays, with the category `brevity`.
One fresh agent judged the 58 questions of the tuning part and the ten fixtures. It did not know
that a rule existed. It read no held-out question.
**QQ022:** 5 of its 9 flagged questions do not need their setup, against 6 of the 49 others. So the
rule finds its defect. A setup that adds nothing is `brevity` in the reviewer brief, and the rule had
the wrong category. The precision stays low, because the set holds no minor defect.
**QQ011:** all 6 flagged questions cite research with no name. So do 26 of the 52 others. In none of
the 6 can the missing name change the answer, and in 9 of the 52 others it can. The rule sends a paid
review to the wrong questions.
**Held-out part, after the decision:** QQ022 is right on 0 of 8 flags for `brevity`, and that part has
no known defect of this category.
**Discovered by:** QUIZ-1200 on 2026-12-23. In the 106 questions, QQ022 flags 17 and QQ011 flags 11.
No flagged question has the defect category of its rule: `practical-relevance` for QQ022, and
`sufficient-information` for QQ011. Most have another defect, but most questions of the set do.
QUIZ-1220 sampled the rules on 2026-12-22 and called 20 of 30 and 14 to 17 of 20 true. That judge
knew the rule, and the two readers of the set did not.

**Limit:** the set holds no minor defect. A reader that called this defect minor does not count.

**Value alone:** a paid review does not start with questions that a rule picks for no reason.

**Acceptance Criteria:**
- Somebody reads the flagged questions of the tuning part, and says for each if the defect is there
- Each of the two rules then stays, changes or goes, and the reason is in this ticket
- Nobody reads the held-out part for this. Its count is measured after the decision

## E90 — Improve Question Readability and Natural Language

A player reads a question in natural language, and spends their effort on the
technical problem.

`sharpening-quiz-questions` holds one budget today: a setup of 22 words, 42 words
in total, and answers of one to three words. 11,638 questions follow it. The
review found answers such as "It improves, imperfectly", which are short and not
clear.

**The measure.** A question that needs 12 words in an answer gets them, and a
script still warns when a short-form question grows.

**Reviewed:** 2026-12-22, by `adversarial-pr-review` on `c23385a7..6b977412`. The report is
`docs/notes/2026-12-22-e89-e90-adversarial-review.md`. Fixed: a bank that stated a
`format` failed `tsc`, and the field is now a string (`7886bfed`). The Stem Rules
examples failed `short-form-stats.mjs` (`6c6d26e9`). The standard example had a second
defensible answer (`253bd06e`). Three more texts were wrong (`6d3ccf43`, `6f3eb28a`,
`a2be80e7`). A second evaluation in fresh agents, on four cases with one run each, passed
23 of 23 assertions, against 22 of 23 before the fixes. Filed: QUIZ-1258, QUIZ-1259 and
QUIZ-1260. The author made the fixes, and no fresh agent reviewed them.

### QUIZ-1203 · Read the word budgets of three formats from one file
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22.
`.claude/skills/sharpening-quiz-questions/scripts/word-budgets.json` holds the table,
and `word-budgets.mjs` reads it for `question-friction.mjs` and `short-form-stats.mjs`.
A value past a recommended budget is a warning with exit 0. A value past a maximum is a
flag with exit 1, and the `exceptions` list of the file records an exception.
`RawQuestion` has an optional `format` field that no player receives. A run on all 31
bank folders added no flag. It removed 6,022 flags, each of one of seven kinds: an
answer past three words, an answer shape or a word band on a question that is now
standard, a bare stem on a standard question, a setup of 23 to 35 words, a stem of 11 to
25 words on a standard question, and the old 30-word sum of setup and stem. The file
also holds four budgets that are not in the table: the question words of each format,
and the sentence, band and bare-stem limits of the short form. These are the old
constants. `examples/formats.ts` holds five worked examples, and the tests run the gates
on them.
**Discovered by:** the user's specification on 2026-12-21, section E90.1. The
budget is a set of constants in `question-friction.mjs` and `short-form-stats.mjs`
today.

| Measure | Short form | Standard | Scenario |
|---|---:|---:|---:|
| Recommended setup words | 22 | 35 | 60 |
| Maximum setup words | 35 | 60 | 100 |
| Recommended answer words | 1 to 5 | 3 to 10 | 3 to 15 |
| Maximum answer words | 8 | 15 | 25 |
| Recommended total words | 50 | 80 | 120 |
| Maximum total words | 75 | 120 | 180 |

These numbers are a first configuration. The results of QUIZ-1202 change them.

**Value alone:** an author picks a format that fits the objective, and the gates
measure the question against that format.

**Acceptance Criteria:**
- One configuration file holds the table above
- `question-friction.mjs` and `short-form-stats.mjs` read it, and hold no budget
  of their own
- A question past a recommended value gets a warning, and the command exits 0
- A question past a maximum gets a flag that asks for a review or a recorded
  exception
- A question with no stated format is measured as short form when each answer has
  three words or fewer, and as standard if not
- An answer count leaves out the explanation, the citations and the intent
- The existing short-form questions get the same result as before, except where
  the table is wider
- `sharpening-quiz-questions` shows the three formats, and its Friction Budget
  section names the file

---

### QUIZ-1204 · Write the natural language and terminology rules, each with a pass and a fail
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22.
`.claude/skills/sharpening-quiz-questions/references/language-rules.md` holds eleven
rules, each with a valid and an invalid example. `SKILL.md` names the file in the
section "Language, Structure and Context" and in step 3 of the process. Fresh agents ran
five cases with the skill of `c23385a7` and with the new skill, and fresh graders scored
them: 16 of 26 checks before, 25 of 26 after, and no case got worse. The cases are in
`evals/` of the skill, and the results are in
`docs/notes/sharpening-quiz-questions-eval-iteration-1.html`. The runs used the sonnet
model, one run for each side.
**Depends on:** QUIZ-1197
**Discovered by:** the user's specification on 2026-12-21, sections E90.2 and
E90.3. The fixtures "Ambiguous tickets" and "Model stability" of QUIZ-1198 show
the defect.

Hard Constraint 2 of the skill already says to gloss a supporting term. It says
nothing about a fragment, a double negative or an acronym.

**Value alone:** an agent that follows the skill writes an answer that reads as a
sentence a person says.

**Acceptance Criteria:**
- The skill asks for complete sentences in a setup, a question and an explanation
- It bans a fragment made by compression, and shows "It improves, imperfectly" as
  the invalid example
- It bans a double negative, a pronoun with two possible referents, and an
  abbreviation that the audience does not know
- It asks for one term for one thing through the setup and the answers
- Each answer reads naturally after the question
- A supporting term that the audience does not know is explained, and the term
  under test is not
- A definition does not reveal the key
- An abstract idea is given as behavior that a person can observe, where that is
  possible
- A player can answer with no lesson open
- Each rule has one valid and one invalid example, and a skill evaluation in fresh
  agents shows the effect of the edit

---

### QUIZ-1205 · Write the structure rules: one task, stated limits, clear without the answers
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22.
`.claude/skills/sharpening-quiz-questions/references/structure-rules.md` holds seven
rules, each with a valid and an invalid example. The evaluation of QUIZ-1204 covers this
file. Its graders failed "What does this result support?" against rule 3, so the rule
now names a fifth kind of question, a conclusion from evidence.
**Depends on:** QUIZ-1197
**Discovered by:** the user's specification on 2026-12-21, section E90.4. The
Stem Rules of the skill cover sentence length, and not what the question asks.

**Value alone:** a player knows what a question asks before they read an answer.

**Acceptance Criteria:**
- The setup gives the circumstances before the question
- A question asks for one task and tests one main objective
- A question names the decision, prediction, diagnosis or measurement that it
  wants
- A question states the constraints that matter, and holds no second problem
- A reader understands the question the same way with the answers hidden
- A comparison names both sides, a recommendation names the outcome that is
  wanted, and a diagnosis gives symptoms
- Each sentence of a setup adds a fact or necessary context
- Each rule has one valid and one invalid example

---

### QUIZ-1254 · The friction gate reads a setup on two lines as no setup
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `parseQuestions` in `question-friction.mjs` joins a string that
continues on the next line with `+`, and it stops with an error on a `setup` that it
cannot read. `short-form-stats.mjs` reads questions with the same parser. Two tests in
`question-friction.test.mjs` prove both. No bank has a setup that stops the gate. The
flag count changed in one bank: `llm-apis-questions` went from 6 to 5 in
`short-form-stats.mjs`, because `staff.ts` #1 had a false "bare stem with no setup". The
friction output of `context-retrieval-questions` and `llm-apis-questions` now shows the
true word counts, with no new flag.
**Discovered by:** the skill evaluation of QUIZ-1204 on 2026-12-22. Two fresh agents
each wrote a `setup` as two strings joined by `+`, and each found that the gate
counted 0 words.

`question-friction.mjs` reads a `setup` with one pattern for one line. A setup that
ends a line with `' +` does not match, so the gate counts 0 words for it and
passes it. `short-form-stats.mjs` reads questions with the same parser. The parser
at `c23385a7`, before E90, has the same defect. On 2026-12-22, 26 setups in
`domain/src/*-questions/` end a line with `' +`.

**Value alone:** a long setup cannot pass the word budget because of a line break.

**Acceptance Criteria:**
- A setup on two or more lines gets the same word count as the same text on one
  line, and a test proves it
- The gate fails a file that it cannot read, and does not report 0 words
- The ticket lists the banks whose flag count changed

---

### QUIZ-1258 · The question gates skip a line that they cannot read
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commits `8574d770` and `8715f5f6`. The reader runs the bank text,
so each input gets its true word count or stops the gate. An error names the file, and the
question or the line: a `setup` that is an unknown constant names the line, because the text
stops before a question exists. An exception with no reason is a problem, and an exception
matches a whole folder name.
**Discovered by:** the adversarial review of E89 and E90 on 2026-12-22. A fresh agent
reproduced each case below.

QUIZ-1254 made the parser stop on a `setup` that it cannot read. It still skips a
`question`, an answer or a `format` that it cannot read, counts 0 words, and exits
0. Six inputs prove it: an answer or a question in backticks, an answer with a
comment after it, `format: 'scenario' as const`, and `format` with a comment. A
`setup` that continues with a `+` at the start of the next line is read as its
first line only, 20 words for 60. With `}, {` on one line, a `format` goes to the
previous question. A `setup` below its `question` goes to the next question. The
error for a setup names no file and prints a stack. `format: 'constructor'` stops
the gate with a `TypeError`. An exception with an empty `reason` excuses a flag,
and its file is matched with no folder boundary. No bank has one of these lines
today, so each defect is latent.

**Narrowed on 2026-12-22.** QUIZ-1214 replaced the parser of lines with a reader that runs
the bank text, so the cases about a line are probably solved. No test holds each input
yet. The `TypeError` of `format: 'constructor'`, the empty `reason` and the match with no
folder boundary are in `word-budgets.mjs`, and stay open.

**Value alone:** a question that the gate cannot read is an error, and not a pass.

**Acceptance Criteria:**
- Each input above stops the gate with an error or gets its true word count, and
  a test holds each one
- An error names the file and the question
- An exception with no reason is a problem
- An exception for `security-questions/junior.ts` does not match
  `ai-security-questions/junior.ts`

---

### QUIZ-1259 · Mutants of the budget gates pass their tests
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit `8574d770`. Each mutant below fails a test, 14 in all. The
two commands take a budget file as an optional second argument, so the boundary tests supply
their own budget. One test for each command reads the exit code with a recorded exception.
The comment and the test name are correct.
**Discovered by:** the adversarial review of E89 and E90 on 2026-12-22. A fresh agent
reproduced each case below.

These changes leave all 70 tests of the gate scripts green. In `exceptionFor`, the
file is not compared, or the question is not compared. In `formatOf`, an unknown
format with long answers is measured as short. In both `main` functions, the
exception is not passed. In `question-friction.mjs:107`, `>` becomes `>=`. In
`short-form-stats.mjs`, the 25-word stem flag is removed, the sentence count runs
only for the short form, or the 8-word limit of a bare stem is removed. One test
name says "four words" for an answer of five. One test filters out three flags of
its own fixture. The tests of the budget logic read the live `word-budgets.json`,
so a change to a number by QUIZ-1202 breaks tests of logic that did not change. A
comment in `short-form-stats.mjs` says that a 2/2 split is not a flag, and it is
one.

**Value alone:** a change that weakens a gate fails a test.

**Acceptance Criteria:**
- Each mutant above fails one test or more
- A test runs each command with a recorded exception, and reads the exit code
- The boundary tests use a budget that the test supplies
- The false comment and the false test name are correct

---

### QUIZ-1260 · A prose question with no setup gets no flag for a stem that carries the scenario
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit `8574d770`. `word-budgets.json` holds `maxWithNoSetup`, 10
words, for the standard and the scenario format, and a question past it with no setup gets
the flag. The flag count of no bank changed.
**Discovered by:** the adversarial review of E89 and E90 on 2026-12-22. A fresh agent
reproduced each case below.

Before E90, `question-friction.mjs` flagged a question with no setup and a long
stem: "no setup, stem carries the scenario". `SKILL.md` calls it "the flag that
matters most". Since QUIZ-1203, a question with prose answers and no `format` is
standard, and the flag is for the short form only. A one-sentence stem of 20 words
with no setup now passes `question-friction.mjs` and `short-form-stats.mjs`. The
budget table of QUIZ-1203 has no row for the words of a question, so the ticket
did not ask for the flag. The same change removed the shape and band flags from
533 bank questions with an answer of four or five words. QUIZ-1203 requires that,
and its Shipped note says so.

**Value alone:** a scenario that is inside the question sentence gets a flag in
each format.

**Acceptance Criteria:**
- `word-budgets.json` holds a limit for the words of a question with no setup, for
  the standard and scenario formats
- A standard question past that limit with no setup gets the flag
- The ticket lists the banks whose flag count changed

---

## E91 — Learning Objectives and Question Intent

Each question has a written objective, so a rewrite keeps what the question
tests.

A question holds a stem, four answers, tags and a rating today. Nothing records
what it is meant to test, so a rewrite for length can change the subject and no
check sees it.

**The measure.** A rewritten question tests the same objective as before, or the
change is on record.

### QUIZ-1206 · Decide how a question keeps its identity after a rewording
**Type:** Spike | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `docs/adr/0006-pin-the-key-of-a-reworded-question.md` holds the
decision: a question can carry an authored `id`, and the key is the `id` when there is
one and the hash of the text when there is none. The ADR defines both kinds of edit with
two bank examples each, the effect of each kind, the old result of a retired question,
what QUIZ-226, QUIZ-247 and QUIZ-1169 still owe, and the cost, which is zero for the
existing questions. The user accepted it on 2026-12-22. The ADR names a code change that
no ticket owned, and QUIZ-1262 holds it.
**Discovered by:** the user's specification on 2026-12-21, sections E91.1, E91.2,
E96.5 and E103.3. A read of `content-database.md` found that the key is a hash of
the text.

The specification asks that a cosmetic edit keeps the identifier, and a material
edit gets a new one. Today each edit gets a new `question_key`. QUIZ-1152 retires
the old row, `answer_event` keeps the old text, and a ledger reference is a
position in a file. The player history of a reworded question does not join to
the new words.

**Value alone:** the tickets on intent, on evidence and on remediation build on
one decision, and not on three guesses.

**Acceptance Criteria:**
- An ADR says whether a question gets an authored identifier or keeps the hash
- It defines a cosmetic edit and a material edit, with two examples of each from
  the banks
- It says what each kind of edit does to `question_key`, to `retired_at`, to a
  ledger reference, to a review approval and to the progress of a player
- It says what a retired question shows in an old result
- It says what QUIZ-226, QUIZ-247 and QUIZ-1169 still owe after the decision
- It gives the cost for the 11,638 existing questions
- The user accepts the ADR

---

### QUIZ-1262 · Read an authored id as the key of a question
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** `b3f74057` on 2026-12-22. `RawQuestion` in
`domain/src/questioners/tiered-questioner.ts` has an optional `id`, and `questionKey` in
`domain/src/question-key.ts` answers the `id` when the question has one. `textKey` holds
the old hash. `domain/tests/question-key.test.ts` holds the known key `hHVSnlBQnwde` for
a question with no `id`. `npm run check-questions` runs in the domain build and fails on
two equal ids in one bank, and on an `id` that is the text hash of a different question
(`idProblems` in `domain/scripts/checks/question-check.ts`, with tests). The proof for
the payload is in the domain: `getLastQuestionDetails()` has exactly six fields, and
`domain/tests/game.test.ts` holds that list for a question with an `id`. The server
copies named fields from that object, so no route test was added. Mutation of
`question-key.ts`: 8 of 8 killed before, 13 of 13 after. `346bb4d1` and `de4c1dac` add
`npm run check-questions -- --keys <bank file>`, which prints the key of each question.
On the real banks: `11345 questions in 31 banks checked, 0 problem(s)`.
**Depends on:** QUIZ-1206
**Discovered by:** the acceptance of ADR 0006 on 2026-12-22. The ADR names a code
change, and no ticket of E91 owned it. QUIZ-1208 cannot make a rewrite keep a key
before the domain reads an `id`.

**Value alone:** an author who corrects the grammar of a question keeps the history
of each player with that question.

**Acceptance Criteria:**
- `RawQuestion` has an optional `id`, and the key of a question is its `id` when it
  has one
- A question with no `id` keeps the key that it has today, and a test holds one
  known key
- The question payload and the answer route send no `id` field
- A check fails the domain build when two questions of one bank share an `id`
- The same check fails when an `id` equals the hash of a different question of
  that bank

---

### QUIZ-1207 · Give each new question a written intent that the player never receives
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** `b3f74057` on 2026-12-22. The intent is stored inside the question, as the
optional field `intent` of `RawQuestion` in the bank file. That place survives an append
because the intent moves with its question: no index and no key joins the two, so a new
question after it changes nothing. `domain/src/question-intent.ts` holds the type and
the six assessment types, and section 1 of
`.claude/skills/sharpening-quiz-questions/references/intent-and-identity.md` documents
each field. `intentProblems` in `domain/scripts/checks/question-check.ts` validates the
schema in the domain build: an empty objective or audience, an assessment type that is
not one of the six, an empty list entry, and a claim id that is not in
`docs/research/practice/<area>.md`. The proof for the payload is in the domain: a
`Question` that the questioner builds from a bank question with an intent has eight
fields and none is the intent (`domain/tests/tiered-questioner.test.ts`), and
`getLastQuestionDetails()` has exactly six fields (`domain/tests/game.test.ts`). The
server reads only those two objects. Rule QQ027 is `changedWithoutObjective`, and it
runs with `npm run check-questions -- --since <ref>`. It is not in the build, because
E102 owns the gate. No bank question has an intent yet, and the 1300 domain tests pass.
The folders `dev`, `dev_personality`, `leadership` and `work_style` have no ledger, so a
claim id in an intent there is a problem.
**Depends on:** QUIZ-1206
**Discovered by:** the user's specification on 2026-12-21, section E91.1.

```typescript
interface QuestionIntent {
  learningObjective: string;
  assessmentType: AssessmentType;
  intendedAudience: string;
  requiredKnowledge: string[];
  essentialContext: string[];
  misconceptionTested?: string;
  evidenceClaimIds: string[];
}
```

The identifier of the question follows the ADR of QUIZ-1206. The assessment types
are the six of QUIZ-1235.

**Value alone:** a reviewer of a new question reads what it is meant to test.

**Acceptance Criteria:**
- A new question carries an intent with the fields above, and a documented schema
  validates it
- Each claim id in an intent is a claim in the ledger of the area
- The answer route and the question payload hold no field of the intent, and a
  test proves it
- A question with no intent still plays, and the test of each existing bank still
  passes
- Rule QQ027 fails a changed question with no objective, and passes an unchanged
  one
- The ticket says where the intent is stored, and why that place survives an
  append

---

### QUIZ-1208 · Make a rewrite read the intent first, and keep it
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** `e1be8561` on 2026-12-22. `references/intent-and-identity.md` in
`sharpening-quiz-questions` holds the rule, and `SKILL.md` names it in Language,
Structure and Context and in steps 3 and 4 of Process. A pass reads the `intent` before
it changes a word, or writes one from the old words. It keeps the objective, the
necessary context, the assessment type and the tier, or reports the old value and the
reason. It calls each edit cosmetic or material by the rule of ADR 0006. Before a
cosmetic edit it pins the key in an `id`, which `npm run check-questions -- --keys <bank
file>` prints. A material edit removes the `id` and asks for an evidence check when the
correct answer or the claim changes, a review when the objective or the assessment type
changes, and a check of the `:distractor` references when a wrong answer changes. A
replacement gets a new intent, no `id`, and a new ledger reference. `SKILL.md` has 502
lines. Evaluation in fresh agents (model sonnet, one run for each cell, a separate fresh
grader for each run): the new case `evals/keeps-intent-on-rewrite` got 8 of 8 with the
edit and 2 of 8 with the skill as it was before. The four older cases got 22 of 23 with
the edit, against 23 of 23 before it. The one failed assertion is on a question sentence
that all three iterations wrote, and QUIZ-1263 holds it. `validate-question-skills.mjs`
prints `5 question skills checked, 0 problem(s)`.
**Depends on:** QUIZ-1207, QUIZ-1262
**Discovered by:** the user's specification on 2026-12-21, section E91.2. The
fixture "Regenerated tests" of QUIZ-1198 is a question that left its evidence.

**Value alone:** a pass of `sharpening-quiz-questions` does not change what a
question tests without a record.

**Acceptance Criteria:**
- The skill reads the intent before it edits a question
- A rewrite keeps the objective, the necessary context, the assessment type and
  the tier, or records the new value and the reason
- A rewrite that changes the key asks for a new evidence check
- A rewrite that changes the objective asks for a new review
- A replacement updates the ledger reference of the claim that the old question
  keyed
- A question with no intent gets one written before the rewrite, from the old
  words
- A skill evaluation in fresh agents shows the effect of the edit

---

### QUIZ-1209 · Compare the objective that a reviewer infers with the written one
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-22, in `1f39a097` and `f8d14b67`. `npm run blind-questions` copies
the `intent` of a question to `key.json`, and the blind form never holds it.
`scripts/compare-objectives.mjs` of `reviewing-question-clarity` runs after the reviews
are recorded. `--prepare` writes `objectives.json`, a fresh agent compares each pair by
`references/objective-brief.md`, and the script prints a flag with an explanation and a
fix. The flags are a different concept, rule QQ030, and an answer that needs no
knowledge. Measured on the ten fixtures, model sonnet, one run: with five swapped
objectives it flagged those five and none of the other five. On the real intents it
flagged one question, Replit. The no-knowledge flag fired on ten of ten, so it does not
separate questions yet, and QUIZ-1264 holds that. An agent wrote the ten intents, and
the user confirmed them on 2026-12-22.
**Depends on:** QUIZ-1207, QUIZ-1222
**Discovered by:** the user's specification on 2026-12-21, section E91.3.

**Changed 2026-12-25:** E105 replaces one rule of this story. An answer that a reader finds by reasoning from the stated facts is not a
defect. QUIZ-1325 changes the no-knowledge flag so that it separates a sound deduction from a giveaway.

**Value alone:** a question that tests vocabulary by accident is found before a
player meets it.

**Acceptance Criteria:**
- The blind reviewer states the objective that the question appears to test
- A second step compares that statement with the written objective, after the
  blind review is recorded
- A question that tests a different concept is flagged
- A question that tests vocabulary, reading or research trivia by accident is
  flagged, as rule QQ030
- A question that a reviewer answers with no knowledge of the concept is flagged
- Each flag has an explanation and a suggested fix

---

### QUIZ-1265 · The mistakes page marks no correct answer after a cosmetic edit of that answer
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `reviewOf` in `server/src/learning-routes.js` compares the stored
texts with the bank. If the bank does not hold one of them, the review shows the stored
texts only, as it does for a question that left the bank. The two other wrong answers do
not show then, because the history does not store them. Four tests in
`server/tests/practice-route.test.js` cover a reworded correct answer, a reworded chosen
answer, both, and the results and the repeated answer of a practice session. Each one
fails without the fix.
**Discovered by:** the adversarial review of E91 and E92 on 2026-12-22
(`docs/notes/2026-12-22-e91-e92-adversarial-review.md`). A fresh agent reproduced it.

A question with a pinned `id` keeps its key when an answer is reworded. `reviewOf` in
`server/src/learning-routes.js` then takes the answers from the bank and looks for the
stored text in them. The stored text is not there, so `correctAnswerIndex` is -1, and
the page marks no correct answer. If the chosen answer is also reworded,
`userAnswerIndex` is -1 too. ADR 0006 says that a result shows the words that the player
saw. No bank question has an `id` today, so no player meets this yet. The result of a
practice session uses `shownAnswers`, which also reads the current bank. The agent read
that path and did not run it.

**Value alone:** the first cosmetic edit of an answer does not break the review of an
old mistake.

**Acceptance Criteria:**
- A stored answer whose text the bank no longer holds is shown and marked
- A test covers a reworded correct answer, a reworded chosen answer and both
- The result of a practice session has the same test
- This closes before any bank question gets an `id`

---

### QUIZ-1266 · A material edit of the setup alone keeps the old key
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-22. The user chose a new authored `id`, and not the setup in the hash.
ADR 0006 and section 5 of `intent-and-identity.md` say it: when a material edit leaves the
question and the answers the same, the author writes the present key with `-2`, or the next
number, as the `id`. The old rule "remove the `id`" gave the old key back in this case. No
production code changed, because an `id` already decides the key. A test in
`question-check.test.ts` and `--keys` on the example show `Ejt4I3JOPmor-2`. No check finds
a forgotten `id`: the report of the rewrite names it.
**Discovered by:** the adversarial review of E91 and E92 on 2026-12-22
(`docs/notes/2026-12-22-e91-e92-adversarial-review.md`). A fresh agent reproduced it.

The hash of a question reads the stem and the answers, and not the setup. ADR 0006 and
section 5 of `intent-and-identity.md` say that a material edit gives a new key. A changed
fact in the setup alone is material, and the key stays the same. So the old answers of a
player join to a question that the player did not meet, which is the result that the ADR
wants to prevent. The tickets of E92 add facts to setups, so this edit is common.

**Value alone:** a changed fact gives each player a new question, in each case.

**Acceptance Criteria:**
- ADR 0006 says how a material edit of the setup alone gets a new key. One option is a
  new authored `id`. A setup in the hash is the other, and it changes the key of each
  question that has a setup
- The user accepts the change to the ADR
- `intent-and-identity.md` gives the same procedure, with one example
- `npm run check-questions` or a test shows the new key for that example

---

### QUIZ-1267 · The question check command is silent or wrong in five cases
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-22, in `domain/scripts/check-questions.ts`, `checks/question-check.ts`
and `load-bank.ts`. `--since` compares with the merge base. `--keys` exits 1 with a reason
for a file that is no bank. An `id` must be 12 characters of a key, with an optional `-2` or
other number. A deleted objective fails QQ027. Each temporary folder is deleted. Tests cover
the `id` and the objective, and a run before and after the fix shows the three others. A
wrong `id` of the correct shape still passes, and `intent-and-identity.md` says so.
**Discovered by:** the adversarial review of E91 and E92 on 2026-12-22
(`docs/notes/2026-12-22-e91-e92-adversarial-review.md`). A fresh agent reproduced
each case.

- `--since <ref>` reads the bank at the tip of the ref. If the ref reworded a question
  after the branch point, rule QQ027 fails on a branch that did not touch it. The merge
  base as the ref is a workaround.
- `--keys` prints nothing and exits 0 for a file that is no bank, and for a bank with one
  question that has no `c`.
- An `id` of spaces, or of any text, passes. A mistyped `id` loses the history that it
  must keep.
- Rule QQ027 passes a question whose intent was deleted while its words stayed.
- `questionsOfText` in `domain/scripts/load-bank.ts` leaves one temporary folder for each
  `--keys` run and for each changed file under `--since`.

**Value alone:** an author can trust an exit code of 0.

**Acceptance Criteria:**
- `--since` compares with the merge base
- `--keys` exits 1 with a reason for a file that it cannot read as a bank
- An `id` that has not the shape of a key fails the check
- A deleted intent fails QQ027, or the ticket records why it passes
- No temporary folder stays after a run

---

### QUIZ-1268 · Mutants of the question check pass its tests
**Type:** Test | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `domain/tests/check-questions-command.test.ts` runs the command in a
small temporary git repository and reads its exit code, for the plain run, `--since` and
`--keys`. `question-check.test.ts` gained a case for each other mutant. Each of the nine
mutants, the six of this ticket and three of the QUIZ-1267 fixes, failed at least one test.
**Discovered by:** the adversarial review of E91 and E92 on 2026-12-22
(`docs/notes/2026-12-22-e91-e92-adversarial-review.md`). A fresh agent reproduced
each case, and all 1308 domain tests stayed green for the first two.

The code is correct today. No test sees these changes: `wordsOf` reduced to the setup and
`c`, `check-questions.ts` with no claim ids, no old questions and no exit code 1,
`requiredKnowledge` left out of the empty-entry check, `keyOf` with an empty `id`, and the
shared-id check limited to different files.

**Value alone:** a change that turns a rule off fails a test.

**Acceptance Criteria:**
- A test shows that QQ027 sees a changed question sentence and a changed wrong answer
- A test runs `check-questions.ts` and reads its exit code
- One case for each of the other three mutants

---

### QUIZ-1269 · The rewrite procedure misses three checks, and two graders pass a wrong report
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-22, in `intent-and-identity.md` and two graders. Section 4 has a row for
a changed fact, and a `grep` that finds each ledger reference to a position. Section 6 uses it
for a replacement, in each role. The `git show HEAD:./src/…` step ran from `domain/` and gave
the key. A fresh agent applied graders 05 and 07 to four short submissions: each grader failed
the wrong one and passed the correct one. The full evaluation did not run again.
**Discovered by:** the adversarial review of E91 and E92 on 2026-12-22
(`docs/notes/2026-12-22-e91-e92-adversarial-review.md`). A fresh agent reproduced
each case.

- The table of checks in section 4 of `intent-and-identity.md` has no row for a changed
  fact in the setup or the question.
- Sections 4 and 6 do not check each ledger reference to the position. A replaced question
  can keep a stale `distractor` reference, and the citations then show it. The ledgers
  have 1378 positions with both a `key` and a `distractor` reference.
- The `git show HEAD:<path>` step in section 5 fails from `domain/` with the `src/` path
  that the step above it uses.
- In the evaluation `keeps-intent-on-rewrite`, grader 07 passes a report that calls each
  edit material. Grader 05 does not read the double negative in the setup of question 2.

**Value alone:** an author who follows the page checks each reference that the ADR names.

**Acceptance Criteria:**
- The table has a row for a changed fact, with its check
- A replacement checks each reference to the position, in each role
- The `git show` step works from the folder that the page names
- Each grader fails the report that it passes today

---

## E92 — Sufficient Context and Unambiguous Questions

A player who knows the subject has enough information to find the answer, with no
guess at what the author assumed.

**The measure.** No reviewed question depends on a fact that only its explanation
states.

### QUIZ-1210 · List the facts that an answer depends on, at authoring time
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22.
`.claude/skills/sharpening-quiz-questions/references/context-checklist.md` holds eight
lines, each with a valid and an invalid example. The evaluation of QUIZ-1204 has two
cases on it. In `keeps-context-over-word-count` the old skill cut a date and a fact to
pass the gate, and the new skill kept both in a wider format. In
`states-necessary-facts` the new skill stated the baseline and the single task, and the
old skill left them in the explanation.
**Depends on:** QUIZ-1197
**Discovered by:** the user's specification on 2026-12-21, sections E92.1 and
E92.4. The fixtures "Recently released API" and "External guardrails" of
QUIZ-1198 each omit one such fact.

**Value alone:** an author checks a new question against a list of the facts that
questions most often leave out.

**Acceptance Criteria:**
- The authoring skill holds a checklist, and each line has a valid and an invalid
  example
- A question on time order states the dates that matter
- A question on what a model knows states the training cutoff
- A question on API behavior states the version, and a question on system
  behavior states the conditions
- A question on an observation states what was recorded
- A comparison states its baseline, a performance question states its measure,
  and an optimization question states its objective
- A question is answerable alone in a role test, with no earlier question and no
  lesson
- No fact that the answer needs appears first in the explanation
- A question needs its citation only when it tests how to read a source, and then
  it shows the source

---

### QUIZ-1211 · Make the review list each assumption and say which are missing
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22, in `f8d14b67`. `reviewer-brief-2` asks for the kind of each
assumption, the other readings, the circumstances that make a wrong answer correct, and
what only the explanation adds. Each one names the information that resolves it.
`review-schema.mjs` fails a question when a missing assumption changes the answer, or
when a second answer is equally defensible in the scenario. Measured on the ten fixtures
of QUIZ-1198, model sonnet, one run for each brief, one grader: brief 2 named 10 of the
11 defects and put 8 in `findings`, and brief 1 gave the same two counts. Seven of ten
questions fail for context. The first run of brief 2 put only 6 in `findings`, so step 8
of the brief changed after that result, and the second run is on the same fixtures. The
reviews are in
`docs/question-quality/reviews/fixtures/reviewed-questions-brief-2/`.
**Depends on:** QUIZ-1222
**Discovered by:** the user's specification on 2026-12-21, sections E92.2 and
E92.4.

**Value alone:** a review of a question names the exact fact that it lacks.

**Acceptance Criteria:**
- The review lists each assumption that the key needs
- Each assumption is classed as stated, as reasonable prior knowledge or as
  missing
- A missing assumption that changes the answer fails the review
- The review names each other reasonable reading of the question
- The review names the circumstances in which a wrong answer becomes correct
- A question fails when those circumstances fit the scenario and make a second
  answer equally defensible
- An unlikely edge case outside the scenario does not fail a question alone
- The report says which information resolves each ambiguity
- The review separates what the answer needs from what the explanation adds

---

## E93 — Improve Distractor Quality

A wrong answer is a mistake that a real person makes, so the correct answer shows
that the player understands.

The skill says today that two of the three distractors are "clean category
errors". The specification asks for two credible ones. The fixture "API
documentation" of QUIZ-1198 shows what a category error costs.

**The measure.** Each distractor of a new question names the mistake that it
stands for.

### QUIZ-1212 · Give each distractor of a new question a rationale
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22, in `8b098071` and `f4538796`. `DistractorIntent` in
`domain/src/question-intent.ts` holds the shape, with `isInvented` for a belief that no
ledger row documents. The build checks each field and claim id. Rule QQ028 of
`npm run check-questions -- --since main` fails a new or changed question when `a`, `b` or
`e` has no rationale, and it asks for a replacement when none can be written. The 11,345
old questions pass, and none has a rationale yet. QUIZ-1275 holds one limit: an old
rationale passes after its answer changes.
**Depends on:** QUIZ-1207
**Discovered by:** the user's specification on 2026-12-21, section E93.1.

```typescript
interface DistractorIntent {
  optionId: string;
  misconception: string;
  whyPlausible: string;
  whyIncorrect: string;
  evidenceClaimId?: string;
}
```

The `folklore` rows of a ledger are the documented beliefs. They are the first
source of a misconception.

**Value alone:** a reviewer reads why a wrong answer tempts a player, and why it
is wrong.

**Acceptance Criteria:**
- The intent of a new question holds one entry of the shape above for each of
  `a`, `b` and `e`
- A misconception from a ledger row names its claim id
- An invented misconception is marked as invented, and names no claim
- No entry names a claim that the ledger does not hold
- Rule QQ028 fails a changed question with a distractor that has no rationale
- A distractor with no reasonable rationale is flagged for a replacement

---

### QUIZ-1275 · An old rationale passes the check after its wrong answer changes
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit `acf8d73b`. `check-questions --since` reports a changed
wrong answer that keeps its old rationale (QQ028). For a typing correction, the author pins
the old key in `id`, and the rationale stays. A swap of two answers is always a report.
`distractor-rules.md` rule 9 says so.
**Discovered by:** the adversarial review of E93 on 2026-12-22
(`docs/notes/2026-12-22-e93-adversarial-review.md`). Rule QQ028 sees only that an entry for
the slot is there. A new answer `a` with the old entry gives no problem, and a swap of `a`
and `b` gives none. No bank holds a rationale today, so no question shows it.

A check that flags each changed answer with the same entry also flags a typing correction
whose entry is still true. Decide that first.

**Value alone:** a rationale always describes the answer that a player sees.

**Acceptance Criteria:**
- `check-questions --since` reports a rewritten wrong answer that keeps its old entry
- A typing correction has a documented way to pass

---

### QUIZ-1213 · Replace the distractor rules of the skill with the plausibility and consistency rules
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-22, in `78563723` and `44332eb9`. `references/distractor-rules.md` holds
nine rules, each with a valid and an invalid example, and the category errors are gone
from the skill. The evaluation `writes-credible-distractors` ran in fresh agents, model
sonnet, with a blind grader. On the final case, two runs of the new skill passed 8 of 8
graders each, and two runs of the old skill passed 4 of 8 each. Graders 06 and 08 ask for
the rationale, which the old skill never named. Without those two, the counts are 6 of 6
and 4 of 6. The first version of the rules made an agent replace a weak answer in a task
that asked only for clarity, so a rule now forbids that. `keeps-intent-on-rewrite` and
`rewrites-unclear-language` then passed 8 of 8 in one run each, before the last
corrections of the review. The brief of the blind reviewer did not follow the new rules
at that time, and QUIZ-1274 corrected it.
**Depends on:** QUIZ-1197
**Discovered by:** the user's specification on 2026-12-21, sections E93.2 and
E93.3. The Dimensions Checklist of the skill asks for two clean category errors,
which the specification reverses.

**Value alone:** an agent that follows the skill no longer writes a distractor
that a player removes without thought.

**Acceptance Criteria:**
- The skill asks that each distractor fits the scenario and answers the question
- Two or more distractors are credible to a player with part of the knowledge
- No distractor is absurd, a joke or a term from another subject
- An easier distractor still relates to the objective
- The four answers use the same grammar, the same level of detail, and units and
  time spans that fit together
- The key is not the only detailed answer
- No answer is padded to reach a length
- The line on two clean category errors is removed from the skill and from its
  Common Mistakes
- Each rule has one valid and one invalid example, and a skill evaluation in fresh
  agents shows the effect of the edit

---

## E94 — Automated Question Quality Analysis

A script finds the defects that a script can find, before a question ships.

Five scripts in `sharpening-quiz-questions/scripts/` measure length, shape and
friction. Each one holds its own `parseQuestions`. They report counts for a file,
with no rule id and no JSON.

**The measure.** One command reports each defect with its rule, its bank, its
file, its question and its field.

**Reviewed:** 2026-12-22, by `adversarial-pr-review` on `1ac1b51f..9416e5ff`. The report is
`docs/notes/2026-12-22-e94-adversarial-review.md`. Of 49 findings, 46 stand, and none is a
blocker. The three major ones are corrected. QUIZ-1279 holds the small ones that stay open.

### QUIZ-1214 · Read every bank through one reader
**Type:** Refactor | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `domain/scripts/read-bank.mjs` is the one reader. Plain Node and
ts-node both load it, with no build and no `node_modules`. The five scripts,
`check-questions` and `evidence-scope.mjs` use it. The recorded bank is
`agile-questions`: each of the five scripts prints the same bytes as before for it and
for `corrected-questions.ts`. A survey, a file with no question and a file that the
reader cannot read stop a gate with exit code 2. `reviewed-questions.ts` now reads as 10
questions, and `stem-stats` counts 29 stems of `dev-questions` that it skipped before.
**Dependency removed on 2026-12-22.** The user decided to build the reader before
QUIZ-1166 moves the banks to `content/`. The reader keeps the bank folder in one place,
so the move changes one line of it.
**Discovered by:** a search of the skill scripts on 2026-12-21, for section E94.1
of the user's specification. `option-parallelism.mjs`, `question-friction.mjs` and
`short-form-stats.mjs` each define `parseQuestions`.

**Value alone:** a change to the bank format is made in one place, and each
script still works.

**Acceptance Criteria:**
- One module reads a bank file, and gives the setup, the question, the answers,
  the explanation, the tags and the intent of each question
- It keeps the displayed answers apart from the intent
- It gives the bank, the file and the index of each question
- The five scripts of `sharpening-quiz-questions` use it
- Each of the five prints the same output as before for one bank, and the ticket
  records that bank
- A survey bank that the reader does not support is reported, and is not read as
  empty
- The reader has a test

---

### QUIZ-1215 · Run rules with an id, a severity and JSON output
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `node domain/scripts/question-rules.mjs` runs QQ001, QQ008 and
QQ025. A rule is one `.mjs` file and one `.json` file in
`domain/scripts/question-rules/rules/`, and the README there says how to add one. All
11,345 questions take under one second, with 0 issues. QQ008 does not measure the short
form, as the skill says for this measure. With the short form it gives 100 warnings.
**Depends on:** QUIZ-1214
**Discovered by:** the user's specification on 2026-12-21, sections E94.1, E94.2
and E93.4.

The first three rules are the simplest: QQ001, a duplicate answer. QQ008, an
answer length far from the others, which `answer-length-stats.mjs` measures today.
QQ025, an answer that names the position of another answer.

**Value alone:** two answers that differ only in a capital letter fail a command.

**Acceptance Criteria:**
- Each rule has a stable id, a severity that a configuration file sets, and a
  documented example that passes and one that fails
- The severities are Error, Warning and Review
- The command takes a question, a file, a folder or all banks
- The command can check only the questions that changed against a git reference
- The output is text by default and JSON on a flag
- Each issue names the bank, the file, the index of the question and the field
- The same input gives the same output, and no rule calls an LLM
- The command exits 1 when an Error is present, and 0 for warnings only
- QQ001 fails two answers that are equal after capitals and punctuation are
  removed
- QQ025 fails an answer such as "Both of the above"
- A rule can be accepted for one question with a written reason, and the report
  shows the reason

---

### QUIZ-1216 · Find numeric answers that overlap or mix units
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `rules/numeric-answers.mjs` holds QQ002, QQ003 and QQ004.
"LiveBench" fails, and its corrected version passes. On all banks: 35 QQ002 Errors, 0
QQ003, and 140 QQ004, of which 112 have the severity Review. All 35 overlaps are true, and
QUIZ-1277 holds them. "About X" is one point, so it never gives an Error. A backward
range that ends at a plain 1, such as "5 to 1", reads as a ratio. Of 20 QQ004 issues, an
agent judged about 14 true, before the review of the epic added 47 for amounts in words.
**Depends on:** QUIZ-1215
**Discovered by:** the user's specification on 2026-12-21, section E94.3 and rules
QQ002 to QQ004. The fixture "LiveBench" of QUIZ-1198 has answer ranges that
overlap.

**Value alone:** a calibration question with two ranges that both hold the true
number fails a command.

**Acceptance Criteria:**
- The rule reads percentages, money, durations and plain numbers
- It reads "more than", "less than", "at least", "at most" and a range
- QQ002 fails two ranges that overlap
- QQ003 fails a range with a lower end above its upper end
- QQ004 warns when the answers use units that do not fit together
- It finds one number written in two formats
- It flags an approximate range with no clear ends, and a reference to chance with
  no number
- It tells a percentage from percentage points
- A numeric expression that it cannot read is reported for review, and is not
  treated as valid
- The fixture "LiveBench" fails, and its corrected version passes

---

### QUIZ-1217 · Find a key that is the only qualified or the only moderate answer
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `rules/qualified-key.mjs` holds QQ005, QQ006 and QQ007, and its
JSON file holds the two word lists. "Model stability" and "Privacy policies" each get a
warning. On all banks: 526 QQ005, 428 QQ006 and 405 QQ007. An agent judged 17, 20 and 17
of 20 true. An absolute word is in 18.2% of the distractors and in 4.8% of the keys. A
qualifier is in 13.4% of the keys and in 10.7% of the distractors.
**Depends on:** QUIZ-1215
**Discovered by:** the user's specification on 2026-12-21, section E94.4 and rules
QQ005 to QQ007. The skill names this tell as "lexical hedging bias", and checks it
by a skim.

**Value alone:** a bank shows how often a hedge marks its correct answer.

**Acceptance Criteria:**
- One list holds the absolute words and one holds the qualifiers, and both are in
  a configuration file
- QQ005 warns when the key is the only answer with a qualifier, an exception or a
  statement of uncertainty
- QQ006 warns when each distractor holds an absolute word and the key holds none
- QQ007 warns when the key is the only answer with a given punctuation mark
- The report gives the rate of qualifiers and of absolute words, for keys and for
  distractors
- The rule changes no text
- The fixtures "Model stability" and "Privacy policies" each get a warning

---

### QUIZ-1218 · Find vocabulary that only the stem and the key share
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `rules/shared-vocabulary.mjs` holds QQ009. On all banks it gives
864 warnings. An agent judged 17 of 20 true, and 18 of 20 in the 174 that the review added. "Rare" means
not in the fixed word lists of the JSON file. The criterion on a different term is met in
a narrow form: the three wrong answers end with one word that the key lacks. The rule
does not find a synonym or a different term in another position. It gives no warning
when a wrong answer has a word of the question that the key lacks, if that word is not common.
**Depends on:** QUIZ-1215
**Discovered by:** the user's specification on 2026-12-21, section E94.5 and rule
QQ009.

**Value alone:** a key that repeats a rare word of its question is found by a
command.

**Acceptance Criteria:**
- The rule measures the words that the question shares with each answer, with
  stop words left out
- QQ009 warns when a rare word or a phrase is in the setup or the question and in
  the key only
- It warns when the key restates the question
- It warns when one answer uses a different term from the other three for one
  thing
- The report gives the overlap for one question and for a whole bank
- The thresholds are in the configuration file

---

### QUIZ-1219 · Find sentences that are hard to read, and answers too short to mean one thing
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `rules/readability.mjs` holds QQ010, QQ013, QQ015, QQ016 and
QQ017. QQ015 reads the counts of `stem-stats.mjs`, and also holds the warning on dense
technical terms. On all banks: 339 QQ010, 27 QQ013, 248 QQ015, 48 QQ016 and 84 QQ017. An
agent judged 15 of 20, 20 of 27, 18 of 20, 20 of 20 and 10 of 20 true. The report gives
the sentence length of each part and a reading grade, and the grade decides nothing. QQ017 is
narrower than its criterion: it finds a short answer whose two parts have no joining word. It
does not test for a clause, because 8,922 questions have a short noun phrase as an answer.
**Depends on:** QUIZ-1203, QUIZ-1215
**Discovered by:** the user's specification on 2026-12-21, section E94.6 and rules
QQ010, QQ013 and QQ015 to QQ017. `stem-stats.mjs` already counts sentence length,
commas and subordinate clauses.

**Value alone:** a compressed answer such as "It improves, imperfectly" is put in
front of a reviewer.

**Acceptance Criteria:**
- The rule measures sentence length apart for the setup, the question, the
  answers and the explanation
- QQ010 warns on an acronym that the question does not define and that a list of
  known acronyms does not hold
- QQ013 warns on a double negative
- QQ015 warns on a sentence with too many subordinate clauses or parentheses, and
  reuses the counts of `stem-stats.mjs`
- QQ016 warns on a question past the budget of its format in QUIZ-1203
- QQ017 sends a very short answer to review when its words do not form a clause
- It warns on a dense run of technical terms
- It leaves code blocks and math out of the prose counts
- It prints a reading measure, and no single grade decides a result

---

### QUIZ-1220 · Nominate candidates for the semantic review
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-22. The nomination rules below. The user moved the last criterion, the
precision against the set of QUIZ-1199, to QUIZ-1200.
**Built on 2026-12-22.** `rules/review-candidates.mjs` holds QQ011, QQ012,
QQ020, QQ022, QQ023, QQ024 and QQ026, each with severity Review. One agent, who was not
blind, read a sample for each rule and judged 14 to 17 of 20 true, and 20 of 30 for QQ022.
QQ024 is a count. QQ020, QQ023 and QQ026 find one part of their defect. A question that
two rules or more nominate says so in its message: 233 questions. The review of the epic made
QQ011 and QQ020 wider, to 619 and 280 questions. QUIZ-1290 removed QQ011 on 2026-12-23.
Four ids have no rule, because no signal found a true defect in more than about one of
four questions: QQ014 (3 of 11), QQ018 (5 of 20), QQ019 (5 of 20, and 8 of 40 by chance)
and QQ021 (2 of 20). The blind review finds those defects. The precision against the set
of QUIZ-1199 is a criterion of QUIZ-1200 now, because the set does not exist.
**Depends on:** QUIZ-1215
**Discovered by:** the user's specification on 2026-12-21, section E94.2, the
rules with severity Review.

A script cannot confirm that a scenario adds nothing. It can name the questions
where that is likely, so a reviewer agent reads those first.

**Value alone:** a paid review starts with the questions that are most likely to
be defective.

**Acceptance Criteria:**
- QQ011 and QQ012 warn on research or a benchmark that the question does not
  identify
- QQ014 nominates a pronoun with two possible referents
- QQ018 to QQ023 nominate answers of mixed category, a weak distractor, missing
  context, two defensible answers, a scenario that adds nothing and an evidence
  mismatch
- QQ024 warns when one bank repeats one question template too often
- QQ026 nominates a question that shares a key fact with its explanation only
- Each nomination has severity Review, and never blocks alone
- A semantic defect that a review confirms can still block a question
- Moved to QUIZ-1200 on 2026-12-22, by decision of the user: the precision of each
  nomination rule against the set of QUIZ-1199

---

### QUIZ-1277 · Separate the answers of 35 questions that overlap
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** The 35 questions have new text in 28 bank files, and QQ002 gives no Error with
no accepted exception. Each one keeps its position, tier, topic tags and first claim, and
passes the blind, evidence scope, explanation and objective reviews
(`docs/question-quality/reviews/`). One criterion is not met: each objective changed. The
first drafts kept the objective, and the blind review rejected all 35, because nobody can
reason to the number of an unknown study. `docs/notes/2026-12-22-quiz-1277-objectives.md`
gives each old and new objective. It also says that 30 of the 35 are probably easy.
**Depends on:** QUIZ-1216
**Discovered by:** rule QQ002 on 2026-12-22, on all 11,345 bank questions. I read the
results, and each overlap is true. The review of E94 found the 35th.

A player who picks "Over 90 percent" also picks a value of the key "Over 15 percent", so
the key and a wrong answer can both be true. In 24 of the 35, the key overlaps. In 11,
only two wrong answers overlap. The command below lists them, and `check-questions`
does not run this rule, so no build fails today.

    node domain/scripts/question-rules.mjs --rule QQ002

**Value alone:** no question of the app has two numeric answers that can both be true.

**Acceptance Criteria:**
- The command gives no Error, and no question is accepted without a reason
- Each corrected question keeps its position, its objective and its claim
- Each corrected question passes the checks of step 5 and the reviews of
  `docs/question-quality/workflow.md`

---

### QUIZ-1278 · Old explanations speak of an answer that the player does not see
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-22. I corrected 529 explanations in the four files of
`domain/src/dev-questions/`. The new rule QQ032 finds an answer named by its letter and "the
near miss": 854 warnings on 528 questions before, and 0 now. It does not find an answer
named by its position. One sentence of `mid-level-developer.ts` #20 had that. Each changed
explanation passes the explanation review: 452 in the first run, 76 after a correction and
the last one after a second correction. **Exception, by decision of the user on
2026-12-22:** the skill asks for one fresh agent for each explanation, and here one fresh
agent read 24 to 26 of them. No agent reviewed its own text. The doubtful questions that the
writers and the reviewers found are in QUIZ-1282.
**Discovered by:** the agent of QUIZ-1220 on 2026-12-22. I confirmed it with a search.

Four files in `domain/src/dev-questions/` hold 503 lines with "near miss", which was the
name of an answer in the slot `d`. The app removed the slots `d` and `f`, so no player
sees that answer. In `mid-level-developer.ts`, some explanations also name an answer by
its letter, such as "option b" or "option f". The app shuffles the answers, so a letter
points to a different answer for each player.

**Value alone:** a player who reads the explanation can match each sentence to an answer
on the screen.

**Acceptance Criteria:**
- No explanation names an answer by its letter
- No explanation speaks of an answer that the question does not have
- A rule of `question-rules.mjs` finds both cases, and the ticket gives its count
- Each changed explanation passes the explanation review of `reviewing-question-clarity`

---

### QUIZ-1279 · Small gaps stay in the question rules
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit `8715f5f6`. Each case has a test. Counts on the 11,345
questions, before and after: QQ004 140 and 156, QQ005 526 and 558, QQ010 339 and 349, QQ012
104 and 145, QQ013 27 and 24, QQ015 248 and 248. About 10 of the 101 new warnings look false
to the agent that wrote the change. QQ013 keeps one of the four cases, "does not state it is
not answerable", because a true double negative has the same form. An approval of an
explanation (QQ031) now also depends on the claim ids. Two question lists in one file are an
error, and an import line inside a template stays. The command has a test with an accepted
question. The mutation score of `numeric-answers.mjs` went from 76.5% to 84.0%, and its
other survivors are not classified.
**Discovered by:** the adversarial review of E94 on 2026-12-22
(`docs/notes/2026-12-22-e94-adversarial-review.md`). A second agent confirmed each one.

A rule is silent in these cases:

- QQ004: "An hour" is not a number, in about 32 answers. It also misses mixed units when
  words stand beside the number, in 8 questions.
- QQ005: "can" after a noun is not a qualifier, in about 40 questions. A plain `can` in the
  list is wrong, because "an error that a client can query" is an ability.
- QQ010: "SLO report" and ", a page wakes" count as definitions, in about 12 questions.
- QQ012: each word with a capital, such as JavaScript, counts as the name of the benchmark.
  In a sample of 20 silent questions, about 16 had no name.
- QQ031: an approval stays when only the evidence claims change.

A rule is wrong in these cases:

- QQ013: one negative in each of two clauses gives a warning, in 4 of 27.
- QQ015: a block of code joins two sentences. No bank has one today.

The reader uses only the first of two lists in one file, and it changes an import line
inside a template literal. No bank has either. No command test has an accepted question,
and some mutants of `numeric-answers.mjs` still pass its tests.

**Value alone:** each corrected case is one more defect that a command finds, or one false
warning less.

**Acceptance Criteria:**
- Each case above has a test, or this ticket says why the rule keeps it
- The ticket gives the count of each changed rule before and after

---

### QUIZ-1281 · A ledger reference names a wrong answer that no question gives
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** The reference is correct now, because the rewrite of QUIZ-1277 gave the
question a wrong answer that states the belief. All 1,381 references with the role
`distractor` were read: 129 are wrong and 63 are doubtful
(`docs/notes/2026-12-22-distractor-references.md`). QUIZ-1284 holds their correction.
**Discovered by:** the author agent of QUIZ-1277 on 2026-12-22. I confirmed it in the old
and in the new text of the question.

In `docs/research/practice/security.md`, the folklore row security-55 says that
character-class rules give stronger passwords than length rules. Its `Questions` cell holds
`penetration-tester.ts#30:distractor`. The four answers of that question are minimum
lengths, so no wrong answer states the belief. Nobody looked for the same defect in the
other references with the role `distractor`.

**Narrowed on 2026-12-22.** QUIZ-1277 rewrote the question, and one wrong answer now says that
strong passwords need a digit and a symbol. So the reference is correct. The same rewrite made
`senior.ts#83:distractor` of ai_security-84 wrong, and I removed it. I read the four `distractor`
references to the 35 questions of QUIZ-1277. The other two are correct. Nobody read the rest.

**Value alone:** the folklore coverage of the ledger counts only beliefs that a player sees.

**Acceptance Criteria:**
- The reference is gone, or an answer of the question states the belief
- The ticket says how many other `distractor` references were read, and how many are wrong

---

## E95 — Independent Question Clarity Review

A new question is read by an agent that does not know the key, so an ambiguous
question is found before a player meets it.

`adversarial-pr-review` already runs fresh agents in two passes on a diff. No
skill does that for a question. The key reviews of the bank depth epics were read
by an agent that saw the key.

**The measure.** A reviewer that never saw the key picks an answer, and a
disagreement with the key is on record.

### QUIZ-1221 · Write the blind form of a question, with a seeded shuffle
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit 49e2406d. `npm run blind-questions -- <bank file> --out
<folder> [--seed <text>] [--only 3,7]` in `domain/` writes `blind.json` and `key.json`.
`domain/scripts/checks/blind-form.ts` orders the four answers by the sha1 hash of the
seed, the question key and the slot, so one seed gives one order. Each file records the
seed. `domain/tests/blind-form.test.ts` has 7 tests, and one proves that the blind form
holds no slot name, key, explanation, citation, claim, intent or tag. Mutation of
`blind-form.ts`: 28 of 28 killed.
**Discovered by:** the user's specification on 2026-12-21, section E95.1.
**Dependency removed 2026-12-22:** the ticket depended on QUIZ-1214. The script reads
a bank file with the loader of the domain (`domain/scripts/load-bank.ts`), so it does
not need the shared loader of QUIZ-1214.

In a bank file the key is always the slot `c`. A reviewer that reads the file
knows the answer from the field name.

**Value alone:** a person or an agent reads a question exactly as a player does.

**Acceptance Criteria:**
- A script writes the setup, the question and the four answers of a question
- The answers are in a shuffled order, with new labels
- The output holds no slot name, no key, no explanation, no citation, no claim,
  no intent and no tag
- The map from the new labels to the slots is written to a separate file
- A seed makes the shuffle repeatable, and the output records the seed
- A test proves that the output for one question holds none of the removed fields

---

### QUIZ-1222 · Review a blind question in a fresh agent, with structured output
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22. The skill `.claude/skills/reviewing-question-clarity/` has
`SKILL.md`, the brief `references/reviewer-brief.md` (`reviewer-brief-1`),
`scripts/review-schema.mjs` and `scripts/reveal-reviews.mjs`, with 26 tests. The review
has five fields more than the interface above, because the criteria ask for them:
`paraphrase`, `givenInformation`, `selectedReason`, `secondReadWords` and
`answerShownByForm`. A finding also has a `category`, one of the nine requirements of
`precedence.md`. `reveal-reviews.mjs` reads `key.json` only when each review passes the
schema, and `--count` counts by bank, topic and category. Evaluation on the ten
fixtures, model sonnet, one run for each cell, graded by nine fresh agents against the
11 defects that a reader with no key can see: 9 of 11 with the brief, 8 of 11 with a
plain prompt. The ten reviews with the brief passed the schema on the first run, and
each reviewer chose the key. So the brief adds little recall, and its value is the
structured review that the scripts can check and count. Both prompts missed the
statistical term of AI productivity and the short answers of Ambiguous tickets. The
reviews are in `docs/question-quality/reviews/fixtures/reviewed-questions/`. QUIZ-1264
holds the limit of this evaluation: no good question is in the set.
**Depends on:** QUIZ-1221
**Discovered by:** the user's specification on 2026-12-21, sections E95.2 and
E95.5. The user chose fresh Claude Code agents as the reviewer on 2026-12-21.

This ticket makes the skill `reviewing-question-clarity`.

```typescript
interface QuestionReview {
  questionKey: string;
  promptVersion: string;
  inferredObjective: string;
  selectedAnswer: string;
  confidence: number;
  missingContext: string[];
  defensibleAnswers: string[];
  assumptions: string[];
  findings: ReviewFinding[];
  verdict: "keep" | "reword" | "replace" | "escalate";
}
```

**Value alone:** one question gets a second opinion from a reader that cannot see
the answer.

**Acceptance Criteria:**
- The skill sends the blind form of each question to a fresh agent, with no
  history of how the question was written
- The reviewer paraphrases the question, and states what it appears to test
- The reviewer lists the information that is given and the information that is
  missing
- The reviewer picks an answer, gives the reason and gives a confidence
- The reviewer names the words that need a second read, and an answer that its
  form alone gives away
- The review is written to a file before the key is revealed
- The output is JSON of the shape above, and a schema validates it
- Each finding names the part of the question, a severity, an explanation and a
  recommendation
- The results can be counted by bank, by topic and by defect category
- A skill evaluation on the fixtures of QUIZ-1198 runs in fresh agents

---

### QUIZ-1264 · The blind review gave no fixture the verdict `keep`, and no good question measures it
**Type:** Spike | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `docs/question-quality/fixtures/corrected-questions.ts` holds the ten
corrected versions, and the user approved nine. `reviewer-brief-4` gave `keep` to 4 of 10 on
its first pass and to 9 of 10 after more drafts. The user approved Privacy policies later on
the same day, with its known weak point.
**Discovered by:** the skill evaluation for QUIZ-1222 on 2026-12-22. Ten fresh
reviewers read the ten fixtures of QUIZ-1198, and each one gave `reword` or `replace`.

Each fixture has a known defect, so ten verdicts that are not `keep` are correct.
But the fixture Regenerated tests has no defect that a reader with no key can see, and
its reviewer wrote two major findings. Seven of the ten reviews have a
`guess-resistance` finding and eight have a `sufficient-information` finding. No
question that a person approved is in the set. So the evaluation shows that the
reviewer finds defects, and it does not show that the reviewer passes a good question.
A reviewer that fails each question gives the same result.

`reviewer-brief-2` gave ten verdicts of `reword` on the same day. It also said for ten of
ten questions that a reader can answer with no knowledge of the concept. So that flag
does not separate a good question from a bad one either.

**Measured on 2026-12-22**, model sonnet, one fresh agent for each question. The two
sets are `reviewed-questions.ts` and `corrected-questions.ts` in
`docs/question-quality/fixtures/`. The reviewer chose the key in each review.

| Brief | `keep`, originals | `keep`, corrected | No-knowledge flag, corrected |
|---|---|---|---|
| 3 | 0 of 10 | 0 of 10, first draft | 7 of 10 |
| 4 | 1 of 10 | 4 of 10, second draft | 7 of 10 |
| 4 | not run again | 6 of 10, third draft of six | 7 of 10 |
| 4 | not run again | 7 of 10, fourth draft of four | 7 of 10 |
| 4 | not run again | 9 of 10, fifth draft of three | 7 of 10 |

The brief changed two times. The target of eight is reached after five drafts, and each
new draft answered the findings of the review before it. So the first pass of brief 4, 4 of
10, is the honest measure of a new question, and 9 of 10 is the result of the work loop.
Privacy policies has a real `major` finding: its key is the only broad and skeptical answer.
AI productivity got a second review, because the first one stated a factual defect. The
ledger row supports the key, so the investigation cleared it.

**The user approved nine on 2026-12-22,** and Privacy policies later on the same day.

**Value alone:** a `reword` verdict is worth the time to read, because a good
question gets `keep`.

**Acceptance Criteria:**
- The fixtures of QUIZ-1198 hold the corrected versions that the user approved
- A fresh reviewer reads each corrected version with the current brief
- The ticket records how many corrected versions got the no-knowledge flag of QUIZ-1209
- The ticket records how many corrected versions got `keep`
- If fewer than eight of ten got `keep`, the brief changes, `promptVersion`
  changes, and the two sets run again

---

### QUIZ-1270 · Three gaps stay in the second reviewer brief and its counter
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit 72c5b7c7. `missingContext` is gone, and `assumptions` is the
only place for a missing fact. The schema rejects `keep` with a missing fact that changes
the answer, which is the rule of QUIZ-1211. `--count` prints one count for each brief version.
**Discovered by:** the adversarial review of E91 and E92 on 2026-12-22
(`docs/notes/2026-12-22-e91-e92-adversarial-review.md`). No refuter read these cases.

- The brief asks for `missingContext` and for assumptions of the kind `prior-knowledge`,
  and one fact can go in both.
- The schema passes the verdict `keep` when `missingContext` has an entry and no
  assumption is `missing`.
- `reveal-reviews.mjs --count` adds one question again for each brief version. It reports
  20 reviewed questions for the 10 fixtures.

A change of the brief needs a new `promptVersion` and a new measurement, so this fits the
next run of QUIZ-1264.

**Value alone:** the count of reviewed questions is the count of questions.

**Acceptance Criteria:**
- The brief says which field holds a missing fact, and it is one field
- The schema gives a problem for `keep` with a missing fact
- `--count` counts one question once, or it prints one count for each brief version

---

### QUIZ-1223 · Make the reviewer defend each answer, and fail a question with zero or two defensible ones
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit 72c5b7c7 and the review fixes after it. `reviewer-brief-4` asks for
a defense of each of the four answers, with its assumptions, its standing (`defensible`,
`edge-case` or `wrong`) and the reason, and for the strongest competitor. It asks what
decides each comparing word. `review-schema.mjs` fails a question with zero or two
defensible answers, and it rejects `keep` for one. The block names the change that
resolves it. Brief 4 names 10 of the 11 visible defects of the fixtures, and brief 2
names 9 for the same grader. Review: `docs/notes/2026-12-22-e95-adversarial-review.md`.
**Depends on:** QUIZ-1222
**Discovered by:** the user's specification on 2026-12-21, sections E95.3 and
E92.3. Nothing checks that a key is true today, so each depth epic needs a key
read before it closes (`NOW.md`).

**Value alone:** a question with two correct answers is blocked, with the argument
for the second one written down.

**Acceptance Criteria:**
- The reviewer tries to build a reasonable argument for each of the four answers,
  from the given information only
- The reviewer names the strongest answer that competes with its choice, and the
  assumptions that make it correct
- The reviewer says whether those assumptions contradict the scenario
- Exactly one answer is fully correct under the stated conditions, or the review
  fails
- Each wrong answer has a written reason
- A question with "best", "most likely", "first" or "most effective" states the
  criterion, the evidence, the order or the outcome that decides it
- A defensible answer is not rejected because the author preferred another
- An unlikely exception is separated from a real ambiguity
- A confirmed ambiguity blocks the question, and the review suggests the change
  that resolves it

---

### QUIZ-1224 · Run a second review on a conflict, and send what is left to the user
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit 72c5b7c7 and the review fixes after it. `reveal-reviews.mjs` names each
question that needs a second blind review. `scripts/compare-reviews.mjs` compares the
answers, the objectives and the missing facts, and gives a status: `agreed`, `blocked`,
`to-investigate`, `cleared` or `for-the-user`. It exits 1 while a conflict has no
investigation. Run on the originals of the fixtures: four needed a second review, three
were blocked by both reviews, and the investigation of the fourth, Regenerated tests,
found a factual defect. No question went to the user. Review: `docs/notes/2026-12-22-e95-adversarial-review.md`.
**Depends on:** QUIZ-1223
**Discovered by:** the user's specification on 2026-12-21, section E95.4.

**Changed 2026-12-25:** E105 replaces one rule of this story. QUIZ-1325 removes the automatic `cleared` status of
`evidence-unknown-to-reviewer` for a scored question whose key needs a hidden study result.

**Value alone:** a single odd review does not decide the fate of a question.

**Acceptance Criteria:**
- Each new question gets one blind review or more
- A question with an ambiguous or a conflicting result gets a second review, in an
  agent that does not see the first
- The chosen answers, the inferred objectives and the missing assumptions of the
  reviews are compared
- A disagreement is recorded, and starts an investigation
- A disagreement alone does not mean that the key is wrong
- Agreement between reviewers does not override a confirmed factual defect
- A disagreement that stays open goes to the user, with both reviews

---

### QUIZ-1272 · The reviewer brief is stricter on `keep` than its schema in two cases
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit `7e38f0b1`. `reviewer-brief-7` and the schema have one rule
for a comparing word. The new field `removedByText` says if the text removes another
reading, and a `keep` with a reading that stays is a problem. On the two fixture sets it
gave 0 `keep` of ten defective questions and 6 of ten corrected ones in one run (version 6:
0 and 7). A fresh grader found 10 of 11 known defects in the reviews (version 6: 9 or 10).
**Discovered by:** the adversarial review of E95 on 2026-12-22
(`docs/notes/2026-12-22-e95-adversarial-review.md`). Both cases are in
`reviewed-questions-brief-4/reviews/7.json`, the one `keep` on a defective question.

- The brief says that a comparing word that nothing decides rules out `keep`. The schema
  and QUIZ-1223 also ask that the answer changes.
- The brief asks for a finding for each other reading that a change of the question
  removes. A `keep` with such a reading and no finding passes.

The first case needs new words in the brief. That is a new `promptVersion`, so do it with
the next measurement of QUIZ-1264. Do not reject each other reading: some name a reading
that the text already removes.

**Value alone:** a `keep` means the same thing in the brief and in the schema.

**Acceptance Criteria:**
- The brief and the schema give one rule for a comparing word that nothing states
- A reviewer says if the text already removes another reading, and `keep` fails if not
- The new brief is measured on the two sets of fixtures

---

### QUIZ-1273 · The review counter keeps the last result in folder order, and not the newest
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-22, commit `c259194c`. `results.json` holds the `date` of the run, and
`--count` keeps the newest result. A file with no date is the oldest. A test has the newer
result in the folder that comes first.
**Discovered by:** the adversarial review of E95 on 2026-12-22
(`docs/notes/2026-12-22-e95-adversarial-review.md`). One question with two
results in two folders `run-9` and `run-10` counts the result of `run-9`. No present data
shows it, because the 26 results of brief 4 have 26 different keys.

**Value alone:** the count of verdicts holds the present verdict of each question.

**Acceptance Criteria:**
- `results.json` holds the date of the run
- `reveal-reviews.mjs --count` keeps the newest result of a question in a brief version
- A test has the newer result in the folder that comes first

---

### QUIZ-1274 · The reviewer brief accepts two clearly wrong answers, and the writing rules do not
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `reviewer-brief-6` tells the reviewer to count the credible wrong
answers, and fewer than two is a `major` defect. That is the number in
`distractor-rules.md`. Measured on both sets, model sonnet: no defective question got
`keep`, and 3 of the 10 corrected questions did. Version 4 gave `keep` to 8 of the same
10. A blind grader found 9 of 11 defects named by version 6 and 10 by version 4, with one
borderline difference. Version 5 was measured and dropped. `SKILL.md` of
`reviewing-question-clarity` holds the results. QUIZ-1276 holds the four corrected
questions that have fewer than two credible wrong answers.
**Discovered by:** the work on QUIZ-1213 on 2026-12-22, which replaced the distractor rules
of `sharpening-quiz-questions`.

The category `distractor-quality` in `reviewer-brief.md` says that one credible wrong answer
is enough, and that the other two can be clearly wrong. `distractor-rules.md` asks for two or
more credible answers. So the blind review gives `keep` to a question that the writing rules
send back.

The brief has a version and a measurement on the ten fixtures. A changed line needs a new
version and a new measurement, so it is not part of QUIZ-1213.

**Value alone:** the writer and the reviewer of a question use one rule.

**Acceptance Criteria:**
- The brief and `distractor-rules.md` ask for the same number of credible wrong answers
- The new brief version is measured on the ten original and the ten corrected questions
- `SKILL.md` of `reviewing-question-clarity` holds the result

---

### QUIZ-1276 · Four corrected fixtures have fewer than two credible wrong answers
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-22. The user approved new wrong answers for the four questions, with a
new question sentence and setup for 3 and 5. Each of the four has a rationale for each
wrong answer, and each got `keep` from `reviewer-brief-6` in two runs of two. Questions 4,
9 and 10 got `keep` in a second run on the same text, so no finding repeated and their text
did not change. The present ten have ten `keep` verdicts, and questions 1, 6 and 7 have one
run each. The reviews are in
`docs/question-quality/reviews/fixtures/corrected-questions-brief-6-redraft/` and
`corrected-questions-brief-6-redraft-again/`. The user approved Privacy policies later on
the same day, as it is.
**Discovered by:** the measurement of `reviewer-brief-6` for QUIZ-1274 on 2026-12-22.

The user approved the ten corrected questions when the brief asked for one credible wrong
answer. Version 6 asks for two. It gave a `major` finding on `distractor-quality` to
questions 2 (API documentation), 3 (Recently released API), 5 (External guardrails) and
8 (Regenerated tests) in `docs/question-quality/fixtures/corrected-questions.ts`, in two
runs of two. In question 3, the dates in the setup make the answer "saw both names"
impossible. So the set of good questions does not follow the writing rules, and it cannot
show that the brief accepts a good question. Version 6 also gave `reword` to questions 4,
9 and 10 for other causes, in one run each.

**Value alone:** the good fixtures follow the rule that authors follow.

**Acceptance Criteria:**
- Each of the four questions has two or more credible wrong answers
- The user approves each changed question
- A fresh reviewer reads each changed question with the current brief
- Questions 4, 9 and 10 get a second run, and a finding that repeats is corrected
- `SKILL.md` of `reviewing-question-clarity` holds the new count of `keep`

---

## E96 — Evidence and Scenario Alignment

A question says what its evidence found, for the people and the conditions that
the evidence covers.

`validate-citation-wiring.mjs` checks that a reference resolves. It does not
check that the scenario of the question fits the claim. The fixture "Regenerated
tests" of QUIZ-1198 has tests that pass, on evidence about tests that fail.

**The measure.** A question that says more than its ledger row is blocked.

### QUIZ-1225 · Check a question against the population, condition and outcome of its ledger row
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22. Rule QQ029 in `domain/scripts/checks/question-check.ts` fails a
claim that is not in the ledger, a claim with no source as evidence of the key, and an
`evidence-interpretation` or `research-calibration` question that names no claim. The
"Evidence scope review" of `reviewing-question-clarity`, with `evidence-scope.mjs` and
`evidence-scope-brief.md`, compares a question with the boundary of its claim. In fresh
agents, the original "Regenerated tests" failed 2 of 2 runs, and the corrected version
passed 2 of 2. A question of another type can name no claim. The script reports it when no
ledger row names it.
**Depends on:** QUIZ-1222
**Discovered by:** the user's specification on 2026-12-21, section E96.1. The
generated citations hold a `boundary` for each claim, and no check reads it
against a question.

**Value alone:** a question that puts a finding in the wrong setting is found
before it ships.

**Acceptance Criteria:**
- Each research-backed question names a claim that is in the ledger, and the
  claim names one source or more
- Rule QQ029 fails a reference to a claim that does not exist
- A review agent reads the question beside the claim and its boundary, with the
  key visible
- It checks the population, the conditions, the measured outcome and the
  direction of the finding
- It checks that the question keeps the limits of the research, and claims no more
  certainty than the evidence
- A reference that resolves is not proof of agreement
- A question wider than its evidence is flagged
- The fixture "Regenerated tests" fails, and its corrected version passes

---

### QUIZ-1226 · Check an explanation against its key and its answers
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-22. Rule QQ031 in `domain/scripts/checks/explanation-check.ts` fails a
new or changed question with no explanation or no approved review of its present words. The
"Explanation review" of `reviewing-question-clarity` makes eight checks with the key
visible. The approval belongs to a hash of the words and the explanation, so each rewrite
removes it. In fresh agents, one run each, the review blocked a contradictory and a stale
explanation, approved one unchanged explanation and gave `revise` to another.
**Depends on:** QUIZ-1222
**Discovered by:** the user's specification on 2026-12-21, section E96.4. Step 6
of the skill warns that a rewrite leaves a stale explanation, and nothing checks
it.

**Value alone:** an explanation that contradicts the correct answer is blocked.

**Acceptance Criteria:**
- Each new technical question has an explanation
- The explanation says why the key is correct, and answers the strongest
  distractor
- It agrees with the displayed question and the displayed answers
- It separates what the evidence found from a practical inference
- It gives the limits of the research that matter, and the practical lesson
- It adds no premise that the answer needs
- A rewrite of a question removes the approval of its explanation
- A stale or a contradictory explanation blocks the question

---

### QUIZ-1227 · Flag a cause, a certainty or a population that the evidence does not support
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-22. Version 2 of `evidence-scope-brief.md` in `reviewing-question-clarity`
asks the reviewer for the design of the research (experimental, observational, benchmark, mixed
or unknown) and for the severity of five overstatements: a cause, an individual, a likelihood, a
diagnosis and a generalization. `evidence-scope.mjs` fails a question with a `material` one and
prints a `minor` one as a note. `docs/question-quality/fixtures/overstated-questions.ts` holds a
cause, an individual and a diagnosis fixture. In fresh agents, the corrected fixtures passed 4 of
4 runs and the defective and overstated ones failed 7 of 7. The diagnosis fixture failed on its
certainty, and its `diagnosis` was only `minor`. The runs are in
`docs/question-quality/reviews/fixtures/*-scope-2*`.
**Depends on:** QUIZ-1225
**Discovered by:** the user's specification on 2026-12-21, section E96.2. The
fixtures "Privacy policies" and "Replit debugging" of QUIZ-1198 each widen a
finding.

**Value alone:** a correlation that a question states as a cause is found.

**Acceptance Criteria:**
- The ledger row or the review says whether a claim is experimental or
  observational
- A correlation that a question states as a cause is flagged
- A result for a population that a question states as certain for one person is
  flagged
- A higher likelihood that a question states as a certainty is flagged
- A benchmark difference that a question uses to diagnose one failure is flagged
- A claim about one tool, about students or about a consumer product that a
  question applies to all tools, to professionals or to an enterprise product is
  flagged
- A conclusion that is materially overstated blocks the question

---

### QUIZ-1228 · Check a numeric answer against the number in the ledger
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-22. Rule QQ033 in `domain/scripts/question-rules/rules/ledger-numbers.mjs` compares a
numeric key with the numbers of its claim and of the boundary. It keeps the unit, the kind of change
and the whole that a share counts. An approximate answer passes within 20 percent of the measured
number, and for a percentage within 0.5 to 7.5 points. A miss is a Warning and not an Error, because
the one number of a claim can measure something else. Each case that the rule cannot decide goes to
review. On all banks it gives 2 Warnings (QUIZ-1285) and 465 Reviews. The 12 findings of the
adversarial review are fixed, and `docs/notes/2026-12-22-e96-adversarial-review.md` says how.
**Depends on:** QUIZ-1216, QUIZ-1225
**Discovered by:** the user's specification on 2026-12-21, section E96.3.

**Value alone:** a calibration question whose correct range does not hold the
measured number is found.

**Acceptance Criteria:**
- A numeric key is compared with the number in the claim or its boundary
- The unit and the denominator are kept
- A relative change is not confused with an absolute change, and a percentage is
  not confused with percentage points
- A documented tolerance decides whether an approximate answer passes
- The correct range holds the reported result, and no other range holds it
- A measurement names its date or version when that changes the result
- A claim with no number that a script can read goes to review

---

## E99 — Answer Leakage and Guessability Evaluation

A number says how often a player who knows nothing finds the key from the form of
the answers.

`answer-length-stats.mjs` flags one question at a time. No script says that the
longest answer is correct in 40% of a bank.

**The measure.** Each bank has a guess accuracy for each strategy, beside the 25%
of chance.

### QUIZ-1229 · Guess each key from the answers alone, with thirteen strategies
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-23. `node domain/scripts/guess-keys.mjs [bank ...] [--seed] [--json]` plays
thirteen strategies on one bank or on all banks. `domain/scripts/guessing/harness.mjs` holds
the key, and `strategies.mjs` gets the four answers only. A strategy that sees no
difference between the answers makes no choice. On all 11,345 questions with the seed
`guess-1`, "longest" is correct in 40.8%, "most punctuation" in 52.5% of 1,019 choices, and
"random" in 24.9%. "Longest" is the best strategy of 25 of the 28 banks. It is above 50% on
`observability-questions` and `devops-questions`. QUIZ-1230 adds the interval, so read
these numbers as a first look.
**Depends on:** QUIZ-1214
**Discovered by:** the user's specification on 2026-12-21, sections E99.1 and
E99.2.

The strategies pick: the longest answer, the shortest, the most qualified, the
least absolute, the most complete in grammar, the one with the most technical
terms, the one with the most punctuation, the one with a unique exception, the
most specific, the most moderate number, the most similar to the others, the most
different from the others, and one at random.

**Value alone:** one command says which bank a careful guesser beats.

**Acceptance Criteria:**
- The harness gives each strategy the four answers only, in a random order, with
  no slot name, question, setup, explanation or evidence
- Only the part that scores holds the key
- A seed makes a run repeatable
- The harness runs on one bank or on all banks
- Each strategy is measured apart, with the number of questions and the number
  where it made a choice
- A tie is broken at random with the seed, and never by position
- Each strategy has a test on a small fixed bank

---

### QUIZ-1230 · Report leakage with an interval, a sample size and the questions that cause it
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-23. `node domain/scripts/guess-keys.mjs` gives the accuracy, the coverage, the
difference from chance, a Wilson interval and an action for each strategy, and for each role, bank,
tier and topic. The interval holds for all twelve strategies together (Bonferroni). It does not
correct for the number of groups, and the report says so. An action needs 30 choices and an interval that is above
chance. For one bank, the report names the questions. `domain/scripts/guessing/thresholds.json` holds
the actions. Result with the seed `guess-1`: 26 of 28 banks have a pattern. 14 are Critical, 11 are
Revise first and 1 is Investigate. "Longest" is the strongest strategy of most of them.
**Depends on:** QUIZ-1229
**Discovered by:** the user's specification on 2026-12-21, section E99.3.

| Guess accuracy | Action |
|---|---|
| Up to 30% | Monitor |
| 30% to 35% | Investigate |
| 35% to 45% | Revise first |
| Above 45% | Investigate as critical |

Thirteen strategies on a small bank give one high number by chance. A report with
no interval sends a person after noise.

**Value alone:** a person knows which bank to revise for leakage, and which
questions to open.

**Acceptance Criteria:**
- Each strategy reports its accuracy, its coverage, the accuracy of chance and the
  difference
- Each accuracy has a confidence interval
- The evaluation corrects for the number of strategies that it tried
- The results are given by role, by bank, by topic and by tier
- The report names the questions that carry a pattern
- A sample too small for a conclusion is labelled as such
- The thresholds above are in the configuration file
- One lucky strategy on a small sample does not fail a bank

---

### QUIZ-1231 · Prove that the key appears in each position equally
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-23. `domain/tests/answer-positions.test.ts` draws 4,000 questions with a seed from each of
the three questioners that shuffle a key: `TieredQuestioner`, `FolkloreQuestioner` and
`GradeTheClaimQuestioner`. Each of the four stored slots is at each displayed position between 900
and 1,100 times, and 1,000 is the average. No production code changed, because the shuffle was fair.
Five defects put into the code by hand each made one of the tests fail.

What the tests proved before:
- **Each position:** proved in part. `tiered-questioner.test.ts` counts the table of 24 orders, but
  nothing drew from it. The other two questioners had no test of the position.
- **Equal over a simulation, and no effect of the stored slot:** not proved.
- **The key and the explanation stay together after a shuffle:** proved in part. A test scored one
  question for each questioner, and none compared the texts of many questions.
- **The order differs between sessions:** not proved.

`RoleTrackQuestioner` passes on the order of a branch, so it has no order to test. The app has no
feedback for one distractor. A question has one explanation, and the test covers that.
**Discovered by:** the user's specification on 2026-12-21, section E99.4.
`tiered-questioner.test.ts` and `role-track-questioner.test.ts` test the shuffle,
and the ticket starts with a read of what they prove.

**Value alone:** a player cannot gain from "the third answer is usually right".

**Acceptance Criteria:**
- The ticket lists which criteria below the existing tests already prove
- The key can appear in each of the four positions
- Over a large seeded simulation, each position holds the key about equally
- The stored slot of the key does not decide its displayed position
- After a shuffle, the key, the explanation and the feedback of each distractor
  still belong to the correct answer
- The order differs between sessions
- A test covers each criterion with a seed

---

## E98 — Question Quality Scoring and Revision

A reviewed question has a score and a verdict, so a person knows what to revise
first and whether a revision helped.

**The measure.** The same question, reviewed before and after a revision, has two
scores on one rubric.

### QUIZ-1232 · Score a reviewed question from 0 to 100 on one rubric
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-23. `docs/question-quality/rubric.md` defines the eight dimensions, each with
three examples, and `rubric.json` holds the version and the weights. `score-reviews.mjs` of
`reviewing-question-clarity` turns the recorded reviews into 0 to 100, with a reason for each
lost point, and no agent gives a number. `--compare` refuses two rubric versions.
`domain/tests/question-rubric.test.mjs` fails when the weights do not sum to 100. Each of the
65 review folders of `reviewer-brief-7` has a `scores.json`. A question with no evidence scope
review gets 85 at most, and the score says why. Reviews of an older brief have no score,
because they do not fit the present schema. Measured in fresh agents, model sonnet, one run
each: the new review skill gave the scores of the script, and the old one made its own weights
and scores. Two rewrites with the new authoring skill and two with the old one showed no
visible difference. Both link to the same rubric.
**Depends on:** QUIZ-1223, QUIZ-1225
**Discovered by:** the user's specification on 2026-12-21, section E98.1.

| Dimension | Points |
|---|---:|
| Question clarity | 20 |
| Sufficient context | 15 |
| Exactly one defensible answer | 20 |
| Distractor quality | 10 |
| Practical relevance | 10 |
| Evidence alignment | 15 |
| Natural language | 5 |
| Resistance to guesses | 5 |
| **Total** | **100** |

**Value alone:** two questions can be compared, and one question can be compared
with its earlier version.

**Acceptance Criteria:**
- One rubric document defines each dimension, with a poor, an acceptable and an
  excellent example
- The weights are in a configuration file, and a check fails if they do not sum
  to 100
- Each reviewed question gets a score from 0 to 100
- Each deduction has a written reason
- Each result names the rubric version
- The authoring skill and the review skill link to the same rubric
- A score before a revision and a score after it use the same rubric version, or
  the comparison is refused

---

### QUIZ-1233 · Give a verdict from the score, and fail on a mandatory defect
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-23. `verdict-reviews.mjs` of `reviewing-question-clarity` writes one verdict and
its reason for each reviewed question. The limits are `bands` in `rubric.json`. Ten critical
defects override the score, and `rubric.md` says what confirms each one. A question that needs
a second review or an investigation has no verdict. An adversarial review in fresh agents found
three defects of the script, and each has a fix and a test. One was a comparison older than its
reviews, which hid a critical defect. The recorded folders have no `verdicts.json`, because 44 of
the 90 scored questions need a second review first.
**Depends on:** QUIZ-1232
**Discovered by:** the user's specification on 2026-12-21, sections E98.2 and
E98.3.

A question with 92 points and two correct answers is not a good question. A
score alone hides that.

**Value alone:** each reviewed question has one of four next steps.

**Acceptance Criteria:**
- 90 to 100 gives keep, and 80 to 89 gives keep with small improvements
- 70 to 79 gives reword, and below 70 gives a large revision or a replacement
- A confirmed critical defect overrides the score
- The critical defects are: two defensible answers, no defensible answer, a key
  that is factually wrong, missing necessary context, evidence that contradicts
  the key, a material misstatement of the research, numeric ranges that overlap,
  an explanation that contradicts the key, a premise that is not disclosed, and an
  objective that differs materially from the written one
- A question inside its word budget, or with no deterministic flag, still gets a
  semantic review
- A factual disagreement that stays open gives escalate
- The review explains its verdict

---

### QUIZ-1234 · Revise and review again, and stop after three tries
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-23. `revision-loop.mjs` and `references/author-brief.md` of
`reviewing-question-clarity` keep the original, give the findings to a fresh author, and compare
each draft with the original. Three failed drafts go to the user. One real loop ran in fresh
agents: `llm-apis-questions/senior.ts` #90 went from 67 to 93 points in one draft, and it is in the
bank. The records are in `docs/question-quality/reviews/llm-apis-questions/senior-90-loop`. Its
reviewer says that general reasoning still gives the answer. The adversarial review found that the
loop accepted a draft whose setup or explanation changed after its review. That and four other
defects have a fix and a test. No real loop needed a second draft, so only tests cover that path.
**Depends on:** QUIZ-1208, QUIZ-1233
**Discovered by:** the user's specification on 2026-12-21, section E98.4.

The gate loop of `sharpening-quiz-questions` moves a flag from one gate to the
next. A loop with no limit and no memory of the original can run forever, or end
with a worse question.

**Value alone:** a question with a reword verdict is fixed with no person in the
loop, or it reaches a person with its history.

**Acceptance Criteria:**
- The author agent receives the findings of the review, and addresses each one
- The revision keeps the objective and the necessary context of the intent
- The revision passes the deterministic rules and the evidence check
- A fresh reviewer, which sees no earlier review, reads the revision
- The original and the revised scores are recorded, with the defects that were
  resolved and the defects that were introduced
- The loop stops after three failed tries, and the question goes to the user
- A revision with a lower score never replaces an approved question
- The original question is kept for comparison

---

### QUIZ-1291 · Make the score script refuse a wrong scope folder and two versions of the evidence brief
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-23. `score-reviews.mjs` refuses a `--scope` folder with no result for the
questions, and keeps `scores.json`. `scores.json` holds `scopePromptVersion`. `--compare` leaves out
the evidence for two versions of that brief, and names each question that only one side holds.
The check of the second reviews and the rule for a cleared conflict moved from
`verdict-reviews.mjs` to `scoreFolder`, so both scripts give one score. All 65 recorded folders
were scored again: no score changed, and 37 files got the version.
**Depends on:** QUIZ-1232
**Discovered by:** the adversarial review of E98 on 2026-12-23. A second fresh agent reproduced
each defect.

`score-reviews.mjs` reads a `--scope` folder with no `scope-results.json` as "no review exists". A
typing error took `vibe-coding-questions/staff-1` from 96 to 81 points, with exit 0, and replaced
its `scores.json`. `verdict-reviews.mjs` refuses such a folder already.

`--compare` does not know the version of the evidence scope brief. Version 2 takes points for an
overstatement, and version 1 does not look for one. 41 recorded folders have version 1, and 7
have version 2. The revision loop compares through the same function.

**Value alone:** a lower score always has a cause in the question, and not in the command.

**Acceptance Criteria:**
- A `--scope` folder with no result exits 1, and `scores.json` stays as it is
- `scores.json` names the version of the evidence scope brief
- A comparison of two versions of that brief is refused, or leaves out the evidence dimension and
  says so
- `--compare` names each position that only one side holds
- A conflict that an investigation cleared gives the same score as in `verdict-reviews.mjs`

---

## E97 — Question Diversity and Practical Application

A quiz tests whether a developer can apply knowledge to a real situation, and not
only whether they remember a research number.

The short form has two answer shapes today, a next move and a magnitude. Many
questions ask what a study measured. The fixture "Replit debugging" of QUIZ-1198
has a workplace scenario that changes nothing about the answer.

**The measure.** A bank reports its mix of assessment types, and a role test of
ten questions holds one calibration question at most.

### QUIZ-1235 · Teach the authoring skill six assessment types, with three examples each
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-22. `references/assessment-types.md` and
`examples/assessment-types.ts` in `sharpening-quiz-questions` hold six types, with 18
worked examples and examples that fail. The objective step of
`reviewing-question-clarity` has the flag `different-type`, in `objective-brief-2`. The
one place for a seventh type is `ASSESSMENT_TYPES` in `domain/src/question-intent.ts`,
and `validate-question-skills.mjs` fails until the skill teaches it. The evaluation in
fresh agents, three tasks and one run each, gave 34 of 36 checks for the new skill and 31
of 36 for the old one, so the effect is small. Two examples changed after it. No blind
review of the 18 examples ran.
**Depends on:** QUIZ-1207
**Discovered by:** the user's specification on 2026-12-21, section E97.1.

The six types are practical application, diagnosis and troubleshooting,
conceptual understanding, prediction, evidence interpretation, and research
calibration.

**Changed 2026-12-25:** E105 replaces one rule of this story. A `research-calibration` question that asks for a result which the
setup does not give cannot be scored. QUIZ-1326 changes the type guide and its examples.

**Value alone:** an author who wants a diagnosis question has three good examples
and a list of the ways it fails.

**Acceptance Criteria:**
- The authoring skill has instructions for each of the six types
- Each type has three worked examples in the four-answer format, and documented
  examples that fail
- The intent of a new question names one of the six
- The review skill checks that the stated type fits the question
- A seventh type can be added in one place, and the ticket names that place
- A skill evaluation in fresh agents shows the effect of the edit

---

### QUIZ-1236 · Report the type distribution of a bank against its target
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-24. `node domain/scripts/question-types.mjs [<bank> ...]` reports the count
and the share of each type, the unclassified questions, and the types under and over the target. With no
bank it reads all banks and the three roles. `domain/scripts/question-types/targets.json` holds the
target, and a role, a branch or a quiz type can have its own. A difference of less than one question is
on target. The authoring skill runs the command before a new round, and says that the claim and the
objective come before the target. 36 questions of all banks have a type today, so most banks report
nothing but the order of the target.
**Depends on:** QUIZ-1214, QUIZ-1235
**Discovered by:** the user's specification on 2026-12-21, section E97.2.

| Assessment type | First target for a role test |
|---|---:|
| Practical application | 30% |
| Diagnosis and troubleshooting | 25% |
| Conceptual understanding | 20% |
| Prediction | 10% |
| Evidence interpretation | 10% |
| Research calibration | 5% |

The existing questions have no type. The report counts them as unclassified until
E103 gives them one.

**Changed 2026-12-25:** E105 replaces one number of this story. QUIZ-1238 removes the 5% target for scored research calibration.

**Value alone:** an author knows which type a bank lacks before they write the
next round.

**Acceptance Criteria:**
- A configuration file holds the target, and a role, a branch or a quiz type can
  have its own
- One command reports the share of each type in a bank, and the count of
  unclassified questions
- It names the types that are under and over the target
- A small bank gets a tolerance for the effect of whole numbers
- The authoring skill reads the report, and writes the types that are short first
- A target never overrides factual correctness or the coverage of objectives

---

### QUIZ-1237 · Write the rules for a workplace scenario and for a calibration question
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-24. `references/scenario-and-calibration-rules.md` in `sharpening-quiz-questions`
holds eight rules, each with a valid and an invalid example. The three calibration examples of
`examples/assessment-types.ts` now name their study and its year. Rule QQ022 existed already: the command
finds the defect only for a measured result, so the author does the test by hand and writes the id in the report.
One fresh agent wrote three questions with each version of the skill, and one blind grader read them: 7 of
8 checks for the new skill and 4 of 8 for the old one. Two questions of the new skill were sums on the
numbers of the setup. A rule and a ninth check against that came after the run, and no run tested them.
**Depends on:** QUIZ-1235
**Discovered by:** the user's specification on 2026-12-21, sections E97.3 and
E97.4. The fixtures "Replit debugging" and "LiveBench" of QUIZ-1198 show both
defects.

**Changed 2026-12-25:** E105 replaces two rules of this story. Reasoning from the facts of the setup can reach the key with no
other knowledge, and a scored question cannot ask for a hidden measured result. QUIZ-1326 changes the rules file.

**Value alone:** a scenario is in a question because the answer depends on it.

**Acceptance Criteria:**
- A workplace scenario is one that the role knows, with a real problem and its
  constraints
- It asks for a decision, a diagnosis, a prediction or an interpretation
- The answer or its reading changes when the scenario is removed, and a scenario
  that fails this test is flagged as rule QQ022
- A practical question does not ask for a publication date, a researcher name or
  an exact statistic
- A calibration question names the study, the benchmark or the experiment
- It names the population, the outcome and the time span
- Its answer ranges differ by an amount that matters, and ask for no more
  precision than the evidence has
- Its explanation gives the measured result, and says why a developer cares
- Each rule has one valid and one invalid example

---

### QUIZ-1238 · Draw a mix of types in a role test
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1160, QUIZ-1236, QUIZ-1324, QUIZ-1325
**Discovered by:** the user's specification on 2026-12-21, section E97.5.

`role-track-questioner.ts` draws by branch and by tier. It does not know the type
of a question, so one sitting can hold four calibration questions.

Start this ticket when the report of QUIZ-1236 shows that half of the questions
of one track carry a type. Before that, the rule has too little to draw from.

**Changed 2026-12-25:** E105 wins over this story. A key that needs a hidden study result cannot score a player, so a role test
holds no such calibration question. Two questions can use one finding when their objectives or situations differ.

**Value alone:** a role test of ten questions feels like work, and not like a
research quiz.

**Acceptance Criteria:**
- A role test of ten questions holds no scored question whose key needs a study result that the setup does not give
- An ungraded prediction is not one of the ten questions
- It holds five or more practical or diagnosis questions, where the banks have
  them
- A sitting avoids two questions with one objective and one scenario, and a run of one template. It can hold two
  questions on one claim
- A question with no objective mapping falls back to the claim for this rule
- The branch coverage of the role test does not change
- A bank with too few typed questions falls back to the draw of today, and the
  rule is documented
- Tests prove the behavior across several seeds, with literal expected values
- The rule is a pure function in `domain/src`, and the caller passes the random
  source in

---

## E102 — Question Generation Pipeline and CI Integration

Each question check runs from one known command, and a blocking defect in a
changed question stops a build.

The gates are node scripts in six skill folders today, each with its own path and
arguments. The domain build runs `generate-citations.mjs --check` and
`check-lessons`. It runs no question quality check.

**The measure.** A person runs one command before a commit, and a changed
question with an Error fails `npm run build` in `domain/`.

### QUIZ-1239 · Run every question check from `npm run questions:*`
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-24. `domain/scripts/questions.mjs` runs each check for the eight
`questions:*` commands of the root `package.json`. `questions:check` runs the deterministic
checks four at a time, in about 7 seconds for all banks. `docs/question-quality/commands.md`
gives the targets, the flags and the exit codes. The old script paths work, and each skill names
its npm command.
**Depends on:** QUIZ-1215
**Discovered by:** the user's specification on 2026-12-21, section E102.1.

```bash
npm run questions:lint
npm run questions:validate-skills
npm run questions:validate-evidence
npm run questions:review:blind
npm run questions:guessability
npm run questions:regression
npm run questions:report
npm run questions:check
```

**Value alone:** a person finds each check by its name, with no skill path to
remember.

**Acceptance Criteria:**
- The root `package.json` holds the scripts above, and each one that has a script
  behind it runs that script
- `questions:check` runs each deterministic check, and exits 1 if one fails
- Each command takes a file or a folder, a flag for changed questions and a flag
  for JSON
- A document gives the exit codes of each command
- The old script paths still work
- Each skill names the npm command beside the script path

---

### QUIZ-1240 · Fail the domain build on a blocking defect in a changed question
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-24. `domain/scripts/check-changes.mjs` runs in `npm run build` of
`domain/`. An Error of a changed question fails the build and names the question and the rule. A
Warning prints. The step adds about 0.4 seconds to a build with no change, about 2 seconds when
a bank changed, and about 3 to 4 seconds when a rule changed. In CI, the job `build-domain`
compares with the first parent of the merge commit. The build also prints the problems of QQ027,
QQ028 and QQ031 for a changed question, and does not fail on them.
**Depends on:** QUIZ-1215
**Discovered by:** the user's specification on 2026-12-21, section E102.2. The
user decided on 2026-12-21 that the build replaces the pull request gate, because
CI is not done (QUIZ-044).

**Value alone:** a question with two equal answers cannot reach a commit that
builds.

**Acceptance Criteria:**
- `npm run build` in `domain/` runs the rules on the questions that changed
  against `main`
- An Error fails the build, and the output names the question and the rule
- A Warning prints, and does not fail the build
- A defect in a question that did not change does not fail the build
- A changed question skill runs the skill check of QUIZ-1194
- A changed rule script runs its tests and the measure of QUIZ-1200
- The tests, the lint and the other build steps still run
- The ticket records the time that the step adds to a build

---

### QUIZ-1241 · Tie a review approval to the content that was reviewed
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-24. `domain/scripts/review-questions.mjs`, with the command
`questions:review:blind`. The review folders hold the question key, the version of the brief,
the words, the objective and the claims, and the command compares them with the bank, so an edit
ends an approval. It prepares at most 10 reviews by default, continues a run that stopped, and
leaves out a question with an Error. `questions:check` lists the new questions with no finished
review. On 2026-12-24, one question is approved: `llm-apis senior.ts #90`.
**Depends on:** QUIZ-1222
**Discovered by:** the user's specification on 2026-12-21, sections E102.2 and
E102.3.

A review of 11,638 questions is a large spend of agent time. A review that runs
again on a question that did not change wastes it, and an approval that survives
an edit is false.

**Value alone:** an unchanged question is reviewed once, and an edited question
is never approved by an old review.

**Acceptance Criteria:**
- Each review result is stored under the key of the question and the prompt
  version
- A question with a stored approval and no change gets no new review
- A material edit of a question removes its approval
- A change to the claim that a question keys removes its approval
- A change to the review prompt can start a new review of chosen questions
- The deterministic rules run first, and a question with an Error gets no
  semantic review
- A run that stops can continue, and repeats no finished review
- A review that did not run leaves the status pending, and never approved
- A new question with no finished review is reported by `questions:check`
- The batch size of a run is a setting

---

### QUIZ-1242 · Print one quality report for all banks
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-24. `npm run questions:report` prints one page for all banks, or JSON with
`--json`: the review status, the mean score of each dimension, the defects by rule, the types,
the guesses, the evidence, the reviews, one line for each bank, and the changes since the
baseline. 54 of 11,345 questions have a blind review.
**Depends on:** QUIZ-1230, QUIZ-1236, QUIZ-1239
**Discovered by:** the user's specification on 2026-12-21, section E102.4.

**Value alone:** one page says where the banks stand, and what changed since the
last baseline.

**Acceptance Criteria:**
- The report gives the number of questions that were analyzed, approved, due a
  revision, due a replacement and sent to a person
- It gives the scores by dimension and the defect counts by rule
- It gives the type distribution and the leakage numbers
- It gives the share of questions with evidence and the share with a blind review
- It gives the change from the stored baseline
- A run of the report changes no bank file
- The report is text by default and JSON on a flag

---

## E100 — Learner Feedback and Question Analytics

A player says that a question confused them, and the answers of all players show
which questions do not work.

This epic changes the app. It builds on `answer_event` from QUIZ-1170, which
already keeps the chosen answer, the result and the source of each answer. No
part of the app takes feedback on a question today.

**The measure.** A maintainer reads a list of questions in order of reported
confusion.

### QUIZ-1243 · Let a player report a confusing question
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-24. `QuestionReport.vue` is under each answered question of a quiz and in the
review of a finished quiz, with the eleven categories below. The report form of QUIZ-1178 grew into it.
Migration 020 adds the topic to `question_report`, and `list:reports` puts a question with reported
defects before one that players call clear. A second report for one question replaces the first.
`interface-review` found two defects, and both are fixed. `e2e/feedback.spec.ts` covers a saved report.
**Depends on:** QUIZ-1170
**Discovered by:** the user's specification on 2026-12-21, section E100.1.

The categories are: the question was clear, the question words confuse, the
answer words confuse, information is missing, several answers seem correct, no
answer seems correct, I disagree with the correct answer, the explanation is not
clear, the research seems out of date, the question is too easy to guess, and
other.

**Value alone:** a defect that a player sees reaches the maintainer in the words
of the player.

**Acceptance Criteria:**
- A player gives feedback after an answer, and from the review of a finished quiz
- Feedback is open on a correct and on a wrong answer, to a guest and to a
  signed-in player
- Feedback does not interrupt the quiz, and does not change the score
- A player picks one category, and can add text
- A migration makes the table, with the question key, the question text, the quiz
  type, the topic, the category, the text and the time
- A second report for one question in one sitting adds no row
- The player sees that the report was saved, and a failed save offers a retry
- `/api/claim` moves the rows, `DELETE /api/me` deletes them, and
  `schema-check.js` lists the columns
- The control works with a keyboard, a screen reader and a phone
- `interface-review` runs, and an e2e test covers one report

---

### QUIZ-1244 · Store the answer order and the active time of each answer
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-24. Migration 021 adds `answer_order` and `active_ms` to `answer_event`, and the
table `question_display`. A question that was displayed and has no answer row is abandoned, so no measure
counts it as wrong. `frontend/src/active-time.ts` stops the clock in a hidden tab, and `firstTries` in
`domain/src/answer-history.ts` tells a first try from a repeat. No test ran the SQL against a Postgres
database, because none was available.
**Depends on:** QUIZ-1170
**Discovered by:** the user's specification on 2026-12-21, section E100.2.
`answer_event` already holds the chosen answer, the result, the source and the
time.

**Value alone:** a slow question and a position effect can be measured from real
sittings.

**Acceptance Criteria:**
- An answer row holds the order in which the four answers were displayed
- An answer row holds the active time, with the time in a hidden tab left out
  where the browser reports it
- A question that was displayed and never answered is recorded as abandoned, and
  not as wrong
- A first try is told from a repeat, by the history
- The `source` field still separates a quiz, a practice and a review
- The row holds no personal data beyond what QUIZ-1170 stores
- A failed write is logged, and the quiz continues
- `schema-check.js` lists the new columns

---

### QUIZ-1245 · Calculate the metrics of a question from the history
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-24. `domain/src/question-metrics.ts` holds one pure function for each metric, and
`domain/tests/question-metrics.test.ts` tests each one. `npm run -s question:metrics --prefix server` prints
the metrics as JSON, one entry for each `questionKey`, and names no player. A metric from fewer than 30
answers has `isEnough: false`. A wrong answer is rare below 5% of 30 answers or more.
`docs/question-quality/commands.md` explains each metric. No test ran the two SQL queries of `everyone()`
against a Postgres database, because none was available.
**Depends on:** QUIZ-1244
**Discovered by:** the user's specification on 2026-12-21, section E100.3.

**Value alone:** one query gives the numbers that say whether a question
separates players who know from players who do not.

**Acceptance Criteria:**
- The accuracy of the first try, and of a repeat, for each question
- The median and the 90th percentile of the active time
- The rate at which a question is abandoned
- The confusion reports for each 100 exposures, and the rate of any feedback
- The share of each distractor, and each distractor that players rarely pick
- An item discrimination number, from the score of the rest of the sitting with
  the question itself left out
- Each metric is given for each version of a question, as QUIZ-1206 defines a
  version
- A metric from too few answers is labelled as such, and the ticket gives the
  number
- Each calculation is a pure function with a test

---

### QUIZ-1246 · Flag a question that the data says is defective
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1243, QUIZ-1245
**Discovered by:** the user's specification on 2026-12-21, section E100.4.

**Value alone:** a question that strong players miss gets a review request, and
no person has to look for it.

**Acceptance Criteria:**
- A question is flagged for many confusion reports, and for repeated reports of
  several correct answers
- A question is flagged for a long answer time or a high abandon rate, against
  questions of its kind
- A question is flagged for a negative discrimination, and when strong players
  miss it more than weak players
- A distractor is flagged when few players pick it over a large sample
- A question is flagged for a high accuracy together with leakage from QUIZ-1230
- The thresholds are in a configuration file
- A flag makes a review recommendation, and never changes a key
- A resolved flag is tracked apart from a new one

---

### QUIZ-1247 · Print the questions that most need a review
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1246
**Discovered by:** the user's specification on 2026-12-21, section E100.5. The
specification asked for a dashboard page. The app has one maintainer and no admin
role, so the first version is a command. File the page when a second person
maintains the content.

**Value alone:** the maintainer starts a session of fixes from a ranked list.

**Acceptance Criteria:**
- One command prints the questions in order of reported confusion, and in order
  of review priority
- A flag filters by role, by branch, by topic and by assessment type
- Each line shows the share of each answer, the feedback text with no player
  identity, and the claim and the objective of the question
- The output compares the versions of a question
- The output lists the questions that wait for a blind review
- The output is text by default and JSON on a flag
- A question with too little data is shown as such, and not as good

---

## E103 — Existing Question Bank Remediation

The 11,638 existing questions improve in order of need, and none loses its
evidence or the progress of a player.

Every question was written before these rules. A rewrite of all of them at one
time is a diff that nobody can review, so this epic measures first and fixes one
bank.

**The measure.** One bank has a higher score and no more leakage than its
baseline, and the cost of the next bank is known.

**Changed 2026-12-25:** E105 wins over this epic. The open bank tickets, QUIZ-1294 to QUIZ-1321, wait for QUIZ-1333 and start
only if it recommends to expand. Their counts of defects come from the old rules, so count again before a bank starts.

**Changed 2026-12-25, later that day:** E106 wins over this epic and over E105. The open bank tickets waited for QUIZ-1377.

**Changed 2026-12-26:** the user skipped E107, and QUIZ-1377 with it. The open bank tickets stay open, and the user decides if and how they start.

### QUIZ-1248 · Measure every bank, and change none
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-24. `docs/question-quality/bank-baseline.json` holds the counts of each
bank: the results of the rules, the words, the guesses, the evidence, the types and the
questions with no intent. No bank file changed, and `git status` showed that. `node
domain/scripts/question-report.mjs --save` writes the file. The 28 technical banks hold 11,345
questions: 5,584 open issues and no Error, 10,721 questions with evidence, and 11,309 with no
intent. The banks: agent-specs 400, agentic-coding 400, agile 400, ai-code-review 400,
ai-governance 400, ai-security 400, ai-workflow 400, api-design 400, code-quality 400,
concurrency 400, context-retrieval 400, customer-discovery 400, databases 400, dev 549, devops
400, frontend 396, llm-apis 400, llm-evaluation 400, llm-fundamentals 400, observability 400,
pilot-delivery 400, prompting 400, security 400, software-testing 400, solution-scoping 400,
system-design 400, systems-integration 400, vibe-coding 400.
**Depends on:** QUIZ-1203, QUIZ-1215, QUIZ-1229
**Discovered by:** the user's specification on 2026-12-21, section E103.1.

**Value alone:** the state of every bank on each rule is a file, before any
question changes.

**Acceptance Criteria:**
- The ticket lists every technical bank, with its count of questions
- Each bank has its result on the deterministic rules, its word counts, its
  leakage numbers and its evidence coverage
- Each bank has its type distribution where questions carry a type, and its count
  of questions with no intent
- The baseline is a file in version control, or a command reproduces it from a
  commit
- The run changes no bank file, and `git status` proves it

---

### QUIZ-1249 · Rank the questions by how much they need a fix
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-24. `node domain/scripts/rank-questions.mjs` ranks the 112 bank files, and for one
file it lists each question with its reasons. `docs/question-quality/commands.md` gives the levels and the
order. `npm run question:usage` in `server/` writes the displays and the reports for `--usage`. The first
ranking has neither, because the counts are in the database.

**The pilot is `domain/src/llm-fundamentals-questions/junior.ts`.** It is first in the ranking. A first role
test starts at the junior tier of the AI-Assisted Developer track, and of its twelve junior files this one
has the most defects: 38 of 100 questions. Its bank also has the worst leakage of all 28: the answer
with the most qualifiers is the key in 71.9% of the choices. No question has a confirmed factual or critical
defect now. That proves little, because only 54 of 11,345 questions have a blind review.
**Depends on:** QUIZ-1248
**Discovered by:** the user's specification on 2026-12-21, section E103.2.

**Value alone:** the first hour of remediation goes to the questions that hurt a
player most.

**Acceptance Criteria:**
- A confirmed factual error ranks first
- Two defensible answers, missing necessary context and an evidence mismatch rank
  as critical
- A question in the first role test ranks higher, and so does a question that is
  often displayed, where `answer_event` has the counts
- A question with a player report from QUIZ-1243 ranks higher
- A cosmetic defect ranks low
- A question that meets the rules is marked as keep, and is not ranked
- The ranking is given for each bank file, so that one file is one unit of work
- The ticket names the bank that the pilot takes, and why

---

### QUIZ-1250 · Fix one bank as the pilot, and file the other banks from its cost
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-24. The pilot is `domain/src/vibe-coding-questions/mid.ts`. The user chose it in place of
`llm-fundamentals-questions/junior.ts`. 13 of its 100 questions went through the reviews.

- **Replaced:** 13, with new words and no `id`: 8, 36, 40, 41, 47, 48, 52, 56, 59, 61, 62, 89 and 92. Each one has a
  blind review, an evidence check and an approved explanation, and scores from 90 to 100.
- **Reworded with the same key:** 0. **Kept with no change:** 87.
- **Sent to the user:** 5, after three failed drafts of each one: 8, 47, 52, 59 and 89. The user asked for new angles.
  A different question about the same claim passed for each of the five, in one or two drafts.
- **Cost:** 88 agents, about 8.0 million tokens, and about 42 minutes of agent time in total.
- **Known limit:** the reviewers still say that a careful reader without the knowledge can find the key of 8 and 52.

The files of the bank with a defect flag went from 66 questions to 53, and those of `mid.ts` from 19 to 6. The longest
answer is the key in 41.5% of the choices, from 42.1%. It is 42.7% in `mid.ts`, from 45.3%. In Prototype to Production
it rose from 52.6% to 53.9%. 18 questions have a type, from 5. The topics did not change.
`docs/question-quality/remediation.md` is the procedure for the next file, and QUIZ-1294 to QUIZ-1321 are the other banks.
**Depends on:** QUIZ-1206, QUIZ-1234, QUIZ-1249
**Discovered by:** the user's specification on 2026-12-21, sections E103.3 and
E103.4. One area ships first and the repeat is documented, as the lesson batches
did.

**Value alone:** one bank is measurably better, and the procedure for the next
one is written.

**Acceptance Criteria:**
- The bank passes the deterministic rules
- Each question with a material revision has a blind review and an evidence check
- The score, the leakage and the type distribution of the bank are compared with
  the baseline of QUIZ-1248
- The topic coverage and the tier coverage of the bank do not change
- No factual regression is confirmed
- A cosmetic revision keeps the progress, the review schedule and the mistake
  history of a player, as the ADR of QUIZ-1206 says
- A replacement never gives mastery of a different objective, and a retired
  question stays readable in an old result
- The lesson links and the ledger references of the bank still resolve
- The tests of the app pass
- The ticket records how many questions were kept, reworded, replaced and sent to
  the user, and the agent time that it took
- A ticket is filed for each other bank, in the order of QUIZ-1249

---

### QUIZ-1284 · 129 ledger references name a belief that no wrong answer states
**Type:** Bug | **Priority:** P2
**Discovered by:** QUIZ-1281 on 2026-12-22. Six fresh agents read the 1,381 references with the role
`distractor`, and `docs/notes/2026-12-22-distractor-references.md` lists the 129 wrong ones and 63
doubtful ones. The citation generator shows these references to the player, so a player can read the
evidence against a belief that no answer of the question gave. The reference also counts as folklore
coverage of the claim. Only one reader read each reference, so the list is not final.

**Value alone:** the evidence after an answer corrects a belief that the question gave to the player.

**Acceptance Criteria:**
- A second fresh reader reads each listed reference, and a disagreement gets a decision with a reason
- Each reference that both readers call wrong is gone, or a new wrong answer states the belief
- A belief that the setup states has a written rule: the ledger README says if it counts
- The ledger validator and `npm run check:citations` pass

### QUIZ-1285 · Two numeric keys do not hold the number of their claim
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-23. Both keys were right, and the ledger rows were incomplete. The abstract of
source 123 (arXiv 2605.18825) gives the 2.7 times, and the abstract of source 69 (arXiv 2609.30074)
gives the 27 to 48 percent. The rows llm_apis-117 and llm_evaluation-55 now hold the numbers, and no
question changed. QQ033 gives no Warning on the banks. The tuning part of the regression set lost
the two defects that said that the evidence disagrees, and both questions stay on `reword` for
their other defect.
**Discovered by:** rule QQ033 of QUIZ-1228 on 2026-12-22, on all banks. Each is a Warning of
`node domain/scripts/question-rules.mjs --rule QQ033` until it is fixed or accepted. The player learns a number that the evidence of the question does
not give.

- `domain/src/llm-apis-questions/senior.ts` #90: the key is "Degradation of up to 2.7 times", and
  the claim llm_apis-117 is about reuse of a prefix, "by up to 756 times". The ledger reference
  probably names the wrong claim.
- `domain/src/llm-evaluation-questions/senior.ts` #100: the key is "27 to 48 percent" for the middle
  four, and the claim llm_evaluation-55 gives only the 68 percent of the top two.

**Value alone:** two questions stop teaching a number that their evidence does not hold.

**Acceptance Criteria:**
- Each question names the claim that holds its number, or its key holds the number of its claim
- `node domain/scripts/question-rules.mjs --rule QQ033` gives no Warning
- The ledger validator and `npm run check:citations` pass

### QUIZ-1282 · Some old developer questions have a doubtful key or an arguable wrong answer
**Type:** Bug | **Priority:** P2
**Discovered by:** the writers of QUIZ-1278 on 2026-12-22, who read 529 questions of
`domain/src/dev-questions/` to correct the explanations. They used their own knowledge, and
nobody looked up a fact. QUIZ-1278 changes only explanations, so these stay.

- `mid-level-developer.ts` #119: the key says that vacuum refreshes the planner statistics.
  In PostgreSQL, a plain `VACUUM` does not do that. `ANALYZE` does.
- `mid-level-developer.ts` #132: the key says "guarantees neither", and names one thing before.
- `mid-level-developer.ts` #56: the key says "precompiled SQL", which is not true of each engine.
- `mid-level-developer.ts` #42: the key describes one side, and the question asks for a difference.
- `senior-developer.ts` #15: a wrong answer is a true statement.
- `junior-developer.ts` #33, `senior-developer.ts` #141 and `staff-developer.ts` #39: a player
  can defend one wrong answer.
- Found by the explanation reviews of QUIZ-1278 on the same day. `mid-level-developer.ts` #125: the key
  says "uncommitted work", but phantoms come from committed work. `mid-level-developer.ts` #151: a wrong
  answer is almost correct. `senior-developer.ts` #156: the setup shows no need for "aggregation at scale".
  `senior-developer.ts` #92: the setup gives no need for "tenant customization". `staff-developer.ts` #86: the
  setup does not say that the schema permits null, so schema validation also works.
- Pairs that ask almost the same question: `senior-developer.ts` #77 and #139, #86 and #142,
  #101 and #143, #88 and #120, and `staff-developer.ts` #48 and #106.

**Value alone:** a player who knows the subject does not lose points to a wrong key.

**Acceptance Criteria:**
- Each fact above is checked against a source, and the ticket gives the source
- Each defective key or wrong answer is corrected and passes the blind review
- Each pair has two different objectives, or this ticket says why the pair stays

### QUIZ-1294 · Fix the llm-fundamentals bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 160 questions with a defect: `junior.ts` 38, `senior.ts` 42, `staff.ts` 42, `mid.ts` 38. At the cost of the pilot,
that is about 784 agents and 72 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1295 · Fix the context-retrieval bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 171 questions with a defect: `junior.ts` 37, `mid.ts` 45, `staff.ts` 45, `senior.ts` 44. At the cost of the pilot,
that is about 838 agents and 77 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1296 · Fix the llm-apis bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 136 questions with a defect: `junior.ts` 36, `mid.ts` 36, `staff.ts` 35, `senior.ts` 29. At the cost of the pilot,
that is about 666 agents and 61 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1297 · Fix the prompting bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 93 questions with a defect: `junior.ts` 29, `mid.ts` 27, `staff.ts` 19, `senior.ts` 18. At the cost of the pilot,
that is about 456 agents and 42 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1298 · Fix the llm-evaluation bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 100 questions with a defect: `junior.ts` 25, `staff.ts` 29, `mid.ts` 26, `senior.ts` 20. At the cost of the pilot,
that is about 490 agents and 45 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1299 · Fix the ai-governance bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 94 questions with a defect: `junior.ts` 21, `staff.ts` 27, `mid.ts` 23, `senior.ts` 23. At the cost of the pilot,
that is about 461 agents and 42 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1300 · Fix the ai-code-review bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 58 questions with a defect: `junior.ts` 17, `staff.ts` 17, `senior.ts` 13, `mid.ts` 11. At the cost of the pilot,
that is about 284 agents and 26 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1301 · Fix the ai-workflow bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 37 questions with a defect: `junior.ts` 13, `staff.ts` 10, `senior.ts` 9, `mid.ts` 5. At the cost of the pilot,
that is about 181 agents and 17 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1302 · Fix the agentic-coding bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 54 questions with a defect: `junior.ts` 12, `mid.ts` 15, `senior.ts` 14, `staff.ts` 13. At the cost of the pilot,
that is about 265 agents and 24 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1303 · Fix the ai-security bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 62 questions with a defect: `junior.ts` 10, `senior.ts` 19, `staff.ts` 17, `mid.ts` 16. At the cost of the pilot,
that is about 304 agents and 28 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1304 · Fix the other questions of the vibe-coding bank
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-24. All 400 questions of `domain/src/vibe-coding-questions/` had a blind review. 360 questions are
new and passed the blind, evidence, explanation and objective reviews. 40 were good and did not change. For 11
questions, three drafts on the old claim failed, so each one got a different claim: junior 13, 20, 38, 59 and 65, mid 6, 11,
20 and 43, senior 98, and staff 81. The work used 301 agents and about 24 million tokens. The positions and the first tags
did not change. The key claims changed for these 11 questions only. `docs/question-quality/author-brief.md` holds the brief for the next bank.
**Depends on:** QUIZ-1250
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Changed 2026-12-25:** E105 replaces the method of this story. The bank started from its claims, and its author brief asks that most
senior and staff questions need the finding. QUIZ-1326 rewrites the brief, and QUIZ-1333 repairs the confirmed problems.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and hard to guess.

**Audit:** on 2026-12-24 a blind review read the 387 questions that the pilot did not change. The scripts had
flagged 53. The review found a blocker in 84 questions and a major defect in 269 more. It found 34 with no such
defect, and gave the verdict keep to 31. The reviews are in the `*-audit-1` folders of
`docs/question-quality/reviews/vibe-coding-questions/`.

| File | Reviewed | Blocker | Major | Smaller or none |
|---|---|---|---|---|
| `junior.ts` | 100 | 27 | 65 | 8 |
| `mid.ts` | 87 | 19 | 60 | 8 |
| `senior.ts` | 100 | 18 | 74 | 8 |
| `staff.ts` | 100 | 20 | 70 | 10 |

The most frequent defects are weak wrong answers (183 questions), facts missing from the setup (162) and a key
that a person can guess (96). The 400 questions share 95 claims, and most claims have four or five questions.

**Limits of the audit:** each question had one blind reviewer. An evidence review then read the 34 questions
with no large defect, and 7 of them said more than their claim. So 360 questions need new words, and 40 stay.

**Result for `junior.ts`, 2026-12-24:** 89 of the 100 questions are new and passed the blind, evidence, explanation
and objective reviews. Six questions were good and did not change: 4, 26, 30, 31, 45 and 57. For 13, 20, 38, 59 and 65,
three drafts failed, so the original questions are back. They still have the defects of the audit.

- **Cost:** 74 agents and 5.7 million tokens, with the evidence review of the 34 good questions included. One
  accepted question costs about 64,000 tokens.
- **Most frequent reason for a failed draft:** the key says more than the claim.
- **Not measured:** the difficulty. The flag `answerableWithoutKnowledge` of the blind review does not separate easy
  questions from hard ones, so its counts say nothing about it.
- **Guesses by form:** `guess-keys.mjs` proves no pattern in the new file. Its strongest strategy gets 31 percent
  of 58 choices, and chance gives 25 percent.

**Result for `mid.ts`, 2026-12-24:** 77 of the 100 questions are new and passed the same four reviews. Nineteen questions
did not change. For 6, 11, 20 and 43, three drafts failed, so the original questions are back. They still have the
defects of the audit.

- **Difficulty rule:** the user chose a rule that grows with the tier. In `mid.ts`, about half of the questions need
  knowledge of the finding. In `senior.ts` and `staff.ts`, most questions need it. No review measures this.
- **Cost:** 62 agents and 5.2 million tokens. One accepted question costs about 67,500 tokens.
- **Rounds:** five. The last round passed 7 of 7 drafts, after its brief asked for the simplest question that the claim
  supports and for no rate or degree.
- **Most frequent reasons for a failed draft:** the setup lacks the fact that decides between two answers, and the key
  says more than the claim.
- **Guesses by form:** the longest answer is the key in 35 percent of the choices. It was 52 percent before. In
  `senior.ts` and `staff.ts`, which did not change at that time, it was 43 and 46 percent.

**Result for `senior.ts`, 2026-12-24:** 92 of the 100 questions are new and passed the same four reviews. Seven questions
did not change. For 98, three drafts failed, so the original question is back. It still has the defects of the audit.

- **Cost:** 72 agents and 5.8 million tokens. One accepted question costs about 64,000 tokens.
- **Rounds:** five. The first three rounds drafted new questions and revised failed ones at the same time.
- **Two reviewers, one wrong answer:** for 83, two blind reviewers chose the same wrong answer with confidence and kept
  the question. The survey result contradicts what most experts expect. The new draft gives the result in the setup and
  asks what it shows.
- **Most frequent reasons for a failed draft:** the setup lacks the fact that decides between two answers, and a
  sentence needs a second read.
- **Guesses by form:** the longest answer is the key in 17 percent of the choices. It was 43 percent before, and chance
  gives 25 percent. In `staff.ts`, which did not change at that time, it was 46 percent.

**Result for `staff.ts`, 2026-12-24:** 91 of the 100 questions are new and passed the same four reviews. Eight questions
did not change. For 81, three drafts failed, so the original question is back. It still has the defects of the audit.

- **Cost:** 68 agents and 5.4 million tokens. One accepted question costs about 59,000 tokens.
- **First drafts:** 62 of 92 passed the blind review and the evidence review. The author brief had the causes of the
  earlier files.
- **Most frequent reasons for a failed draft:** a sentence needs a second read, and the key says more than the claim.
- **Guesses by form:** the longest answer is the key in 28 percent of the choices. It was 46 percent before.

**Comparison with the baseline:** in the whole bank, the longest answer is the key in 26 percent of the choices, and
chance gives 25 percent. `guess-keys.mjs` proves no pattern. The questions without an `intent` went from 395 to 23, and the
warnings of QQ005, QQ007, QQ009 and QQ010 went from 67 to 2.

**The last 11 questions, 2026-12-24:** the results for each file above describe the bank before this step. The user asked for
other claims. Each author got two claims of the same category for a position, and chose the one that gave the better question.

- **Result:** all 11 passed the four reviews, ten in two drafts or fewer and staff 81 in three.
- **Cost:** 25 agents and about 1.5 million tokens.
- **What it shows:** a different claim helped where three more drafts on the old claim did not.

**Limits:** the 40 unchanged questions had no explanation review. No review measures the difficulty, so the answers of
players must show it.

**Acceptance Criteria:**
- Each file goes through `docs/question-quality/remediation.md`
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1305 · Fix the agent-specs bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 43 questions with a defect: `junior.ts` 8, `senior.ts` 13, `staff.ts` 13, `mid.ts` 9. At the cost of the pilot,
that is about 211 agents and 19 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1306 · Fix the dev bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 191 questions with a defect: `mid-level-developer.ts` 91, `staff-developer.ts` 43, `senior-developer.ts` 41, `junior-developer.ts` 16. At the cost of the pilot,
that is about 936 agents and 86 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1307 · Fix the databases bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 157 questions with a defect: `principal-data-engineer.ts` 56, `database-engineer.ts` 44, `backend-engineer.ts` 35, `application-developer.ts` 22. At the cost of the pilot,
that is about 769 agents and 71 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1308 · Fix the observability bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 167 questions with a defect: `principal-sre.ts` 45, `service-owner.ts` 42, `sre.ts` 42, `on-call-developer.ts` 38. At the cost of the pilot,
that is about 818 agents and 75 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1309 · Fix the concurrency bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 121 questions with a defect: `concurrent-developer.ts` 33, `principal-systems-engineer.ts` 32, `concurrent-novice.ts` 31, `systems-engineer.ts` 25. At the cost of the pilot,
that is about 593 agents and 54 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1310 · Fix the devops bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 82 questions with a defect: `staff.ts` 32, `sre.ts` 24, `platform.ts` 16, `rookie.ts` 10. At the cost of the pilot,
that is about 402 agents and 37 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1311 · Fix the system-design bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 97 questions with a defect: `principal.ts` 32, `distinguished.ts` 23, `architect.ts` 21, `staff.ts` 21. At the cost of the pilot,
that is about 475 agents and 44 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1312 · Fix the frontend bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 80 questions with a defect: `principal-frontend.ts` 25, `senior-frontend.ts` 23, `frontend-developer.ts` 16, `ui-developer.ts` 16. At the cost of the pilot,
that is about 392 agents and 36 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1313 · Fix the security bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 90 questions with a defect: `ciso.ts` 25, `security-analyst.ts` 24, `security-engineer.ts` 23, `penetration-tester.ts` 18. At the cost of the pilot,
that is about 441 agents and 41 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1314 · Fix the systems-integration bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 82 questions with a defect: `mid.ts` 22, `staff.ts` 22, `junior.ts` 19, `senior.ts` 19. At the cost of the pilot,
that is about 402 agents and 37 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1315 · Fix the agile bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 64 questions with a defect: `agile-coach.ts` 20, `scrum-master.ts` 19, `enterprise-coach.ts` 14, `team-member.ts` 11. At the cost of the pilot,
that is about 314 agents and 29 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1316 · Fix the solution-scoping bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 52 questions with a defect: `staff.ts` 19, `senior.ts` 12, `mid.ts` 11, `junior.ts` 10. At the cost of the pilot,
that is about 255 agents and 23 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1317 · Fix the code-quality bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 65 questions with a defect: `clean-coder.ts` 18, `principal-engineer.ts` 17, `code-reviewer.ts` 15, `software-craftsperson.ts` 15. At the cost of the pilot,
that is about 319 agents and 29 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1318 · Fix the pilot-delivery bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 53 questions with a defect: `staff.ts` 18, `junior.ts` 13, `mid.ts` 13, `senior.ts` 9. At the cost of the pilot,
that is about 260 agents and 24 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1319 · Fix the customer-discovery bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 47 questions with a defect: `senior.ts` 15, `staff.ts` 13, `junior.ts` 11, `mid.ts` 8. At the cost of the pilot,
that is about 230 agents and 21 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1320 · Fix the software-testing bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 48 questions with a defect: `junior-tester.ts` 15, `mid-tester.ts` 13, `staff-tester.ts` 12, `senior-tester.ts` 8. At the cost of the pilot,
that is about 235 agents and 22 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

### QUIZ-1321 · Fix the api-design bank
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1250, QUIZ-1333
**Discovered by:** the pilot of QUIZ-1250 on 2026-12-24. The tickets of QUIZ-1294 to QUIZ-1321 are in the
order of the ranking of QUIZ-1249.

**Value alone:** a player of this bank gets questions that are clear, true to their evidence and useful on the next problem.

**Size:** 45 questions with a defect: `principal-api-architect.ts` 14, `api-designer.ts` 11, `api-consumer.ts` 10, `api-developer.ts` 10. At the cost of the pilot,
that is about 221 agents and 20 million tokens. One run takes one file.

**Acceptance Criteria:**
- The work starts only if QUIZ-1333 recommends to expand
- Each changed question goes through `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity`
- Each changed question starts from an objective, and not from the claim of the old question. A strong question stays
- Each question with a defect passes its reviews, or the original stays and the user gets the question
- The topic coverage and the tier coverage of the bank do not change
- The ticket records the counts and the agents, and compares the bank with its baseline

---

### QUIZ-1322 · Review many questions in one agent
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-24. `batch-prompts.mjs` of `reviewing-question-clarity` writes one prompt for up to ten
questions, and `.claude/agents/question-reviewer.md` is an agent with only Read and Write. On ten held-out
questions, a batch found 8 of 9 known defects in each of three runs, and single reviews found 7. The verdicts
were the same. A blind review costs about 6,300 tokens in place of 92,000. The three reviews that see the key
share one agent, at about 12,500 tokens for each question. A failed evidence review needs a second one,
because its result varies. `docs/question-quality/regression-set.md` has the numbers and their limits.
**Depends on:** QUIZ-1250
**Discovered by:** the user on 2026-12-24, after the pilot of QUIZ-1250 used 8.0 million tokens for 13 questions.

**Value alone:** a bank gets its reviews at a cost that lets the work continue.

**Acceptance Criteria:**
- One agent reviews many questions with the briefs word for word, and writes one file for each question
- A blind review never shares an agent with a review that sees the key
- The batch finds as many known defects of the held-out questions as single reviews do
- The documents record the cost and the quality of both methods

### QUIZ-1323 · Name the students of the study in question 48 of Vibe Coding
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-24. Question 48 of `mid.ts` is a different question about the same claim. Its setup names 100
university students and gives the result, and it asks which comparison tests a doubt about that result. Three
repairs of the old question failed: a player had to remember the study, or a hint showed the answer. The new
question passed the evidence review two times, its blind review and its explanation review, with 96 points.
**Known limit:** a person who knows how to compare two factors can answer it with no knowledge of vibe coding.
**Depends on:** None
**Discovered by:** the test of QUIZ-1322 on 2026-12-24. Three evidence batches of three failed the question. Two
single reviews passed it.

Question 48 of `domain/src/vibe-coding-questions/mid.ts` starts with "A school". The study of `vibe_coding-04`
had only tertiary students, so a player can apply its result to children.

**Changed 2026-12-25:** E105 replaces the result of this story. QUIZ-1333 replaces the statistics exercise of question 48 with a
practical task.

**Value alone:** a player learns the result for the group that the study measured.

**Acceptance Criteria:**
- The setup names a university in place of a school
- The question passes the evidence review two times, and its blind review and explanation review again

---

## E105 — Teach Transferable Concepts in Developer Quizzes

Let players solve practical problems and use what they learn in a different situation.

On 2026-12-25 a Vibe Coding run scored 9/10. The missed question asked who
should direct a screenshot recreation without showing which partner was better
at directing it. The ticket shop demo let the player infer a hidden failure.
The current review can clear the first and penalize the second.

**The measure.** On the fixed pilot, the reviewer accepts the sound deductions
and blocks unsupported rankings. Each revised question has a verified practical
takeaway and a fresh application. Report both kinds of review error, leakage,
cost and any learner outcomes that are actually available.

**Parallel work.** Stories 1–7 can start together. Story 8 needs only 1.
Stories 9 and 10 run together once 1–6 land. Use separate worktrees and one
owner for each shared command registration in story 9. Use separate test files
and keep the pilot bank edits in story 10. Integrate backlog status and summary
rows together at merge. There is no dependency on the remaining E103 banks.

**Shared contract.** Join existing question keys to objectiveId and scenarioId
in authoring data. Retain intent and assessmentType. A scored item can rely on
stated facts and relevant prerequisites. An unseen experimental outcome cannot
decide it. Blind inputs exclude mappings, keys and evidence. Use the existing
review, analytics and fixture infrastructure.

**Closed 2026-12-25.** All eleven stories are done. The adversarial review found no blocker, and its three major findings are corrected
(`docs/notes/2026-12-25-e105-adversarial-review.md`). QUIZ-1351 holds the minor ones.

**What replaces E105.** E106 changes the length, the wording and the technical depth of a question. Its table names each old rule.

**What E105 replaces.** Added 2026-12-25. When an older story or document disagrees with E105, E105 wins. Each changed story
has a **Changed 2026-12-25** note. The documents that still hold an old rule have these owners:

| Old rule | Where it is | Owner |
|---|---|---|
| An answer that needs no knowledge is a defect | `objective-brief.md`, `compare-objectives.mjs` | QUIZ-1325 |
| A key that only the study supports is cleared | `SKILL.md` and `compare-reviews.mjs` of `reviewing-question-clarity` | QUIZ-1325 |
| A scored question can ask for a hidden measured result | `assessment-types.md`, `scenario-and-calibration-rules.md` | QUIZ-1326 |
| Most senior and staff questions need the finding | `docs/question-quality/author-brief.md` | QUIZ-1326 |
| A new question starts from the claim of the old one | `docs/question-quality/remediation.md` | QUIZ-1333 |
| Research calibration is 5% of a role test | `domain/scripts/question-types/targets.json` | QUIZ-1238 |

### QUIZ-1324 · Plan a bank around decisions a developer makes
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. The skill `designing-learning-objectives` plans a bank from the decisions of the role, and its
`validate-objectives.mjs` checks each catalogue and mapping. `docs/learning-objectives/vibe_coding.json` has 15 objectives, three
for each category. Three older skills choose objectives before claims. No player data supports the choice of objectives yet. PR #319.
**Discovered by:** the Vibe Coding review on 2026-12-25. Choosing ten claims first turns a ranking from a paper into a learning goal.

**Value alone:** An author can plan a tier and explain which skills it covers without drafting questions.

**Acceptance Criteria:**
- Update evidence-based-practice-questions, keying-a-bank-to-its-ledger and converting-a-bank-to-categories. Select objectives by role and gaps in practice before selecting claims. Keep the ledger, evidence grades, boundaries, references and category rules.
- Ship designing-learning-objectives with a working docs/learning-objectives/vibe_coding.json covering all five categories. Each objective names a stable id, category, observable action, principle, prerequisites, misconception, limits, takeaway, two different situations and evidence links.
- Show one objective supported by multiple findings and one finding used across situations. Label observed results, inferences and unknown mechanisms separately. A finding may be background or an unscored prediction.
- Validate duplicate IDs, broken references, missing fields and unsupported evidence roles with passing and failing examples. Keep the catalogue outside the runtime schema.

### QUIZ-1325 · Let a clear reasoning puzzle pass blind review
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. `reviewer-brief-8`, `objective-brief-3` and `rubric-2` pass a sound deduction and block a hidden study result, a
style giveaway and a leaked key. The banks kept their 374 approved questions. On the 12 cases of QUIZ-1328, one run gave
10 expected results, and QUIZ-1334 holds the two misses. PR #322.
**Discovered by:** the Vibe Coding review on 2026-12-25. The current no-knowledge flag groups valid deductions with superficial giveaways.

**Value alone:** A reviewer can tell a sound deduction from guessing by answer length.

**Acceptance Criteria:**
- Change reviewer-brief.md, objective-brief.md and their schemas, comparisons and verdict tests together. Preserve the blind input. Record solution method, decisive clues, assumed knowledge and the concept inferred.
- Pass reasoning from the facts, relevant knowledge and elimination on substance. Flag style, implausible alternatives and leaked keys. Keep the E99 form-only test.
- Block a scored answer that needs a hidden study result even if it influences a workplace decision. Remove automatic clearance for evidence-unknown-to-reviewer in this case. Keep a supplied-data interpretation valid.
- Test the verdict on a fair easy question, a style giveaway, an underdetermined ranking and a sound alternative answer. Version the rubric so an old approval cannot silently clear changed work. Historical reviews remain readable.

### QUIZ-1326 · Write an approachable puzzle with a decisive clue
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. `references/drafting-a-puzzle.md`, `examples/decisive-clue.ts` and `docs/question-quality/author-brief.md` start
a draft from an objective and one decisive clue. `precedence.md` puts a useful clue above form, and five style checks are advice. No
script finds one missing fact. The blind review blocked the cache case without its limit. The eval `catches-a-removed-fact` did not run yet. PR #325.
**Discovered by:** the Vibe Coding review on 2026-12-25. The student forecast asks a developer to interpret correlations. The ticket demo gives the player something to investigate.

**Value alone:** An author can produce a fair question from a principle and check it before review.

**Acceptance Criteria:**
- Update sharpening-quiz-questions, its examples, workflow.md and precedence.md. Keep truth, a single defensible answer and sufficient facts first. Preserve useful clues over brevity, symmetry or guess resistance.
- Draft from the objective, constraints and misconception before reading incidental study details. Record the decisive clue and what each wrong choice misunderstands. Keep assessmentType distinct from presentation.
- Show a prediction, a diagnosis and a release decision. Include a paired example where changing one fact changes the correct answer. Demonstrate increasing difficulty through trade-offs and interacting constraints.
- Prefer conversational wording. Treat stylistic preferences as advice when they obscure meaning. Test that a natural sentence passes and a removed necessary fact still fails. Run the skill consistency checks.
- Update `assessment-types.md`, `scenario-and-calibration-rules.md` and `docs/question-quality/author-brief.md`. Remove the rules that make a key depend on a hidden study result or on knowledge that reasoning from the setup does not need.

### QUIZ-1327 · Make the explanation useful on the next problem
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. `explanation-brief-2` has eleven checks. The reviewer must find a different problem that the principle solves, and
say where the principle stops. `explanation-pair-questions.ts` shows one good and two bad explanations of one question. No agent
used the brief on a real question yet. PR #320.
**Discovered by:** the Vibe Coding review on 2026-12-25. A study winner alone gives the learner little help on the next project.

**Value alone:** A player can understand why a tempting answer fails and when to apply the principle again.

**Acceptance Criteria:**
- Extend explanation-brief.md and the explanation checks with tests isolated from the blind reviewer. Start with the decisive fact and principle, address the closest alternative and give a practical takeaway.
- Have the reviewer propose a materially different application and explain where the principle stops working. A paraphrase or a paper ranking alone fails.
- Keep the existing evidence scope and inference checks. Reject a new premise first disclosed in the explanation or a causal story unsupported by the paper. Demonstrate a passing and failing explanation for the same stem.

### QUIZ-1328 · Protect good puzzles with paired regression cases
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. `docs/question-quality/transfer-cases.md` describes 12 frozen cases, 7 to pass and 5 to block, and
`domain/scripts/compare-transfer-cases.mjs` compares a reviewer with them. Six of the ten observed questions are identified. No
record of the run exists for the other four. PR #321.
**Discovered by:** the Vibe Coding review on 2026-12-25. The Vibe Coding run exposed questions that sound clear even when essential evidence is missing.

**Value alone:** A maintainer can compare any reviewer against a fixed set of expected outcomes.

**Acceptance Criteria:**
- Extend the E101 suite in a separate fixture group. Freeze the ten observed cases by content and stable identifier where available. Record the actual wording or mark a reconstruction. Never infer a key from the order of play.
- Include positive controls for the ticket demo and recipe decomposition. Check cache saturation explicitly. Pair the screenshot ranking with a repair that supplies a decisive clue. Include the correlation task, panel ambiguity, irrelevant numbers and a style giveaway.
- Record expected outcomes and reasons before running the candidate reviewer. Report false passes and false rejections separately. Keep the answer and rationale out of blind input. Expose one repeatable comparison command.

### QUIZ-1329 · Measure coverage and missed opportunities in an existing bank
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-25. `domain/scripts/question-coverage.mjs` counts a bank by objective, category, tier, type and scenario, and lists
repeated templates, repeated scenarios and incidental figures as warnings. `vibe-coding-coverage-baseline.json` holds the counts
from before the catalogue, so save it again after the first mapping. PR #323.
**Discovered by:** the Vibe Coding review on 2026-12-25. Counting ledger claims cannot tell an author whether the same exercise appears ten times.

**Value alone:** An author can identify gaps, repeated scenarios and possible study recall without editing a bank.

**Acceptance Criteria:**
- Extend the E102 reporting path in a separate reporting module. Read existing intents and optional objective mappings. Report unknown mappings explicitly and work on an unchanged legacy bank.
- Show counts by objective, category, tier, assessment type and scenario pattern. Flag repeated templates and incidental figures for inspection. Never fail a question solely for containing a number.
- Keep deterministic warnings separate from semantic review findings. Save a reproducible Vibe Coding baseline with stable identifiers, denominators and missing data. Test a legitimate numeric example and an unmapped question.

### QUIZ-1330 · Measure learning on a different example
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-25. `server/scripts/transfer-report.mjs` and `domain/src/transfer-metrics.ts` keep first attempts, transfer after a miss,
repeats and delayed answers apart, with the reason for each exclusion. `docs/question-quality/transfer-report.md` explains the
numbers. The proof uses synthetic histories, and nobody ran `--database` yet. PR #324.
**Discovered by:** the Vibe Coding review on 2026-12-25. A better score on a repeated question may reflect memory of the answer.

**Value alone:** A maintainer can compare a repeat with a first attempt on a different problem using a local report.

**Acceptance Criteria:**
- Reuse E100 answer and feedback data where available. Accept a local mapping of question key, version, objective and scenario. Demonstrate the report on synthetic histories independently of production traffic.
- Report first attempts, subsequent success on a different scenario after a miss, repeat accuracy and delayed performance separately. Include counts, elapsed interval and exclusions. Exclude cosmetic duplicates and incompatible revisions.
- Show available confusion reports, active time and distractor distribution. Identify unavailable measures such as abandonment or voluntary replay explicitly. Missing observations are unknown. Add no new personal identifiers or external tracking.

### QUIZ-1331 · Practise a lesson concept in a fresh quiz scenario
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-25. The lesson `silent-failures` has a worked example, a screenshot test that still passes after the code of a
button is removed. `docs/learning-objectives/mappings/vibe_coding.json` joins it to the junior question `vt6yoQqEpmRL`, an accessibility
checker that passes. `validate-objectives.mjs` checks the link, and a test shows that a wrong guess sends no result. The quiz draws
its questions at random, so a player does not always get this one. PR #329.
**Depends on:** QUIZ-1324
**Discovered by:** the Vibe Coding review on 2026-12-25. A lesson and its quiz can repeat the same experiment without exercising the skill twice.

**Value alone:** A learner encounters a surprising result safely and then solves a different practical problem.

**Acceptance Criteria:**
- Use writing-a-lesson and the catalogue to connect one Vibe Coding lesson, a worked example and a different scored application through stable IDs. Keep mappings outside the bank files and verify references.
- Use an existing ungraded prediction or reveal for a counterintuitive finding. The prediction cannot cost points or progress. Show the study limits and make the practical takeaway explicit.
- Verify the lesson and quiz route, including the existing progress and replay behaviour. Document how to reuse this pattern without adding a new game or a second mastery store.

### QUIZ-1332 · Enforce the new review rules on changed questions
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1324, QUIZ-1325, QUIZ-1326, QUIZ-1327, QUIZ-1328, QUIZ-1329
**Discovered by:** the Vibe Coding review on 2026-12-25. A local authoring improvement is lost if the shared checks still accept a study-dependent key.

**Value alone:** One command tells a contributor which changed questions need revision and why.

**Acceptance Criteria:**
- Integrate the catalogue, lint, blind verdict, explanation and regression results into the existing questions:check path and CI. Use the existing command family. Give failures a stable rule ID, question key and suggested repair.
- Require valid intent and objective mapping for new or materially rewritten pilot items. Reuse current review artefacts only when the text, objective, evidence and rubric version match. Avoid mass invalidation of untouched banks.
- Run independent checks concurrently where safe. Reuse QUIZ-1322 batching without giving blind reviewers the key. Test empty changes, stale reviews, missing evidence, a passing reasoning item and a blocked recall item.
- Report suite outcomes and runtime against the baseline. Do not require live research calls in CI or silently waive a failed review.

**Shipped:** 2026-12-25. `domain/scripts/check-reviews.mjs` adds the rules QQ034 (no objective in the mapping), QQ035 (no present
approval) and QQ036 (the review asks for a change) to `questions:check -- --changed`. `questions:check` also runs the objectives and the
stored reviewer run of `docs/question-quality/transfer-run/`, and it ends with each question to revise, its key, its rules and a repair for
each one. `questions:coverage` is a new command. The job `check-questions` of `checks.yml` runs the check on each pull request. The command
takes about 4.5 s with `--changed` and about 5.3 s whole, as before. `panel-ambiguity` is a recorded known miss, which the report names.

### QUIZ-1333 · Pilot the new approach on the Vibe Coding quiz
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1324, QUIZ-1325, QUIZ-1326, QUIZ-1327, QUIZ-1328, QUIZ-1329
**Discovered by:** the Vibe Coding review on 2026-12-25. The 9/10 run missed the screenshot ranking for a defensible reason. A wholesale rewrite would hide whether the new rules help.

**Value alone:** Players get a reviewed quiz and the next bank has a measured rollout decision.

**Changed 2026-12-25:** the user chose to replace all 400 questions, in one go, and accepts the cost: about 26 million tokens, the loss of the 40 kept questions and of the player history of the old questions. So the ticket no longer preserves strong items. The catalogue first grows to 20 objectives with five situations each, and each tier has one question for each of the 100 situations. Each tier has its own pull request.

**Acceptance Criteria:**
- Replace each of the 400 questions at its own position. Each new question has an objective and a situation of the catalogue, and it passes its reviews. After three failed drafts, a position gets another claim or another angle. Locate the sampled questions by text and key, including the student forecast associated with QUIZ-1323, and record the ones that nobody can identify. Use existing identity, history, evidence and remediation rules.
- Keep the concept of human direction distinct from an experimental ranking. Supply a decisive observation or move the result to an ungraded reveal. Replace the statistics exercise with a practical task unless statistics is the stated objective.
- Run the old and new cases blind against the same criteria. Show every changed key, verdict, alternative, transfer example and evidence boundary. Require zero unresolved blockers and no increase in form-only leakage on the fixed set.
- Exercise a ten-question sitting and review screen. Record cost, elapsed time and unresolved learner evidence. Recommend expand, revise or stop. Leave the other banks untouched. Run final integrated checks after merging the parallel branches.
- Rewrite `docs/question-quality/remediation.md` for the next bank, so that it starts from objectives. QUIZ-1294 to QUIZ-1321 follow it.


**Shipped:** all 400 questions of `domain/src/vibe-coding-questions/` are new, each with an objective, a situation and approved reviews.
The commits are in four stacked branches: `quiz-1333` (junior), `quiz-1333-mid`, `quiz-1333-staff` and `quiz-1333-senior`.
`docs/question-quality/vibe-coding-pilot.md` holds the comparison, the cost of about 21.8 million tokens, the sampled questions and the
recommendation: revise, then expand to one bank. `docs/question-quality/remediation.md` starts from objectives now. No learner evidence exists yet.
QUIZ-1335, QUIZ-1336 and QUIZ-1337 hold what the pilot found.

### QUIZ-1334 · Settle the two test questions where the new reviewer disagrees with the expected result
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. The user kept the block of `panel-ambiguity`, and `panel-repair` is a copy with the missing fact.
`incidental-numbers` has three wrong answers that tempt. Two full runs of the 13 cases gave 12 expected results each. The one
miss is `panel-ambiguity`, and `docs/question-quality/transfer-cases.md` names it with the reason. `reviewer-brief-8` did not change.
**Discovered by:** the first run of `reviewer-brief-8` on the QUIZ-1328 cases, on 2026-12-25. Two fresh agents read the 12 cases blind, one agent for each set. 10 of 12 had the expected result. The three cases that need a hidden result or miss a fact were blocked, and so was the style giveaway.

**Value alone:** A maintainer can trust a miss on the fixed cases, because each expected result has a reason that a person accepted. QUIZ-1333 compares its old and new questions with this set, so do this ticket first.

**The two misses:**
- `panel-ambiguity`: a false pass. The set expects a block for `one-defensible-answer`. The reviewer gave `keep`, chose the key with confidence 0.9 and used `relevant-knowledge`. Its reason: the tool shows the script and the final numbers, but not the tables between the steps, and analysts normally check these tables. E105 permits such work knowledge. So the expected result, the question or the brief is wrong, and nobody decided which one.
- `incidental-numbers`: a false rejection. The set expects a pass. The reviewer gave `reword` and chose the key with confidence 0.99, with one major finding, `distractor-quality`. The setup says that the host deletes all files of the app at each restart, and three answers clearly still lose the orders. An agent wrote this question for the set, so its wrong answers are possibly too weak. The irrelevant numbers, which the case tests, gave only a `minor` finding.

**Acceptance Criteria:**
- Run the 12 cases two more times with fresh agents before any change. Record for each run the version of the brief, the verdict and the serious findings in `docs/question-quality/transfer-cases.md`, with the first run.
- The user decides the correct result of `panel-ambiguity`, from the question and the reviewer reasons. Change only the part that is wrong: the expected result, the question or the brief. Write the reason down. Never change an expected result only because a reviewer disagrees with it.
- Give `incidental-numbers` two or more wrong answers that still tempt after the setup is read, and keep its numbers irrelevant. Freeze the new words with a new hash and a new reason.
- If the brief changes, give it a new version and run all 12 cases again. The other ten results must not get worse.
- `node domain/scripts/compare-transfer-cases.mjs <folder>` exits 0 on the last run, or the page names each miss that stays and says why.

---

## E106 — Reduce Reading Effort and Increase Technical Depth

Make the question easy to understand and difficult to answer.

**Closed on 2026-12-26, by the user.** The tools and two of the four Vibe Coding files are done. QUIZ-1348, QUIZ-1349 and QUIZ-1353 are skipped. The
senior and staff files keep the old style, because E107, which planned their rewrite, is skipped too. The adversarial review ran after the epic closed. It found no blocker and three major findings, which are corrected. QUIZ-1378 to QUIZ-1386 hold the other 61 (`docs/notes/2026-12-26-e106-adversarial-review.md`).

Filed on 2026-12-25 from acceptance criteria that the user wrote.
[The criteria page](../question-quality/e106-acceptance-criteria.md) holds all 156 of them, word for word, with a number for each
one. **Covers** in a story names the numbers that it must meet. When a story and that page disagree, the page wins.

**The problem, measured on 2026-12-25.** This is the Vibe Coding bank after QUIZ-1333. The columns count 400 questions.

| Measure | Target of E106 | Now |
|---|---|---|
| Mean words of the setup, the question and the answers | 60 to 85 | 124 |
| Questions with 60 to 85 words | Most | 1 |
| Questions with more than 100 words | Each one has a reason | 364 |
| Setups with more than 60 words | Each one has a reason | 245 |
| Questions that need software knowledge | 70% or more | Not measured |

Criterion 15.3 asks for 35% fewer words. From 124 words, that is 81 words or fewer. The bank had 98 words before QUIZ-1333, and
35% fewer than that is 64. The baseline is the present bank, because players see that one.

**The measure.** The pilot file has a mean of 81 words or fewer, 70% or more of its questions need software knowledge, and
developers confirm that they understand a question on the first read.

**What exists already.** These parts need a change and not a new tool: the word budgets (QUIZ-1203), the question rules (E94), the
reasons behind each wrong answer (QUIZ-1212), the guess strategies (E99), the blind review (E95), the rubric (E98), the regression set
(E101), the gate on changed questions (QUIZ-1332) and the ranking (QUIZ-1249).

**What E106 replaces.** When an older story or document disagrees with E106, E106 wins. E105 keeps each rule that is not in this table.

| Old rule | Where it is | Rule of E106 | Owner |
|---|---|---|---|
| Prefer Simplified Technical English in a question | `docs/question-quality/author-brief.md`, `drafting-a-puzzle.md` | Write as a developer talks. "The developer's laptop", and not "the laptop of the builder" | QUIZ-1339 |
| Explain a term that a developer possibly does not know | `author-brief.md`, `language-rules.md` | Use the established term. Explain only a term outside the objective | QUIZ-1339 |
| Set each question in a different trade, such as a pottery studio | `author-brief.md`, the situations of the catalogue | Leave the business out when it changes no reasoning | QUIZ-1339 |
| A setup of 100 words and a total of 180 are normal for a scenario | `word-budgets.json` | More than 60 or 100 words needs a written reason | QUIZ-1338 |
| Nobody counts how many questions need no software knowledge | `reviewer-brief.md`, `rubric.md` | One such question can still pass. A bank with more than 30% of them gets a Warning | QUIZ-1342, QUIZ-1346 |

**Two limits on the criteria:**

- Criterion 15.1 names the skill `research-backed-questions`. In this repository, that skill checks the work-style survey only, and
  it excludes the technical banks. So the research rules go into `evidence-based-practice-questions` and
  `designing-learning-objectives`. `research-backed-questions` gets the wording rules, because its items have words too.
- Criterion 13.5 keeps the identifier while the objective is the same. ADR 0006 gives a new one after a changed fact. QUIZ-1347
  asks the user which rule wins, before the first rewrite.

**Order.** QUIZ-1338 to QUIZ-1341 and QUIZ-1343 need nothing and can run in parallel. QUIZ-1336 of E2 comes before QUIZ-1344. No
bank changes before QUIZ-1347. The bank tickets of E103, QUIZ-1294 to QUIZ-1321, wait for a decision of the user.

### QUIZ-1338 · Measure the reading effort of each question
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. `word-budgets.json` holds the targets and the limits of section 1, and one set serves all three formats. A length is
always a warning, and an exception with a reason accepts it. `questions:report` prints the table "Reading effort" against the targets and the
saved baseline. Code, logs and tables count apart. A setup that loses a fact also loses its approval (QQ035), and a test holds that. The
Vibe Coding bank has 124 words, 245 long setups and 364 long questions. Its reading grade is 4.0, below the target of 8 to 10, so its words are
too simple and its texts are too long. QQ016 now also warns on six good questions of the regression set, because each one is past a limit.
**Covers:** 1.1 to 1.11, 2.2, 2.3, 12.2, 12.8, 12.10
**Discovered by:** the user on 2026-12-25. The Vibe Coding questions grew from 98 to 124 words in QUIZ-1333, and each check passed.

**Value alone:** an author sees which questions of a bank take too long to read, before anyone rewrites one.

**Acceptance Criteria:**
- `word-budgets.json` holds the targets and the limits of section 1. The scripts that read it hold no number of their own
- A setup of more than 60 words, a question of more than 100 words and an answer of more than 15 words each give a Warning. A
  written reason in `exceptions` accepts it, and an exception with no reason fails
- A Warning on length or on the reading grade never gives exit 1
- The report prints the mean words of an answer, and the reading grade of the prose with the technical terms left out
- Code, logs and tables have their own count, and they add nothing to the prose count
- The report gives the expected words of a ten-question quiz of the bank, against 600 to 850
- `questions:report` compares these numbers with a saved baseline. The baseline of the present Vibe Coding bank is saved
- A short question gets no Warning for too few words. A test shows that a deleted necessary fact is not a repair for a length Warning

### QUIZ-1339 · Write a question in the words of a developer
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. The author brief and the question skills ask for the words of a developer, the established term, and only the details that
change the reasoning. `examples/short-pairs.ts` shows three long questions with their short forms. Two fresh agents wrote ten questions each on
the same ten situations, one with the old brief and one with the new one. The reviewers did not know the set of a question:

| Measure | Old brief | New brief |
|---|---|---|
| Mean words of a question | 119.5 | 89.9 |
| Questions over 100 words | 9 | 1 |
| Reading grade | 4.2 | 5.1 |
| Unnatural phrases | 34, in 9 questions | 5, in 5 questions |
| Verdict of one blind review | 7 `keep`, 3 `reword` | 8 `keep`, 2 `reword` |

The new questions are still 5 words over the target, and the grade is below 8. Five of the ten hold a code block, so they need QUIZ-1344. This is
one writer for each brief, so the difference in verdicts proves nothing.
**Covers:** 2.1, 2.4 to 2.9, 3.1, 3.3 to 3.10, 4.1 to 4.9, 5.1, 5.6, 5.8 to 5.10, 7.1 to 7.6, 7.9, 8.1 to 8.9, 9.1, 9.2, 9.5 to 9.8, 9.11 to 9.13, 9.15, 10.6 to 10.8, 14.11, 15.1
**Discovered by:** the user on 2026-12-25. The author brief asks for Simplified Technical English, and it produces text such as
"the laptop of the builder" and "draw the chats by lot".

**Value alone:** the next author writes a short, natural question without a correction by the user.

**Acceptance Criteria:**
- The guiding principle of the criteria page is near the top of `sharpening-quiz-questions`, `evidence-based-practice-questions`,
  `designing-learning-objectives` and the author brief
- The author brief, `language-rules.md`, `drafting-a-puzzle.md` and `context-checklist.md` hold the rules of sections 2, 3, 4 and 8. The six
  transformations of section 2 are examples. The old rules of the table above are gone
- The brief names software developers as the audience, and it lists the preferred competencies of section 5
- The brief asks first if code, a log, a configuration or a table says the scenario in fewer words than prose
- A study name, a year and a sample size go to the explanation. The setup has one only when the answer needs it
- `examples/` has three pairs of a long question and its short form, with the same objective and the same key
- Two fresh agents write ten questions each, one with the old brief and one with the new one. The ticket records the mean words, the
  verdicts and the unnatural phrases of both sets
- `questions:validate-skills` passes

### QUIZ-1340 · Give each question a technical difficulty and the knowledge that it needs
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. `docs/question-quality/difficulty.md` defines the four levels for all banks, and `question-intent.ts` maps each tier to its level.
The intent states `needsSoftwareKnowledge` and `reasoning`, and QQ037 asks for both on a new or changed question. QQ037 also fails a recall question
in the senior or staff tier. `questions:report` prints three shares against 70%, 60% and 20%, and it counts exceptions and unlabeled questions apart.
No present question states the fields, so no share has a value yet.
**Covers:** 5.2 to 5.5, 5.11, 6.1, 6.2, 6.4 to 6.6, 6.8, 6.9
**Discovered by:** the user on 2026-12-25. The tier of a question is only the file that holds it. Nothing says which reasoning a tier needs.

**Value alone:** a maintainer can say how many questions of a bank need software knowledge, and how many ask only for recall.

**Acceptance Criteria:**
- One rubric page defines Beginner, Intermediate, Advanced and Expert, with the reasoning of section 6 and two examples of each. All banks use it
- The four tiers map to the four levels in one place: junior, mid, senior and staff. No question gets a second difficulty field
- `intent` records if the question needs software knowledge, and if the player recalls, applies, analyzes or evaluates. The check
  asks for both on a new or changed question
- A recall question in the senior or staff tier fails the check
- The report gives three shares for a bank: software knowledge against 70%, apply or higher against 60%, and recall against 20%
- An introductory or nontechnical objective can carry a written exception, and the report counts these apart
- The rubric says that a rare term or a longer text does not raise the level

### QUIZ-1341 · Keep examples of long, shallow and unnatural questions as fixed tests
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. 32 examples in two halves of 16, with expected results from before the first run. The user confirmed all of them. The
rules name 6 of the 20 known defects, all by length, and no rule flags one of the four examples with technical terms. `reviewer-brief-8` finds 6 of
the 20 as serious. It finds no unnatural words and no simple question in complicated words, and it rejects 7 of the 12 good questions. The section
"The effort group" of `docs/question-quality/regression-set.md` holds the counts.
**Covers:** 14.1 to 14.7
**Discovered by:** the user on 2026-12-25. The 106 judged questions of E101 have no example of a simple question in complicated words.

**Value alone:** a maintainer can test any reviewer or rule against defects that the user named.

**Acceptance Criteria:**
- A separate fixture group holds two or more examples of each kind in 14.1 to 14.7. Real questions of the banks come first
- One group has short and technically difficult questions that must pass. One has longer questions that pass with a written reason
- One group has correct technical terms, such as "transitive dependency", that no rule can flag
- Each example has its expected result and the reason, written before any reviewer reads it. The user confirms them
- Half of the examples are for measurement only, as `docs/question-quality/regression-set.md` says
- The present rules and `reviewer-brief-8` run on the group one time. The ticket records what they miss

### QUIZ-1342 · Review the reading effort and the technical depth apart
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. `reviewer-brief-9` judges the reading effort and the technical depth apart, and `rubric-3` counts extra text and
unnatural phrases. The reviewer names each sentence to remove, each unclear phrase, the difficulty, and who can find the answer.
`results.json` holds the judgments and the measured numbers apart. A difference from the tier is advice.
**Measured:** on the 20 defects of QUIZ-1341 it finds 13 as serious, and version 8 found 6. It rejects 4 of 12 good questions, and version 8
rejected 7. On the held-out half alone, it finds 6 of 10 in place of 4. Each number is from one run. 6 of 20 defective questions still get `keep`.
**Two decisions of the user on 2026-12-25:** one serious finding on the words or on extra text gives `reword`, whatever the score. The case
`incidental-numbers` must now be blocked, because criterion 8.2 wins over E105. A 14th case, its repaired copy, must pass.
**The fixed cases:** `cache-without-limit` was missed in 1 of 4 runs and `student-forecast` was rejected in 1 of 4. Version 8 missed the
first one in 1 of 7 runs and never rejected the second one, so the stored run passes and a small loss is possible.
**Also corrected,** from the E105 review: B1, B2, B3, E5, F2, F3, G2 and H4.
**Depends on:** QUIZ-1340, QUIZ-1341
**Covers:** 2.10, 3.2, 5.7, 6.3, 7.11, 9.14, 10.1 to 10.3, 11.1 to 11.12, 12.3, 12.7, 14.8
**Discovered by:** the user on 2026-12-25. The blind review approved all 400 Vibe Coding questions, with a mean clarity of 18.9 of 20.

**Value alone:** a reviewer reports a question that is long and easy, which passes today.

**Acceptance Criteria:**
- The blind reviewer names each sentence that changes no reasoning when it is removed, and each phrase that a developer does not say
- The reviewer names the knowledge that the answer needs. It says separately if a developer, and if an intelligent reader with no
  software knowledge, can find the key
- The reviewer gives a difficulty level from the rubric of QUIZ-1340 without the tier. A difference from the tier is a finding
- The reading effort is low, medium or high. It has its own field, and it never changes the difficulty level
- The reviewer checks that code, logs and configuration are correct
- Each finding has a reason and a suggested correction. The output marks each judgment as a judgment, and each measured number as measured
- The brief and the rubric get new versions. An old approval stays valid for a question that did not change
- On QUIZ-1341, the new brief finds more of the defects than `reviewer-brief-8`, and it rejects no more of the good questions. The 13
  cases of QUIZ-1328 do not get worse
- The key, the tier and the intent stay out of the blind input

### QUIZ-1343 · Find a key that is only the careful or the generic advice
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-25. `guess-keys.mjs` has two more strategies, and its report names who decided each one. A script finds generic advice: 30 of 125
choices are the key, 24.0%, and no bank has the 30 choices that a conclusion needs. Fresh agents find the most careful answer from the four
answers alone, through `careful-answers.mjs`. In 100 Vibe Coding questions, 35 have a most careful answer, and it is the key in 20, 57.1%, with an
interval of 33.8% to 77.7%. The report names the 20 questions, and QUIZ-1347 can use them. The other banks are not measured.
**Covers:** 9.9, 9.10, 10.4, 10.5
**Discovered by:** the user on 2026-12-25. The strategies of `guess-keys.mjs` look at the form of an answer. None picks "add a test"
or "ask an expert".

**Value alone:** a maintainer knows if a player can pass a bank by always choosing the most careful answer.

**Acceptance Criteria:**
- `guess-keys.mjs` has two new strategies: the answer with generic advice, such as a test, a review or an expert, and the most
  careful or complete answer
- A strategy that a word list cannot decide goes to a fresh agent that sees only the four answers. The report names which kind each one is
- The report gives the accuracy, the interval and the sample size for each bank, as the other strategies do
- The report names the questions behind a result that is better than chance

### QUIZ-1344 · Show code and logs in a question
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1336
**Covers:** 7.10, 7.12
**Shipped:** 2026-12-25. A setup can hold a fenced block with one of 14 languages. `domain/src/setup-parts.ts` reads it, and `QuestionSetup.vue` shows it as text on
each screen that shows a question. The build fails on a block that it cannot read, and on a syntax error in JavaScript, TypeScript or JSON, unless
`intent.hasSyntaxErrorOnPurpose` is true. Rule QQ038 warns at more than 12 lines. `concurrent-novice.ts#67` uses a block, and its verdict is `keep`.
**Discovered by:** the user on 2026-12-25. Each screen shows the setup as one plain paragraph, so an author must describe code in prose.

**Value alone:** a player reads four lines of code in place of 60 words about the code.

**Acceptance Criteria:**
- A setup can hold a code, log or configuration block with a named language. A question with no block looks the same as before
- The quiz, the practice page, the review screen and the boss fight show the block with its line breaks and a fixed-width font
- The block scrolls inside itself on a phone, a keyboard can reach it, and a screen reader gets a label
- The app shows the block as text, and never as HTML
- The build parses JavaScript, TypeScript and JSON blocks and fails on a syntax error. `intent` can say that the error is on purpose
- A block of more than 12 lines gives a Warning
- One real question uses a block, and it passed its reviews
- The `interface-review` skill ran on the change

### QUIZ-1345 · Show a table or an ordered list in a question
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1344
**Covers:** 7.7, 7.8, 7.12
**Shipped:** 2026-12-25. A setup can hold a table (`| a | b |`) and an ordered list (`1. x`). `domain/src/setup-parts.ts` reads them, and the build fails on
a malformed one. `QuestionSetup.vue` shows them on each screen that shows a question. A table that is too wide scrolls inside its own region, and
each header has a scope. The cells have their own word count, and the steps count as prose. `penetration-tester.ts#87` uses a table,
`api-developer.ts#10` uses a list, and both verdicts are `keep`. Rule 9 of `structure-rules.md` says when to use each one.
**Discovered by:** the user on 2026-12-25. Some setups compare several values, or give the steps of an outage, in one paragraph.

**Value alone:** a player compares values in a table and does not keep them in memory.

**Acceptance Criteria:**
- A setup can hold a table with a header row, and an ordered list
- The four screens of QUIZ-1344 show both. A table stays readable on a phone, and a screen reader reads its headers
- The word count of QUIZ-1338 counts the cells apart from the prose
- One real question uses a table and one uses a list, and both passed their reviews
- The `interface-review` skill ran on the change

### QUIZ-1346 · Rank and gate questions by reading effort and technical depth
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1338, QUIZ-1340, QUIZ-1342
**Covers:** 12.1, 12.4 to 12.6, 12.9, 13.1 to 13.4, 14.9, 14.10
**Shipped:** 2026-12-25. `rank-questions.mjs` has eight levels, and a high reading effort with a low depth comes before a cosmetic defect. `--json` gives one record for
each question, and `null` is a value that nobody measured. A finding is blocking or advisory. `questions:check -- --changed` prints the advice, and
`questions:report` shows the shares of each bank. It also corrects H2, H3 and H5 of the E105 review. No question has a depth value yet, so the
order changes only after QUIZ-1347.
**Discovered by:** the user on 2026-12-25. `rank-questions.mjs` orders a bank by its defects, and it does not know length or depth.

**Value alone:** a maintainer gets the list of questions to rewrite first, and the questions to leave alone.

**Acceptance Criteria:**
- `rank-questions.mjs` puts a question with a high reading effort and a low technical depth first
- A question that meets the criteria is in a list of questions to keep. The ranking changes no question
- One JSON record for each question holds each metric of the table in section 12, the question key and its lesson. A metric that
  nobody measured is unknown, and not zero
- Each finding is blocking or advisory. A wrong fact, a wrong key and a second defensible answer block. Length and reading grade do not
- `questions:check -- --changed` runs the new checks, and a blocking failure fails the pull request
- `questions:report` gives one summary for each bank, with the shares of QUIZ-1340. A bank below a share gets a Warning
- `docs/question-quality/commands.md` and `workflow.md` explain the new output

### QUIZ-1347 · Rewrite one Vibe Coding file as the pilot
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. All 100 questions of `domain/src/vibe-coding-questions/mid.ts` are new, and each one has the verdict `keep`.
The mean is 72.4 words, before 124.2. 86 questions need software knowledge, and 14 have a written exception. ADR 0006 records the
identifiers: a question keeps its position, and new words give it a new key. The old versions stay in the player history.
`docs/question-quality/mid-pilot-e106.md` compares both versions, with 100 blind pairs: the new question is deeper in 90 and the old one in none.
**Recommendation:** revise, and then expand. Let developers judge this file first (QUIZ-1348). Reviewers put 57 questions above
Intermediate, so also decide how difficult the tier `mid` must be. No player answered a new question yet.
**Depends on:** QUIZ-1336, QUIZ-1338, QUIZ-1339, QUIZ-1340, QUIZ-1341, QUIZ-1342, QUIZ-1344, QUIZ-1346
**Covers:** 9.3, 9.4, 13.5 to 13.10, 15.2 to 15.7
**Discovered by:** the user on 2026-12-25. QUIZ-1333 replaced all 400 questions in one go, for 21.8 million tokens, before a player saw
one. One file of 100 questions tests the new rules for less, and the other three files keep collecting player results.

**Value alone:** players get 100 shorter and more technical questions, and the user can compare them with 300 old ones.

**Acceptance Criteria:**
- The user picks the file, and decides if criterion 13.5 or ADR 0006 gives the identifier. The ADR records the decision
- Each of the 100 questions has a review by the new tools before a change. A question that meets the criteria stays
- A rewritten question keeps its position, its objective and its evidence. A question with another competency gets a new identity
- Each wrong answer has a written reason why a developer picks it, and why it is weaker
- The mean is 81 words or fewer. Each longer exception has a reason
- 70% or more of the questions need software knowledge, and each exception has a reason
- No wrong key, wrong fact or second defensible answer is open. Past answers of players are still in their history
- A report compares both versions: words, difficulty, clarity, wrong answers, guesses and cost. Fresh reviewers compare the depth
  of each pair without knowing which version is new
- The ticket recommends to expand, revise or stop

### QUIZ-1362 · Rewrite the junior file of Vibe Coding
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. All 100 questions of `domain/src/vibe-coding-questions/junior.ts` are new, and each one has the verdict `keep`.
The mean is 65.7 words, before 105.7. 97 questions need software knowledge, and 3 have a written exception. Reviewers put 64 questions at
Beginner or Intermediate and 36 above. Each lesson keeps five questions with a claim behind the key.
`docs/question-quality/junior-e106.md` compares both versions, with 100 blind pairs: the new question is deeper in 95 and the old one in
one. The cost was 77,000 tokens for each question. No player answered a new question yet.
**Depends on:** QUIZ-1345, QUIZ-1347
**Covers:** 13.10, 15.2 to 15.5, 15.7
**Discovered by:** the user on 2026-12-25, after the pilot. The pilot made `mid.ts` shorter and more technical, and the other three files
keep the old style. The user asked for the junior file now, before developers judge the pilot (QUIZ-1348). QUIZ-1349 still decides on
`senior.ts`, `staff.ts` and the other banks.

**Value alone:** a player of the first tier gets 100 shorter questions about the work of a developer.

**Acceptance Criteria:**
- `domain/src/vibe-coding-questions/junior.ts` meets the criteria of QUIZ-1347, in its own pull request
- Reviewers put most of the questions at Beginner or Intermediate. The pilot put 57 of 100 above its tier
- Each lesson of the area keeps five questions with a claim behind the key, and each of these claims has the role `supports`
- A report compares the old and the new questions, and gives the cost for each question

### QUIZ-1348 · Let developers judge the rewritten questions
**Type:** Spike | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user. No developer judged the rewritten questions, so criteria 15.8 and 15.9 are not met. E107 is skipped
too, so no ticket asks developers. Reopen this ticket if the user wants that judgment.
**Depends on:** QUIZ-1347
**Covers:** 15.8, 15.9
**Discovered by:** the user on 2026-12-25. Agents wrote and reviewed each question of the bank, and no developer judged them.

**Value alone:** the user knows if a developer finds the questions clear and difficult, before 300 more are written.

**Acceptance Criteria:**
- Three or more developers of different levels do the same ten old and ten new questions, in mixed order. The user finds them
- Each person reads the setup and the question first, and says when they understand it. Only then do they see the answers. The
  two times are recorded apart
- Each person rates the clarity, the difficulty and what they learned, and says which words stopped them
- `docs/question-quality/` holds the protocol and the results, with no name of a person
- The result says what it cannot prove with so few people. An agent does not replace a person in this ticket

### QUIZ-1349 · Decide on the other files and the other banks
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user. E107 was to rewrite the senior and staff files, and the user skipped E107 later that day. Both files keep
the old style. Reopen this ticket if the user wants their rewrite.
**Depends on:** QUIZ-1347, QUIZ-1348
**Covers:** 13.10, 15.2 to 15.5, 15.7
**Discovered by:** the user on 2026-12-25. The criteria ask for the whole Vibe Coding bank before the other tracks.

**Value alone:** the whole Vibe Coding bank follows one standard, and each later bank has a procedure and a known cost.

**Acceptance Criteria:**
- The user decides from QUIZ-1347 and QUIZ-1348 to expand, revise or stop. The ticket records the decision and its reason
- After a decision to expand, the other three files meet the criteria of QUIZ-1347. Each file has its own pull request
- `docs/question-quality/remediation.md` holds the new procedure and its measured cost for each question
- QUIZ-1294 to QUIZ-1321 name the new procedure, or this ticket closes them with the reason

### QUIZ-1350 · Give a ten-question quiz a planned mix of difficulty
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-25. Each quiz on one bank draws two junior, five mid and three senior questions, in a random order. `DIFFICULTY_MIX` in
`tiered-questioner.ts` holds the mix. A repeated mistake takes the place of the nearest planned question, a drafted topic comes before the mix, and
the nearest tier fills a short one. The role tests keep their climb. The quizzes with no tiers do not change: `folklore`, `grade-the-claim`,
`mbti`, `leadership` and `work-style`.
**Staff questions** stay reachable in the role tests, for a player who reached that tier, after a mistake on one, and when the other tiers are used
up. The `frontend` bank is in no role test. A player of that bank meets a staff question after about 30 quizzes, or earlier with a topic.
**Titles:** the planned mix gives fewer points, so the user chose lower title limits. They changed in the developer quiz and in 21 others. A
branch still needs the points of six staff questions, so in most banks it needs two quizzes or more.
**Depends on:** QUIZ-1340
**Covers:** 6.7, 6.9
**Discovered by:** the user on 2026-12-25. The criteria ask for two Beginner, five Intermediate and three Advanced questions. The quiz draws at random.

**Value alone:** two players who take the same quiz meet the same mix of difficulty.

**Acceptance Criteria:**
- A quiz of ten questions on one bank draws two junior, five mid and three senior questions. One setting holds the mix
- A drafted topic, a repeated mistake and a tier with too few unseen questions still work, and a test covers each one
- The role test and the skill rating keep their own order. The ticket says which quizzes use the mix
- Staff questions stay reachable, and the ticket says how

### QUIZ-1352 · Stop two rules that flag correct text in the effort group
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-25. QQ010 accepts 18 products, protocols and web standards that developers know by their letters, a name such as
SWE-agent, and one definition for a list of names. It flags 264 bank questions in place of 327, and no rule lost a defect in either group. QQ007
did not change, because its two flags are correct: 52 keys in the banks have a semicolon, and no wrong answer has one. The user decided to
keep the rule. The two examples name the tell, and QUIZ-1353 rewords the keys.
**Discovered by:** QUIZ-1341 on 2026-12-25. QQ007 flags a semicolon in two good questions, `dev-questions/mid-level-developer.ts#23` and
`#96`. QQ010 flags a correct technical name as an unknown acronym in one question of the measurement half. An author gets a warning with nothing
to correct.

**Value alone:** a warning of these two rules names a real defect.

**Acceptance Criteria:**
- Neither rule gives these three flags, and `measure-rules.mjs` shows no lost defect in either group
- The author of the correction does not read `effort-held-out-questions.ts`. The product names in the banks are enough for QQ010

### QUIZ-1353 · Reword the 52 keys that a semicolon shows
**Type:** Bug | **Priority:** P2 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, because a rewrite of the questions corrects it. The Vibe Coding rewrite does not reach these 52 keys: 50 are in
`dev-questions`, 1 in `llm-apis-questions` and 1 in `observability-questions`. They stay until those banks get a rewrite. E107 is skipped, so no
rewrite of them is planned. Reopen this ticket if the user wants these keys corrected before a rewrite.
**Discovered by:** QUIZ-1352 on 2026-12-25. In all banks, 52 correct answers have a semicolon, and none of the wrong answers has one. 47 are in
`dev-questions/mid-level-developer.ts`, 3 in `dev-questions/junior-developer.ts`, 1 in `llm-apis-questions/mid.ts` and 1 in
`observability-questions/service-owner.ts`. A player who picks the semicolon is always right.

**Value alone:** a player must know the subject to answer these 52 questions.

**Acceptance Criteria:**
- No key has a semicolon that its wrong answers do not have. The key and the wrong answers join two halves in the same way, for example with "while"
- QQ007 names none of the 52 questions, also not for a comma or a colon
- The meaning, the position and the objective of each question stay the same, and each changed question passes the checks of `workflow.md`
- The two copies in `effort-tuning-questions.ts` keep their text, because they are fixed examples

## E107 — Improve Developer Authenticity, Question Variety and Technical Reasoning

Treat one question and one whole quiz as two separate units of quality.

**Skipped on 2026-12-26, by the user, with all 15 stories.** Only QUIZ-1375 and QUIZ-1377 change what a player sees. The other stories add metadata,
reports and reviews by agents, and the user does not see how they give better questions. Reopen a story when a rewrite of real questions shows
that its tool is necessary. The text below is the plan as it was filed.

Filed on 2026-12-26 from acceptance criteria that the user gave, and that another LLM wrote.
[The criteria page](../question-quality/e107-acceptance-criteria.md) holds all 259 of them, word for word, with a number for each one.
**Covers** in a story names the numbers that it must meet. When a story and that page disagree, the page wins, except for the table
"Where the repository wins" below.

**The problem.** Each review reads one question alone. Nobody reads the ten questions that a player gets, so nothing finds a quiz that asks
for the same thinking ten times. No question records its form, so no report can count the variety. The wording is also not solved: the pilot of
E106 has "What is the widest release that the shadow run supports?" with the verdict `keep`, and the user names it as unnatural.

**The measure.** 95% of 1,000 simulated quizzes on a bank meet the targets of section 12, when the bank can meet them. The authenticity review
finds the known bad questions of QUIZ-1372, and it keeps the good ones.

**What exists already.** These parts need a change and not a new tool:

| Section | What the repository has |
|---|---|
| 1 | The blind review: a fresh agent answers with no key, defends each answer, and names unnatural phrases (`reviewer-brief-9`) |
| 3 | The catalogue of objectives, its mapping, and the comparison of the objective |
| 7 | The findings `assumption-missing`, `comparison-undecided` and `second-answer` |
| 8, 9 | A reason for each wrong answer (QQ028), and fifteen guess strategies (`questions:guessability`) |
| 13 | A planned mix of difficulty (QUIZ-1350), repeated mistakes, drafted topics, and the filter of questions that a player saw |
| 16 | The two regression groups of E101 and QUIZ-1341 |
| 17 | Blocking and advisory findings (QUIZ-1346), a limit of three drafts (QUIZ-1234), and a baseline for each bank |

**Where the repository wins.** The criteria page uses other names or rules for some parts. These stay:

| The page says | The repository has | Reason |
|---|---|---|
| `difficulty` in the metadata | The tier file gives the level (`difficulty.md`) | A second field can disagree with the file (QUIZ-1340) |
| `requiresDeveloperKnowledge` | `intent.needsSoftwareKnowledge` | The same fact with another name |
| `review` results in the metadata | `verdicts.json` in the review folder | A copy stays "pass" after an edit of the words |
| `reasoningActivity` | A new field beside `intent.reasoning` | `reasoning` holds the depth, from recall to evaluate, and not the activity |
| `questionFormat` | A new field beside `format` | `format` names the word budget of a question |
| Eight guiding principles for the rubric | `precedence.md` | One list decides a conflict. QUIZ-1363 puts authenticity and variety into it |
| `research-backed-questions` gets the research rules | `evidence-based-practice-questions` and `designing-learning-objectives` | The first skill checks the work-style survey only, as E106 says |

**One decision for the user, in QUIZ-1376.** Section 17 makes unnatural wording a Warning. On 2026-12-25 the user decided that one serious finding
on the words gives `reword`, which blocks (QUIZ-1342). That decision stays until the user changes it.

**Order.** QUIZ-1363, QUIZ-1364, QUIZ-1368, QUIZ-1369, QUIZ-1371 and QUIZ-1372 need nothing and can run in parallel. No story before QUIZ-1377 changes
the words of a bank question. The user closed E106 on 2026-12-26 and skipped QUIZ-1348 and QUIZ-1349, so QUIZ-1377 rewrites the
senior and staff files. It comes after the authoring stories, and those 200 questions get one rewrite.

### QUIZ-1363 · Record the format and the reasoning activity of each question
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Covers:** 3.1 to 3.3, 4.1, 4.2, 4.10, 5.1, 5.2, 6.14 to 6.27, 13.1, 15.1 to 15.6, 19.5 to 19.7
**Discovered by:** the user on 2026-12-26. `intent.assessmentType` has six values, and none says if a player reads a diff, a log or a prompt.

**Value alone:** a maintainer sees how many questions of a bank find a bug, choose a test or read a log.

**Acceptance Criteria:**
- `question-intent.ts` has one list for the formats of section 4, one for the reasoning activities and one for the evidence types of section 6
- `intent` has `questionFormat`, `reasoningActivity`, `evidenceTypes` and `competency`. The check asks for them on a new or changed question, and an old
  question with none still builds
- The lesson, the topic and the track of a question come from the ledger, the tags and `role-track.ts`. No question repeats them
- One page explains each value with an example. It says that another name, trade or variable is not another format
- `precedence.md` holds authenticity and variety, and says where each one stands. The question skills link to that page and hold no second list
- The 400 Vibe Coding questions have the new fields, and `questions:report` counts them. No word, key or approval of a question changes
- A test shows that no new field reaches the browser

### QUIZ-1364 · Find a sentence that no developer says
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Covers:** 2.1 to 2.13
**Discovered by:** the user on 2026-12-26. Players say that the phrasing is odd, and three of the seven discouraged sentences in section 2 are from questions
that passed each review of E106.

**Value alone:** an author gets the unnatural sentences of a draft, with a better one for each.

**Acceptance Criteria:**
- `language-rules.md` and the author brief hold the seven transformations of section 2, and the rules on colleagues, on "an agent wrote" and on "you"
- One editorial pass in a fresh agent judges only the language. It gets no key, and it does not judge if the answer is correct
- The pass names long possessives, detours, simplified terms, and a question sentence that hides its decision. Each finding has a new sentence
- The pass can ask for more words when they make the question clearer. Length and reading grade stay advice
- On the wording examples of QUIZ-1341 and the seven sentences of section 2, the pass finds more than `reviewer-brief-9`. The ticket records both counts,
  and the good questions that it rejects

### QUIZ-1365 · Let an experienced developer judge if a question is real
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Depends on:** QUIZ-1363, QUIZ-1372
**Covers:** 1.1 to 1.15, 19.3
**Discovered by:** the user on 2026-12-26. The blind reviewer finds an answer that is wrong or given away. It does not say if the problem happens at work.

**Value alone:** a maintainer gets the questions that a developer calls artificial, with the reason.

**Acceptance Criteria:**
- A fresh agent reads the question and the four answers as an experienced developer. It gets no key, no tier and no intent
- It answers and gives its reasoning first. Then it judges the eight dimensions of the authenticity rubric, each with a reason
- It names each artificial constraint, each part of the story to remove, and each point where more experience makes the answer less clear
- Each failed dimension has a specific improvement. A revised question gets a new review from another agent
- The result is JSON with a schema and a version, beside the other reviews of the question
- The review runs alone on a bank file. It does not repeat a judgment that the blind review makes
- The ticket records what it finds on QUIZ-1372, what it rejects there without reason, and the tokens for each question

### QUIZ-1366 · Check that a question belongs to its lesson and its track
**Type:** Feature | **Priority:** P2 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Depends on:** QUIZ-1363
**Covers:** 3.4 to 3.17
**Discovered by:** the user on 2026-12-26. A question about JavaScript can carry "an agent wrote this" and still teach nothing about work with AI.

**Value alone:** a maintainer sees which questions of a track test something else.

**Acceptance Criteria:**
- The objective review says if the answer uses the intended competency, or mostly other knowledge
- One settings file holds the questions for each track. A track with no entry gets the general ones
- For the AI-Assisted Developer track, the review says what changes when the AI is removed from the question. A decorative AI gets a Warning
- A question that reads generated code passes when its objective says so
- `questions:report` gives the share of questions about AI-assisted development for each branch of that track, against 70%. It also gives the share where
  the generated code is correct
- The review names a question that the lesson and its stated knowledge do not prepare

### QUIZ-1367 · Choose the form of a question from its objective
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Depends on:** QUIZ-1363
**Covers:** 4.3 to 4.9, 5.3 to 5.10, 19.1
**Discovered by:** the user on 2026-12-26. The author brief asks for a setup, a question and four answers each time, so the questions look the same.

**Value alone:** the next ten questions of an author have five forms or more, and not one.

**Acceptance Criteria:**
- The author writes the thinking that the objective needs, compares two or three formats that fit, and records the choice
- A question can start with code, a log, a configuration or a request, and it needs no story. Each rule that asks for one is gone
- The brief asks for correct implementations, for insufficient evidence, for wrong assumptions and for competing solutions, and not only for defects
- `examples/` has one good question for each format, over the four tiers. Each one passes the checks
- The author gets the formats and the activities that a bank has too few of, from the report of QUIZ-1363
- Two fresh agents write ten questions each, one with the old brief and one with the new one. The ticket records the formats, the activities and the
  verdicts of both sets

### QUIZ-1368 · Name each assumption and each missing technical condition
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Covers:** 6.1 to 6.13, 7.1 to 7.12
**Discovered by:** the user on 2026-12-26. The reverse proxy question of `mid.ts` lacks a part of the configuration that decides the answer, and its verdict is `keep`.

**Value alone:** an experienced developer cannot say "it depends" about a question that passed.

**Acceptance Criteria:**
- The author brief says which conditions a question gives when they change the answer: the version, the engine, the time zone, the load, the deployment and the
  boundaries of the system. It asks for the real error message
- The reviewer lists each assumption, and says if it is common knowledge or a fact of this scenario
- The reviewer tries to make a counterexample to its answer, and names the condition that makes each other answer correct
- "It depends" is a finding. A missing condition that changes the answer blocks
- A question for the best, safest, fastest or cheapest choice states what decides
- A script runs each JavaScript, TypeScript and SQL example that can run alone. A question whose example cannot run says why
- On the reverse proxy question, the new review names the missing condition

### QUIZ-1369 · Replace one weak wrong answer, and measure more shortcuts
**Type:** Feature | **Priority:** P2 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Covers:** 8.1 to 8.14, 9.1 to 9.11, 19.2
**Discovered by:** the user on 2026-12-26. A weak wrong answer now sends the whole question back to its author.

**Value alone:** an author repairs one wrong answer and keeps the rest of a good question.

**Acceptance Criteria:**
- `distractor-rules.md` names the preferred sources of section 8, also too much trust and too much distrust of AI output
- In the senior and staff tiers, one or more wrong answers solve a part of the problem and break a stated constraint
- The reviewer names each wrong answer that a player removes with no knowledge of the concept
- A prompt rewrites only the named answer. The setup, the question, the key and the other answers keep their words, and the question gets its checks again
- `guess-keys.mjs` has strategies for the most technical detail, for the rejection of the AI output, and for the exact qualification. It still has the ones for
  care and for more tests
- `guess-keys.mjs` also measures each strategy on simulated quizzes when QUIZ-1373 exists
- A rule does not teach authors to put "always" and "never" only in wrong answers. The report counts these words for the keys and for the wrong answers

### QUIZ-1370 · Make a hard question hard through its reasoning
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Depends on:** QUIZ-1363, QUIZ-1367
**Covers:** 10.2 to 10.11
**Discovered by:** the user on 2026-12-26. In the senior and staff files, a study, a percentage or a sum often makes the question hard.

**Value alone:** the next author of a senior or staff question has a procedure for it, before QUIZ-1377 rewrites 200 of them.

**Acceptance Criteria:**
- `difficulty.md` and the author brief say how each level gets harder: more knowledge together, constraints that interact, and competing solutions
- A hard question needs two or more related pieces of knowledge, and `requiredKnowledge` names them. A very hard one has constraints that interact, or a
  failure that a normal check misses
- Arithmetic, study numbers and history do not raise a level. The reviewer names each one that does not serve the objective
- A longer code example can pass the limit of 12 lines with a written reason
- Two fresh agents write five senior and five staff questions each, one with the old brief and one with the new one. Blind reviewers compare the depth and the
  effort of each pair

### QUIZ-1371 · Turn a finding into an engineering problem
**Type:** Feature | **Priority:** P2 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Covers:** 11.1 to 11.11
**Discovered by:** the user on 2026-12-26. The camper rental question of `staff.ts` asks how a benchmark result applies to a rental company.

**Value alone:** an author has a procedure from a claim to a problem at work, with no study in the setup.

**Acceptance Criteria:**
- `evidence-based-practice-questions` and `designing-learning-objectives` show three findings and the engineering problem of each one
- The evidence scope review flags a benchmark that is used as a limit for a new task, and a number that is moved to other people or other work
- It says if a sentence is an observation of a study or a behavior that the software guarantees
- A question that asks for the reading of a result has the type `evidence-interpretation` or `research-calibration`. The review flags one that has another type
- A rewritten question keeps its claims, or the author writes why a claim no longer fits

### QUIZ-1372 · Keep the good and the bad reference questions as fixed tests
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Covers:** 16.1 to 16.10
**Discovered by:** the user on 2026-12-26. The table of section 16 names ten real questions with a judgment for each one.

**Value alone:** a maintainer can test any reviewer against the judgments of the user.

**Acceptance Criteria:**
- The ten questions of section 16 are in a fixture group, with the words that they had on 2026-12-26. The user confirms which question each short name means
- Each one has its judgment and the reason. Good and bad examples cover each format, each reasoning activity and each tier that the banks have
- The group has questions that are short and trivial, correct and unnatural, and long with a good reason. It also has quizzes of ten good questions that repeat
  each other
- Half of the group is for measurement only, as `docs/question-quality/regression-set.md` says
- The generator sees only good examples of the tuning half, and the brief forbids a copy of their scenario
- The present reviewer runs one time on the group. The ticket records what it misses

### QUIZ-1373 · Simulate 1,000 quizzes of a branch
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Depends on:** QUIZ-1363
**Covers:** 12.1, 13.9, 13.11, 14.1 to 14.11, 14.13
**Discovered by:** the user on 2026-12-26. The quiz draws with `Math.random`, so nobody can make the same quiz again.

**Value alone:** a maintainer knows how often a player gets a repetitive quiz today, before anyone changes the draw.

**Acceptance Criteria:**
- `TieredQuestioner` takes its random source as a parameter. A player gets the same behavior as before, and a seed gives the same quiz each time
- One command draws 1,000 quizzes or more of a branch with that class. It holds no copy of the draw
- It reports how often each target of section 12 is met, how often each question is drawn, the questions that are never drawn, and the pairs that repeat
- It reports the reading length of the quizzes, and each link between difficulty, format and length
- It prints the seeds of the worst quizzes and of three typical ones, and a seed prints the whole quiz
- It names the formats and the competencies that a bank has too few of
- It uses no model. The result of the present Vibe Coding bank is saved as the baseline

### QUIZ-1374 · Review a whole quiz as a player gets it
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Depends on:** QUIZ-1372, QUIZ-1373
**Covers:** 12.2 to 12.16, 19.4
**Discovered by:** the user on 2026-12-26. Ten good questions can still make a boring quiz.

**Value alone:** a maintainer gets the reasons why a real quiz is monotonous, and which question to replace.

**Acceptance Criteria:**
- A fresh agent gets the ten questions of one seed, in their order, and answers them as a player
- It names repeated forms, reasoning, objectives, trades, first words and answer strategies. It names two questions that ask the same thing, and one that gives the
  answer of another
- It says if the quiz is predictable, and where two similar questions follow each other
- Each finding names the questions and one action: replace, revise or reorder. A finding on the quiz changes no verdict of a question
- The result is JSON with a schema. The pairs with the same meaning are stored, so that QUIZ-1375 can read them
- On the repetitive quizzes of QUIZ-1372, it finds the repetition, and it accepts the varied ones

### QUIZ-1375 · Draw a varied quiz
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Depends on:** QUIZ-1373, QUIZ-1374
**Covers:** 12.17 to 12.20, 13.2 to 13.8, 13.10, 13.12, 13.13, 14.12
**Discovered by:** the user on 2026-12-26. The draw looks at the tier, and not at the format, the reasoning or the length.

**Value alone:** a player gets ten questions that ask for different kinds of thinking.

**Acceptance Criteria:**
- One setting holds the targets of section 12, for each length of a quiz. A narrow topic can have fewer competencies
- The draw uses the format, the activity, the competency and the reading effort. It never puts two questions with the same meaning in one quiz
- The mix of two junior, five mid and three senior questions stays. A repeated mistake, a drafted topic and a due review still come first
- A bank that cannot meet a target gives a full quiz, and the simulation reports the cause. No target puts in a question that a review rejected
- The draw calls no model, and the browser gets no field of the `intent`
- 95% of 1,000 simulated quizzes on the Vibe Coding bank meet the targets, or the ticket names what the bank lacks. The other branches have their number too
- The role test keeps its climb

### QUIZ-1376 · Put the new findings in one report and in the pull request
**Type:** Feature | **Priority:** P2 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Depends on:** QUIZ-1364, QUIZ-1365, QUIZ-1368, QUIZ-1374
**Covers:** 17.1 to 17.11, 19.8 to 19.10
**Discovered by:** the user on 2026-12-26. The new reviews give findings that no gate and no report knows.

**Value alone:** one command says what blocks a question, and what is only advice.

**Acceptance Criteria:**
- Each finding of section 17 is blocking or advisory in one table. The user decides if unnatural wording blocks, and the ticket records the decision
- `questions:check -- --changed` runs each new check that needs no model, and it reads the stored reviews. The pull request fails on a blocking finding
- `questions:report` has the format, the authenticity and the quiz results, as text and as JSON. It keeps measured numbers and judgments apart, and it compares
  them with the baseline
- A failed part gets a new draft alone: the setup, the question, one answer or the explanation. After three drafts, the question goes to the user
- `workflow.md` names each review with the one thing that it decides. Two reviews do not judge the same thing
- Each review can run alone on an old bank, and `commands.md` says how

### QUIZ-1377 · Take the Vibe Coding bank through the new reviews
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped
**Skipped:** 2026-12-26, by the user, with all of E107. The note of the epic holds the reason and the condition to reopen.
**Depends on:** QUIZ-1364, QUIZ-1365, QUIZ-1366, QUIZ-1367, QUIZ-1368, QUIZ-1369, QUIZ-1370, QUIZ-1371, QUIZ-1375, QUIZ-1376
**Covers:** 10.1, 10.12, 18.1 to 18.12, 20.1 to 20.12
**Discovered by:** the user on 2026-12-26. The criteria ask for one complete bank before the other branches.

**Value alone:** players get one branch where each question and each quiz passed the new reviews.

**Acceptance Criteria:**
- A baseline of the 400 questions and of 1,000 quizzes is saved before the first change
- The senior and staff files get their rewrite here, to the criteria of QUIZ-1347. Each file has its own pull request
- Each question has an authenticity review. The senior and staff files come first, and a question that passes keeps its words
- A changed question follows ADR 0006 for its identity. A test shows that the answers, the progress and the mistakes of a player are still there
- No blocking finding is open, and each question has an objective, a format and a reasoning activity
- Fresh reviewers read ten quizzes from before and ten from after, and do not know which is which
- The new questions are played in the app, on a phone and on a desktop
- Three or more developers of different levels do a sample, and the user finds them. They say apart if a question was hard to understand or hard to solve.
  Their confusion goes into the fixtures of QUIZ-1372. An agent does not replace a person here
- A report compares authenticity, variety, reasoning, words and cost. The mean words do not go above 81
- The user decides if the other banks follow. The ticket records the decision, its reason and the cost for each question. QUIZ-1294 to QUIZ-1321 name the
  new procedure, or this ticket closes them

---

## Summary Table

| ID | Title | Epic | Priority | Complete? |
|----|-------|------|----------|-----------|
| QUIZ-1194 | Check the question skill files with one command | E89 Question Authoring Skill Maintenance | P0 | Yes |
| QUIZ-1195 | Remove the six-answer examples and the rules that disagree | E89 Question Authoring Skill Maintenance | P0 | Yes |
| QUIZ-1196 | Show the question workflow on one page, with the inputs and outputs of each skill | E89 Question Authoring Skill Maintenance | P0 | Yes |
| QUIZ-1197 | Give every question skill one quality precedence | E89 Question Authoring Skill Maintenance | P0 | Yes |
| QUIZ-1198 | Record the ten reviewed questions as fixtures, each with its defect and a corrected version | E101 Question Quality Regression Suite | P0 | Yes |
| QUIZ-1199 | Keep a set of 100 questions, with a part that no rule is tuned on | E101 Question Quality Regression Suite | P0 | Yes |
| QUIZ-1200 | Measure the deterministic checks against the set | E101 Question Quality Regression Suite | P1 | Yes |
| QUIZ-1201 | Measure the semantic review against the set | E101 Question Quality Regression Suite | P1 | Skipped |
| QUIZ-1202 | Measure reported confusion before and after | E101 Question Quality Regression Suite | P2 | No |
| QUIZ-1203 | Read the word budgets of three formats from one file | E90 Improve Question Readability and Natural Language | P0 | Yes |
| QUIZ-1204 | Write the natural language and terminology rules, each with a pass and a fail | E90 Improve Question Readability and Natural Language | P0 | Yes |
| QUIZ-1205 | Write the structure rules: one task, stated limits, clear without the answers | E90 Improve Question Readability and Natural Language | P0 | Yes |
| QUIZ-1206 | Decide how a question keeps its identity after a rewording | E91 Learning Objectives and Question Intent | P0 | Yes |
| QUIZ-1207 | Give each new question a written intent that the player never receives | E91 Learning Objectives and Question Intent | P0 | Yes |
| QUIZ-1208 | Make a rewrite read the intent first, and keep it | E91 Learning Objectives and Question Intent | P0 | Yes |
| QUIZ-1209 | Compare the objective that a reviewer infers with the written one | E91 Learning Objectives and Question Intent | P1 | Yes |
| QUIZ-1210 | List the facts that an answer depends on, at authoring time | E92 Sufficient Context and Unambiguous Questions | P0 | Yes |
| QUIZ-1211 | Make the review list each assumption and say which are missing | E92 Sufficient Context and Unambiguous Questions | P0 | Yes |
| QUIZ-1212 | Give each distractor of a new question a rationale | E93 Improve Distractor Quality | P0 |Yes |
| QUIZ-1213 | Replace the distractor rules of the skill with the plausibility and consistency rules | E93 Improve Distractor Quality | P1 |Yes |
| QUIZ-1275 | An old rationale passes the check after its wrong answer changes | E93 Improve Distractor Quality | P3 | Yes |
| QUIZ-1214 | Read every bank through one reader | E94 Automated Question Quality Analysis | P0 | Yes |
| QUIZ-1215 | Run rules with an id, a severity and JSON output | E94 Automated Question Quality Analysis | P0 | Yes |
| QUIZ-1216 | Find numeric answers that overlap or mix units | E94 Automated Question Quality Analysis | P0 | Yes |
| QUIZ-1217 | Find a key that is the only qualified or the only moderate answer | E94 Automated Question Quality Analysis | P1 | Yes |
| QUIZ-1218 | Find vocabulary that only the stem and the key share | E94 Automated Question Quality Analysis | P1 | Yes |
| QUIZ-1219 | Find sentences that are hard to read, and answers too short to mean one thing | E94 Automated Question Quality Analysis | P1 | Yes |
| QUIZ-1220 | Nominate candidates for the semantic review | E94 Automated Question Quality Analysis | P2 | Yes |
| QUIZ-1221 | Write the blind form of a question, with a seeded shuffle | E95 Independent Question Clarity Review | P0 | Yes |
| QUIZ-1222 | Review a blind question in a fresh agent, with structured output | E95 Independent Question Clarity Review | P0 | Yes |
| QUIZ-1223 | Make the reviewer defend each answer, and fail a question with zero or two defensible ones | E95 Independent Question Clarity Review | P0 |Yes |
| QUIZ-1224 | Run a second review on a conflict, and send what is left to the user | E95 Independent Question Clarity Review | P1 |Yes |
| QUIZ-1225 | Check a question against the population, condition and outcome of its ledger row | E96 Evidence and Scenario Alignment | P0 | Yes |
| QUIZ-1226 | Check an explanation against its key and its answers | E96 Evidence and Scenario Alignment | P0 | Yes |
| QUIZ-1227 | Flag a cause, a certainty or a population that the evidence does not support | E96 Evidence and Scenario Alignment | P1 | Yes |
| QUIZ-1228 | Check a numeric answer against the number in the ledger | E96 Evidence and Scenario Alignment | P1 | Yes |
| QUIZ-1229 | Guess each key from the answers alone, with thirteen strategies | E99 Answer Leakage and Guessability Evaluation | P1 | Yes |
| QUIZ-1230 | Report leakage with an interval, a sample size and the questions that cause it | E99 Answer Leakage and Guessability Evaluation | P1 | Yes |
| QUIZ-1231 | Prove that the key appears in each position equally | E99 Answer Leakage and Guessability Evaluation | P2 | Yes |
| QUIZ-1232 | Score a reviewed question from 0 to 100 on one rubric | E98 Question Quality Scoring and Revision | P1 | Yes |
| QUIZ-1233 | Give a verdict from the score, and fail on a mandatory defect | E98 Question Quality Scoring and Revision | P1 | Yes |
| QUIZ-1234 | Revise and review again, and stop after three tries | E98 Question Quality Scoring and Revision | P1 | Yes |
| QUIZ-1291 | Make the score script refuse a wrong scope folder and two versions of the evidence brief | E98 Question Quality Scoring and Revision | P2 | Yes |
| QUIZ-1235 | Teach the authoring skill six assessment types, with three examples each | E97 Question Diversity and Practical Application | P1 | Yes |
| QUIZ-1236 | Report the type distribution of a bank against its target | E97 Question Diversity and Practical Application | P1 | Yes |
| QUIZ-1237 | Write the rules for a workplace scenario and for a calibration question | E97 Question Diversity and Practical Application | P1 | Yes |
| QUIZ-1238 | Draw a mix of types in a role test | E97 Question Diversity and Practical Application | P2 | No |
| QUIZ-1239 | Run every question check from `npm run questions:*` | E102 Question Generation Pipeline and CI Integration | P1 | Yes |
| QUIZ-1240 | Fail the domain build on a blocking defect in a changed question | E102 Question Generation Pipeline and CI Integration | P1 | Yes |
| QUIZ-1241 | Tie a review approval to the content that was reviewed | E102 Question Generation Pipeline and CI Integration | P1 | Yes |
| QUIZ-1242 | Print one quality report for all banks | E102 Question Generation Pipeline and CI Integration | P2 | Yes |
| QUIZ-1243 | Let a player report a confusing question | E100 Learner Feedback and Question Analytics | P1 | Yes |
| QUIZ-1244 | Store the answer order and the active time of each answer | E100 Learner Feedback and Question Analytics | P2 | Yes |
| QUIZ-1245 | Calculate the metrics of a question from the history | E100 Learner Feedback and Question Analytics | P2 | Yes |
| QUIZ-1246 | Flag a question that the data says is defective | E100 Learner Feedback and Question Analytics | P2 | No |
| QUIZ-1247 | Print the questions that most need a review | E100 Learner Feedback and Question Analytics | P2 | No |
| QUIZ-1248 | Measure every bank, and change none | E103 Existing Question Bank Remediation | P1 | Yes |
| QUIZ-1249 | Rank the questions by how much they need a fix | E103 Existing Question Bank Remediation | P1 | Yes |
| QUIZ-1250 | Fix one bank as the pilot, and file the other banks from its cost | E103 Existing Question Bank Remediation | P1 | Yes |
| QUIZ-1254 | The friction gate reads a setup on two lines as no setup | E90 Improve Question Readability and Natural Language | P2 | Yes |
| QUIZ-1255 | The skill check passes frontmatter that a YAML parser rejects | E89 Question Authoring Skill Maintenance | P2 | Yes |
| QUIZ-1256 | The skill check misses a missing file under four path forms | E89 Question Authoring Skill Maintenance | P2 | Yes |
| QUIZ-1257 | Six mutants of the skill check pass its tests | E89 Question Authoring Skill Maintenance | P3 | Yes |
| QUIZ-1258 | The question gates skip a line that they cannot read | E90 Improve Question Readability and Natural Language | P2 | Yes |
| QUIZ-1259 | Mutants of the budget gates pass their tests | E90 Improve Question Readability and Natural Language | P3 | Yes |
| QUIZ-1260 | A prose question with no setup gets no flag for a stem that carries the scenario | E90 Improve Question Readability and Natural Language | P2 | Yes |
| QUIZ-1261 | The workflow page routes work that its own rules do not fit | E89 Question Authoring Skill Maintenance | P3 | Yes |
| QUIZ-1262 | Read an authored id as the key of a question | E91 Learning Objectives and Question Intent | P0 | Yes |
| QUIZ-1263 | Two graders gave one question two verdicts on the same assertion | E89 Question Authoring Skill Maintenance | P3 | Yes |
| QUIZ-1264 | The blind review gave no fixture the verdict `keep`, and no good question measures it | E95 Independent Question Clarity Review | P1 |Yes |
| QUIZ-1265 | The mistakes page marks no correct answer after a cosmetic edit of that answer | E91 Learning Objectives and Question Intent | P1 | Yes |
| QUIZ-1266 | A material edit of the setup alone keeps the old key | E91 Learning Objectives and Question Intent | P1 |Yes |
| QUIZ-1267 | The question check command is silent or wrong in five cases | E91 Learning Objectives and Question Intent | P2 |Yes |
| QUIZ-1268 | Mutants of the question check pass its tests | E91 Learning Objectives and Question Intent | P3 |Yes |
| QUIZ-1269 | The rewrite procedure misses three checks, and two graders pass a wrong report | E91 Learning Objectives and Question Intent | P3 |Yes |
| QUIZ-1270 | Three gaps stay in the second reviewer brief and its counter | E95 Independent Question Clarity Review | P2 |Yes |
| QUIZ-1272 | The reviewer brief is stricter on `keep` than its schema in two cases | E95 Independent Question Clarity Review | P3 | Yes |
| QUIZ-1273 | The review counter keeps the last result in folder order, and not the newest | E95 Independent Question Clarity Review | P3 | Yes |
| QUIZ-1274 | The reviewer brief accepts two clearly wrong answers, and the writing rules do not | E95 Independent Question Clarity Review | P2 | Yes |
| QUIZ-1276 | Four corrected fixtures have fewer than two credible wrong answers | E95 Independent Question Clarity Review | P2 | Yes |
| QUIZ-1277 | Separate the answers of 35 questions that overlap | E94 Automated Question Quality Analysis | P2 | Yes |
| QUIZ-1278 | Old explanations speak of an answer that the player does not see | E94 Automated Question Quality Analysis | P2 | Yes |
| QUIZ-1279 | Small gaps stay in the question rules | E94 Automated Question Quality Analysis | P3 | Yes |
| QUIZ-1281 | A ledger reference names a wrong answer that no question gives | E94 Automated Question Quality Analysis | P3 | Yes |
| QUIZ-1282 | Some old developer questions have a doubtful key or an arguable wrong answer | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1283 | Rare inputs still get a wrong result from the question tools | E101 Question Quality Regression Suite | P3 | No |
| QUIZ-1284 | 129 ledger references name a belief that no wrong answer states | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1285 | Two numeric keys do not hold the number of their claim | E103 Existing Question Bank Remediation | P2 | Yes |
| QUIZ-1289 | QQ012 says that a benchmark has no name when the name is before "is a" | E101 Question Quality Regression Suite | P3 | Yes |
| QUIZ-1290 | QQ011 and QQ022 name no question with their own defect in the set | E101 Question Quality Regression Suite | P2 | Yes |
| QUIZ-1294 | Fix the llm-fundamentals bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1295 | Fix the context-retrieval bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1296 | Fix the llm-apis bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1297 | Fix the prompting bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1298 | Fix the llm-evaluation bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1299 | Fix the ai-governance bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1300 | Fix the ai-code-review bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1301 | Fix the ai-workflow bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1302 | Fix the agentic-coding bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1303 | Fix the ai-security bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1304 | Fix the other questions of the vibe-coding bank | E103 Existing Question Bank Remediation | P2 | Yes |
| QUIZ-1305 | Fix the agent-specs bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1306 | Fix the dev bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1307 | Fix the databases bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1308 | Fix the observability bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1309 | Fix the concurrency bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1310 | Fix the devops bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1311 | Fix the system-design bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1312 | Fix the frontend bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1313 | Fix the security bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1314 | Fix the systems-integration bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1315 | Fix the agile bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1316 | Fix the solution-scoping bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1317 | Fix the code-quality bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1318 | Fix the pilot-delivery bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1319 | Fix the customer-discovery bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1320 | Fix the software-testing bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1321 | Fix the api-design bank | E103 Existing Question Bank Remediation | P2 | No |
| QUIZ-1322 | Review many questions in one agent | E103 Existing Question Bank Remediation | P1 | Yes |
| QUIZ-1323 | Name the students of the study in question 48 of Vibe Coding | E103 Existing Question Bank Remediation | P2 | Yes |
| QUIZ-1324 | Plan a bank around decisions a developer makes | E105 Teach Transferable Concepts in Developer Quizzes | P1 | Yes |
| QUIZ-1325 | Let a clear reasoning puzzle pass blind review | E105 Teach Transferable Concepts in Developer Quizzes | P1 | Yes |
| QUIZ-1326 | Write an approachable puzzle with a decisive clue | E105 Teach Transferable Concepts in Developer Quizzes | P1 | Yes |
| QUIZ-1327 | Make the explanation useful on the next problem | E105 Teach Transferable Concepts in Developer Quizzes | P1 | Yes |
| QUIZ-1328 | Protect good puzzles with paired regression cases | E105 Teach Transferable Concepts in Developer Quizzes | P1 | Yes |
| QUIZ-1329 | Measure coverage and missed opportunities in an existing bank | E105 Teach Transferable Concepts in Developer Quizzes | P2 | Yes |
| QUIZ-1330 | Measure learning on a different example | E105 Teach Transferable Concepts in Developer Quizzes | P2 | Yes |
| QUIZ-1331 | Practise a lesson concept in a fresh quiz scenario | E105 Teach Transferable Concepts in Developer Quizzes | P2 | Yes |
| QUIZ-1332 | Enforce the new review rules on changed questions | E105 Teach Transferable Concepts in Developer Quizzes | P1 | Yes |
| QUIZ-1333 | Pilot the new approach on the Vibe Coding quiz | E105 Teach Transferable Concepts in Developer Quizzes | P1 | Yes |
| QUIZ-1334 | Settle the two test questions where the new reviewer disagrees with the expected result | E105 Teach Transferable Concepts in Developer Quizzes | P1 | Yes |
| QUIZ-1335 | QQ029 asks for a claim where the guide of the assessment types does not | E101 Question Quality Regression Suite | P3 | No |
| QUIZ-1338 | Measure the reading effort of each question | E106 Reduce Reading Effort and Increase Technical Depth | P1 | Yes |
| QUIZ-1339 | Write a question in the words of a developer | E106 Reduce Reading Effort and Increase Technical Depth | P1 | Yes |
| QUIZ-1340 | Give each question a technical difficulty and the knowledge that it needs | E106 Reduce Reading Effort and Increase Technical Depth | P1 | Yes |
| QUIZ-1341 | Keep examples of long, shallow and unnatural questions as fixed tests | E106 Reduce Reading Effort and Increase Technical Depth | P1 | Yes |
| QUIZ-1342 | Review the reading effort and the technical depth apart | E106 Reduce Reading Effort and Increase Technical Depth | P1 | Yes |
| QUIZ-1343 | Find a key that is only the careful or the generic advice | E106 Reduce Reading Effort and Increase Technical Depth | P2 | Yes |
| QUIZ-1344 | Show code and logs in a question | E106 Reduce Reading Effort and Increase Technical Depth | P1 | Yes |
| QUIZ-1345 | Show a table or an ordered list in a question | E106 Reduce Reading Effort and Increase Technical Depth | P2 | Yes |
| QUIZ-1346 | Rank and gate questions by reading effort and technical depth | E106 Reduce Reading Effort and Increase Technical Depth | P1 | Yes |
| QUIZ-1347 | Rewrite one Vibe Coding file as the pilot | E106 Reduce Reading Effort and Increase Technical Depth | P1 | Yes |
| QUIZ-1348 | Let developers judge the rewritten questions | E106 Reduce Reading Effort and Increase Technical Depth | P1 | Skipped |
| QUIZ-1349 | Decide on the other files and the other banks | E106 Reduce Reading Effort and Increase Technical Depth | P1 | Skipped |
| QUIZ-1350 | Give a ten-question quiz a planned mix of difficulty | E106 Reduce Reading Effort and Increase Technical Depth | P3 | Yes |
| QUIZ-1351 | Correct the minor findings of the E105 review | E101 Question Quality Regression Suite | P2 | No |
| QUIZ-1352 | Stop two rules that flag correct text in the effort group | E106 Reduce Reading Effort and Increase Technical Depth | P3 | Yes |
| QUIZ-1353 | Reword the 52 keys that a semicolon shows | E106 Reduce Reading Effort and Increase Technical Depth | P2 | Skipped |
| QUIZ-1354 | The shares of the wrong answers are too low when a question has two versions | E101 Question Quality Regression Suite | P2 | Yes |
| QUIZ-1355 | Two bank scripts fail on an unknown claim and on a backslash | E101 Question Quality Regression Suite | P3 | No |
| QUIZ-1356 | A code block with an unknown language passes each check of a draft | E101 Question Quality Regression Suite | P3 | Yes |
| QUIZ-1357 | No check stops a limiting claim behind a key | E101 Question Quality Regression Suite | P2 | No |
| QUIZ-1362 | Rewrite the junior file of Vibe Coding | E106 Reduce Reading Effort and Increase Technical Depth | P1 | Yes |
| QUIZ-1363 | Record the format and the reasoning activity of each question | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P1 | Skipped |
| QUIZ-1364 | Find a sentence that no developer says | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P1 | Skipped |
| QUIZ-1365 | Let an experienced developer judge if a question is real | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P1 | Skipped |
| QUIZ-1366 | Check that a question belongs to its lesson and its track | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P2 | Skipped |
| QUIZ-1367 | Choose the form of a question from its objective | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P1 | Skipped |
| QUIZ-1368 | Name each assumption and each missing technical condition | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P1 | Skipped |
| QUIZ-1369 | Replace one weak wrong answer, and measure more shortcuts | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P2 | Skipped |
| QUIZ-1370 | Make a hard question hard through its reasoning | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P1 | Skipped |
| QUIZ-1371 | Turn a finding into an engineering problem | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P2 | Skipped |
| QUIZ-1372 | Keep the good and the bad reference questions as fixed tests | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P1 | Skipped |
| QUIZ-1373 | Simulate 1,000 quizzes of a branch | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P1 | Skipped |
| QUIZ-1374 | Review a whole quiz as a player gets it | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P1 | Skipped |
| QUIZ-1375 | Draw a varied quiz | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P1 | Skipped |
| QUIZ-1376 | Put the new findings in one report and in the pull request | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P2 | Skipped |
| QUIZ-1377 | Take the Vibe Coding bank through the new reviews | E107 Improve Developer Authenticity, Question Variety and Technical Reasoning | P1 | Skipped |
| QUIZ-1378 | Correct the author pages that contradict the rules of E106 | E101 Question Quality Regression Suite | P2 | No |
| QUIZ-1379 | Correct the numbers and the examples that E106 made old | E101 Question Quality Regression Suite | P3 | Skipped |
| QUIZ-1380 | Keep each serious finding on words in the verdict of a review | E101 Question Quality Regression Suite | P2 | No |
| QUIZ-1381 | Find the setup defects that the build accepts | E101 Question Quality Regression Suite | P3 | No |
| QUIZ-1382 | Give the reports and the ranking one meaning for each value | E101 Question Quality Regression Suite | P3 | No |
| QUIZ-1383 | Remove the wrong word warnings of QQ010 and QQ016 | E101 Question Quality Regression Suite | P2 | No |
| QUIZ-1384 | Correct the count and the patterns of the guessing strategies | E101 Question Quality Regression Suite | P3 | Skipped |
| QUIZ-1385 | Refuse a wrong draft with a clear message in each bank script | E101 Question Quality Regression Suite | P2 | No |
| QUIZ-1386 | Cover the draw, the titles and the setup screens with tests that can fail | E101 Question Quality Regression Suite | P3 | No |
| QUIZ-1387 | Mutation testing does not start in the domain package | E101 Question Quality Regression Suite | P2 | No |
| QUIZ-1388 | The wording skill does not regenerate the citations after a question changes | E101 Question Quality Regression Suite | P2 | Yes |
