# Backlog — Bank Depth, Backend Developer Track

> Epics: E16, E17, E18, E19, E20, E21, E22, E23. The index of all epics and the rules are in [README.md](README.md).

---

## E16 — Bank Depth

The Software Testing bank holds 121 questions. E15 grouped them into six
categories and put a floor of twenty under each, which is two sittings on any one
topic before the picker stops offering it. This epic takes the bank to **400**:
about 67 a category, 100 a tier, six sittings deep on a drafted topic and forty
on the whole bank.

**The obstacle is evidence, not authoring.** Every question here keys a `strong`
or `moderate` claim in `docs/research/practice/software_testing.md`, which is the
only thing separating this bank from the other thirteen. The ledger holds 57
keyable claims carrying 120 references: 2.1 questions each on average and 7 on
the densest. All 57 already carry a question. 400 against 57 is seven apiece, and
the ledger already calls that a defect at three, having caught flakiness root
causes "asked three times in three costumes".

So the epic asks its first question of itself: how many questions may one claim
carry, and therefore how many claims does 400 need? **The ceiling is five, as a
warning rather than a rule, and a claim may exceed it by recording in the ledger
why its facets support more.** A flat number misjudges a compound claim: `-14`
names async wait, concurrency, order dependency and infrastructure, which is
four beliefs and can honestly carry four questions, while `-21` says 86% of
JUnit classes carry a smell, which is one belief and one question.

At five apiece, 400 needs about 84 keyable claims against 57 today.

**Who the depth is for: a stranger practising.** E11 already settled that
replayability here is for a stranger, and the author of a bank cannot be taught
by it. Done means forty sittings without a repeat and every drafted topic fresh
for six. It deliberately does **not** mean a reserve of questions held back from
practice, which is what certification integrity would want. QUIZ-086's expiring
credential inherits the consequence: a practised learner will have met the
questions a re-test draws. That is accepted here rather than designed around,
and QUIZ-086 should be read with it in mind.

**The measurement, taken 2026-09-07** rather than assumed, is why the categories
are being redrawn before anything is authored:

| Category | Claims | Questions | Per claim |
|---|---|---|---|
| Strategy & Levels | 15 | 19 | 1.3 |
| Testing in CI & Distributed Systems | 12 | 26 | 2.2 |
| Coverage & Mutation | 9 | 20 | 2.2 |
| Flakiness & Reliability | 9 | 21 | 2.3 |
| Test Design & Structure | 9 | 18 | 2.0 |
| Test Doubles & Isolation | 5 | 24 | 4.8 |

Test Doubles & Isolation rests on four claims about mocking plus one, already at
4.8 questions each, and sixteen queries have found no more. It would need
fourteen claims to hold 67 questions. **QUIZ-177 redraws it into Test
Isolation**, taking order dependency and the smell-causes-flakiness claim from
Flakiness, because a test that fails depending on what ran before it is a test
that is not isolated. That fixes a boundary that is wrong today. It does not
create claims and does not remove the shortfall: every category still needs
about five more.

**Growing the ledger is blocked by the shape of the skill.**
`evidence-based-practice-questions` defines L1 to L4, says one rung per run, and
says L4 runs no queries because it is a mapping pass. Testing has been at L4
since 2026-08-24, so there is no defined way to research it further. QUIZ-168
runs the first pass anyway and writes down what it did, which is the order
QUIZ-160 proved: run it, then put the practice in the skill.

**The grid.** The bank is a clean five per cell today, six categories by four
tiers, plus one extra in staff. 400 lands as about 17 a cell. Even tiers are not
cosmetic: `tiered-questioner.ts:174` picks a tier uniformly and then a question
inside it, so exposure is per tier. A tier of 200 beside a tier of 30 makes each
question in the small tier six times likelier to be drawn.

**Authoring is sliced by tier, not by category.** A category ticket would spread
47 questions across four files, leaving the tiers lopsided at every intermediate
state, and 47 Test Doubles questions written in one sitting would key about five
claims, which is the same defect at nine costumes. No duplicate detector catches
that, because those questions are not textually similar. Holding six categories
in mind at once is the point.

**400 is a Testing-only number.** QUIZ-155 ties the completion ceiling to the
bank total, so a 400-question Testing branch and a 40-question Databases branch
stop being comparable on the track. E15 framed Testing as the pattern the others
follow; depth is deliberately not part of that pattern yet.

---

### QUIZ-164 · Decide whether every question must key a claim
**Type:** Spike | **Priority:** P1 | **Status:** ✅ Done

**Decided, 2026-09-07. The invariant, in the form the authoring tickets quote:**

> Every question keys a `strong` or `moderate` claim, except one whose subject
> the ledger lists under `## Uncited by design`.

The eight uncited questions are not one kind, which is what the ticket assumed.
Six test something no finding speaks to and are now listed: the unit against
integration boundary, the term "false positive", what a fixture is, that an
unasserted test can fail by throwing, a missing regression test, and load
testing, which was named as a gap at L1 and is unreached after sixteen queries.
Vocabulary is the honest exception, because a candidate who cannot say what a
fixture is will not follow a question about fixture smells.

**The other two are not exceptions, they are unfinished.**
`junior_tester.ts#7`, a test coupled to a renamed private helper with no mock in
the scenario, and `staff_tester.ts#8`, which fails at midnight UTC. The ledger
already says a claim for each is reachable, and QUIZ-169 goes after both.

**The decision is enforced rather than recorded.** `validate-ledger.mjs` warns
at L4 for any bank question that keys nothing and is not listed, and fails if a
listed question turns out to be keyed after all. It is opt-in by declaring the
section, because a ledger mid-conversion is uncited nearly everywhere. The two
unfinished questions warn today, which is the check working rather than failing.
Every other ledger still passes.
**Discovered by:** planning E16 on 2026-09-07, counting 113 cited questions of 121

Eight questions carry no ledger reference, and the ledger says none should be
forced. They are definitional: what a fixture is, the unit against integration
boundary, a test with no assertion, the test double taxonomy. "Vocabulary is the
right thing to test here and no claim speaks to it."

At 121 that is a rounding error. At 400, under a rule that reads "every question
keys a strong or moderate claim", those eight are either grandfathered forever or
deleted, and nobody has said which. Every authoring ticket in this epic quotes
that invariant in its acceptance criteria, so the wording has to be true before
279 questions are written against it.

The output is the decision and the sentence, not a change to the bank.

**Value alone:** the rule every later ticket cites is settled, and a reader can
tell an uncited question from an oversight.

**Acceptance Criteria:**
- The decision is recorded here with its reasoning
- The invariant is stated in one sentence, in `CONTEXT.md` or the ledger, in the
  form the authoring tickets can quote verbatim
- If the eight stay, say what marks them as deliberate rather than missed
- If they go, say what replaces the vocabulary they test, or why nothing need

---

### QUIZ-165 · Measure the claim budget, and warn when one claim carries too many
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-07. `validate-ledger.mjs` warns when more than five
questions key one claim, counting keyed roles only because a claim behind many
distractors is reused rather than restated. A claim may declare a higher ceiling
in a new `## Claim ceilings` section by naming the distinct beliefs it holds.

`software_testing-14` declares 6: four named root causes plus the pervasiveness.
**`software_testing-34` is left warning on purpose** — six questions on three
beliefs is the stacking this exists to catch, and silencing it would have made
the first use of the tool a lie. It is recorded as debt for a later pass to
re-key.

`claim-budget.mjs` in `keying-a-bank-to-its-ledger` reports the per-category
figure, which is where the shortfall bites. Against a target of 67:

| Category | Claims | Questions | Per claim | Short by |
|---|---|---|---|---|
| Strategy & Levels | 15 | 17 | 1.1 | 0 |
| Testing in CI & Distributed Systems | 12 | 21 | 1.8 | 2 |
| Coverage & Mutation | 9 | 20 | 2.2 | 5 |
| Test Design & Structure | 9 | 18 | 2.0 | 5 |
| Flakiness & Reliability | 8 | 15 | 1.9 | 6 |
| Test Isolation | 7 | 22 | 3.1 | 7 |

**25 more claims are needed for 400.** QUIZ-177's redraw is visible here: Test
Isolation was 5 claims at 4.8 apiece and is now 7 at 3.1.
**Discovered by:** planning E16 on 2026-09-07, when 400 over 57 keyable claims came to seven apiece

`validate-ledger.mjs` caps nothing about how many questions one claim may carry.
One claim carries seven today and the average is 2.1, and the ledger's own prose
names three as a defect. Nothing measures it, so 400 questions is reachable by
writing seven costumes per claim and nobody would notice until a player met the
same finding three times in one sitting.

Two outputs. A warning when a claim exceeds a stated ceiling, which makes the
research passes necessary rather than optional. And a report of claims against
questions **per category**, because the binding constraint is not the total: a
category whose 67 questions rest on five claims is the case that fails.

**The ceiling was decided on 2026-09-07: five, as a warning, and a claim may
exceed it by recording in the ledger why its facets support more.** A flat
number misjudges a compound claim, and the warning's job is to make somebody
look rather than to be right. The one-off measurement is also already taken and
is in the epic body above; what this ticket owes is the standing check, so the
number is true next month as well.

**Value alone:** stacking seven questions on one claim stops being invisible,
which is what makes the research passes necessary rather than optional.

**Acceptance Criteria:**
- `validate-ledger.mjs` warns when a claim carries more than five keyed questions
- A claim may declare an override in the ledger, with the reason, and the warning
  respects it
- A per-category report of claims, questions and questions per claim, so the
  figure in the epic body can be re-run rather than re-derived
- The warning does not fail the build, because the bank already exceeds it in
  places and the run has to stay usable while that is true

---

### QUIZ-166 · Hold the four tiers level
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-07. A domain test fails when the largest tier exceeds the
smallest by more than a tenth, named as a constant with the draw as its reason.
It passes against 30/30/30/31 today. The tier map was lifted to module scope so
the floor test and this one read the same thing.
**Discovered by:** reading the draw in `tiered-questioner.ts` while planning E16

`poolToDrawFrom` picks a tier uniformly and then a question uniformly inside it,
so exposure is per tier and not per question. The tiers hold 30/30/30/31 today
and that is fine. Grow one to 100 while another sits at 30 and every question in
the small tier becomes more than three times likelier to be drawn, which quietly
turns the tier a player is rated into a different quiz.

This is a leading guard rather than a trailing one. It is worth having against
the bank as it stands, and it is what fails loudly if an authoring ticket skews
the bank halfway through the epic.

**Value alone:** the draw's fairness stops depending on nobody making a mistake.

**Acceptance Criteria:**
- A domain test fails when the largest tier is more than a tenth larger than the
  smallest
- The tolerance is a named constant with its reasoning beside it
- It passes against 30/30/30/31 today
- The test names the draw as the reason, so a later reader does not read it as
  tidiness

---

### QUIZ-167 · Report the questions that ask the same thing twice
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-07, inside `short-form-stats.mjs` rather than as a sixth
script. It compares every question against every other on `setup` plus stem,
reporting a pair above 55% shared meaningful wording or with an identical option
set. It prints after the flag count and does not touch the exit code, because a
fuzzy measure must not block a good question.

**It found a real pair on its first run, and it was mine.**
`staff_tester.ts#31` and `mid_tester.ts#2` both keyed `-53` with the same four
options and the same explanation, shipped in QUIZ-160 nine days after the ledger
recorded the identical defect on `-14`. The staff question is rewritten onto a
different facet of the claim, that the quality gain grows with task size, so the
claim keeps two questions and they now ask two things. Nothing was reordered.
**Discovered by:** planning E16 on 2026-09-07

`generate-citations.mjs` throws on two cited questions sharing a byte-identical
stem, and that is the whole of the duplicate protection. It cannot see two
questions a player reads as the same, and at 400 that is the likelier failure.

Key on `setup` plus stem rather than the stem alone. The friction gate caps a
stem at ten words, so the distinguishing content lives in the setup and stems
collide by construction: "What is the fix?" is not a duplicate of anything.

Extend one of the scripts in `sharpening-quiz-questions` rather than adding a
sixth. **Warn, never fail.** A hard gate on a fuzzy measure blocks a legitimate
question at the worst moment, and the existing bank may already carry hits.

**Value alone:** the 121 questions on disk are checked, and "is this already in
the bank" stops being one person's memory.

**Acceptance Criteria:**
- The report flags near-duplicate `setup` plus stem pairs, and near-duplicate
  option sets, within one area
- It runs over `software_testing` and its findings are recorded here
- It warns rather than exiting non-zero
- A pair it flags can be marked as deliberate, so the same two are not re-read
  every run

---

### QUIZ-168 · Harvest the folklore the distractors need
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-165

**Shipped:** 2026-09-07 as pass 8. Two queries, eleven claims, twelve sources.
The ledger goes from 68 claims to 79 and folklore from four to seven.

**The method that made the yield high, and it is now in the skill.** Query the
disconnect rather than the subject. A paper whose abstract says developers'
perspectives do not match the evidence gives a `folklore` row and the graded row
that corrects it in one hit. All three new folklore claims came paired that way:
review is believed to be for finding defects while three quarters of what it
finds is evolvability; larger files are believed defect-prone against the
evidence on size; hard-to-test code is believed buggier while testability smells
show no causal link to bugs.

**`evidence-based-practice-questions` gains `## The deepening pass`**, written
from what this pass did. L4 was the top rung with no defined way to research an
area already there, which is a rule the practice had already drifted from:
passes 5 to 7 ran at L4 with one query between them. The rung stops moving; the
ledger does not stop growing. It is aimed by `claim-budget.mjs`, by `## Open
gaps`, and by the ceiling warnings from QUIZ-165.

**The two most useful claims are about belief itself.** `-69` and `-70` say
developer beliefs come from personal experience rather than research and hold
only sporadically, which is the subject this entire bank is about.
**Discovered by:** the ledger's own note that a trap used three times would not be defensible

Folklore stands at four claims and two are already spent twice. The ledger is
explicit: "Reuse across tiers is defensible, but a third appearance of the same
trap in one bank would not be." 279 new questions want wrong answers somebody
actually believes, and four traps cannot carry them.

Folklore comes from practitioner belief rather than from findings, so the query
shapes of an L2 pass do not transfer and neither does its one-to-three claims a
query. That uncertainty is why this pass goes first: it is the one whose method
is least known.

**It also writes down what a research pass on an L4 area is**, as its last step
rather than its first. The skill says L4 runs no queries, and passes 5 to 7 ran
at L4 with one query between them, so the practice already drifted from the
written rule. Run the pass, then record the mode it needed.

**Value alone:** the distractor vocabulary stops repeating, which is a quality
gain against the bank as it stands, before a single new question exists.

**Acceptance Criteria:**
- New `folklore` claims, each with the practitioner source that states the belief
- The queries are added verbatim to the research log, which the validator
  requires to grow
- No existing trap is left carrying a third question
- `evidence-based-practice-questions` gains the mode this pass ran in, written
  from what it did
- `validate-ledger.mjs` passes

---

### QUIZ-169 · Evidence for what the bank already tests without a claim
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-168

**Shipped:** 2026-09-07 as pass 9. Two queries, six claims, seven sources. The
ledger is at 85 claims and **no question warns as uncited any more.**

`staff_tester.ts#8`, the token expiring at midnight UTC, keys `-83`: ambient
state is a flakiness cause in its own right, and controlling the clock and
randomness APIs finds those tests far more cheaply than rerunning.

`junior_tester.ts#7`, the renamed private helper, keys `-80` and takes the new
folklore `-85` as its distractor, which is exactly the belief its scenario
contradicts. About 28% of Java projects contain tests calling non-public methods
directly, and renames are the refactoring most likely to break a suite. Both
explanations were rewritten from the findings rather than left as craft advice.

**The third target needed no query.** `mid_tester.ts#10` was already keyed to
`-67` by pass 7; the Open gaps text describing it as outstanding was stale, as
was the text describing `senior_tester.ts#2` as keying pyramid folklore. Both
paragraphs are corrected in place.

**What the budget looks like after two passes:** the shortfall for 400 is 23
claims, down from 25, but the report counts only claims a question already keys.
Fourteen of the seventeen new claims are unattached, and they land as Strategy &
Levels 7, Test Design & Structure 4, Test Isolation 2, Flakiness 1. That
re-aims QUIZ-170 away from Test Design, which this pass nearly covered, and
towards Coverage & Mutation and Testing in CI, which neither pass touched.
**Discovered by:** the ledger naming its own next targets under `## Open gaps`

Three targets the ledger already wrote down. A clock- and randomness-driven
flakiness claim, which is "missing and would cover a question already in the
bank". The boundary-clustering belief behind `mid_tester.ts#10`, where "the
honest next step is a claim to grade, not a rewrite". And tests coupled to
implementation detail with no mock in the scenario, which `-34` does not cover
because it is about mocks.

**Refresh `## Open gaps` in the same pass.** It still describes
`senior_tester.ts#2` as keying pyramid folklore and `senior_tester.ts#9` as
keying an unsupported claim. Passes 5 to 7 fixed both, and the validator now
reports zero warnings, so the ledger's prose contradicts its own table.

**Value alone:** questions already on disk stop being uncited, and the ledger
stops describing a bank that no longer exists.

**Acceptance Criteria:**
- The three named targets are searched and graded, whichever way they land
- `mid_tester.ts#10` is re-keyed or confirmed against what the grading found
- `## Open gaps` describes the bank as it is today
- The queries are added verbatim to the research log
- `validate-ledger.mjs` passes

---

### QUIZ-170 · Evidence for the categories the budget reports thinnest
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-165, QUIZ-168

**Shipped:** 2026-09-07 as pass 10. Two queries, eleven claims, nine sources.
The ledger reaches 96 claims, 79 of them keyable, with 20 keyable claims
carrying no question yet, which is exactly the material the authoring needs.

**Aimed by the measurement, not by this ticket's guess.** The ticket named Test
Design & Structure and Test Isolation. QUIZ-169 had already nearly covered Test
Design, so the pass went to Coverage & Mutation and Testing in CI, which neither
earlier pass had touched.

The two most surprising findings are both worth a question. Choosing which
mutants to run barely beats choosing them at random: the ceiling over random
sampling is about 13% and no strategy exceeded 5%. And a green build is not
proof the work was done, with 11% of successful jobs rerun by developers who do
not trust them. Both came with the folklore they correct, `-89` and `-95`.
**Discovered by:** planning E16 on 2026-09-07

One pass aimed where the budget runs out first. The measurement in the epic body
says that is Test Isolation and Flakiness & Reliability once QUIZ-177 has moved
the boundary between them, at six and seven claims against the fourteen each
needs. Test Design & Structure and Coverage & Mutation follow at nine.

**Strategy & Levels needs nothing.** Fifteen claims carrying nineteen questions
is 1.3 apiece, so it can reach 67 on the evidence already graded, and the first
authoring ticket can begin while this pass runs. Research is not a wall in front
of the whole epic.

**Value alone:** the two thinnest categories can be authored to their share
without stacking seven questions on one claim.

**Acceptance Criteria:**
- The categories are chosen from QUIZ-165's report, not from this ticket's guess
- Each targeted category ends with enough claims for its share at the ceiling
- Where the evidence does not exist, say so here rather than grading thinly
- The queries are added verbatim to the research log
- `validate-ledger.mjs` passes

---

### QUIZ-171 · Grow the bank, round 1 of four
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-164, QUIZ-166, QUIZ-167, QUIZ-170, QUIZ-177

**Shipped:** 2026-09-07. 71 new questions take the bank from 121 to 192, with
all four tiers level at 48. Every category grew: Flakiness 29, Test Design 31,
Coverage & Mutation 32, CI 32, Strategy 33, Test Isolation 35. The floor
ratchets from 17 to 29.

**All twenty uncovered claims are now keyed**, so the ledger warns about none.
Ten folklore distractors are placed, including the four claims QUIZ-168 and
QUIZ-170 harvested.

**Two defects the gates could not catch, and what caught them.**
`junior_tester.ts#34` shipped its correct answer in `a`: the claim says 22% of
refactored methods carry a regression test, and `c` said "About four fifths".
The hand read of every `c` against its stem found it, which is why that pass
exists. And `generate-citations.mjs` refused the build because
`staff_tester.ts#33` and `mid_tester.ts#37` both asked "What should you tell
them?" byte for byte. QUIZ-167's report had correctly ignored that pair, because
their setups differ and they test different claims; the two checks are
complementary rather than redundant.

**These four were re-sliced on 2026-09-07, before any of them started.** They
were one ticket per tier file, taking junior to 100, then mid, and so on.
QUIZ-166 shipped first and made that impossible: it fails when the largest tier
exceeds the smallest by more than a tenth, so a ticket taking one tier from 30 to
100 leaves the suite red until the fourth lands. Three of the four would have
been unmergeable. The guard is right and the slicing was wrong. **QUIZ-160 ran at
30/10/10/10 for three commits and had no test to notice.**

Each ticket is now a **round**: about 70 questions spread evenly, roughly 17 to
each of the four tiers and 3 to each of the six categories within a tier. Every
round leaves the tiers level and every category deeper.

| Round | Bank after | Per tier | Per category |
|---|---|---|---|
| Round 1 | 191 | ~48 | ~32 |
| Round 2 | 261 | ~65 | ~44 |
| Round 3 | 331 | ~83 | ~55 |
| Round 4 | 400 | ~100 | ~67 |

**Round 1 keys the twenty claims that carry no question**, because the ledger
warns about them and they are the freshest evidence in it.

**Value alone:** every tier and every topic gets deeper at once, so a player at
any rating and on any drafted topic meets fresh questions after this round. A
single tier would only serve the players currently rated into it.

**Acceptance Criteria, shared by all four rounds:**
- Every new question keys a `strong` or `moderate` claim, except one listed under
  `## Uncited by design` per QUIZ-164
- No claim exceeds the ceiling QUIZ-165 set, unless it declares its facets
- The four tiers stay within a tenth of each other, per QUIZ-166
- The round ratchets the per-category floor in
  `domain/tests/software-testing-bank.test.ts` to what it achieved
- `answer-length-stats.mjs` reports no systematic length tell, and
  `question-friction.mjs` is clean. **Not `short-form-stats.mjs`**, which gates
  banks whose answers are one to three words and says nothing useful about a
  prose bank
- No two questions in the bank share a stem, because question identity is the
  stem text and a `setup` does not disambiguate it
- `validate-ledger.mjs` and `npm run check:citations` pass
- Questions are appended, never reordered, because references are `file#index`
- Every `c` is read against its own stem by hand, separately from the gates

---

### QUIZ-172 · Grow the bank, round 2 of four
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-171

**Shipped:** 2026-09-07. 69 new questions take the bank to 261, tiers at
65/65/65/66, thinnest category 41. The floor ratchets from 29 to 41.

**A deepening pass came first, and it was needed.** At 106 claims the budget
showed 211 free slots against 208 questions still to write, which is 400 reached
only by putting every claim at exactly five. Two queries added eleven claims on
test oracles and GUI fragility, which is subject matter the bank had none of and
a working tester meets constantly.

**Three ceiling warnings were relieved rather than declared away.**
`mid_tester.ts#60`, a test asserting inside a callback, moved from `-14` to
`-15`, which is where async wait actually lives. `staff_tester.ts#19` moved from
`-34` to `-82`, clearing the debt QUIZ-165 recorded. `junior_tester.ts#59` moved
from `-105` to `-47`. Only `-105` needed a declared ceiling, and it earned one by
carrying four separately measured figures.

**One key had no claim, so the claim was written rather than the key bent.**
`-107` says oracle-gap analysis is the cheap substitute for mutation analysis;
the two questions had been hung on `-07`, which does not say that.

About 70 more questions on QUIZ-171's criteria, taking the bank to roughly 261
and every category to about 44.

**Value alone:** a second round of fresh questions at every tier and topic.

---

### QUIZ-173 · Grow the bank, round 3 of four
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-172

**Shipped:** 2026-09-07. 70 new questions take the bank to 331, tiers at
83/82/83/83, thinnest category 53. The floor ratchets from 41 to 52.

A one-query deepening pass came first and added six claims on test environments,
machine-learning testing and field testing, including one that cuts against the
intuition it tests: distributed tests were measurably **less** flaky than
non-distributed ones in the product studied.

**QUIZ-167's duplicate report earned its place three times.** It caught
`senior#79` against both `senior#6` and `staff#30`, all three asking what
predicted TDD's quality gains, and `senior#73` against `staff#9` on the coverage
dispute. Both were rewritten onto claims nothing had keyed. It also caught
`junior#80` against `mid#9`, where two questions asked the same thing about
developers over-estimating testing time; that one moved to the other half of the
same claim, about running tests in the IDE.

**The hand read caught what no gate could, again.** `junior_tester.ts#80` had
its correct answer in `b`: the claim says half of developers do not run tests in
the IDE, and `c` said "Almost none".

**The claim budget is now the binding constraint.** Six claims went past the
ceiling and each was given a declared facet count with its reasoning, rather
than the questions being stacked silently. Round 4 needs another deepening pass
or the bank stops short of 400.

About 70 more on QUIZ-171's criteria, taking the bank to roughly 331 and every
category to about 55.

**Value alone:** a drafted topic reaches five sittings deep.

---

### QUIZ-174 · Grow the bank, round 4 of four
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-173

**Shipped:** 2026-09-07. **The bank is 400 questions**, one hundred in each of
the four tiers, and every category holds between 63 and 71. The floor ratchets
from 52 to 63.

A two-query deepening pass came first and added ten claims on test suite
reduction and on test code readability and naming, including one `contested` row
that cannot key anything: whether removing redundant tests preserves fault
detection is genuinely disputed, with early studies, their replications and real
JUnit studies disagreeing.

**The claim budget finishes with room.** Every category needs fourteen claims for
67 questions at the ceiling of five, and the thinnest holds seventeen. Average
density is 3.1 questions a claim, against 2.1 when the epic started at 121
questions, so the bank tripled without the evidence thinning much.

**The mapping was wrong on its first attempt and the validator said so.** Thirteen
claims went past their ceiling. Rather than declaring thirteen more facet
overrides, two questions were rewritten onto claims with room and one key was
moved, which brought it to zero warnings.

**A third misplaced key, found by hand.** `senior_tester.ts#95` had its answer in
`a`. That is one per round in three of the four rounds, and no gate has ever
found one: they measure shape, length and friction, and nothing measures whether
`c` is true.

The last round, taking the bank to 400 and every category to about 67.

**Value alone:** the epic's target. Forty sittings without a repeat, and six on
any drafted topic.

---

### QUIZ-177 · Redraw Test Doubles & Isolation into Test Isolation
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** nothing, and QUIZ-171 to QUIZ-174 depend on it

**Shipped:** 2026-09-07. `TESTING_CATEGORIES` renames the category and all 20 of
its questions are retagged. Three moved in from Flakiness & Reliability: the two
order-dependency questions, `junior_tester.ts#3` and `senior_tester.ts#20`, and
`mid_tester.ts#18`, whose shared fixture is the same failure. Test Isolation
holds 23 and Flakiness holds 17.

**Unforeseen cost, and the decision taken.** The per-category floor was 20, so
the move broke it. The floor is now 17 rather than the move being undone: what
the guard exists to hold is that every category can still fill a ten-question
sitting, and 17 holds it. QUIZ-171 onwards ratchets it back as each tier is
authored, and the constant carries that note.

No question changed file or index, so every ledger reference still resolves.
Domain 363 passing, server 316, frontend 795.
**Discovered by:** measuring claims per category on 2026-09-07 while grilling E16

Test Doubles & Isolation rests on five claims carrying 24 questions, 4.8 apiece
and already at the ceiling. It needs fourteen claims to hold its share of 400,
and sixteen queries have found four claims about mocking. It is the one category
that cannot be filled as drawn.

The boundary is also wrong on its own terms, which is what makes this worth doing
even if 400 never happens. Order dependency sits under Flakiness & Reliability,
but a test that fails depending on what ran before it is a test that is not
isolated, and the failure is the one a missing double causes: something outside
the test decided the result. The category becomes **Test Isolation**, with two
halves — isolation from a dependency, and isolation from another test.

`-15` (order dependency dominates in Python) and `-48` (a smell capable of
causing the flakiness) move with it.

**This does not create claims.** Every category still needs about five more; the
redraw stops one of them needing nine and fixes a boundary a player can feel.

**Value alone:** the picker stops offering a topic whose questions are four
findings in many costumes, and the vocabulary says what it means.

**Acceptance Criteria:**
- `TESTING_CATEGORIES` renames the category, and every question carrying it is
  retagged
- Order-dependency questions move from Flakiness & Reliability to Test Isolation
- `CONTEXT.md` records the name, what it covers and why order dependency moved
- The ledger's `Questions` column still resolves, because no question moved file
  or index
- The domain tests, the server test that asserts the six categories, and the
  frontend fixtures that name a category all pass
- No question is reordered, and `npm run check:citations` passes

---

### QUIZ-175 · Let a ledger hold more than ninety-nine claims
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** 2026-09-07, on its trigger rather than on a schedule. Pass 10 took
`software_testing` to 96 claims, and the next pass would have met the ceiling as
a malformed-id failure with no hint of what it meant. The pattern accepts two or
three digits, ids stay zero-padded below 100 so `-07` and `-100` sort together,
and the convention is now in the skill's invariants. All nine ledgers still
validate.
**Discovered by:** reading `validate-ledger.mjs:192` while planning E16

Claim ids are matched against `^<area>-\d{2}$`, so a ledger cannot pass 99
claims. `software_testing-100` fails validation as a malformed id rather than as
anything a reader would recognise.

Eighty keyable claims, plus today's eleven contested, folklore and unsupported
rows, plus whatever QUIZ-168 harvests, lands near 101. So this is likely and not
certain, which is why it is filed rather than taken now.

**Take it when a pass first pushes a ledger past 95.** Filing it early is the
point: it records the ceiling so nobody meets it as a mystery failure in the
middle of a research pass.

**Value alone:** a known ceiling stops being a trap.

**Acceptance Criteria:**
- The id pattern accepts three digits, and the existing two-digit ids still pass
- The zero-padding convention for ids under 100 is stated somewhere a later pass
  will read
- Every ledger in `docs/research/practice/` still validates

---

### QUIZ-176 · Build a bank once per request, not three times
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** 2026-09-07, and the real defect was worse than this ticket
described. `reportedTags` asked `bankCategories` **once per question**, and
every one of those calls constructed a whole questioner to read one static
field. `/api/tags` on a 121-question bank built the bank 121 times, and the
mastery map did the same. QUIZ-159 introduced that and nothing measured it.

`bankCategories` and the sitting size are now memoised the way `topTierMmrFor`
already was, and for the reason its comment already gave. Twenty `/api/tags`
calls go from 14ms to 6ms at 121 questions, and the saving grows with the bank
because the waste was per question.

**What is left, deliberately.** A start request still builds the bank once, and
twice when an exhausted bank recycles, because `questionerForPlayer` filters by
mutating the questioner it built and a shared instance would be emptied by the
first caller. Removing that needs the filter rewritten to not mutate, which is a
larger change than this ticket's value justifies. Three server tests cover the
risk the caching does carry: that a filtered bank never leaks into another
request.
**Discovered by:** measuring the per-request cost while planning E16

`GET /api/` constructs the whole bank up to twice, `/api/tags` twice, and the
statistics endpoint once. Each construction allocates every `Question` in the
bank, and the filtering then hashes a `questionKey` per question twice over. Only
`topTierMmrCache` memoises anything, and its comment already gives the reason
that applies to all of them: "building one means constructing every Question in
it".

**This is not a one-line module constant.** `player-questioner.js:37` assigns
`questioner[field] = value.filter(...)`, so a request mutates the bank it built.
A shared instance would be emptied by the first caller. The fix is either to
cache the raw questions and build the filtered view without mutating, or to clone
per request, and this ticket says which after reading it.

It is worth doing at 121 and only more so at 400, and it is independent of every
other ticket here.

**Value alone:** every quiz gets cheaper to start, not only this one.

**Acceptance Criteria:**
- A start request builds the bank at most once
- The mutation in `questionerForPlayer` cannot reach a shared instance, and a
  test proves two sittings in a row are unaffected by each other
- `/api/tags` stops constructing a second questioner to read its categories
- The server suite passes unchanged

---

## E17 — Architecture Bank Depth

E16 took Software Testing from 121 questions to 400. This epic runs the same arc
on the architecture bank, `domain/src/system_design_questions/`. Architecture
starts further back, and every ticket here carries that difference:

| | Testing at the start of E16 | Architecture today |
|---|---|---|
| Questions | 121 | 40 |
| Categories | six, picker on | none, picker off |
| Ledger maturity | L4, ten passes | L2, two passes |
| Keyable claims | 57 | 46 |
| Folklore claims | 4 | 6 |

**E16 left tooling behind, and the tooling is generic.** `validate-ledger.mjs`
carries the ceiling warning and the `## Uncited by design` opt-in.
`claim-budget.mjs` takes a ledger path and a `--target`, and groups by each
question's first tag. `short-form-stats.mjs` carries the near-duplicate report.
All three work on any area. E17 owes none of it again. What it owes is the area
work: a vocabulary, boundaries, folklore, and 360 questions.

**400 is fixed, and the research absorbs the variance.** The ledger draws a
boundary Testing never drew: most of the architecture subject is definitional,
and only what happens when teams adopt these designs has literature. That makes
the evidence supply the uncertain quantity rather than the target. Decided
2026-09-08: the number does not move, so a shortfall is answered with another
research pass and never with a smaller bank.

---

### The vocabulary

**A category is a good line when you can name its entry-tier question and its
top-tier question.** If you cannot name the entry version, the line is a
difficulty band and not a subject. The rule is in `CONTEXT.md` and it was written
here, because drawing these five is what needed it.

| Category | Entry rung | Top rung | Keyable claims |
|---|---|---|---|
| Decomposition & Service Boundaries | does splitting make it faster? | mature teams deviate from the standard advice | 14 |
| Consistency & Its Price | what does strong consistency cost? | CAP's formalisation is contested enough to dispute its use | 10 |
| Coupling & Change Cost | tightly coupled components cost more to maintain | modular maintenance shifts which failures you get | 10 |
| Architectural Debt Over Time | debt accrues whether or not you plan for it | repayment raises dependency centralisation | 7 |
| Scaling & Resource Cost | vertical or horizontal, which costs less? | replication reverses which architecture wins | 5 |

**Three candidate lines failed the test and are recorded so nobody redraws
them.** "CAP & Distributed Trade-offs" has no staff rung, because a theorem has
no measurement rung; it is a subtopic of Consistency. "Evidence & Practice in
Architecture" has no entry rung and sat entirely in the top tier. "Architectural
Debt & Coupling" passed the test and failed on fat: 18 of 46 claims in one
category, which is why it is now two.

Questions keep the two-tag convention: one category first, then one free
descriptive tag. `claim-budget.mjs` reads the first tag, and the mastery map
reads the array.

### The grid, and why it is the real constraint

Measured by QUIZ-178 on 2026-09-08, after the retag. The rungs run architect,
principal, staff, distinguished, which is the order
`SystemDesignQuestioner` passes them to `TieredQuestioner`. Fourteen of the
twenty category-by-tier cells are occupied and six are empty:

| | architect | principal | staff | distinguished |
|---|---|---|---|---|
| Decomposition & Service Boundaries | 4 | 3 | **0** | 2 |
| Consistency & Its Price | 3 | 3 | **0** | 4 |
| Coupling & Change Cost | 1 | 1 | 5 | 2 |
| Architectural Debt Over Time | **0** | **0** | 5 | 2 |
| Scaling & Resource Cost | 2 | 3 | **0** | **0** |

Three of the six holes are the staff tier, which is the measurable shape of
`staff.ts` being the debt file: all ten of its questions are about coupling and
debt. Architectural Debt Over Time is the mirror image, missing both of the two
lower rungs. The bank was authored one tier at a time from a ledger whose themes sort by
seniority, so the tiers became the subjects.

**The holes are missing questions, not a wrong boundary.** Every candidate cut
tried on 2026-09-08 had empty cells, so no redraw closes them and only authoring
does. That matters because `poolToDrawFrom` skips an empty tier rather than
failing, and a role-track sitting draws uniformly across stocked tiers. A drafted
category with two empty tiers silently changes which rungs a player is rated on,
which is exactly what `CONTEXT.md` forbids: choosing a category narrows what a
sitting is about and never how hard it is.

### When a guard ships

**A guard ships before the growth when it is already true, and inside the change
when it is not.** Tier balance is true today at 10/10/10/10, so QUIZ-179 files it
ahead of the authoring. No-empty-cell is false today and stays false until round
1, so it ships inside QUIZ-183 rather than as its own ticket. E16 learned this by
breaking it: QUIZ-171 records four authoring tickets re-sliced after QUIZ-166
shipped a guard three of them could not satisfy.

### The claim budget, and what folklore does not buy

400 over five categories is 80 each. At the ceiling of five questions a claim
that QUIZ-165 set, each category needs about 16 keyable claims and the bank needs
about 80. There are 46.

**Folklore adds nothing to that number.** `folklore` and `contested` claims may
never be keyed. QUIZ-181 buys distractors, which 360 new questions badly need,
and buys no budget at all. The whole shortfall of 34 keyable claims falls on
QUIZ-182 and QUIZ-189.

E16's measured rate is about seven keyable claims a pass: its ledger went 68 to
79 to 85 to 96 claims across passes 8, 9 and 10, taking keyable from 57 to 79.
**34 is roughly five passes**, which is why the research is two tickets and not
one.

**Aim past 80.** Testing reached 400 on 79 keyable claims, which is 5.06 a claim
against a ceiling of five, so it shipped with no headroom and left
`software_testing-34` warning on purpose. A category that lands exactly on 16 has
the same problem. Overshoot where the evidence allows it.

### The rounds

Five rounds of about 72, not four of 90. E16's round is the only measured
evidence about how much authoring fits one sitting: about 70 questions over 24
cells, which is 2.9 a cell. Architecture has 20 cells, so 90 a round is 4.5 a
cell and 55% more work in the same shape.

The defect that decides it is the one no gate catches. QUIZ-171 shipped a keyed
answer in the wrong option and only a hand read of every option against its stem
found it. That read scales with the round.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3.6 |
| Round 2 | ~184 | ~46 | ~3.6 |
| Round 3 | ~256 | ~64 | ~3.6 |
| Round 4 | ~328 | ~82 | ~3.6 |
| Round 5 | 400 | ~100 | ~3.6 |

Authoring is sliced by round, never by tier and never by category. A per-tier
ticket leaves QUIZ-179 red until the last one lands. A per-category ticket writes
80 questions onto five claims in one sitting, which is the stacking defect at
sixteen costumes.

**400 is now two banks and not twelve.** QUIZ-155 ties the completion ceiling to
the bank total, so Testing at 400 beside Databases at 40 already fails to
compare. This epic makes it two deep banks against twelve shallow ones. That does
not fix QUIZ-155, but it removes the reading that Testing is a one-off.

**The tickets below are in dependency order, not id order.** QUIZ-188, QUIZ-189
and QUIZ-190 were added by a grilling session on 2026-09-08 and carry the next
free ids, which the backlog skill requires.

---

### QUIZ-178 · Group the architecture bank into five categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-08. `system-design-categories.ts` declares the five, the
questioner exposes them, and all forty questions carry the category first and a
free tag second. `claim-budget.mjs --target 80` now reports the five and no
others. Domain 364, server 319, frontend 795 passing.

**The bank holds 40 questions, not 41.** The earlier count matched the word
`question:` inside an explanation string in `architect.ts`. The tiers are level
at 10/10/10/10.

**`system_design-30` moved from Architectural Debt Over Time to Coupling &
Change Cost.** The claim says shared databases and poor API design are the
debts practitioners report most, and that both create coupling between teams.
Debt Over Time is specifically about accrual, interest and repayment, and this
claim is about neither. The move takes Coupling to 10 keyable claims and Debt to
7, and it filled the Coupling hole at the principal rung while opening one in
Debt. The count of empty cells is unchanged at six.

**The picker guard forbade the state this ticket ships, and was widened.**
`server/tests/drafted-topics.test.js` asserted that the pickable banks are
*exactly* the categorised banks, so declaring categories without
`topicsPickable` failed it: `expected [ 'software-testing' ] to deeply equal
[ 'software-testing', 'system-design' ]`. Conversion in two sittings is the shape
E17 chose deliberately, so the test now takes an `UNDER_CONVERSION` list naming
`system-design` until QUIZ-187. The accident the test was written for — a
converted bank silently hidden — still fails. An empty list is the resting state.

**Discovered by:** planning E17 on 2026-09-08, running `claim-budget.mjs` against the flat bank

`claim-budget.mjs` already groups by each question's first tag, and on the
architecture bank that is a free vocabulary rather than a chosen one. Run today it
reports six groups: Microservices 14 claims, Architecture Decisions 14,
Consistency 6, Distributed Systems 3, Scalability 2, and **Database Selection 1**.
The last three are not subjects a player would draft between, and one of them
rests on a single claim.

That report aims every research ticket in this epic, so the vocabulary has to be
the one the epic means before any pass is aimed by it.

Retag all 40 questions into the five categories in the epic body, keeping the
two-tag convention. The category comes first and the free tag second, because the
script reads position.

**The picker stays off.** Eight questions a category cannot fill a sitting of
ten, so `topicsPickable` remains absent until QUIZ-187. The categories exist here
to aim the research, not yet to be chosen from.

**Report the grid, not only the totals.** Six of the twenty category-by-tier
cells are empty and the per-category total cannot see them. The grid is what
round 1 authors against and what QUIZ-187 waits on.

**Value alone:** `claim-budget.mjs` reports per category against the vocabulary
the epic means, which is what aims every research ticket after this one.

**Acceptance Criteria:**
- Every question in all four tiers carries the category tag first and one free tag second
- The categories are declared the way `software_testing` declares them, so the
  server and the mastery map read them
- `claim-budget.mjs --target 80` reports the five categories and no others
- A category-by-tier count is recorded here, so round 1 knows which cells are empty
- `topicsPickable` is not set, and the server test from QUIZ-162 still passes
- Any change to the vocabulary in the epic body is recorded here with its reason,
  and re-tested against the entry-rung and top-rung rule in `CONTEXT.md`

---

### QUIZ-179 · Hold the architecture tiers level and ratchet a per-category floor
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-178

**Shipped:** 2026-09-08. `domain/tests/system-design-bank.test.ts` holds six
tests: two tags a question, a known category, the category in the first tag
only, no empty category, a floor of five a category, and the tiers within a
tenth. Domain 370 passing.

**The floor starts at five**, which is Scaling & Resource Cost and is the whole
of that category's keyable evidence. Each round ratchets it.

**The tier names in the test are the rung order, not the file order.**
`SystemDesignQuestioner` passes architect, principal, staff, distinguished as
easy, medium, hard, extreme, so `staff.ts` is the third rung and not the second.
The file order misled the first draft of the epic body, which has been corrected.

**No `TIERS_PER_CATEGORY` test here.** Testing's equivalent requires three tiers
of four; E17 requires all four, and that is stricter than the bank can pass
today. It ships inside QUIZ-183 with the questions that satisfy it.

**Discovered by:** E16 re-slicing four authoring tickets after QUIZ-166 shipped

`poolToDrawFrom` picks a tier uniformly and then a question inside it, so
exposure is per tier and not per question. The architecture tiers hold
10/10/10/10 today, which is level. Grow one to 100 beside another at 30 and every
question in the small tier becomes three times likelier to be drawn.

This is a leading guard, and it holds only what is already true. **The
no-empty-cell test is deliberately not here.** It is false today and stays false
until round 1, so it ships inside QUIZ-183. A guard filed before the change that
makes it pass leaves the suite red for three sittings, which is the trap QUIZ-166
sprang on E16.

Model the test on `domain/tests/software-testing-bank.test.ts`, which already
holds both checks for Testing.

**Value alone:** the draw stays fair while the bank grows, and an authoring round
that skews it fails loudly rather than quietly.

**Acceptance Criteria:**
- A domain test fails when the largest tier is more than a tenth larger than the smallest
- The tolerance is a named constant with the draw named as its reason
- A per-category floor test fails when any category drops below the count the
  last round achieved
- Both pass against the bank as it stands after QUIZ-178

---

### QUIZ-180 · Take the architecture ledger to L3
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-09-08 as pass 3. Two queries, three sources, **no new claims**
and 46 boundaries. Maturity reads L3 and `validate-ledger.mjs` passes at that
rung, which it would not have done before the boundaries existed.

**The two queries were aimed at the two groups the ledger named**, and both paid:

- `consistency level throughput cost moderating factors workload geographic
  distribution replication` returned the numbers that separate `-14` from `-16`.
  The same Cassandra cluster costs about 22% centralised and up to 600% globally
  distributed, so the boundary between them is deployment and not workload
  alone. A third finding says which operation suffers differs by product:
  Cassandra reads in one region, MongoDB writes across regions.
- `architectural complexity maintenance effort moderating factors project size
  context` bounded `-23` twice over. The adverse effect of complexity is
  amplified **only where complexity is already high**, so it is non-linear rather
  than proportional. And a 730,000-method study concludes that code-metric
  results contradict one another unless the context and the granularity are
  fixed, which is the strongest available reason not to let a question imply
  causation.

**The third named group needed no query.** `-43` and `-44` are claims about what
the CAP theorem states, and the boundary is a scope statement rather than a
moderator: while a partition is occurring, and nothing else.

**Six keyable claims carry no question**: `-04`, `-06`, `-08`, `-24`, `-39` and
`-46`. They are recorded in `## Open gaps` as the freshest material for round 1.

**Discovered by:** the ledger's own `## Open gaps`, which names this as the next pass

Every keyable claim in `docs/research/practice/system_design.md` has `—` in its
Boundary column, and the validator requires boundaries at L3. Three groups want
the pass most, and the ledger already says which:

- `-14`, `-15` and `-16` are one finding at three magnitudes. The boundary is
  workload shape and geographic spread. A calibration question that keys any one
  of them without stating the deployment cannot be answered.
- `-43` and `-44` describe what the CAP theorem constrains. Key them only where
  the question asks about the theorem. A question that asks whether a system can
  have all three tests the folklore instead.
- `-23` correlates complexity with bug-fixing effort across 1,252 projects. The
  direction is not established, so no question may imply that lower complexity
  causes higher feature throughput.

**The uncited questions are not settled here.** They belong to the L4 mapping
pass in QUIZ-188, which is what L4 is for. This ticket advances one rung and
stops, because the skill's one-rung rule is what stops a run leaving ungraded
claims behind it.

**Value alone:** 360 questions cannot be written against claims that do not say
where they hold. This is the wall in front of the authoring, and it is the one
Testing never hit because it reached L3 before anything was keyed.

**Acceptance Criteria:**
- Every keyable claim carries a boundary, or a stated reason why it needs none
- The three groups above are handled explicitly, in the ledger rather than here
- Maturity reads L3 and the pass is added to the research log
- `validate-ledger.mjs` passes at L3

---

### QUIZ-188 · Map the architecture ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-180

**Shipped:** 2026-09-08 as pass 4. No queries, because L4 is a mapping pass.
Maturity reads L4.

**The map in both directions.** Six keyable claims carry no question — `-04`,
`-06`, `-08`, `-24`, `-39` and `-46` — and the validator now warns about each,
which is the report round 1 authors against. **No question is uncited**: all
forty key a claim, because all forty were authored from this ledger.

**`## Uncited by design` is declared and empty, on purpose.** The warning is
opt-in on the heading existing, so declaring it with nothing in it is what
switches the check on for every question E17 writes from here. The section says
what will belong in it: the definitional two thirds of the architecture subject
that the ledger's own scope statement excludes, and vocabulary as the honest
exception. An empty list that arms a check is worth more than a list written
after the fact.

**Discovered by:** a grilling session on 2026-09-08, which found E17 running a deepening pass on an L3 ledger

`evidence-based-practice-questions` defines the deepening pass only for an area
at L4, and L4 is a mapping pass over the bank rather than a research pass. E17 as
first filed went from L3 straight to the folklore harvest, so the mapping never
ran and nothing produced the list the authoring consumes.

The pass maps claims to questions in both directions. It reports the keyable
claims that carry no question, which is the freshest material round 1 keys, and
the questions that key nothing, which QUIZ-164's invariant makes a decision
rather than an oversight.

**This ticket owns `## Uncited by design`.** The architecture bank is largely
definitional by the ledger's own account, so the section is likely to be longer
here than Testing's six entries. Each listed subject says what it tests and why
no claim speaks to it. Vocabulary is the honest exception; an unfinished keying
is not.

**Value alone:** the uncovered-claim list and the uncited-question list exist,
which is what aims QUIZ-182 and QUIZ-189 and what round 1 authors against.

**Acceptance Criteria:**
- Maturity reads L4 and the pass is recorded in the research log
- Every keyable claim carrying no question is listed
- Every bank question keying nothing is keyed, or listed under `## Uncited by design` with its reason
- `validate-ledger.mjs` passes at L4 with no uncited warnings

---

### QUIZ-181 · Harvest the folklore the architecture distractors need
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-188

**Shipped:** 2026-09-08 as pass 5. Two queries, **15 claims and 11 sources**.
Folklore goes from six to ten and the ledger from 52 claims to 67.

**The disconnect query paid twice over, which is QUIZ-168's method holding on a
second area.** Neither query named a subject; both named a mismatch.

- `design patterns architecture practitioner beliefs contradicted empirical
  evidence maintainability` was the richer of the two. Patterns are believed to
  improve quality and a 2008 study says the opposite in as many words: "contrary
  to popular beliefs, design patterns in practice impact negatively several
  quality attributes". A systematic mapping of all 23 catalogued patterns found
  **no firm support for any general claim** made for them. A multi-site
  replication then supplies the boundary that keeps this honest: Decorator does
  beat the simpler solution, but only for a developer who already knows the
  pattern. And pattern classes turn out to be among the *most* change-prone in a
  system, after accounting for size, which is the second folklore pair.
- `technical debt developer perception mismatch measured impact empirical
  evidence` gave the debt-tooling trap. Measured debt and self-admitted debt
  differ significantly across fourteen production products, so a tool reading is
  not the amount owed. Beside it sits the broken-windows result, which is a
  **causal** finding from a controlled experiment rather than a correlation:
  working in a high-debt system makes a developer more likely to add debt.

**No trap carries a third question**, which the ticket required. The eight
distractor references are unchanged; this pass added claims and keyed nothing.

**Twelve keyable claims now carry no question**, up from six. Eleven of the
fifteen new claims are keyable and unattached, which is exactly the material the
authoring rounds need.

**Discovered by:** the ledger's own note that six folklore claims is thin for 46 keyable ones

Six folklore claims carry eight distractor references today, and two of the six
are already spent twice. 360 new questions need wrong answers that somebody
actually believes, and six traps cannot carry them.

Run the deepening pass QUIZ-168 wrote into `evidence-based-practice-questions`,
with the query shape that made its yield high: **query the disconnect rather than
the subject.** A paper whose abstract says practitioner belief does not match the
evidence gives a `folklore` row and the graded row that corrects it in one hit.
All three folklore claims QUIZ-168 found came paired that way.

The architecture ledger already contains the pattern. `-39`, `-40` and `-41` all
say industrial microservice practice differs from what the literature advocates,
which is a disconnect with the folklore sitting beside it unstated.

**This buys no budget.** A folklore claim may never be keyed, so the shortfall
this epic has to close is untouched by this ticket and falls entirely on QUIZ-182
and QUIZ-189.

**Value alone:** the distractor vocabulary stops repeating, which improves the 40
questions on disk before a single new one exists.

**Acceptance Criteria:**
- New `folklore` claims, each with the practitioner source that states the belief
- No existing trap is left carrying a third question
- The queries are added verbatim to the research log
- `validate-ledger.mjs` passes

---

### QUIZ-182 · Evidence for the two thinnest architecture categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-178, QUIZ-188

**Shipped:** 2026-09-08 as pass 6. Two queries, 20 claims, 16 sources. **Both
targeted categories now clear 16 keyable claims**, which is their share of 400
at the ceiling. The ledger holds 87 claims, 74 of them keyable.

**The targets were re-aimed by the measurement, exactly as the ticket required.**
This ticket was filed naming Scaling & Resource Cost and Architectural Debt Over
Time. QUIZ-181's folklore pass then landed five keyable debt claims as a side
effect of querying the debt-tooling disconnect, taking Debt from 7 to 12. So the
pass went to **Scaling (5) and Consistency (10)** instead. QUIZ-170 was re-aimed
the same way in E16, for the same reason.

**Scaling was the harder half and needed eleven claims.** The two most useful
are counter-intuitive. Autoscaling **tends to over-provision and can leave a
lower utilisation rate than a fixed scale-out or scale-up strategy**, which is
the folklore `-69` corrected. And serverless scaling spends the equivalent of 10
to 40 percent of request-handling CPU on instance churn while allocating 2 to 10
times the memory actually used — with the boundary that reducing the overhead
degrades performance, so it is a trade rather than waste.

**Consistency's six are about the gap between a documented level and a delivered
one.** `-79` is graded `strong`: production databases do not always provide the
isolation they claim, and every checker built to look has found violations. Its
boundary is the honest part — the databases examined are the ones people
suspected, so a clean check is not proof. Beside it sits an inversion worth a
calibration question: in part of the configuration space, snapshot isolation
produces *more* integrity violations than multi-version read committed.

**Six claims remain owed** — one each in Decomposition and Coupling, four in
Debt Over Time — and QUIZ-189 closes them.

**Discovered by:** planning E17 on 2026-09-08, when 400 over 46 keyable claims came to 8.7 apiece

Scaling & Resource Cost holds five keyable claims and Architectural Debt Over
Time holds eight, against the sixteen each needs for its share of 400 at the
ceiling. They are the two that stall the rounds soonest.

**The targets are confirmed against QUIZ-178's report, not taken from this
ticket.** QUIZ-170 named two categories and the measurement sent it to two
others, because an earlier pass had already covered one of them.

Where the evidence does not exist, say so here rather than grading thinly. The
ledger's stated boundary is that most of the architecture subject is
definitional, and a claim invented to fill a budget is worse than a short
category. 400 does not move, so a shortfall is answered by another pass.

**Aim past sixteen.** Testing reached 400 at 5.06 questions a claim against a
ceiling of five and shipped with no headroom.

**Value alone:** Scaling stops being the category that runs out first, so rounds
2 onward have evidence for every cell they fill.

**Acceptance Criteria:**
- Scaling & Resource Cost and Architectural Debt Over Time each clear 16 keyable claims
- The targets are re-checked against QUIZ-178's report before the pass runs
- Where the evidence does not exist, the shortfall is recorded here
- The queries are added verbatim to the research log
- `validate-ledger.mjs` passes

---

### QUIZ-189 · Evidence for the remaining three architecture categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-182

**Shipped:** 2026-09-08 as pass 7. Two queries, 9 claims, 7 sources. **The
budget is closed**: 96 claims, 82 of them keyable against a target of 80, and
every category clears its share of 16.

| Category | Keyable claims |
|---|---|
| Decomposition & Service Boundaries | 17 |
| Architectural Debt Over Time | 17 |
| Consistency & Its Price | 16 |
| Coupling & Change Cost | 16 |
| Scaling & Resource Cost | 16 |

**The best claim in the pass answers a question the bank never asked.** A
retrospective cohort study — a design chosen specifically to assess causality —
compared microservice-first GitHub projects against comparable monolithic ones
and found **no statistically significant difference in velocity**. The bank
already had `-48`, the folklore that migrating makes a system faster; this is the
delivery-speed half of the same belief, and it is now gradable rather than
folklore.

**The aging-system pair is the other one worth naming.** 1,300 systems over 19
million changes and 25 years: atrophy stunts evolution, raises bug-proneness and
disengages developers, and small increments of modularity are a powerful antidote
whose potency fades as the system ages. The authors' own conclusion becomes
folklore `-95`: refactoring the architecture **slows** decay and does not stop
it, so organisations must plan to retire systems rather than hope to maintain
them.

**42 keyable claims carry no question**, which is what the five authoring rounds
now consume.

**Discovered by:** a grilling session on 2026-09-08, costing the shortfall at E16's measured rate

Decomposition & Service Boundaries holds 14 keyable claims, Consistency & Its
Price 10, and Coupling & Change Cost 9. All three need 16.

The shortfall for the whole bank is 34 keyable claims and E16 found about seven a
pass, so the research is five passes and cannot be one ticket. QUIZ-182 takes the
two that block soonest. This one clears the budget.

**Done is a number, not a pass count.** This ticket ends when
`claim-budget.mjs --target 80` reports no category short, however many passes
that takes.

**Value alone:** rounds 4 and 5 can be authored without stacking sixteen
questions on one claim.

**Acceptance Criteria:**
- `claim-budget.mjs --target 80` reports no category short of its claims
- Where the evidence does not exist, the shortfall is recorded here
- The queries for every pass are added verbatim to the research log
- `validate-ledger.mjs` passes

---

### QUIZ-183 · Grow the architecture bank, round 1 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-179, QUIZ-182

**Shipped:** 2026-09-08. 72 new questions take the bank from 40 to 112, tiers
level at 28 each. Domain 371, server 319, frontend 795 passing.

**Every cell of the grid is now stocked**, at five or six questions each:

| | architect | principal | staff | distinguished |
|---|---|---|---|---|
| Decomposition & Service Boundaries | 6 | 6 | 6 | 6 |
| Consistency & Its Price | 6 | 6 | 6 | 6 |
| Coupling & Change Cost | 5 | 6 | 5 | 6 |
| Architectural Debt Over Time | 6 | 5 | 5 | 5 |
| Scaling & Resource Cost | 5 | 5 | 6 | 5 |

The six empty cells are filled and the floor ratchets from 5 to 21.

**All 42 uncovered claims are keyed**, so the validator warns about none. Eleven
folklore claims are placed as distractors, including seven of the eight harvested
by QUIZ-181 and QUIZ-182. **`-47` and `-51` were deliberately passed over**: they
already carry three and two references, and a trap on its third appearance in one
bank is not defensible.

**The near-duplicate report earned its place on the first run.** A staff question
keying `-14` came back at 65% shared wording with `architect.ts#4`, which keys the
same claim — "How much throughput does that cost?" against "Roughly what
throughput does that cost?". It was rewritten onto the claim's boundary instead,
asking which deployment the ten-to-twenty-five percent figure assumes. Two
questions on one claim now ask two things.

**The option gate caught six shapes and taught one rule worth writing down.**
`short-form-stats.mjs` classifies any option opening with "a" or "an" as a
quantity, because those are quantifiers, so an option set mixing "A bigger
machine" with noun phrases reads as two shapes. Avoid the leading article unless
every option carries one.

**Discovered by:** planning E17 on 2026-09-08

Each round adds about 72 questions spread evenly: roughly 18 to each of the four
tiers and about 3.6 to each of the twenty category-by-tier cells. Every round
leaves the tiers level and every category deeper.

**Round 1 fills the six empty cells**, which is what makes the categories
subjects rather than difficulty bands. Three of the six are the staff tier.

**Round 1 also ships the no-empty-cell test**, in the same diff as the questions
that make it pass, per the guard rule in the epic body. Rounds 2 to 5 inherit it.

**Round 1 keys the claims that carry no question yet**, from QUIZ-188's list,
because the validator warns about them and they are the freshest evidence in the
ledger.

**Value alone:** every tier and every category gets deeper at once, so a player
at any rating meets fresh questions after this round. A single tier would only
serve the players currently rated into it.

**Acceptance Criteria, shared by all five rounds:**
- Every new question keys a `strong` or `moderate` claim, except one listed under
  `## Uncited by design` per QUIZ-164 and QUIZ-188
- A question that keys `-01`, `-09`, `-14`, `-15` or `-16` states the regime it is
  in, per the boundaries QUIZ-180 wrote
- No claim exceeds the ceiling QUIZ-165 set, unless it declares its facets
- The four tiers stay within a tenth of each other, per QUIZ-179
- No category-by-tier cell is empty
- The round ratchets the per-category floor to what it achieved
- Every option is read by hand against its stem, because a keyed answer in the
  wrong position is the defect no gate catches
- `short-form-stats.mjs`, including its near-duplicate report, and
  `question-friction.mjs` are clean
- `validate-ledger.mjs` and `npm run check:citations` pass
- Questions are appended, never reordered, because references are `file#index`

---

### QUIZ-184 · Grow the architecture bank, round 2 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-183

**Shipped:** 2026-09-08. 72 new questions take the bank from 112 to 184, tiers
level at 46 each. The floor ratchets from 21 to 34. Domain 371, server 319,
frontend 795 passing.

**Every claim now carries a second question, and none carries more than four.**
`claim-budget.mjs --target 80` reports no category short: Consistency 2.4
questions a claim, the rest at 2.1 or 2.2.

**The round was authored by facet rather than by claim.** A second question on a
claim asks what the first did not: `-14` is asked once for its number and once
for the baseline that number is measured against, and `-02` once for the
recommendation and once for the boundary above which the evidence is silent.
That is what keeps the near-duplicate report quiet at two questions a claim, and
it is the discipline rounds 3 to 5 need most, because the facets get scarcer.

**Five more folklore claims are placed as distractors.** None reaches a third
reference.

The bank goes from about 112 to about 184. Acceptance criteria are QUIZ-183's,
shared by all five rounds.

**Value alone:** a second sitting on any drafted topic draws questions the first
one could not.

---

### QUIZ-185 · Grow the architecture bank, round 3 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-184

**Shipped:** 2026-09-08. 72 new questions take the bank from 184 to 256, tiers
level at 64 each. The floor ratchets from 34 to 47. Domain 371, server 319,
frontend 795 passing.

**The round was aimed by the reference counts rather than by category.** Before
it, fourteen keyable claims carried one question, 38 carried two, 26 carried
three and four carried four. The round took the fourteen singletons up first,
then the doubles, and left the four at four alone. Consistency & Its Price is now
the densest category at 3.4 questions a claim.

**Three duplicate stems were caught, two by `generate-citations.mjs` and one by
the near-duplicate report.** `distinguished.ts#43` and `#51` both asked "What
does the evidence say?", and two staff questions both asked "What does the
evidence predict?" — a generic stem is the natural thing to reach for at this
depth, and it is exactly what a byte-identical check catches. The report also
found `architect.ts#53` and `principal.ts#16` carrying an identical option set
for the same claim, which is the sharper failure: two questions that look
different and answer the same.

**Fixing a stem is not free.** Renaming one of the pair to "What does that budget
assume?" left a stem that no longer matched its own options, which were about how
realistic the budget was. It reads "How realistic is that budget?" now. A stem
edit made to satisfy a gate has to be re-read against the options.

The bank goes from about 184 to about 256. Acceptance criteria are QUIZ-183's,
shared by all five rounds.

**Value alone:** every category passes 50 questions, which is five sittings on a
drafted topic.

---

### QUIZ-186 · Grow the architecture bank, round 4 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-185, QUIZ-189

**Shipped:** 2026-09-08. 72 new questions take the bank from 256 to 328, tiers
level at 82 each. The floor ratchets from 47 to 61. Domain 371, server 319,
frontend 795 passing.

**This is the round where the ceiling started to bite.** Consistency & Its Price
now rests at 4.2 questions a claim against a warning threshold of five. Two
claims went past it and they were handled differently, which is the useful part:

- **`-27` declares a ceiling of 6.** It carries two separate findings — that
  architectural debt accumulates constantly and unavoidably, and that refactoring
  is triggered reactively by a delivery crisis. Two beliefs, six questions, and
  the first entry in this ledger's `## Claim ceilings`.
- **`-32` did not.** "Technical debt reduces reliability over a multi-year
  lifecycle" is one belief, so a sixth question on it is the stacking defect the
  warning exists to catch. The question was rewritten onto `-93`, asking which
  finding about an aging system reaches a finance committee.

**Eight duplicate stems and thirteen malformed option sets were caught.** At four
questions a claim the generic stem is the path of least resistance, and "What
should you expect?" appeared three times across two files. The option gate found
the same leading-article trap as round 1 plus four options over the three-word
limit, and two option pairs that were the same answer written twice — "Metrics
override people" beside "People override metrics".

The bank goes from about 256 to about 328. Acceptance criteria are QUIZ-183's,
shared by all five rounds.

**Value alone:** every category passes 65 questions, which is six sittings on a
drafted topic.

---

### QUIZ-190 · Grow the architecture bank, round 5 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-186

**Shipped:** 2026-09-08. **The bank reaches 400**, 100 questions in each of the
four tiers, every one of the twenty category-by-tier cells stocked at fifteen or
more. The floor ratchets from 61 to 74. Domain 371, server 319, frontend 795
passing.

| Category | Questions | Claims | Per claim |
|---|---|---|---|
| Decomposition & Service Boundaries | 85 | 17 | 5.0 |
| Coupling & Change Cost | 83 | 19 | 4.4 |
| Architectural Debt Over Time | 81 | 17 | 4.8 |
| Consistency & Its Price | 77 | 16 | 4.8 |
| Scaling & Resource Cost | 74 | 16 | 4.6 |

**Sixteen claims went past the ceiling on the first keying, and the split between
them is the useful record.** Seven were genuinely compound and now declare six in
`## Claim ceilings`, each naming its two findings — `-13` organisational change
and where the work goes, `-21` coupling cost and its concentration, `-26` linear
against exponential accrual, `-28` detection and remediation, `-55` one finding
per pattern, `-67` what experience changes and what it costs, `-84` the missing
comparison and the workload dependence.

**Nine were not, and ten questions were rewritten onto claims with headroom.**
`-62` had reached seven, which is the stacking defect at its worst: "measured and
self-admitted debt differ" is one belief however many ways it is asked. The
rewrites went to claims the round had under-used, and each was re-read against
the near-duplicate report afterwards, which caught one option pair that had
become the same answer twice.

**The epic's arithmetic held.** 400 over 82 keyable claims is 4.88, and the epic
body warned that leaves no headroom. It did not: the last round spent every slot
the ceiling allowed and needed seven declared overrides to fit. A sixth round
would have needed new evidence, not new questions.

The bank reaches 400. Acceptance criteria are QUIZ-183's, shared by all five
rounds.

**Value alone:** forty sittings on the whole bank without a repeat, which is what
the epic promised.

---

### QUIZ-187 · Offer architecture topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-183

**Shipped:** 2026-09-08. `topicsPickable: true` on the system-design definition
and `system-design` removed from the `UNDER_CONVERSION` list QUIZ-178 added to
`server/tests/drafted-topics.test.js`. That list is empty again, which is its
resting state. Server 319 and frontend 795 passing.

**No component work was needed**, as the ticket expected. The picker has been one
component shared by `GameLobby.vue` and `RoleTrack.vue` since QUIZ-162, and both
read `topicsPickable` from the definition.

**Both conditions the ticket set are met.** Every category holds 21 questions,
which is two sittings before QUIZ-158's guard could strike it, and every category
carries questions in all four tiers, so drafting one narrows what a sitting is
about without changing which rungs it draws from.

**Discovered by:** planning E17 on 2026-09-08, splitting the conversion from the picker

QUIZ-178 groups the bank and deliberately leaves the picker off, because eight
questions a category cannot fill a sitting. Round 1 takes every category past ten
and fills every empty cell, so the picker becomes honest and this ticket turns it
on.

**Both conditions matter.** Ten questions makes a category pickable. Questions in
all four tiers makes the choice a subject rather than a difficulty band, and
without it a drafted category quietly changes which rungs the player is rated on.

Set `topicsPickable: true` in
`frontend/src/quizzes/system-design/system-design-quiz.definition.ts`. The picker
component is shared by `GameLobby.vue` and `RoleTrack.vue` since QUIZ-162, so no
component work is expected. If any is needed, that is a finding worth recording
here.

**The server test QUIZ-162 added is what makes this owed rather than optional.**
It fails when a bank that declares categories ships with the picker hidden.

**Value alone:** a player can draft an architecture topic, which is the whole
point of grouping the bank.

**Acceptance Criteria:**
- `topicsPickable` is true for `system-design`
- Every category is offered as pickable for a player with no history
- Every category holds questions in all four tiers
- A player deep into one category still sees it struck through when it can no
  longer fill a sitting, per QUIZ-158
- The picker appears on both the lobby card and the branch card

---

## E18 — Observability Bank Depth

E16 took Software Testing from 121 questions to 400. E17 ran the same arc on
architecture and finished on 2026-09-08. This epic runs it a third time, on
`domain/src/observability_questions/`.

Observability starts behind both of them, and every ticket here carries that
difference:

| | Testing at the start of E16 | Architecture at the start of E17 | Observability today |
|---|---|---|---|
| Questions | 121 | 40 | 40 |
| Tiers | level | 10/10/10/10 | 10/10/10/10 |
| Categories | six, picker on | none, picker off | none, picker off |
| Ledger maturity | L4, ten passes | L2, two passes | **none** |
| Keyable claims | 57 | 46 | **0** |
| Citations enabled | yes | yes | **no** |

The tier order is on-call developer, service owner, SRE, principal SRE, which is
the order `ObservabilityQuestioner` passes to `TieredQuestioner` as easy, medium,
hard, extreme. The file names are the rung names, so no correction of the kind
QUIZ-179 needed applies here.

**This epic is a third bank conversion, and `NOW.md` forbids starting one without
a skill.** Converting a bank to categories has now been done twice, on Testing
and on architecture, and the six sittings E17 took are undocumented. `NOW.md`
also names Security as the next conversion, because Security has an L2 ledger and
observability has none. **QUIZ-207 owns that skill**, and E18 does not start
until it is written. E18 is the epic after Security rather than instead of it.

**The tooling is generic and E18 owes none of it.** `validate-ledger.mjs`,
`claim-budget.mjs --target` and `short-form-stats.mjs` all take an area and work
on any of them. What E18 owes is the area work: a vocabulary, a ledger from
nothing, folklore, and 360 questions.

**E18 is complete, 2026-09-08.** The bank holds 400 questions across six
categories, the ledger holds 107 claims at L4 with 98 keyable, and every form and
structural gate is clean. Fifteen tickets shipped and QUIZ-200 was skipped as a
duplicate. QUIZ-208 and QUIZ-209 were filed and closed inside the epic.

**The exit was never taken.** QUIZ-194 measured the evidence supply at 64 keyable
claims after two passes against a gate of 84, projected that the gate was
reachable, and kept six categories. The final count was 98, which cleared the aim
of 96 as well.

**400 is fixed. The number of categories is what gives.** Decided 2026-09-08, on
the same reasoning E17 recorded: a shortfall in the evidence is answered with
another research pass and never with a smaller bank.

E17 could write that rule unconditionally, because its ledger already held 46
keyable claims and the epic was buying 34 more at a rate it had measured. E18 had
none when this was filed.

**Corrected 2026-09-08 by QUIZ-194, which measured it.** This paragraph used to
read that observability was worse placed than architecture, with logging and span
sampling dismissed as vendor writing. That was wrong, and wrong in the
instructive direction: logging carries a fifteen-year literature in
*Empirical Software Engineering*, ICSE and TSE, and metrics storage a decade of
PVLDB and SIGCOMM work. Two opening passes returned 64 keyable claims at about 32
a pass. **The thin area is the one the epic assumed was strongest**: no
software-specific on-call alert-fatigue literature was returned, so those claims
are borrowed from clinical decision support and from security operations centres
and have to say so.

**So the epic carries an exit.** QUIZ-194 reports the measured claims-per-pass
rate and its estimate of the total keyable supply. **The exit fires on the gate
and never on the aim**, so a supply that reaches 84 and not 96 is a research
problem rather than a scope one.

**Three rungs, in order, and the fold is the last.**

1. **Another research pass.** The default answer, and the only one E17 had.
2. **Declare facets.** `validate-ledger.mjs:316` lets a claim past the ceiling of
   five when it declares its facets in `## Claim ceilings`, so the ceiling is a
   default with a written escape rather than a wall. A claim that genuinely holds
   more than one finding may carry more than five questions, provided it says
   which findings and where. This is not a licence to stack costumes on a single
   claim, and QUIZ-165 exists because that is the failure it invites.
3. **The fold.** Only if the estimate still falls short of 84, the bank drops to
   **five categories**, where the gate is 80 claims and the aim is 96. The fold is named in advance so that it is a decision already taken
rather than a fresh design under pressure: Cardinality & Cost merges into
Instrumentation & Signal Design, because what a signal costs is a consequence of
what somebody chose to emit. 400 does not move either way.

---

### The vocabulary

Six categories, which is Testing's number and 24 cells. Each one passes the
entry-rung and top-rung test in `CONTEXT.md`: a category is a good line when you
can name its entry-tier question and its top-tier question.

| Category | Entry rung | Top rung | Today |
|---|---|---|---|
| Instrumentation & Signal Design | what is missing from this log line? | observability is a property the code decides, not one the platform sells | ~10 |
| Cardinality & Cost | which costs more to keep, a counter or a line per request? | what a retention and sampling budget decides you can still ask | ~5 |
| Debuggability & Unknown Unknowns | one slow request and one trace: where do you look? | what a system must emit for a question nobody anticipated | ~8 |
| SLOs & Error Budgets | what an objective states | four nines is capped by the dependencies | ~8 |
| Alerting & On-Call Load | why the alert names the symptom | the page load a rota can carry | ~7 |
| Incident Response & Debugging | the first move during an outage | a review that changes the system, not the person | ~4 |

The counts are the bank's current first tags folded in. Logging, Instrumentation,
Security and the two Fundamentals and Concepts questions go to Signal Design;
Tracing, Latency and Dashboards to Debuggability; Health Checks to Alerting; the
Cost and Cardinality questions to Cardinality & Cost; and the rest of Metrics
splits between Signal Design and Debuggability by what each stem asks.

**The three pillars were considered and rejected, which is the whole of this
vocabulary's argument.** Logs, Metrics and Traces is the obvious cut, it is the
vocabulary practitioners use, and it fails here for two reasons.

The first is that the bank already disputes it. `on_call_developer.ts` opens by
keying that monitoring watches known failure modes and observability asks new
questions of the data, and `principal_sre.ts` opens by keying observability as a
property of the system rather than of the tooling. Logs, metrics and traces is a
decomposition by tool output. A picker built on it would offer a player the exact
split the bank's own top rung teaches them to distrust.

The second is the evidence supply. The studied material in this subject is
incident response, alert fatigue, on-call load and SLO practice. The pillars
would have concentrated all of that in two categories and left three built on
vendor writing, so the three thinnest categories would have been the three most
likely to force the fold. Cutting by the question asked spreads the thin material
instead of stacking it.

**"Tooling & Platforms" was also rejected.** It has no top rung that is not a
vendor question, and the banks are licensed to vendors.

Questions keep the two-tag convention: the category first, then one free
descriptive tag. `claim-budget.mjs` reads the first tag, and the mastery map
reads the array.

### The grid

The category-by-tier grid is what round 1 authors against, and it cannot be drawn
until the retag lands. QUIZ-192 measures it and records it in that ticket.

The shape to expect is E17's: the bank was authored one tier at a time, so a
theme that only occurs to a principal SRE sits entirely in `principal_sre.ts`.
Five of the seven SLO questions are in the top two tiers today, and three of the
four Incident Response questions are above the entry rung.

**An empty cell is a missing question and not a wrong boundary.** `poolToDrawFrom`
skips an empty tier rather than failing, and a role-track sitting draws uniformly
across the stocked tiers, so a category with two empty tiers quietly changes
which rungs a player is rated on. `CONTEXT.md` forbids that: choosing a category
narrows what a sitting is about and never how hard it is.

### When a guard ships

**A guard ships before the growth when it is already true, and inside the change
when it is not.** The tiers are level at 10/10/10/10, so QUIZ-193 files the
balance and floor guards ahead of the authoring. No-empty-cell is false today and
stays false until round 1, so it ships inside QUIZ-201. QUIZ-171 records the four
E16 authoring tickets that had to be re-sliced after QUIZ-166 shipped a guard
three of them could not satisfy.

### The claim budget, and why the research is four tickets

400 over six categories is about 67 each. The flag is questions a category and
not questions a bank, which is why E17 passed 80 for its five.

**There are two numbers, and they do different jobs.**

| | Flag | Claims a category | Bank total | Job |
|---|---|---|---|---|
| The gate | `--target 67` | 14 | 84 | QUIZ-199 cannot pass below it |
| The aim | `--target 80` | 16 | 96 | what a pass is trying to reach |

The gate is the floor and it has no headroom in it. `claim-budget.mjs` computes
`ceil(target / 5)`, so 14 claims is 70 slots for 67 questions, and six categories
at 14 is 400 questions over 84 claims at 4.76 each against a ceiling of five.
That is Testing's margin with a little more room. E16 shipped 400 on 79 keyable
claims at 5.06, and `software_testing-34` warns permanently because of it.

The aim asks the script for a bank a fifth larger than the one being built. The
extra twelve claims are what give the authoring a choice about *which* claim a
question keys. At the gate alone, rounds 4 and 5 write to whichever claims still
have a slot rather than to whichever claim the question is about.

E18 has neither number today. There are no claims at all.

The opening passes are the cheap ones and the late passes are not. The system
design ledger reached 46 keyable claims in two passes; E16's passes 8, 9 and 10
took it from 57 keyable to 79, which is about seven a pass. Eighty claims is
therefore roughly two opening passes and five later ones, which is why the
research is four tickets and not one.

**Folklore buys no budget.** `folklore` and `contested` claims may never be keyed.
QUIZ-197 buys distractors, which 360 new questions badly need, and buys nothing
else.

**The aim is 16 a category and the gate is 14.** Advice with no number attached
loses to a criterion that has one, which is how Testing reached 400 on 79 keyable
claims at 5.06 each and left `software_testing-34` warning on purpose. Both
numbers are in the budget table above, and QUIZ-199 carries both.

### The rounds

Five rounds of about 72, over 24 cells. E16 measured about 70 questions in a
sitting across 24 cells, which is 2.9 a cell, and this holds that rate at 3.0.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3.0 |
| Round 2 | ~184 | ~46 | ~3.0 |
| Round 3 | ~256 | ~64 | ~3.0 |
| Round 4 | ~328 | ~82 | ~3.0 |
| Round 5 | 400 | 100 | ~3.0 |

Authoring is sliced by round, never by tier and never by category. A per-tier
ticket leaves QUIZ-193 red until the last one lands. A per-category ticket writes
67 questions onto fourteen claims in one sitting, which is the stacking defect
QUIZ-165 exists to prevent.

The defect that decides the round size is the one no gate catches. QUIZ-171
shipped a keyed answer in the wrong option, and only a hand read of every option
against its stem found it. That read scales with the round.

**400 becomes three banks and not twelve.** QUIZ-155 ties the completion ceiling
to the bank total, so Testing and architecture at 400 already fail to compare
with Databases at 40. A third deep bank does not fix QUIZ-155, and it does remove
the reading that depth is a Testing-shaped accident.

**The tickets below are in dependency order, not id order.**

---

### QUIZ-194 · Open an observability evidence ledger and take it to L2
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-09-08. `docs/research/practice/observability.md` at L2 over two
passes: 65 claims, of which **64 are keyable** — 16 `strong`, 48 `moderate` — and
one is `contested`. Six queries, 54 sources. `validate-ledger.mjs` passes at L2.

**The exit is not taken and the bank keeps six categories.** The ticket owed an
estimate of the total keyable supply, because the epic folds to five categories
below a gate of 84. Two opening passes produced 64, which is about **32 keyable
claims an opening pass** rather than the 23 the epic extrapolated from
`system_design`. Twenty more reach the gate and thirty-two reach the aim of 96,
which QUIZ-197, QUIZ-198 and QUIZ-199 cover between them at E16's measured late
rate of seven a pass.

**The epic's supply pessimism was wrong, and it was wrong in an instructive
direction.** E18 predicted that structured logging and span sampling would be
"mostly vendor writing" and that incident response and alert fatigue would carry
the evidence. The reverse holds. Logging has a fifteen-year literature in
*Empirical Software Engineering*, ICSE and TSE; metrics storage has a decade of
PVLDB and SIGCOMM work. **What does not exist is a software on-call alert-fatigue
literature**: `-37` through `-41` are all clinical decision support or security
operations centres, and L3 has to bound every one of them with its setting. The
epic body is corrected.

**Two claims are deliberately not clean.** `-08` is `contested` because Jiang's
Apache replication reversed the original finding about logs and bug-resolution
time, and `-32` rests on a workshop position paper rather than a measurement.
Both are recorded in `## Open gaps` so that L3 bounds them rather than a later
pass quietly promoting them.

**No question keys anything yet.** The `Questions` column is empty by design:
mapping is QUIZ-196.


**Discovered by:** planning E18 on 2026-09-08, finding no `observability.md` in `docs/research/practice/`

**This is the opening ticket, which is where E18 departs from E17.** E17 retagged
first, because system design already had an L2 ledger and `claim-budget.mjs` had
something to report on the day the retag landed. Observability has no ledger, so
the budget script cannot run at all and a retag would aim nothing. The six
candidate lines in the epic body are enough to aim these passes on their own,
and they were drawn by the `CONTEXT.md` rung test rather than by any budget.

There are nine ledgers in `docs/research/practice/` and observability is not one
of them. Every question in the bank is an assertion nobody has checked, which is
the state QUIZ-092 and QUIZ-094 found Security and system design in.

Open `docs/research/practice/observability.md` and take it to L2, following
`keying-a-bank-to-its-ledger` and the grading rungs in the practice README. Two
passes are expected, aimed one per category pair rather than at the area as a
whole, because "observability" as a query returns vendor material.

The subject has more measured literature than architecture and less than testing.
Incident response, alert fatigue and on-call load are studied; the signal
definitions are largely definitional. **Expect the split the E17 ledger drew**:
what a thing is has no literature, and what happens when teams adopt it does.

**This ticket also reports the ceiling, which no other ledger ticket has had to
do.** Two passes are enough to measure a rate, and the epic's exit condition
depends on it. Record the claims each pass returned, the keyable share of them,
and an honest estimate of the total keyable supply for the area. An estimate
below 84 folds Cardinality & Cost into Instrumentation & Signal Design and
takes the bank to five categories, per the epic body. That call is made here, on
the measurement, and never later under the pressure of an authoring round.

**Value alone:** the bank stops being uncheckable. Even at L2 with nothing keyed,
the ledger says which of the forty questions rest on evidence and which rest on
practice, and the epic knows whether its own budget is reachable.

**Acceptance Criteria:**
- `docs/research/practice/observability.md` exists in the shape the other nine use
- Maturity reads L2 and `validate-ledger.mjs` passes at that rung
- The measured claims-per-pass rate and the estimated total keyable supply are
  recorded in this ticket
- If the estimate is below 84 after the facet rung is considered, the
  five-category fold is applied to the epic body here, so that QUIZ-192 retags
  into a settled vocabulary
- Every claim carries a grade, and `folklore` and `contested` claims cite nothing
- `## Open gaps` names what the next pass should ask
- The research log records each query and what it returned, including the queries
  that returned nothing

---

### QUIZ-192 · Group the observability bank into six categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-194

**Shipped:** 2026-09-08. `observability-categories.ts` declares the six, the
questioner exposes them, and all forty questions carry the category first and a
free tag second. `observability` is in `UNDER_CONVERSION`. Domain 371, server 319
passing.

**The grid, measured by `bank-grid.mjs`:**

| | on_call_developer | service_owner | sre | principal_sre | total |
|---|---|---|---|---|---|
| Instrumentation & Signal Design | 4 | 3 | 2 | **0** | 9 |
| Cardinality & Cost | 1 | 1 | 1 | 2 | 5 |
| Debuggability & Unknown Unknowns | 3 | 2 | 3 | 1 | 9 |
| SLOs & Error Budgets | **0** | 2 | 2 | 3 | 7 |
| Alerting & On-Call Load | 2 | 1 | 1 | 2 | 6 |
| Incident Response & Debugging | **0** | 1 | 1 | 2 | 4 |

**Three empty cells of twenty-four**, against architecture's six of twenty. The
per-category floor is 4 and the tiers are level at 10/10/10/10.

**The three holes are all at an end of the ladder, and they are the same hole
twice.** Signal Design has no principal-tier question and SLOs and Incident
Response have no entry-tier question. The bank was authored one tier at a time,
so what an on-call developer is asked about and what a principal SRE is asked
about became different subjects rather than different rungs of the same ones.
Round 1 writes an entry-rung SLO question and an entry-rung incident question,
and a principal-rung signal-design question. `CONTEXT.md` names the first two
already: "what an objective states" and "the first move during an outage".

**Nothing needed a redraw.** Every category holds questions in at least three
tiers, which is better than the state QUIZ-178 shipped, and no candidate cut
tried on this bank closed the three holes.

**The vocabulary was settled by QUIZ-194, not here.** That ticket measured 64
keyable claims against a gate of 84, so the five-category fold was not taken and
this retag used the six the epic body carries.


**Discovered by:** planning E18 on 2026-09-08, reading the bank's first tags

The bank carries a free vocabulary rather than a chosen one. Measured by
`bank-grid.mjs` on 2026-09-08: fifteen first tags over forty questions, thirty
of the sixty cells empty, and a per-category floor of one.

Metrics 6 and SLO 6, then Tracing 5 and Alerting 5, Logging 4, Incident Response
3, Health Checks 2 and Instrumentation 2, and **seven tags carrying a single
question**: Concepts, Dashboards, Fundamentals, Latency, Operations, Reliability
and Security. A singleton is not a subject a player would draft between.

The counts in an earlier draft of this ticket were a hand read and were wrong by
one in three places. They are the script's now.

**The vocabulary is settled before this ticket, not by it.** QUIZ-194 decides
five categories or six on its measurement of the evidence supply. This ticket
retags into whichever the epic body carries by then, which is why it depends on
a ledger ticket rather than the reverse.

Retag all 40 questions into the categories in the epic body, keeping the
two-tag convention. The category comes first and the free tag second, because the
script reads position. Declare the categories the way
`domain/src/software_testing_questions/testing-categories.ts` and
`domain/src/system_design_questions/system-design-categories.ts` do.

**The picker stays off.** Six or seven questions a category cannot fill a sitting
of ten, so `topicsPickable` stays absent until QUIZ-206. The categories exist
here to aim the research, not yet to be chosen from.

**`server/tests/drafted-topics.test.js` has to name this bank.** QUIZ-178 widened
that test to take an `UNDER_CONVERSION` list, because it asserts that the
pickable banks are exactly the categorised ones. Add `observability` to that list
here and clear it in QUIZ-206. An empty list is the resting state.

**Report the grid, not only the totals.** The per-category total cannot see an
empty cell, and the empty cells are what round 1 authors against and what
QUIZ-206 waits on.

**Value alone:** `claim-budget.mjs --target 67` runs for the first time, because
both halves it reads now exist. It reports which categories are short of claims
and which claims are carrying too many questions, which is what aims QUIZ-198 and
QUIZ-199.

**Acceptance Criteria:**
- Every question in all four tiers carries the category tag first and one free tag second
- The categories are declared the way `software_testing` declares them, so the
  server and the mastery map read them
- `claim-budget.mjs --target 67` reports the epic's categories and no others
- A category-by-tier count is recorded in this ticket
- `topicsPickable` is not set, and `observability` is named in `UNDER_CONVERSION`
- Any change to the vocabulary in the epic body is recorded here with its reason,
  and re-tested against the entry-rung and top-rung rule in `CONTEXT.md`

---

### QUIZ-193 · Hold the observability tiers level and ratchet a per-category floor
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-192

**Shipped:** 2026-09-08. `domain/tests/observability-bank.test.ts` holds six
tests: two tags a question, a known category, the category in the first tag
only, no empty category, a floor of four a category, and the tiers within a
tenth. Domain 377 passing.

**The floor is four**, which is Incident Response & Debugging as QUIZ-192
measured it. The number was not written until the retag produced it, because
QUIZ-194 could still have folded the bank to five categories and the fold merges
the category expected to be thinnest.

**The rung order and the file order agree here, and the test says so is luck.**
`ObservabilityQuestioner` passes on-call developer, service owner, SRE and
principal SRE as easy, medium, hard and extreme, which is also alphabetical
misfortune away from the file listing. Architecture's `staff.ts` is its third
rung and its second file, and QUIZ-179's first draft was wrong because of it.


**Discovered by:** E16 re-slicing four authoring tickets after QUIZ-166 shipped

`poolToDrawFrom` picks a tier uniformly and then a question inside it, so
exposure is per tier and not per question. The observability tiers hold
10/10/10/10 today. Grow one to 100 beside another at 30 and every question in the
small tier becomes three times likelier to be drawn.

Model the test on `domain/tests/system-design-bank.test.ts`, which holds the six
E17 checks: two tags a question, a known category, the category in the first tag
only, no empty category, a per-category floor, and the tiers within a tenth.

**The floor starts at whatever the thinnest category measures** after QUIZ-192,
and the opening number is not written here. It cannot be: QUIZ-194 decides five
categories or six, and the fold merges the category expected to be thinnest into
another. A number written today would be wrong in one of the two futures.

**The ratchet is the guard, not the opening number.** No ticket in E18 deletes a
question, so the floor as filed can only fire if somebody removes one, which is
a guard against nothing. It bites from round 1 onward, when each round raises it
to the new minimum: round 3 then cannot skip a category that rounds 1 and 2 fed,
which is the failure the E16 rounds actually risked.

**The no-empty-cell test is deliberately not here.** It is false today and stays
false until round 1, so it ships inside QUIZ-201. A guard filed before the change
that makes it pass leaves the suite red for several sittings, which is the trap
QUIZ-166 sprang on E16.

**Value alone:** the draw stays fair while the bank grows, and an authoring round
that skews it fails loudly rather than quietly.

**Acceptance Criteria:**
- A domain test fails when the largest tier is more than a tenth larger than the smallest
- The tolerance is a named constant with the draw named as its reason
- A per-category floor test fails when any category drops below the count the
  last round achieved
- The floor constant is set from the measured bank and the measurement is
  recorded here, so a later reader can tell a floor from a description
- All of it passes against the bank as it stands after QUIZ-192

---

### QUIZ-195 · Take the observability ledger to L3
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-194

**Shipped:** 2026-09-08 as pass 3. One query, five sources, **two new claims**
and 66 boundaries. Maturity reads L3 and `validate-ledger.mjs` passes at that
rung, which it would not have done before the boundaries existed.

**The one query was aimed at the borrowed claims, and it paid by returning
nothing.** `-37` through `-41` are alert-fatigue findings from clinical decision
support and from security operations centres, and the L2 pass could not say
whether a software equivalent existed. It does not.
`software engineers on-call rotation paging burnout workload production support
empirical study` returns a real burnout literature — a mapping study over 92
articles, a systematic review over 44 studies and 16,086 participants — and
**none of it isolates paging volume or alert load**. What it measures is
workload, organisational culture and role clarity.

That absence is now `-66`, and what the software literature does measure is
`-67`. Both are the boundary those five claims needed: a question keying one of
them must say where it was measured, and the honest calibration question the gap
opens is not what alert fatigue does but that nobody has measured it where the
player works.

**Three claims are bounded to stay awkward.** `-08` keeps `contested` with the
language ecosystem as its boundary, because the Apache replication reversed the
original finding. `-32` records that its support is a workshop argument rather
than a measurement, so no number may be keyed to it. `-04`, `-05` and `-06` are
bounded as correlational, and `-06` exists to block the reading that deleting
logs would reduce defects.

**The budget is open by eighteen.** 66 keyable against a gate of 84 and an aim of
96. The rate is falling as the epic assumed: 44 claims in pass 1, 21 in pass 2,
2 in pass 3.


**Discovered by:** QUIZ-180, which hit this wall on architecture

A claim with no boundary cannot be keyed by a calibration question, because the
question cannot say where the finding holds. `validate-ledger.mjs` requires
boundaries at L3, and 360 new questions cannot be written against claims that do
not have them. This is the wall in front of the authoring, and E16 never hit it
only because Testing reached L3 before anything was keyed.

Advance one rung and stop. The one-rung rule in the skill is what stops a pass
leaving ungraded claims behind it.

**Value alone:** every keyable claim says where it holds, which is the difference
between a claim the authoring can use and one it cannot.

**Acceptance Criteria:**
- Every keyable claim carries a boundary, or a stated reason why it needs none
- Maturity reads L3 and `validate-ledger.mjs` passes at that rung
- Any claim whose direction is not established says so, so that no question may
  imply causation from it

---

### QUIZ-196 · Map the observability ledger to the bank at L4, and enable its citations
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-195

**Shipped:** 2026-09-08 as pass 4. Maturity reads L4. `observability` is in
`ENABLED_AREAS` and the regenerated `practice-citations.ts` carries 940 cited
questions, 14 of them observability. Domain 377, server 319 passing.

**The forty split three ways, and the split is the finding.**

| | Count | What it means |
|---|---|---|
| Keyed to a claim | 14 | The evidence reaches the player today |
| Uncited by design | 12 | Vocabulary and definitions, which have no empirical claim behind them |
| **Uncited by history** | **14** | Debt: checkable assertions authored before the ledger existed |

**`## Uncited by design` is not where the fourteen went.** They are listed under
a separate `## Uncited by history` heading, because parking them in the
design section would launder debt as intent. `validate-ledger.mjs` warns about
each of the fourteen at L4, the warnings match that list exactly, and they clear
as each question is rewritten against a claim. **QUIZ-208 owns that**, filed here
rather than absorbed silently into five rounds.

**The acceptance criterion about warnings was wrong and is corrected.** It was
copied from QUIZ-188, where architecture had no uncited questions because its
bank was authored from its ledger. Observability's bank was not, so "no uncited
warnings" was unreachable without either fabricating keys or lying in the design
section. The criterion is now that the only warnings are the by-history
questions and the uncovered claims, and that both lists are recorded.

**Fifty-four keyable claims carry no question.** That is the freshest material
round 1 authors against, and it is a much larger uncovered list than E17's six,
because this ledger was built before any question was written for it rather than
after.


**Discovered by:** a grilling session on 2026-09-08, which found this ticket and QUIZ-200 doing one pass under two numbers

`ENABLED_AREAS` in `scripts/generate-citations.mjs` lists eight areas and
observability is not one of them, so even a finished ledger reaches no player.
E17 needed no equivalent, because system design was enabled by QUIZ-064 long
before E17 opened.

**Mapping and keying are the same pass, so they are one ticket.** L4 is every
question keyed to a claim or listed under `## Uncited by design` with a reason.
Filling the `Questions` column for the four bank files *is* that mapping. Filed
apart, neither half was usable alone: keying without enabling reaches no player,
and enabling without keying ships an empty citation file. QUIZ-200 was the
second number and is skipped.

Do the pass in both directions, as QUIZ-188 did for architecture. Report the
keyable claims that carry no question, which is the freshest material round 1
authors against, and the questions that key nothing, which QUIZ-164's invariant
makes a decision rather than an oversight.

**Declare `## Uncited by design`.** The validator warning is opt-in on the
heading existing, so declaring it is what arms the check for every question E18
writes from here.

**Uncited by design and uncited by history are different, and this ticket
separates them.** QUIZ-188 could record that no architecture question was
uncited, because all forty were authored from the ledger. Observability's forty
were authored for QUIZ-127 at P3, from practitioner knowledge, with no ledger in
the repo then or now. A share of them will key nothing.

- **By design** is a question whose subject has no literature: vocabulary, and a
  definition the ledger's own scope statement excludes. It goes in the section
  and it stays there.
- **By history** is a question that asserts something checkable which no claim
  supports. It is debt, not design. Record it as debt with its count, and let the
  rounds rewrite it against a claim. Round 1 already reads every option by hand,
  which is the cheapest place to absorb the work.

`## Uncited by design` is not a parking space for questions that predate the
ledger. The founding forty are the oldest and most-drawn in the bank, and a
licensing pitch that says evidence-graded should not rest on them being the
exception.

**If the by-history count is large, file a ticket rather than absorbing it.**
Spreading twenty rewrites silently across five rounds hides the work and the
reason for it.

Then follow the four steps in `docs/research/practice/README.md`: validate,
preview with `--dry-run`, add `observability` to `ENABLED_AREAS`, and regenerate.

**A reworded stem breaks the build.** `generate-citations.mjs` resolves a
reference to a stem and exits non-zero when it cannot, so a round that reworks a
near-duplicate stem has to regenerate rather than edit quietly. That is the
intended behaviour and it is why this ships before the authoring.

**Value alone, twice over:** a player sitting the observability quiz sees
evidence under the questions that have it, on a bank of 40, without waiting for
360 more. And the uncovered-claim list exists, which is what aims QUIZ-198 and
QUIZ-199 — `claim-budget.mjs` sees category totals and cannot see a claim that
nobody wrote a question for.

**Acceptance Criteria:**
- Every question is keyed, listed under `## Uncited by design` with its reason,
  or listed under `## Uncited by history` as debt
- The uncited are split into by-design and by-history, and both counts are
  recorded here
- Every by-history question is named, so a round can find it and rewrite it
- Every keyable claim carrying no question is counted
- Maturity reads L4 and `validate-ledger.mjs` passes at that rung. Its warnings
  are exactly the by-history questions and the uncovered claims, and nothing else
- `observability` is in `ENABLED_AREAS` and `npm run generate:citations` is clean
- The regenerated `practice-citations.ts` is committed with the ledger change
- Domain tests, build and lint pass

---

### QUIZ-208 · Rewrite the fourteen observability questions that key nothing
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-196

**Shipped:** 2026-09-08. `validate-ledger.mjs` reports **no by-history
warnings**, down from fourteen. 1020 questions cited. Domain 378 and server 319
passing.

**Not one of the fourteen needed replacing, and that is the finding.** Eight key
a claim that the E18 research produced after they were written:
`on_call_developer.ts#2` to `-01`, `service_owner.ts#3` to `-39`,
`service_owner.ts#9` to `-79`, `service_owner.ts#10` to `-76`, `sre.ts#6` to
`-98`, `principal_sre.ts#5` to `-55`, `principal_sre.ts#7` to `-77`, and
`principal_sre.ts#9` to `-32`. The other six were definitional after all and
moved to `## Uncited by design`, taking it from twelve entries to eighteen.

**They were not wrong, they were early.** Every one of them asserted something a
practitioner would recognise, and the ledger that could confirm it did not exist
until this epic built it. That is worth separating from a question that is wrong,
which is exactly why `## Uncited by history` was created rather than parking them
in the design list.

**The heading is kept although it is now empty.** The next area converted in this
order, ledger before bank, will need it again.

**The em dashes went at the same time.** Thirteen sat in the founding forty,
which `evidence-based-practice-questions` forbids and which round 1 could not
touch without folding an unrelated fix into an authoring diff. `grep -n "—"`
across the bank is now empty.

**One defect of my own, recorded because it nearly shipped.** The first attempt
spliced the ledger on the literal text of a heading and matched an occurrence of
that text inside a sentence, cutting the design list out and turning fourteen
warnings into eighteen. The validator caught it, the file was restored from
git, and the second attempt anchors on the newline-prefixed heading.


**Discovered by:** QUIZ-196's mapping pass on 2026-09-08, which split the uncited forty into design and history

Fourteen of the founding forty assert something checkable that no claim in
`docs/research/practice/observability.md` supports. They were authored for
QUIZ-127 at P3, from practitioner knowledge, before the ledger existed. They are
named under `## Uncited by history` in the ledger and `validate-ledger.mjs` warns
about each one at L4.

**This is debt, not design.** `## Uncited by design` holds vocabulary and
definitions, which have no empirical claim behind them and never will. A question
that says a CPU threshold is the wrong thing to alert on, or that burn-rate
alerting improves on a simple threshold, is making a claim about practice. Either
the evidence supports it or the question should not assert it.

**The fourteen are the oldest and most-drawn questions in the bank**, because
they are in every tier at a bank size of forty. A licensing pitch that says
evidence-graded should not rest on them being the exception.

Rewrite each against a `strong` or `moderate` claim, or move it to
`## Uncited by design` if it turns out to be a definition after all. A question
that survives neither test is replaced. The rounds are the cheapest place to do
this, because they already read every option by hand.

**Do not absorb this silently into the rounds.** It is filed separately so the
count is visible and so the diff that fixes it can be reviewed as a correction
rather than as growth.

**Value alone:** the founding forty stop being the part of the bank with no
evidence behind it, and `validate-ledger.mjs` goes quiet at L4.

**Acceptance Criteria:**
- Each of the fourteen keys a `strong` or `moderate` claim, is moved to
  `## Uncited by design` with a reason, or is replaced
- `## Uncited by history` is empty or gone
- `validate-ledger.mjs` reports no by-history warnings
- The claim ceiling from QUIZ-165 is respected, so this does not stack questions
  onto the few claims that already carry some
- Domain tests, build and lint pass

---

### QUIZ-197 · Harvest the folklore the observability distractors need
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-194

**Shipped:** 2026-09-08 as pass 5. One query, five sources, 14 claims added,
**8 of them `folklore`**. Maturity stays at L4, which is what a deepening pass
does.

**Every belief the epic named is now a claim, and each has its correction beside
it.** `-68` more dashboards mean more observability, `-69` a platform makes an
uninstrumented service observable, `-70` tracing everything is the safe default,
`-71` an SLO is a target to hit, `-72` a postmortem finds *the* root cause, `-73`
a mitigated incident is an understood one, `-74` measuring engineers improves
what they deliver, `-75` logging more is safer because storage is cheap.

The pairing is the point: `-68` against `-76` and `-78`, `-69` against `-79`,
`-70` against `-21` and `-23`, `-72` against `-56`, `-73` against `-62`, and
`-74` against `-80`. A distractor drawn from a real belief with a finding that
contradicts it tests calibration; an invented wrong answer tests recall.

**The query shape the skill prescribes is what found them.** Asking for the
disconnect rather than the subject returned an industrial survey of 140+
practitioners across 70+ organisations, and a paper explicitly titled
*What disconnects Practitioner Belief and Empirical Evidence?*. Both yielded the
folklore rows and the graded rows that correct them in the same pass, exactly as
`evidence-based-practice-questions` describes.

**`-80` is the strongest finding here and the easiest to misuse.** A
meta-analysis over 94 samples and 23,461 workers finds no evidence that
electronic performance monitoring improves performance, and finds it raises
stress. It is about monitoring **people**. Its boundary says so, and a question
that stretches it to service monitoring keys the wrong thing.

**This bought no budget, as filed.** `folklore` may never key an answer, so the
keyable count moved only by the six graded findings that came with them: 66 to 72
against a gate of 84.


**Discovered by:** QUIZ-168, which did the same job for Testing

360 new questions need three wrong options each. A distractor invented at the
desk tests nothing, and a distractor that encodes a belief practitioners actually
hold tests calibration. The subject is rich in it: that more dashboards mean more
observability, that tracing everything is the safe default, that an SLO is a
target to hit rather than a budget to spend, and that a postmortem names a cause
in a person.

Record each as a `folklore` claim with no sources, per the practice README.

**This buys no claim budget.** A `folklore` claim may never be keyed, so the
whole 80-claim shortfall still falls on QUIZ-198 and QUIZ-199.

**Value alone:** the authoring rounds draw distractors from a recorded list
rather than inventing them, and the folklore hunt mode from QUIZ-080 has
observability material.

**Acceptance Criteria:**
- Each harvested belief is a `folklore` claim with an empty Sources cell
- Each names where the belief circulates, so a distractor writer can judge it
- `validate-ledger.mjs` passes
- No `folklore` claim is counted toward the keyable budget anywhere in this epic

---

### QUIZ-198 · Evidence for the three thinnest observability categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-196

**Shipped:** 2026-09-08 as pass 6. Two queries, 15 sources, 16 claims. The bank
total goes from 72 keyable to **88**, which clears the epic's gate of 84.

**The three were SLOs & Error Budgets at 7, Alerting & On-Call Load at 10, and
Debuggability & Unknown Unknowns at 11.** They now hold 15, 16 and 13.

**`claim-budget.mjs` could not aim this ticket, and that is a finding the epic
should have caught.** The script groups claims by the first tag of the
*questions each claim keys*. With 14 of 40 questions keyed it reported twelve
claims in total and said the ledger was 72 claims short, while the ledger held 72
keyable claims. The two views coincide for a bank authored from its ledger, which
is what Testing and architecture were. E18 built the ledger first, so they do
not.

The fix is a `## Categories` section in the ledger that assigns every keyable
claim to a category by hand. That is what aimed this pass and what aims QUIZ-199,
and it can be deleted once the rounds have keyed enough questions for the script
to see the same thing.

**What the two queries bought.** Tail latency turned out to be the richest seam
in the epic: most of the tail is ordinary requests queued behind slow ones rather
than the slow ones themselves (`-82`), the sources of tail latency span hardware,
operating system and application together (`-84`), and tail-latency measurement
is commonly wrong for methodological reasons (`-87`). On the alerting side, the
strongest result is that **under a fixed alert budget no detector dominates, and
rankings reverse once the workload a team can absorb is enforced** (`-92`).

**Acceptance Criteria, as met:**
- Each of the three categories cleared the gate of fourteen keyable claims,
  except Debuggability & Unknown Unknowns which reached 13 and is finished by
  QUIZ-199
- The three are named above with the counts that chose them
- Maturity stays at L4 and `validate-ledger.mjs` passes
- Both queries are recorded verbatim in the research log


**Discovered by:** `claim-budget.mjs --target 67` after QUIZ-192

Three categories will report furthest from fourteen keyable claims. Run research
passes against those three until each clears the budget, one pass at a time, with
the ledger's own `## Open gaps` aiming the next.

**Which three is measured, not assumed.** The budget report after QUIZ-192 names
them, and this ticket records which they were.

**Value alone:** the three categories that would otherwise stall round 3 have the
evidence they need before any round starts.



---

### QUIZ-199 · Evidence for the remaining three observability categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-198

**Shipped:** 2026-09-08 as pass 7. One query, nine sources, 10 claims. The bank
holds **98 keyable claims** against a gate of 84 and an aim of 96. Both are
cleared.

**Per category:** Instrumentation & Signal Design 19, Cardinality & Cost 16,
Debuggability & Unknown Unknowns 16, SLOs & Error Budgets 15, Alerting & On-Call
Load 16, Incident Response & Debugging 16. Every category clears the gate of 14
and five of six reach the aim of 16.

**SLOs & Error Budgets is one short of the aim, and that is recorded rather than
forced.** The epic makes the aim reported and the gate enforced, precisely so a
category one claim short does not become a reason to pad the ledger with a weak
source. It clears the gate at 15 and the rounds have 15 claims to draw 67
questions from, which is 4.5 a claim against a ceiling of 5.

**Cardinality & Cost was the thinnest and is now the best-evidenced.** Log
hotspots concentrate most logging cost in a few templates, one industrial system
cutting 19.7 PB a day to 12.0 PB by attacking them (`-98`). Logging can be run to
a budget rather than to a level (`-99`). Teams collect indiscriminately out of
fear of missing out, and selective collection cut volume by up to 95 percent
without hurting downstream diagnosis (`-100`) — which is the finding that
contradicts `-75`, the folklore that logging more is always safer.

**The rate across seven passes was 44, 21, 2, 0, 14, 16, 10.** The zero is the
mapping pass. After the two opening passes the rate settles near E16's measured
seven a pass, and the two aimed passes beat it because the `## Categories` table
told them where to look.


**Discovered by:** the same budget report, split from QUIZ-198 because seven passes is not one sitting

Take the other three categories past fourteen keyable claims.

**Aim past the number.** A category that lands exactly on fourteen has Testing's
problem: 400 on 79 keyable claims is 5.06 a claim against a ceiling of five, and
`software_testing-34` warns on purpose. Overshoot where the evidence allows it.

**A shortfall is answered with another pass, and the exit was taken earlier or
not at all.** The epic body fixes 400, so this ticket runs until the budget
clears rather than reporting a smaller target. The one thing that could have
moved — six categories or five — was settled by the measurement in QUIZ-194,
before any retag or authoring rested on it. If the supply still disappoints here,
that is a research problem and not a scope problem.

**Value alone:** the bank has the full claim budget, and the five authoring
rounds are unblocked end to end.

**Acceptance Criteria, as met:**
- Every category clears the gate of 14, and the bank total of 98 clears the gate
  of 84 and the aim of 96
- The per-category counts are read from the ledger's `## Categories` table, not
  from `claim-budget.mjs`, for the reason QUIZ-198 records: the script can only
  see claims that already carry questions
- Maturity stays at L4 and `validate-ledger.mjs` passes

---

### QUIZ-200 · Map the observability ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped

**Skipped 2026-09-08, before any work started.** This ticket and QUIZ-196 were
one pass filed under two numbers, which is the split-by-activity mistake the
backlog skill names. L4 *is* the mapping, and filling the `Questions` column *is*
how the mapping is recorded, so neither half delivered anything alone. The work
is merged into QUIZ-196, which also moved ahead of the research tickets so that
its uncovered-claim list can aim them, the way QUIZ-188 aims QUIZ-182.

**Found by:** a grilling session on 2026-09-08, reading QUIZ-188 back against E18's order.

**Reopen if** an L4 pass is ever needed separately from the citation pipeline —
for an area that is already in `ENABLED_AREAS` and whose bank was authored before
its ledger existed. That is the shape E17 had and E18 does not.

The id is kept rather than reused, per the backlog invariant.

---

### QUIZ-201 · Grow the observability bank, round 1 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-193, QUIZ-198

**Shipped:** 2026-09-08, closed once QUIZ-209 cleared the form gate it opened.
The bank holds 112 questions, tiers level at 28, **no empty cell**, per-category
floor ratcheted 4 to 16. 72 new questions key 71 claims, no claim past the
ceiling of five, uncovered claims down from 54 to 21. All four form gates clean.
Domain 378 and server 319 passing, 1012 questions cited.


**Discovered by:** E16's measured round size, about 70 questions over 24 cells

Take the bank from 40 to about 112, spread across all 24 cells, keying claims
from the ledger. Aim about three a cell.

**The no-empty-cell guard ships in this ticket**, not before it. Add a domain
test that fails when any category-by-tier cell is empty, and satisfy it with the
questions this round writes. QUIZ-193 explains why it is not filed earlier.

**Read every option against its stem by hand.** QUIZ-171 shipped a keyed answer
in the wrong option, and no gate caught it. `short-form-stats.mjs` reports
near-duplicates and does not read for correctness.

#### Progress, 2026-09-08: content done, form not

**The 72 questions are written, keyed and green.** The bank holds 112, the tiers
are level at 28 each, **no cell is empty**, the per-category floor ratcheted from
4 to 16, and the no-empty-cell test ships here as planned. 72 new questions key
71 claims, no claim exceeds the ceiling of five, and the uncovered-claim list
fell from 54 to 21. Domain 378 and server 319 passing, build and citations clean,
1012 questions cited.

**Two defects were caught by the gates and one is not fixed.**

`generate-citations.mjs` refused the first attempt because two new questions
shared a stem. Question identity is the stem text alone, so a `setup` does not
disambiguate: `service_owner.ts#11` and `#15` both asked "What is the most likely
cause?". Four such collisions existed once the whole bank was checked. All are
reworded and `grep` reports no duplicate stems.

**`answer-length-stats.mjs` reports a systematic length tell, and this ticket
does not close until it is gone.** The correct answer is 50 to 117 percent longer
than the average wrong answer against a 35 percent limit, in **93 of 112
questions**, and all four files are past the threshold at which the script calls
it systematic rather than noise. A player can beat chance by picking the longest
option without knowing anything, which is exactly the failure
`sharpening-quiz-questions` exists to prevent.

**The shared criteria named the wrong gate, which is why nobody caught it
earlier.** They were copied from E17 and require `short-form-stats.mjs`, whose
own header says it is a gate for banks whose answers are one to three words.
Testing and architecture are such banks and score 0/400 and 1/400. Observability
answers are sentences, so that script flags 112 of 112 and tells you nothing. The
gate for a prose bank is `answer-length-stats.mjs`, and the criteria below are
corrected to say so.

**The tell predates round 1.** All ten of the founding questions in each tier are
flagged, so the bank was authored this way and round 1 followed the house style
of the files it was extending. That does not excuse it: 72 of the 93 flagged
questions are new. QUIZ-209 owns the fix across all 112, because a partial pass
would leave the bank inconsistent with itself.

**Value alone:** the bank triples, the picker becomes possible for the first
time, and the guard that keeps a sitting honest is true from here on.

**Acceptance Criterion for this round:** the bank holds about 112 questions, and
the no-empty-cell test is added here and passes.

**Acceptance Criteria, shared by all five rounds:**
- Every new question keys a `strong` or `moderate` claim, except one listed under
  `## Uncited by design` per QUIZ-164 and QUIZ-196
- Any by-history question from QUIZ-196 that this round touches is rewritten
  against a claim rather than left uncited
- A question that keys a claim whose boundary QUIZ-195 wrote states the regime it
  is in, so that a claim which only holds in one deployment or at one scale is
  never keyed as though it held everywhere
- No claim exceeds the ceiling QUIZ-165 set, unless it declares its facets in
  `## Claim ceilings`
- The four tiers stay within a tenth of each other, per QUIZ-193
- No category-by-tier cell is empty
- The round ratchets the per-category floor to what it achieved
- Every option is read by hand against its stem, because a keyed answer in the
  wrong position is the defect no gate catches
- `short-form-stats.mjs`, including its near-duplicate report, and
  `question-friction.mjs` are clean
- `validate-ledger.mjs` and `npm run check:citations` pass
- Questions are appended, never reordered, because references are `file#index`
- Domain tests, build and lint pass

---

### QUIZ-209 · The observability answers are guessable from their length
**Type:** Bug Fix | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-201

**Shipped:** 2026-09-08. All four tiers report **0 of 28** on
`answer-length-stats.mjs`, down from 26, 27, 19 and 21. Domain 378 and server
319 passing.

**311 options were rewritten, and no keyed answer moved.** The fix was the one
the ticket specified: give the distractors the substance they were missing
rather than truncate the key. The slot averages now sit at roughly nine words
for `a`, `b` and `e` against ten to eleven for `c`, inside the 35 percent band.
Where a key was genuinely overlong it was trimmed, never gutted.

**A second gate failed once the first passed, and it is fixed here too.**
`question-friction.mjs` flagged 29 of 112 questions for stems over its ten-word
limit, against 0 of 400 for both converted banks. Those stems are rewritten and
the scenario words moved into `setup`, which is what `setup` is for. Three
questions gained a `setup` they should have had from the start.

**All four form gates are now clean**, which no version of this bank has managed
before: `answer-length-stats.mjs` 0 in every file, `question-friction.mjs` 0/112,
`stem-stats.mjs` 0/112, and no two questions sharing a stem.

**Rewriting stems meant regenerating the citations.** A stem is a question's
identity, so `generate-citations.mjs` had to re-resolve all 1012 references. It
did so cleanly, which is the check that no reference was silently orphaned.


**Discovered by:** running `answer-length-stats.mjs` during round 1 of E18, on 2026-09-08

`answer-length-stats.mjs` reports the correct answer as 50 to 117 percent longer
than the average wrong answer, against a 35 percent limit, in **93 of the 112
observability questions**. All four tier files are past the threshold at which
the script stops calling it noise.

**A player can score above chance on this bank without knowing anything**, by
picking the longest option. That is the whole failure mode
`sharpening-quiz-questions` exists to remove, and it makes the bank's results
misleading rather than merely imperfect.

**It predates E18 and E18 made it bigger.** Every one of the founding forty is
flagged, so the bank was authored this way for QUIZ-127. Round 1 wrote 72 more in
the same shape, which is 72 of the 93.

**Nobody caught it because the epic checked the wrong gate.**
`short-form-stats.mjs` is for banks whose answers are one to three words, and it
flags 112 of 112 here while reporting 0 of 400 for Testing and 1 of 400 for
architecture. A gate that fires on everything is read as broken and ignored.
QUIZ-201's criteria are corrected to name `answer-length-stats.mjs`.

Fix by bringing the options to comparable length, which usually means giving the
distractors the substance they are missing rather than truncating the key. A
short correct answer beside three long wrong ones is the same tell inverted.

**All 112 in one pass.** A partial fix leaves the bank inconsistent, and the
rounds that follow will copy whatever shape the file already has, which is how
this spread in the first place.

**Value alone:** the bank stops being partly answerable by inspection, and the
rounds after it inherit a shape worth copying.

**Acceptance Criteria:**
- `answer-length-stats.mjs` flags no file as systematic across all four tiers
- No question is rewritten in a way that changes which option is correct
- Every option still reads as a plausible answer to the stem
- `stem-stats.mjs` and `question-friction.mjs` stay clean, and no duplicate stems appear
- The citation references still resolve, so any reworded stem is regenerated
- Domain tests, build and lint pass

---

### QUIZ-202 · Grow the observability bank, round 2 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-201

**Shipped:** 2026-09-08. The bank holds **184 questions**, tiers level at 46, no
empty cell, per-category floor ratcheted 16 to 28. 72 new questions key 67
claims. All four form gates clean. Domain 378 and server 319 passing, 1092
questions cited.

**Three questions per category per tier**, which is what makes the arithmetic
come out at 184 with the tiers exactly level and every cell fed. Round 1 balanced
by hand and this one balanced by construction, which was faster and produced a
better grid.

**The form gates caught four things during authoring**, all fixed before commit:
two answers where the key ran more than 35 percent past its distractors, one stem
over the ten-word limit, and one stem colliding with another question's. Writing
to the shape QUIZ-209 established meant the round arrived nearly clean rather
than needing a second pass over it.


Take the bank from about 112 to about 184, on the same terms as QUIZ-201.

**Value alone:** a player can sit observability twice without meeting a repeat.

**Acceptance Criterion for this round:** the bank holds about 184 questions.

Everything else is the list under QUIZ-201.

---

### QUIZ-203 · Grow the observability bank, round 3 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-202, QUIZ-199

**Shipped:** 2026-09-08. The bank holds **256 questions**, tiers level at 64, no
empty cell, per-category floor ratcheted 28 to 40. 72 new questions key 56
claims. All four form gates clean. Domain 378 and server 319 passing, 1164
questions cited.

**This round drew from the claims with fewest questions first.** Before it, 37
keyable claims carried one question or none while a handful carried three. The
epic's ceiling protects against stacking questions on one claim, and it says
nothing about leaving others untouched, so the aiming was done by hand from the
ledger's own counts.

**The round arrived almost clean.** Two duplicate stems and two length flags
across 72 questions, against four in round 2 and a whole ticket in round 1.
Writing to a shape that is already measured is what makes a round cheap.


Take the bank from about 184 to about 256. This is the round that needs the full
claim budget, so it depends on QUIZ-199 as well as on the round before it.

**Value alone:** every category can fill a sitting of ten from questions a player
has not answered, twice over.

**Acceptance Criterion for this round:** the bank holds about 256 questions.

Everything else is the list under QUIZ-201.

---

### QUIZ-204 · Grow the observability bank, round 4 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-203

**Shipped:** 2026-09-08. The bank holds **328 questions**, tiers level at 82, no
empty cell, per-category floor ratcheted 40 to 52. 72 new questions key 67
claims, and no claim has reached the ceiling of five. All four form gates clean.
Domain 378 and server 319 passing.

**Three defects across 72 questions**, all caught by the gates before commit: one
duplicate stem in each of two rounds of checking, and two answer-length flags.
The rate has fallen with each round as the shape settled: a whole ticket in round
1, four in round 2, four in round 3, three here.


Take the bank from about 256 to about 328.

**Value alone:** a player can sit observability five times without meeting a
repeat.

**Acceptance Criterion for this round:** the bank holds about 328 questions.

Everything else is the list under QUIZ-201.

---

### QUIZ-205 · Grow the observability bank, round 5 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-204

**Shipped:** 2026-09-08. The bank holds **exactly 400 questions**, 100 a tier and
64 to 68 a category. No empty cell, per-category floor ratcheted 52 to 64. Domain
378, server 319 and frontend 795 passing. 1308 questions cited.

**Every keyable claim carries at least one question and none carries more than
five.** 382 of the 400 key a claim and 18 are uncited by design. That spread is
the return on QUIZ-199 aiming past the gate: no claim went unused and none had to
be stretched to the ceiling to fill a round.

**Two questions were re-keyed rather than declaring facets.** `-13` and `-24`
each briefly carried six after this round's keying. The epic offers facets as a
rung of its exit ladder, and moving a question to a claim that fits it better was
available and cheaper, so that is what happened.

**The round was clean on the first pass except for four items**: two answer-length
flags and two duplicate stems, all caught by the gates. Across the five rounds
the defect count went from a whole ticket, to four, four, three, four.


Take the bank to 400, which is 100 a tier and about 67 a category.

**Value alone:** observability is the third bank a player can sit ten times over,
and the third the licensing pitch can quote a real number for.

**Acceptance Criterion for this round:** the bank holds exactly 400 questions,
and the per-category floor holds at the round-4 minimum or better.

Everything else is the list under QUIZ-201.

---

### QUIZ-206 · Offer observability topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-201

**Shipped:** 2026-09-08. `topicsPickable: true` on the observability definition
and `observability` removed from the `UNDER_CONVERSION` list QUIZ-192 added to
`server/tests/drafted-topics.test.js`. That list is empty again, which is its
resting state. Server 319 and frontend 795 passing.

**No component work was needed**, as the ticket expected. The picker has been one
component shared by `GameLobby.vue` and `RoleTrack.vue` since QUIZ-162, and both
read `topicsPickable` from the definition.

**Both conditions the ticket set are met.** Every category holds at least 16
questions, which is one and a half sittings before QUIZ-158's guard could strike
it out, and every category carries questions in all four tiers. Drafting one
narrows what a sitting is about without changing which rungs it draws from.

**It waited on round 1 and not on round 5**, as filed. At 40 questions the
thinnest category held four and the picker would have offered a topic that could
not fill a sitting.


**Discovered by:** the server test QUIZ-162 added, which fails when a categorised bank ships with the picker hidden

Set `topicsPickable: true` in
`frontend/src/quizzes/observability/observability-quiz.definition.ts` and remove
`observability` from the `UNDER_CONVERSION` list in
`server/tests/drafted-topics.test.js`. The picker component is shared by
`GameLobby.vue` and `RoleTrack.vue` since QUIZ-162, so no component work is
expected. If any is needed, that is a finding worth recording here.

**This waits on round 1 and not on round 5.** QUIZ-158 hides a category that
cannot fill a sitting of ten, so the picker is honest as soon as every category
clears ten unanswered questions. Round 1 is where that becomes true.

**Value alone:** a player can draft an observability topic, which is the whole
point of grouping the bank.

**Acceptance Criteria:**
- `topicsPickable` is true for `observability`
- `UNDER_CONVERSION` is back to an empty list
- Every category is offered as pickable for a player with no history
- Every category holds questions in all four tiers
- A player deep into one category still sees it struck through when it can no
  longer fill a sitting, per QUIZ-158
- The picker appears on both the lobby card and the branch card

---

## E19 — Code Quality Bank Depth

E16 took Software Testing from 121 questions to 400. E17 ran the same arc on
architecture and E18 ran it on observability, which finished on 2026-09-08. This
epic runs it a fourth time, on `domain/src/code_quality_questions/`.

E19 follows `.claude/skills/converting-a-bank-to-categories/`, which QUIZ-207
wrote and E18 proved. The skill owns the order, the guard timing and the round
size. This epic owes the area work: a vocabulary, 51 more keyable claims, and 360
questions.

Measured on 2026-09-09, before any change:

| | Testing at E16 | Architecture at E17 | Observability at E18 | Code Quality today |
|---|---|---|---|---|
| Questions | 121 | 40 | 40 | **40** |
| Tiers | level | 10/10/10/10 | 10/10/10/10 | **10/10/10/10** |
| Categories | six, picker on | none, picker off | none, picker off | **eleven free tags, picker off** |
| Ledger maturity | L4, ten passes | L2, two passes | none | **L2, two passes** |
| Keyable claims | 57 | 46 | 0 | **33** |
| Citations enabled | yes | yes | no | **yes** |

The tier order is code reviewer, clean coder, software craftsperson, principal
engineer, which is the order `CodeQualityQuestioner` passes to `TieredQuestioner`
as easy, medium, hard and extreme. The file names are the rung names, so no
correction of the kind QUIZ-179 needed applies here.

**Code Quality goes before Security.** `NOW.md` named Security as the next
conversion, because Security holds an L2 ledger. Code quality holds an L2 ledger
too, plus 33 keyable claims and citations already enabled, so it is ready on the
same test and readier on two others. E19 is the epic before Security rather than
instead of it.

**This epic owes no tooling.** `bank-grid.mjs`, `claim-budget.mjs --target`,
`validate-ledger.mjs` and `answer-length-stats.mjs` all take an area and work on
any of them. `code_quality` is already in `ENABLED_AREAS` at
`scripts/generate-citations.mjs:36`, so E19 owes no citation-enabling ticket. E18
owed one.

**400 is fixed, and so is five.** The three epics before this one answered an
evidence shortfall by folding a category away. E19 cannot: it starts at five
because the sixth candidate line had no measurable subject, and the fold turns out
to be worth four claims anyway. A shortfall here is answered with another research
pass, then with declared facets, then with the pre-authorised ratio below. Never
with a smaller bank.

---

### The vocabulary

The reasoning behind five rather than six is recorded in
`docs/adr/0002-cut-a-bank-on-measurable-subjects.md`, together with the finding
that the fold is not an evidence valve.

**Five categories, which is System Design's number and 20 cells.** Each line
passes all three tests in `CONTEXT.md`: an entry-tier question and a top-tier
question can be named for it, none of them is named after a tool or a product,
and none of them states a finding in its name.

| Category | Entry rung | Top rung | Today |
|---|---|---|---|
| Readability & Comprehension | which name reads faster, `n` or `retryCount`? | perceived readability is a poor proxy for measured comprehension | ~6 |
| Structural Flaws & Design Rules | what makes a method long? | smell counts confound with size and cannot compare systems | ~11 |
| Refactoring & Legacy Change | what does rename-method change? | how a legacy migration is sequenced behind characterisation tests | ~9 |
| Measuring Quality | what does cyclomatic complexity count? | there is no universal quality model, so calibrate it locally | ~5 |
| Working Practices & Their Effect | what is a code review for? | where the pairing benefit concentrates, and what it costs | ~9 |

The counts fold the bank's current first tags in. Naming and Readability go to
Readability & Comprehension. Code Smells and Design Principles go to Structural
Flaws & Design Rules. Refactoring and Legacy Code go to Refactoring & Legacy
Change. Metrics goes to Measuring Quality, and so does the metric half of Code
Smells. Code Review, Pair Programming, Testing and the AI-assistance question go
to Working Practices & Their Effect. The Code Quality tag splits by what each
stem asks.

**Six categories were planned and rejected before anything shipped, and this is
the decision the vocabulary turns on.** The sixth line was "Design Rules & Their
Evidence", holding SOLID, DRY, GoF patterns and Clean Code.

It lands on **one** keyable claim. `code_quality-36`, that object-oriented design
guidelines improve maintainability, is the whole of its evidence. Its other four
claims are `-37` SOLID, `-38` patterns and `-31` small functions, all graded
**folklore**, and `-30` Clean Code, graded **contested**. None of those may ever
be keyed.

The shortfall is not a research gap that a pass buys out of. The ledger states
the reason: this area's practitioner literature is assertion, and `## Open gaps`
names DRY, YAGNI, Law of Demeter and connascence as unreached *because the SOLID
query returned nothing on any of them*. A category whose subject is
constitutionally unmeasured cannot reach a gate of 16 keyable claims.

So the design rules live inside Structural Flaws & Design Rules. **A smell is a
design rule that was violated**, and the smell literature is the measured half of
what SOLID asserts unmeasured. `-36` sits beside `-11`, which says which smell
types actually link to faults. The folklore rows serve as distractors, which is
the only role they were ever allowed.

**Five is a one-way door.** Five never grows back to six. Merging two lines later
is a retag; splitting one after a hundred questions carry it is a re-authoring,
because every question needs re-reading against the new boundary and the ledger's
`Questions` column has to be rewritten. If QUIZ-212 returns an unexpectedly rich
design-rules literature, that surplus is spent on depth inside Structural Flaws &
Design Rules and never on a new line.

**A cut by named practice was considered and rejected**, which is this
vocabulary's second argument. SOLID, DRY, Clean Code and TDD are the obvious
lines and they fail here for the same reason the three pillars failed
observability.

The first reason is that the bank disputes them. `clean_coder.ts#8` keys that
controlled experiment supports design guidelines in general and not these five,
and the ledger grades SOLID, GoF patterns and small-function decomposition as
folklore. A picker built on branded practices offers a player the exact split the
bank's own top rung teaches them to distrust.

The second reason is that a brand is a ceremony and not a subject. `CONTEXT.md`
rejects a line that decomposes the tooling rather than the question the
practitioner is asking. A named method is that failure in its practice form.

**Testing as its own line was also rejected.** It fails the same test, and
`docs/research/practice/code_quality.md` already routes the coverage and mutation
claims to the `software_testing` ledger. It lives inside Working Practices &
Their Effect.

**Evidence & Measurement as one line was rejected** for having no entry rung
distinct from Measuring Quality.

**"Practices That Buy Quality" was rejected as a name, and it added a third test
to `CONTEXT.md`.** Four of the seven claims under that line contradict or reframe
it: `-22` industrial pair programming did not deliver, `-04` review outcomes are
knowledge transfer rather than defect finding, `-21` on simple tasks pairing buys
speed at the cost of quality, and `-05` review process smells do not correlate
with code smells. A player reads the category name before the question, so a name
that states the answer spoils every question inside it. "Working Practices &
Their Effect" names the same subject and settles nothing.

---

### The grid

The category-by-tier grid is what round 1 authors against, and it cannot be drawn
until the retag lands. QUIZ-210 measures it and records it in that ticket.

The shape to expect is E17's and E18's. The bank was authored one tier at a time,
so Legacy Code sits entirely in `principal_engineer.ts` today and Design
Principles carries a single question. An empty cell is a missing question and not
a wrong boundary. `poolToDrawFrom` skips an empty tier rather than failing, so a
sparse category quietly changes which rungs a player is rated on.

### When a guard ships

**A guard ships before the growth when it is already true, and inside the change
when it is not.** The tiers are level at 10/10/10/10, so QUIZ-211 files the
balance and floor guards ahead of the authoring. No-empty-cell is false today and
stays false until round 1, so it ships inside QUIZ-218. QUIZ-171 records the four
E16 authoring tickets that had to be re-sliced after QUIZ-166 shipped a guard
three of them could not satisfy.

### The claim budget, and why the research is three tickets

400 over five categories is 80 each. The flag is questions a category and not
questions a bank.

| | Flag | Claims a category | Bank total | Job |
|---|---|---|---|---|
| The gate | `--target 80` | 16 | **80** | QUIZ-216 cannot pass below it |
| The aim | `--target 96` | 20 | **100** | what a pass is trying to reach |

`claim-budget.mjs` computes `ceil(target / 5)`, so 16 claims is 80 slots for 80
questions. That is exactly the ceiling with no headroom, which is why the aim
asks the script for a bank a fifth larger. The extra twenty claims are what give
the authoring a choice about *which* claim a question keys. At the gate alone,
rounds 4 and 5 write to whichever claims still have a slot rather than to
whichever claim the question is about.

The ledger holds 33 keyable claims of 42 rows. The gate is 47 more and the aim is
67 more. **Folklore buys no budget:** `folklore` and `contested` rows may never be
keyed. QUIZ-214 buys distractors, which 360 new questions badly need, and buys
nothing else.

**The supply may be better than the L2 grade suggests, and the ledger says where.**
`## Open gaps` names four subjects that eleven queries never reached: DRY, YAGNI,
Law of Demeter and connascence; legacy-code practice, meaning seams,
characterisation testing, Strangler Fig and the Mikado Method; comment
*conventions* as distinct from comment presence; and the measured cost of
duplication. That reads like opening-pass ground rather than late-pass ground.

**That reading is an inference and not a measurement, so QUIZ-212 measures it.**
E16's late passes ran about seven claims a pass and E18's opening passes ran
about thirty-two. Forty-seven claims is seven passes at the first rate and two at
the second, so the difference decides whether three research tickets is right or
wrong by a factor of two. QUIZ-212 reports its measured rate and its estimate of
the remaining supply before any authoring is sliced, as E18's QUIZ-194 did.
**Below twelve claims a pass, QUIZ-215 and QUIZ-216 are re-sliced into more
tickets.** That re-slice is authorised here, so it is bookkeeping rather than a
replan.

### The exit, and why there is no fold

**The exit fires on the gate and never on the aim.** A supply that reaches 80 and
not 100 is a research problem rather than a scope one.

**E19 has no fold, and the fold was never worth much.** `ceil(target / 5)` per
category means six categories gate at 84, five at 80, and four at 80 as well.
Folding six to five buys four claims and folding five to four buys nothing,
because the ceiling of five is per claim and 400 is fixed. The fold is a valve on
cells and on questions a category, never on evidence. E18 carried one and never
fired it, so this went unnoticed until E19 planning.

E19 starts at five, so the third rung is spent before the epic begins. **Two rungs
remain, and a third is authorised in advance.**

1. **Another research pass.** The default answer.
2. **Declare facets.** `validate-ledger.mjs:312` lets a claim past the ceiling of
   five when it declares its facets under `## Claim ceilings`. A claim that
   genuinely holds more than one finding may carry more than five questions,
   provided it says which findings and where. This is not a licence to stack
   costumes on a single claim, and QUIZ-165 exists because that is the failure it
   invites.
3. **A pre-authorised ratio of 5.3.** Only if the supply stalls short of 80, the
   bank ships at up to 5.3 questions a keyable claim, which is 400 over 76. Every
   claim past five declares its facets and the ledger carries a permanent warning,
   because the ceiling is a warning and not an error. E16 shipped 400 on 79
   keyable claims at 5.06 and left `software_testing-34` warning on purpose. The
   number is named now so that it is a decision already taken rather than a fresh
   argument in round 4. **400 does not move.**

### The rounds

Five rounds of about 72, over 20 cells.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3.6 |
| Round 2 | ~184 | ~46 | ~3.6 |
| Round 3 | ~256 | ~64 | ~3.6 |
| Round 4 | ~328 | ~82 | ~3.6 |
| Round 5 | 400 | 100 | ~3.6 |

**A sitting is bounded by questions written and not by cells touched, so 3.6 a
cell is a consequence and not a cost.** E16 measured about 70 questions across 24
cells, which is 2.9 a cell, and the skill records that number per cell. Five
categories is 20 cells, so holding 2.9 would mean six rounds of 60. It does not,
because the defect that decides the round size is QUIZ-171: a keyed answer
shipped in the wrong option, caught only by a hand read of every option against
its stem. **That read scales with questions, not with cells.** E19 stays at five
rounds, which also keeps it comparable to the three depth epics before it.

Authoring is sliced by round, never by tier and never by category. A per-tier
ticket leaves QUIZ-211 red until the last one lands. A per-category ticket writes
80 questions onto sixteen claims in one sitting, which is the stacking defect
QUIZ-165 exists to prevent.

**Append, never insert.** A ledger reference is a positional index, and
`generate-citations.mjs:125` resolves it as `stems[ref.index - 1]`. It fails only
when the index runs off the end of the array, at `:128`. Insert one question above
an existing reference and every later reference in that file slides silently onto
the wrong stem, so a question displays the Evidence panel belonging to a different
question. Nothing errors and no test goes red.

Code quality carries 37 references across four files and E19 adds about 90
questions to each of them. **Round 1 is the worst case**, because its stated job
is filling empty cells, which is exactly the work that wants to insert a question
beside its neighbours.

So every round appends to the end of each tier array, and every round re-runs
`node scripts/generate-citations.mjs --area code_quality --dry-run` and diffs the
generated file against the previous run. A round that only appends changes
nothing about an existing entry. Any change to an existing entry is a shift and
the round stops. The underlying tooling defect is QUIZ-226, and this rule holds
whether or not that ticket has landed.

The defect that decides the round size is the one no gate catches. QUIZ-171
shipped a keyed answer in the wrong option, and only a hand read of every option
against its stem found it. That read scales with the round.

**Every round keeps every stem unique.** A `setup` does not disambiguate a stem,
and `generate-citations.mjs` resolves a reference by stem text. This bank's stems
are short fragments such as "What do the measurements show?", so the collision
risk here is higher than in a prose bank.

**Check answer form with `answer-length-stats.mjs`.** QUIZ-209 found the
observability answers guessable from their length, and `short-form-stats.mjs` is
the wrong script for a bank that answers in prose.

**The tickets below are in dependency order, not id order.**

---

### QUIZ-210 · Group the code quality bank into five categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-09. `code-quality-categories.ts` declares the five, the
questioner exposes them, and all forty questions carry the category first and a
free tag second. `code-quality` is in `UNDER_CONVERSION`. Domain 384, server 319
passing.

**The grid, measured by `bank-grid.mjs`:**

| | code_reviewer | clean_coder | software_craftsperson | principal_engineer | total |
|---|---|---|---|---|---|
| Readability & Comprehension | 2 | 1 | 1 | **0** | 4 |
| Structural Flaws & Design Rules | 2 | 2 | 1 | **0** | 5 |
| Refactoring & Legacy Change | **0** | 2 | 3 | 4 | 9 |
| Measuring Quality | 2 | 1 | 3 | 3 | 9 |
| Working Practices & Their Effect | 4 | 4 | 2 | 3 | 13 |

**Three empty cells of twenty**, the same count observability shipped with, over
four fewer cells. The per-category floor is 4 and the tiers are level at
10/10/10/10.

**The three holes are the same hole twice, and it is the one E18 hit.** The two
reading-and-structure lines have no principal-tier question, and Refactoring &
Legacy Change has no entry-tier one. The bank was authored one tier at a time, so
what a code reviewer is asked about and what a principal engineer is asked about
became different subjects rather than different rungs of the same ones. All three
legacy-code questions sit in `principal_engineer.ts`.

QUIZ-218 writes an entry-rung refactoring question and a principal-rung question
for each of Readability & Comprehension and Structural Flaws & Design Rules.
`CONTEXT.md` and the epic body already name all three: "what does rename-method
change?", "perceived readability is a poor proxy for measured comprehension", and
"smell counts confound with size and cannot compare systems".

**Nothing needed a redraw.** Every category holds questions in at least three
tiers, which is the state QUIZ-192 shipped observability in.

**The claim budget now reports per category, which is the point of retagging
first.** `claim-budget.mjs --target 80` names the shortfall: Structural Flaws and
Refactoring short by 11 each, Readability by 12, Measuring Quality by 9, and
Working Practices by 4. Forty-seven claims in total, exactly as the epic body
projected. Readability & Comprehension and Structural Flaws & Design Rules are the
thinnest, so QUIZ-215 takes those two and Refactoring & Legacy Change.

**Discovered by:** planning E19 on 2026-09-09, running `bank-grid.mjs` against the flat bank

The bank carries a free vocabulary rather than a chosen one. Measured by
`bank-grid.mjs` on 2026-09-09: eleven first tags over forty questions, seventeen
of the forty-four cells empty, and a per-category floor of one.

Refactoring 6, then Code Quality 5, Code Smells 5 and Testing 5, Code Review 4
and Metrics 4, Naming 3, Pair Programming 3 and Legacy Code 3, and **two tags
carrying a single question**: Design Principles and Readability. A singleton is
not a subject a player would draft between.

**The retag goes first, and the research follows it.** The skill's order rule
decides this: the ledger is at L2, so `claim-budget.mjs` already runs, and it
reports per category only once the first tags are categories. Retagging first is
what aims QUIZ-212, QUIZ-215 and QUIZ-216. E18 had to be re-planned for filing
this the other way round.

**Files:**

- `domain/src/code_quality_questions/code-quality-categories.ts` — the five
  `as const`, a derived `type`, and the rejected candidates from the epic body in
  the file comment. Model on `observability-categories.ts`. **The file comment
  must carry the one-way door**, that five never grows back to six, and the
  reason: the sixth candidate's subject is constitutionally unmeasured, and a
  split after a hundred questions is a re-authoring rather than a retag.
- `domain/src/questioners/code-quality-questioner.ts` — `readonly categories`
  reading that list, as `ObservabilityQuestioner` does.
- the four tier files, retagged to exactly two tags, **the category first**.
  Position is the contract: `claim-budget.mjs` and the topic picker both read
  `tags[0]`. A category in the second slot is a topic nobody can pick, and it goes
  missing quietly.
- `server/tests/drafted-topics.test.js` — add `'code-quality'` to
  `UNDER_CONVERSION`, which is empty today.
- `server/src/domain/dist/**` — by `npm run build` in `domain`, never by hand.

**`topicsPickable` stays off here.** A category holding four questions cannot fill
a sitting of ten. `UNDER_CONVERSION` is what makes that state legal.

Do not commit `server/public/assets/*`. QUIZ-191 exists because that bundle
drifts from its source unwatched.

**Acceptance:**

- `bank-grid.mjs` reports five declared categories and its grid is recorded here
- Every question carries exactly two tags, the category first
- `npm test` is green in `domain` and `server`

---

### QUIZ-211 · Hold the code quality tiers level and ratchet a per-category floor
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-210

**Shipped:** 2026-09-09. `domain/tests/code-quality-bank.test.ts` holds six tests
across three describes: two tags a question, a known category, the category in
the first tag only, no empty category, a per-category floor of 4, and the tiers
within a tenth. Domain 384 passing across 20 files.

**Every guard filed here was already true**, which is what the skill requires. The
floor is 4 because Readability & Comprehension holds four, and the balance guard
is true because QUIZ-210 left the tiers at 10/10/10/10.

**No-empty-cell is deliberately absent and the file says so.** Three of twenty
cells are empty, so the rule ships inside QUIZ-218 with the questions that make it
pass. QUIZ-166 filed it early on E16 and cost four re-sliced authoring tickets.

**Discovered by:** planning E19 on 2026-09-09

`domain/tests/code-quality-bank.test.ts`, modelled on
`domain/tests/system-design-bank.test.ts`, which is 115 lines and holds six tests.

**File only the guards that already pass**: two tags a question, a known
category, the category in the first tag only, a per-category floor, and the tiers
within a tenth. The tiers are level at 10/10/10/10 today, so the balance guard is
true the moment QUIZ-210 lands.

**No-empty-cell ships inside QUIZ-218, not here.** It is false until round 1 and
would leave the suite red for several sittings.

The tolerance is a named constant with the draw named as its reason.
`poolToDrawFrom` picks a tier uniformly and then a question inside it, so exposure
is per tier and not per question.

The floor is a ratchet. Each authoring round raises it to the new minimum, which
is where it actually bites, because nothing in a depth epic deletes a question.

---

### QUIZ-212 · Take the code quality ledger to L3
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-210

**Shipped:** 2026-09-09. Six queries, 31 new claims, 43 new sources. The ledger
reads L3, three passes, 73 claims: 11 strong, 47 moderate, 6 contested, 9
folklore. `validate-ledger.mjs` clean.

**The measured rate is 25 keyable claims a pass, so nothing re-slices.** The epic
authorised a re-slice of QUIZ-215 and QUIZ-216 below twelve a pass. This pass ran
at more than twice that, closer to E18's opening rate of 32 than to E16's late
rate of 7, which is what the epic body inferred from `## Open gaps` and could not
prove until now.

**Supply against the gate:** keyable claims went 33 to 58 against a gate of 80.
Twenty-two remain, which is one more pass at the measured rate. QUIZ-215 and
QUIZ-216 stay as two tickets.

**`claim-budget.mjs` cannot see the new claims yet, and that is expected.** It
counts claims a question keys, not claims the ledger holds, so it still reports
47 short. The 25 new keyable claims become visible to it as QUIZ-217 maps them
and the authoring rounds key them. This is the trap the conversion skill now
names: aim the research from the ledger when the budget script cannot see it.

**Three of the four named gaps closed, and the fourth closed halfway.**

- **Duplication closed richest.** `-47` through `-52` from one query. The subject
  is contested at the top level and supported underneath it, which is the most
  useful shape this bank can get: the folk claim that duplication is a smell is
  unsupported by `[75]`, while the mechanism it gestures at, inconsistent change,
  is supported by `[74]`.
- **Comment conventions closed.** `-56` and `-57`. `-55` records that comment
  presence is contested on the same materials, because `[85]` replicated `[84]`
  and reversed its result.
- **The Law of Demeter closed as folklore**, `-63`. The only papers stating its
  benefits are the two that propose it, and they assert rather than measure.
- **Legacy practice closed halfway.** Strangler Fig is covered by `-43` to `-46`,
  and `-44` grades its quantified claims folklore: the papers carrying "60 to 70
  percent fewer incidents" are single-organisation case reports with no
  controlled comparison. **Seams, characterisation testing and the Mikado Method
  returned nothing at all.** That is a finding about the subject and not about
  the search, and it constrains QUIZ-213.

**Discovered by:** planning E19 on 2026-09-09, measuring 33 keyable claims against a gate of 84

Aim the pass at the four subjects `## Open gaps` names and eleven queries never
reached. Record every query verbatim, so a later pass can target what this one
did not reach.

Copy pass 2's query shape rather than its topic. Pass 2 aimed two of four queries
at practitioner *belief* rather than at findings, and returned five folklore rows
in one pass. Code quality is the richest ground for that in the repo.

**This ticket also measures the rate the rest of the epic is sliced on.** Nobody
has measured this area. E16's late passes ran about seven claims a pass and E18's
opening passes about thirty-two, and forty-seven claims is seven passes at the
first rate and two at the second. Report the measured claims-per-pass rate and an
estimate of the remaining keyable supply, as QUIZ-194 did for E18.

**Below twelve claims a pass, re-slice QUIZ-215 and QUIZ-216 into more tickets
before any authoring starts.** That re-slice is authorised by the epic body, so it
is bookkeeping and not a replan.

**Acceptance:** `validate-ledger.mjs` is clean, the maturity line reads L3,
`claim-budget.mjs --target 80` reports a smaller shortfall in every category, and
this ticket records the measured rate and the supply estimate.

---

### QUIZ-213 · Rewrite the four legacy-code questions that key nothing
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-212

**Shipped:** 2026-09-09. One rewritten, three declared. Cited questions go from
36 to 37. Domain 384, server 319 passing, `validate-ledger.mjs` clean.

**The ticket's own indices were wrong, and so were the ledger's.** Passes 1 and 2
named `principal_engineer.ts#1,3,5,8`. Questions 1 to 6 of that file are all
keyed and the uncited four are `#7` to `#10`. `#1` was cited the whole time. This
is the same defect class as QUIZ-224, in the same document, found by reading the
file instead of the note. Both are corrected.

**`#7` was rewritten and now keys two claims.** It used to ask what shape a legacy
migration takes, and its explanation asserted that "this evidence base has nothing
to say about legacy migration strategies". QUIZ-212 made that false. It now asks
what a quoted migration statistic rests on, keying `-43` with `-44` as its
distractor, so a wrong answer encodes the belief that the figure was measured.
That is the best question this ticket could buy, because it tests belief
correction rather than vocabulary.

**`#8`, `#9` and `#10` are declared under a new `## Uncited by design` section.**
Seams, characterisation testing and refactoring step size returned nothing from
the query aimed straight at them. The craft is right and the measurement does not
exist, which is a fact about the subject and not a hole in the search. Keying
`#10` to `-16` or `-17` was available and rejected: neither is about
reversibility, so it would have been a costume rather than a citation.

**Discovered by:** planning E19 on 2026-09-09, reading the ledger's `## Open gaps`

---

### QUIZ-227 · Five code quality answers are guessable from their length
**Type:** Bug | **Priority:** P2 | **Status:** ⬜ Not started

**Discovered by:** QUIZ-213 on 2026-09-09, running `answer-length-stats.mjs` over the bank

Five of forty keyed answers run at least 35 percent longer than the average wrong
answer in their question: one in `code_reviewer.ts`, two in `clean_coder.ts` and
two in `principal_engineer.ts`. `software_craftsperson.ts` is clean.

A player who has learned that the long answer is the right one can score without
reading the question, which is the defect QUIZ-209 found in the observability
bank after the wrong script reported it clean.

**This is pre-existing and E19 makes it worse if unfixed.** Forty questions carry
five today. Four hundred at the same rate carry fifty, and each authoring round
writes seventy-two more.

**Fix:** lengthen or shorten the wrong answers so the keyed answer is not the
outlier. Never shorten the keyed answer at the cost of its accuracy.

**Changed 2026-12-25:** E105 wins over this story. A fact that decides the answer stays, also when it makes an answer longer.

**Acceptance Criteria:**
- Each question that `answer-length-stats.mjs` flags in the four tier files is corrected, or the ticket names the
  necessary fact that makes its key longer
- Every authoring round from QUIZ-218 re-runs it and treats each flag in the same way

---

### QUIZ-214 · Harvest the folklore the code quality distractors need
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-212

**Shipped:** 2026-09-09. Two queries, 13 claims, 14 sources. The ledger holds 86
claims: 12 strong, 55 moderate, 6 contested, 13 folklore. Folklore went from 9 to
13. `validate-ledger.mjs` clean.

**Both queries aimed at the disconnect and not at the subject**, which is what
returns a source that documents a belief and then contradicts it. That shape
produced four folklore rows and nine keyable ones in a single pass, so the
harvest paid for itself twice.

**The four folklore rows are the ones a candidate holds hardest.** `-76`, that
years of experience predict quality and productivity, against ten
quasi-experiments finding industry experience has no effect at all. `-77`, the
tenfold programmer. `-84`, that lines of code measure the impact of AI-assisted
development. `-86`, Fenton in 1993, that claims made for a named method are
backed by evidence, which is the general form of `-37`, `-38` and `-63`.

**`-74` is the claim this whole bank rests on**, and it is graded strong:
developers hold strong beliefs about quality, form them from personal experience
rather than from research, and those beliefs do not match the evidence in the
project they are working on. The quiz exists because that is true.

**The gate now binds per category and not in total.** 67 keyable claims against a
total gate of 80, but the shortfall is uneven: Measuring Quality and Working
Practices hold about 19 each and are already past the 16 a category needs.
Readability & Comprehension and Structural Flaws & Design Rules hold about 10,
and Refactoring & Legacy Change about 9. QUIZ-215 takes all three thin
categories, and QUIZ-216 becomes a verification rather than a research pass.

**Discovered by:** planning E19 on 2026-09-09

360 new questions need wrong answers worth writing. A `folklore` or `contested`
row is what a distractor encodes, and the review panel shows it as "Common
belief, not supported".

The ledger already holds five folklore rows and four contested ones. This area
supplies more of them than any other in the repo, because SOLID, design patterns
and Clean Code are argued rather than measured, and the measurement that exists
disagrees with them.

**This ticket buys no budget.** Folklore may never be keyed.

---

### QUIZ-215 · Evidence for the three thinnest code quality categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-212

**Shipped:** 2026-09-09. Six queries, 18 claims, 25 sources. The ledger holds 104
claims: 12 strong, 71 moderate, 8 contested, 13 folklore. Keyable went 67 to 83,
past the total gate of 80. `validate-ledger.mjs` clean.

**Two of the three thin categories reached the per-category gate of 16.**
Readability & Comprehension went 10 to 16. Refactoring & Legacy Change went 9 to
16. Structural Flaws & Design Rules went 10 to 12 and is the one category still
short, by four.

**The total gate is met and the per-category gate is not, which is the case
QUIZ-165 exists for.** 83 keyable claims against a bank total of 80 says the
epic is done researching. It is not: a category resting on twelve claims for
eighty questions is 6.7 questions a claim, past the ceiling of five. QUIZ-216
takes Structural Flaws alone rather than the two categories the epic body
predicted, because the other four are already clear.

**Technical debt turned out to be the richest seam for Refactoring & Legacy
Change**, and it is a subject the bank does not currently ask about at all.
`-99` through `-103` cover interest proportional to debt, the finding that only
42 to 44 percent of self-admitted debt charges any interest, the linear against
exponential split in architectural debt, that quantification measures cost and
not benefit, and that tracking debt is expensive to start and cheap to continue.

**The indentation and syntax highlighting rows are the best belief-correction
material this pass found.** `-87` is a large replicated effect for indentation
being present. `-88` and `-89` are contested: whether indentation *depth* matters
and whether syntax highlighting helps comprehension are both unsettled, and every
style guide asserts them.

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

Aim from `claim-budget.mjs --target 80`, which names the shortfall per category
once QUIZ-210 has retagged the bank. Take the three shortest first.

The gate is 16 claims a category and the aim is 20. Both numbers are in the epic
body. Advice with no number attached loses to a criterion that has one.

**Structural Flaws & Design Rules is expected to be one of the three**, because it
absorbed the design rules and their evidence is folklore. Its measured half, the
smell literature, is what has to carry it.

---

### QUIZ-216 · Evidence for the remaining two code quality categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-215

**Shipped:** 2026-09-09. Two queries, 7 claims, 9 sources. The ledger holds 111
claims: 12 strong, 77 moderate, 9 contested, 13 folklore, so 89 keyable against a
gate of 80. `validate-ledger.mjs` clean.

**It took one category, not two.** QUIZ-215 left only Structural Flaws & Design
Rules short. It went from 12 keyable claims to 18, and every category now clears
the per-category gate of 16.

**The exit was never taken.** The epic carried three rungs after another research
pass: declared facets, then a pre-authorised ratio of 5.3 questions a claim.
Neither was needed. The measured rate across passes 3, 5 and 6 held between 6 and
25 keyable claims a pass, and 47 claims were bought in three sittings.

**`-105` is the single most useful row this epic found.** Developers call 17 of 23
smells harmful or very harmful when they read the description, and judge few of
the same smells harmful when shown an infected class. That is the gap between
belief and practice measured inside one study, on the exact subject this bank
tests.

**`-106` bounds a large part of the ledger and must be respected in authoring.**
Evaluators agree only fairly or poorly on whether a class carries a God Class or
Feature Envy smell, between people and between tools alike. Every claim here that
rests on tool-detected smells inherits that noise, `-10`, `-11` and `-13`
included.

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

Same gate and aim. **This ticket carries the epic's exit**, and the exit fires on
the gate of 80 and never on the aim of 100.

There is no fold to take. E19 starts at five categories, so the two rungs left are
another research pass and declared facets, and the third is the pre-authorised
ratio of 5.3 in the epic body.

**Acceptance:** the ledger holds at least 80 keyable claims, or this ticket
records which rung was taken and why.

---

### QUIZ-217 · Map the code quality ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-216

**Shipped:** 2026-09-09. The ledger reads L4, seven passes, 111 claims. No
queries were run and no claims were added, which is what a mapping pass is.

**Every keyed reference was checked against the category its question now
carries**, question by question across all four tier files. All 37 match: no
question keys a claim from a different subject. The retag in QUIZ-210 and the
references from QUIZ-067 agree without a single correction, which is the outcome
this pass exists to confirm rather than to assume.

**55 warnings, and every one is a claim with no question yet.** That is the
correct state for a depth epic at this point and not a defect. Those 55 keyable
claims are the supply the five authoring rounds spend. A depth epic that reached
L4 with no unkeyed claims would have nothing to write against.

**Citations needed no enabling.** `code_quality` has been in `ENABLED_AREAS`
since before this epic, so the generator resolves all 37 references and writes
1,309 citations across the repo.

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

L4 is a mapping pass over the bank rather than a research pass. Citations are
already enabled for `code_quality`, so this ticket owes only the map.

**Acceptance:** `validate-ledger.mjs` is clean at L4 and
`node scripts/generate-citations.mjs --area code_quality --dry-run` resolves
every reference.

---

### QUIZ-218 · Grow the code quality bank, round 1 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-211, QUIZ-217

**Shipped:** 2026-09-09. 72 questions, 18 to each tier. The bank holds 112
questions, 28 a tier, tier spread 1.00x. Domain 385, server 319 passing.
`validate-ledger.mjs` clean.

**The grid, measured by `bank-grid.mjs`:**

| | code_reviewer | clean_coder | software_craftsperson | principal_engineer | total |
|---|---|---|---|---|---|
| Readability & Comprehension | 6 | 5 | 5 | 3 | 19 |
| Structural Flaws & Design Rules | 6 | 6 | 5 | 4 | 21 |
| Refactoring & Legacy Change | 4 | 6 | 6 | 7 | 23 |
| Measuring Quality | 5 | 4 | 7 | 7 | 23 |
| Working Practices & Their Effect | 7 | 7 | 5 | 7 | 26 |

**Zero empty cells of twenty**, so the no-empty-cell guard shipped in this diff as
planned, and the per-category floor ratchets from 4 to 19.

**The three holes QUIZ-210 recorded are closed.** Refactoring & Legacy Change
gained four entry-tier questions where it had none. Readability & Comprehension
and Structural Flaws & Design Rules each gained principal-tier questions where
they had none, on the skippable-block mechanism behind indentation and on the
assumption underneath the God Class size normalisation.

**73 references keyed, and the ledger is now down to one uncovered claim.** It
went from 55 claims with no question to `-73` alone, which round 2 takes. Fifty
four of the 72 questions key a claim that had never been asked before; the other
eighteen sit at the principal tier and key a second facet of a claim already
used, which is what an extreme rung is for: the boundary condition rather than
the finding.

**Every stem is unique across all 112 questions**, checked by sort and uniq, and
no file contains an em dash.

**Answer form held.** `answer-length-stats.mjs` flags 7 of 112, and 5 of those are
the pre-existing ones QUIZ-227 owns. The two this round introduced were found and
fixed before commit, both of them keyed answers that were shorter than their
distractors rather than longer.

**Append, never insert, was followed.** All 72 questions went to the end of their
tier array, so every existing ledger index still resolves to the stem it named.
The generated citations went from 1,309 to 1,381 with no existing entry changed.

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

About 72 questions, to a bank of ~112 and ~28 a tier. Fill the empty cells
QUIZ-210 recorded before anything else, because every one of them is a rung a
category is missing.

**This round also ships the no-empty-cell guard** into
`domain/tests/code-quality-bank.test.ts`, and raises the per-category floor to
the new minimum.

Hand-read every option against its stem. Keep every stem unique. Check answer
form with `answer-length-stats.mjs`.

**Append, never insert**, and diff the generated citations against the previous
run. See the epic body: an inserted question slides every later ledger reference
in that file onto the wrong stem, silently. This round is the worst case, because
filling empty cells is exactly the work that wants to insert.

---

### QUIZ-223 · Offer code quality topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-218

**Shipped:** 2026-09-09. `topicsPickable: true` on the code quality definition and
`code-quality` removed from the `UNDER_CONVERSION` list QUIZ-210 added. That list
is empty again, which is its resting state. Server 319 and frontend 795 passing.

**No component work was needed**, as the ticket expected. The picker has been one
component shared by `GameLobby.vue` and `RoleTrack.vue` since QUIZ-162, and both
read `topicsPickable` from the definition.

**Both conditions the ticket set are met.** Every category holds at least 19
questions, which is nearly two sittings before QUIZ-158's guard could strike it
out, and every category carries questions in all four tiers. Drafting one narrows
what a sitting is about without changing which rungs it draws from.

**It waited on round 1 and not on round 5**, as filed and as E17 and E18 both did.
At 40 questions the thinnest category held four and the picker would have offered
a topic that could not fill a sitting.

**Discovered by:** the server test QUIZ-162 added, which fails when a categorised bank ships with the picker hidden

**Discovered by:** planning E19 on 2026-09-09

**This runs immediately after round 1, not at the end of the epic.** Architecture
turned its picker on at round 1 for the same reason: the two conditions are met
there. Round 1 puts the bank at about 18 questions a category, past the ten that
QUIZ-158 strikes a category out below, and it closes the last empty cell.

**Three files:** `frontend/src/quizzes/code-quality/code-quality-quiz.definition.ts`
gains `topicsPickable: true`, `'code-quality'` leaves `UNDER_CONVERSION` in
`server/tests/drafted-topics.test.js`, and this ticket records it.

**Both conditions are measured with `bank-grid.mjs` and not by eye.** Every
category past ten answerable questions, and no empty cell.

The picker is one component shared by `GameLobby.vue` and `RoleTrack.vue` since
QUIZ-162, so component work here is a finding and not an expectation.

---

### QUIZ-219 · Grow the code quality bank, round 2 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-218

**Shipped:** 2026-09-09. 72 questions, 18 to each tier. The bank holds 184
questions, 46 a tier, tier spread 1.00x, floor ratcheted from 19 to 36. Domain
385, server 319 passing.

**The grid is now exactly even.** Every one of the twenty cells holds 9
questions, except the five Working Practices cells which hold 10. That is the
shape a per-round slice produces and a per-tier or per-category slice does not.

**Zero new form flags.** `answer-length-stats.mjs` still flags 5 of 184, and all
five are the pre-existing ones QUIZ-227 owns. Three answers were caught and
fixed during authoring, two of them keyed answers longer than their distractors
and one shorter.

**Every question in this round keys a second facet**, because round 1 spent the
54 claims that had never been asked. No claim carries more than three questions
against a ceiling of five, so the budget is still comfortable at 184 of 400.

**`code_quality-73` is still the only uncovered claim**, that professional
developers spend about 58 percent of their time on comprehension. Round 3 takes
it.

**Append, never insert.** Citations went from 1,381 to 1,453 with no existing
entry changed.

**Discovered by:** planning E19 on 2026-09-09

About 72 questions, to a bank of ~184 and ~46 a tier. Raise the floor.

Hand-read every option against its stem, keep every stem unique, check answer form
with `answer-length-stats.mjs`, and **append, never insert**, diffing the generated
citations against the previous run.

---

### QUIZ-220 · Grow the code quality bank, round 3 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-219

**Shipped:** 2026-09-09. 72 questions, 18 to each tier. The bank holds 256
questions, 64 a tier, tier spread 1.00x, floor ratcheted from 36 to 48. Domain
385, server 319 passing.

**The ledger has no warnings at all now.** Every keyable claim carries at least
one question and none carries more than five, so `validate-ledger.mjs` runs clean
at L4 with zero warnings for the first time in the epic. `code_quality-73` was
the last uncovered claim and `code_reviewer.ts#62` takes it.

**The remaining headroom is the thing to watch.** 89 keyable claims at a ceiling
of five is 445 slots, and 400 questions need 4.49 slots a claim on average.
Several claims are already at exactly five: `-23`, `-27`, `-87` and `-97`. Rounds
4 and 5 must spread onto the claims still carrying two or three, and the count
per claim is worth checking before authoring rather than after.

**Zero new form flags again.** Five of 256 flagged, all pre-existing and owned by
QUIZ-227. Six answers were caught and fixed during authoring, and one duplicate
stem was caught by the sort-and-uniq check and reworded.

**Append, never insert.** Citations went from 1,453 to 1,525 with no existing
entry changed.

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

About 72 questions, to a bank of ~256 and ~64 a tier. Raise the floor.

Hand-read every option against its stem, keep every stem unique, check answer form
with `answer-length-stats.mjs`, and **append, never insert**, diffing the generated
citations against the previous run.

---

### QUIZ-221 · Grow the code quality bank, round 4 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-220

**Shipped:** 2026-09-09. 72 questions, 18 to each tier. The bank holds 328
questions, 82 a tier, tier spread 1.00x, floor ratcheted from 48 to 62.

**This round was aimed by the headroom rather than by the subject.** QUIZ-220
recorded that 89 keyable claims at a ceiling of five leaves 445 slots for 400
questions, so the choice of claim stopped being free. Every question here draws
on a claim carrying three or fewer, and the six claims already at five were
avoided entirely.

**Zero new form flags.** Five of 328 flagged, all pre-existing. Seven answers
were fixed during authoring and two duplicate stems were caught and reworded.

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

About 72 questions, to a bank of ~328 and ~82 a tier. Raise the floor.

Hand-read every option against its stem, keep every stem unique, check answer form
with `answer-length-stats.mjs`, and **append, never insert**, diffing the generated
citations against the previous run.

---

### QUIZ-222 · Grow the code quality bank, round 5 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-221

**Shipped:** 2026-09-09. 72 questions, 18 to each tier. **The bank holds 400
questions.** Domain 385, server 319, frontend 795 passing.

**The final grid, measured by `bank-grid.mjs`:**

| | code_reviewer | clean_coder | software_craftsperson | principal_engineer | total |
|---|---|---|---|---|---|
| Readability & Comprehension | 20 | 20 | 20 | 20 | 80 |
| Structural Flaws & Design Rules | 20 | 20 | 20 | 20 | 80 |
| Refactoring & Legacy Change | 20 | 20 | 20 | 20 | 80 |
| Measuring Quality | 21 | 21 | 19 | 19 | 80 |
| Working Practices & Their Effect | 19 | 19 | 21 | 21 | 80 |

**Every category holds exactly 80**, a fifth of the bank each, with 100 questions
a tier and a tier spread of 1.00x. Zero empty cells of twenty. The floor ratchets
to 80, where it can go no higher.

**The ledger is clean at L4 with no warnings.** 397 keyed references across 89
keyable claims, at 4.46 questions a claim against a ceiling of five. No claim
exceeds the ceiling and no keyable claim is uncovered. E16 shipped Testing at
5.06 and left a permanent warning; this bank has margin.

**Three questions remain deliberately uncited**, `principal_engineer.ts#8`, `#9`
and `#10`, on seams, characterisation testing and refactoring step size. Pass 3
queried all three directly and found no measurement. They are declared under
`## Uncited by design` rather than keyed to a claim they do not rest on.

**All 400 stems are unique**, checked by sort and uniq, and no tier file contains
an em dash. `answer-length-stats.mjs` flags 5 of 400, every one of them
pre-existing and owned by QUIZ-227.

**Append, never insert, held for all five rounds.** Citations went 1,309 to 1,669
and no existing entry ever changed, so QUIZ-226's latent defect was never
triggered.

**This ticket closes E19.**

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

About 72 questions, to a bank of 400 and 100 a tier. Raise the floor.

Hand-read every option against its stem, keep every stem unique, check answer form
with `answer-length-stats.mjs`, and **append, never insert**, diffing the generated
citations against the previous run.

**This ticket closes E19.** The epic is done when `bank-grid.mjs` reports 400
questions, five declared categories, 0 of 20 empty cells and a tier spread at or
under 1.10x, and when `validate-ledger.mjs` is clean at L4.

---

## E20 — DevOps Bank Depth

E16 took Software Testing from 121 questions to 400. E17 ran the same arc on
architecture, E18 on observability and E19 on code quality, which finished on
2026-09-09. This epic runs it a fifth time, on `domain/src/devops_questions/`.

E20 follows `.claude/skills/converting-a-bank-to-categories/` for the order, the
guard timing and the round size, and
`.claude/skills/keying-a-bank-to-its-ledger/` for the research and the citation
wiring.

**This epic was filed on 2026-09-10 and rewritten the same day.** The first
filing drew a category the observability bank already owned, and a grilling
session found it before any ticket ran. What that session changed is recorded in
*The boundary with the other banks* below, and the rule it produced is
`docs/adr/0003-one-bank-owns-a-subject.md`. Nothing in this epic has run, so the
rewrite is in place rather than an amendment.

Measured on 2026-09-10, before any change:

| | Observability at E18 | Code Quality at E19 | DevOps today |
|---|---|---|---|
| Questions | 40 | 40 | **40** |
| Tiers | 10/10/10/10 | 10/10/10/10 | **10/10/10/10** |
| Categories | none, picker off | eleven free tags, picker off | **fourteen free tags, picker off** |
| Ledger maturity | none | L2, two passes | **L2, two passes** |
| Keyable claims | 0 | 33 | **12** |
| Claims in the two thinnest lines | — | 5 | **0** |
| Folklore claims | — | 9 | **0** |
| Questions owned by another bank | — | 0 | **13** |
| Citations enabled | no | yes | **yes** |

The tier order is rookie, SRE, platform, staff, which is the order
`DevOpsQuestioner` passes to `TieredQuestioner` as easy, medium, hard and
extreme. The file names are the rung names, so no correction of the kind
QUIZ-179 needed applies here.

**DevOps goes before Security.** `NOW.md` named Security as the next conversion,
because Security holds an L2 ledger. DevOps holds an L2 ledger too and citations
are already enabled, so it is ready on the same test and readier on one other.
E20 is the epic before Security rather than instead of it.

**This epic owes no tooling.** `bank-grid.mjs`, `claim-budget.mjs`,
`validate-ledger.mjs` and `answer-length-stats.mjs` all take an area. `devops` is
already in `ENABLED_AREAS` at `scripts/generate-citations.mjs:36`, so E20 owes no
citation-enabling ticket. E18 owed one.

**400 is fixed, and so is five.** A shortfall is answered with another research
pass, then with declared facets under `## Claim ceilings`, then with the
pre-authorised ratio of 5.3 that E19 named and never spent. Never with a smaller
bank.

---

### The boundary with the other banks

**Two banks may not both own a subject.** `CONTEXT.md` carries this under
**Bank** as of 2026-09-10, and `docs/adr/0003-one-bank-owns-a-subject.md` records
why. The three tests that decide a category line all run inside one bank, so none
of them can see a neighbour, and nothing in the tooling looks across banks. This
epic's first filing proved that: it drew **Reliability & Operations** for DevOps
while observability already held SLOs & Error Budgets, Alerting & On-Call Load
and Incident Response & Debugging at 400-question depth.

**When two banks want one subject, it belongs to the bank whose ledger already
grades its claims.** Applied to DevOps, that hands four subjects away:

| Subject | Goes to | On the count |
|---|---|---|
| SLOs, error budgets, on-call, alerting, postmortems, incident response | **observability** | ~24 graded claims against 0 |
| Microservice decomposition, scaling, autoscaling, cloud resource cost | **system design** | ~36 graded claims against 0 |
| Test selection, flakiness, what a failing build means | **software testing** | 11 graded claims against 1 |
| Psychological safety, team autonomy, norm clarity, transformation | **agile** | L4 ledger, ~8 claims on the same ground |

Agile's is a split rather than a handover. Agile keeps team practice and
psychological safety, so `devops-13`, `-14`, `-15`, `-16` and `-19` leave this
ledger in QUIZ-232. DevOps keeps what blocks a *DevOps* adoption once the tools
are bought, which is `devops-03`, `-10`, `-11` and `-12`, and agile grades
nothing of that shape.

**The tie-break is not always decisive, and this is the case where it is not.**
Continuous integration is graded by both ledgers: `devops-22` on build duration
against breakage, and `software_testing-91` through `-96` on what a build failure
means. The seam is drawn by hand: DevOps owns the pipeline as a delivery
mechanism, and software testing owns what a failing test inside it tells you.
ADR 0003 records that the rule returns a tie here.

**Two subjects are graded by nobody**: exercising failover, and recovery-time
against recovery-point objectives. `staff.ts#3` and `staff.ts#9` ask about them
today. They are rewritten in QUIZ-239 rather than kept, because a bank at 400
cannot carry a subject no ledger reaches.

### The vocabulary

Five categories, cut by what a change passes through: integrated, merged,
released, run somewhere, and measured. Each line passes all three tests in
`CONTEXT.md`.

| Category | Entry rung | Top rung | Keyable claims today |
|---|---|---|---|
| Integration & Build Pipelines | what does a pipeline change? | duration and breakage trade off in about a third of projects | **3** |
| Branching, Merging & Feature Flags | what does merging daily buy? | toggles cut merge effort and raise the time to fix a defect | **4** |
| Release & Change Control | which practice waits for a click? | what a formal change-approval board actually buys | **0** |
| Environments & Reproducibility | why do staging and production differ? | what predicts a defect in provisioning code | **0** |
| Adoption & Delivery Performance | what blocks adoption once the tools are bought? | whether the four-metric story rests on measurement | **5** |

`devops-01`, `-02` and `-22` sit in Integration & Build Pipelines. `-06`, `-17`,
`-18` and `-20` sit in Branching, Merging & Feature Flags. `-08` through `-12`
sit in Adoption & Delivery Performance. `-03`, `-04` and `-13` are `contested`
and may not be keyed. `-05`, `-07` and `-21` are `unsupported` or `retired`.

**Environments & Reproducibility is deliberately not called Infrastructure as
Code.** E19 rejected cutting a bank by named practice, because a named method is
a ceremony and not a subject. This line names the problem the practice exists to
solve, and it survives the practice going out of fashion.

**A line named after a tool was rejected.** Kubernetes carries nine questions
today and Containers three, which makes them the two most tempting cuts.
`CONTEXT.md` forbids both. The same trap took observability's three pillars.

**Reliability & Operations was drawn, filed, committed and withdrawn.** It is the
subject of ADR 0003 and it is not redrawn under another name.

### The grid, before anything changes

Measured by hand against the five lines, because `bank-grid.mjs` reads the tags
and the tags do not carry these categories yet:

| | rookie | sre | platform | staff | total |
|---|---|---|---|---|---|
| Integration & Build Pipelines | 2 | 2 | **0** | **0** | 4 |
| Branching, Merging & Feature Flags | **0** | 1 | **0** | 1 | 2 |
| Release & Change Control | 1 | 1 | **0** | **0** | 2 |
| Environments & Reproducibility | 6 | 4 | 4 | 3 | 17 |
| Adoption & Delivery Performance | **0** | **0** | 1 | 1 | 2 |
| *owned by another bank* | *1* | *2* | *5* | *5* | *13* |

**Eight empty cells of twenty, a per-category floor of 2, and thirteen strays.**
E19 started at three empty cells and a floor of 4, so this is the hardest
starting position of the five depth epics. Environments & Reproducibility holds
17 of the 27 questions that stay, which is 63 percent.

QUIZ-229 records the measured grid after the retag, and it is that grid the
guards and the rounds are sized against.

### The probe pass, and why the order is inverted

The skill's step 1 says a bank whose ledger sits at L2 or better retags first,
because `claim-budget.mjs` then reports per category and that report aims the
research. **That assumes the ledger's claims are spread across the candidate
lines.** Here twelve of twelve sit in three lines, and the two lines at zero are
the two whose literature has never been queried.

A budget report would aim nothing at the lines that can sink the epic, and the
vocabulary is a one-way door. ADR 0002 records the failure this invites: a
category whose subject is constitutionally unmeasured cannot reach a gate of
sixteen keyable claims, however many passes are spent on it. E19 caught that
before it shipped by counting. Here there is nothing to count yet.

So QUIZ-228 probes the two zero lines before QUIZ-229 commits the vocabulary.
The skill gains this as a third row in its step 1 table.

### The claim budget

400 over five categories is 80 each. `claim-budget.mjs` computes
`ceil(target / 5)`, so 16 claims is 80 slots for 80 questions.

| | Flag | Claims a category | Bank total | Job |
|---|---|---|---|---|
| The gate | `--target 80` | 16 | **80** | QUIZ-237 cannot pass below it |
| The aim | `--target 96` | 20 | **100** | what a pass is trying to reach |

The ledger holds 12 keyable claims after QUIZ-232 moves five to agile. The gate
is **68 more** and the aim is 88 more. **Folklore buys no budget:** `folklore`,
`contested` and `unsupported` rows may never key an answer.

**The ledger holds zero folklore rows, which is worse than a thin one.** The
rubric asks for one folklore distractor per authored question, and this area
offers none. `## Open gaps` already names three targets: that Kubernetes improves
delivery performance, that microservices improve delivery speed, and that more
monitoring reduces incident duration. The first two now belong to other banks, so
QUIZ-234 needs targets of its own — candidates are that a pipeline makes releases
safer, that infrastructure as code removes drift, and that a rollback is free.

**QUIZ-233 reports its measured claims-a-pass rate**, as QUIZ-212 and QUIZ-194
did. E19's L3 pass ran 25 a pass and E16's late passes ran about seven. 68 claims
is three passes at the first rate and ten at the second. **Below twelve claims a
pass, QUIZ-235, QUIZ-236 and QUIZ-237 are re-sliced into more tickets.** That
re-slice is authorised here, so it is bookkeeping rather than a replan.

**The exit fires on the gate and never on the aim.**

### The rookie tier joins the ledger

`docs/research/practice/devops.md` names its banks as `{sre,platform,staff}.ts`,
and its `## Open gaps` says rookie.ts is out of scope and was not researched. At
40 questions that cost ten definitional questions. At 400 it costs 100, a full
quarter of the bank that can never key a claim or show a player a source.

QUIZ-231 adds `rookie.ts` to the `Banks:` line, on the reason `agile` added
`team_member.ts`: every candidate starts at the entry tier and most never leave
it. `countQuestions` in `validate-ledger.mjs:216` reads the `Banks:` line and
excludes nothing, so the DevOps ledger's validator note claiming a hard-coded
`rookie.ts` exclusion is stale. This is QUIZ-224's defect in a second ledger.

### When a guard ships

**A guard ships before the growth when it is already true, and inside the change
when it is not.** The tiers are level at 10/10/10/10, so the balance guard is
true the day the retag lands. The per-category floor lands at 2, which is barely
a guard, and it is ratcheted by QUIZ-239 before any round runs. No-empty-cell is
false at eight cells of twenty and ships inside QUIZ-240. QUIZ-171 records the
four E16 authoring tickets that had to be re-sliced after QUIZ-166 shipped a
guard three of them could not satisfy.

### Append, never insert — and never delete

A ledger reference is a positional index, and `generate-citations.mjs:125`
resolves it as `stems[ref.index - 1]`. It fails only when the index runs off the
end of the array, at `:128`. Move a question above an existing reference and
every later reference in that file slides silently onto the wrong stem, so a
question displays the Evidence panel belonging to a different question. Nothing
errors and no test goes red.

**DevOps is the worst case of the five epics.** It carries 12 references at
question indexes 3, 5, 6 and 7 of `sre.ts`, `platform.ts` and `staff.ts` — near
the top of each file, which is exactly where QUIZ-240 wants to insert while it
fills empty cells.

**QUIZ-239 rewrites thirteen questions in place and deletes none.** A deletion is
the same defect arriving by the other door: every question below the hole moves
up one index. Thirteen strays is a third of the bank, and deleting them would
invalidate every reference in three files at once.

So every round appends to the end of each tier array, every rewrite is in place,
and every ticket re-runs `node scripts/generate-citations.mjs --area devops
--dry-run` and diffs the generated file against the previous run. Any change to
an existing entry is a shift, and the ticket stops.

**QUIZ-226 lands before QUIZ-239.** It is the guard, and QUIZ-239 is the first
ticket in this epic that moves question text at all.

### The rounds

Five rounds of about 72, over 20 cells. This is E19's ladder, kept identical so
the two epics stay comparable.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3.6 |
| Round 2 | ~184 | ~46 | ~3.6 |
| Round 3 | ~256 | ~64 | ~3.6 |
| Round 4 | ~328 | ~82 | ~3.6 |
| Round 5 | 400 | 100 | ~3.6 |

Authoring is sliced by round, never by tier and never by category. A per-tier
ticket leaves the balance guard red until the last one lands. A per-category
ticket writes 80 questions onto sixteen claims in one sitting, which is the
stacking defect QUIZ-165 exists to prevent.

**Round 1 owes more here than in any earlier epic.** It fills eight empty cells,
and it takes four lines past ten answerable questions so QUIZ-241 can turn the
picker on. QUIZ-239 pays most of that down first, which is why the rewrite is its
own ticket and why it runs before round 1 rather than inside it.

**Every round hand-reads every option against its stem.** QUIZ-068 already
recorded this defect in this very bank: `staff.ts#4` shipped from its first draft
with the key in `b` and a wrong answer in `c`, and every gate passed. The gates
measure shape, length and friction. Nothing verifies that the key is the true
answer, and nothing can.

**Every round keeps every stem unique.** The generator resolves a reference by
stem text and a `setup` does not disambiguate it. This bank's stems are short
fragments such as "What do you reach for?".

**Check answer form with `answer-length-stats.mjs`**, not `short-form-stats.mjs`.
QUIZ-209 and QUIZ-227 are the same defect found twice.

**The tickets below are in dependency order, not id order.**

---

### QUIZ-228 · Probe the two unmeasured DevOps lines before the vocabulary is committed
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-10. Six queries, zero claims entered, ledger held at L2.
**Both lines clear the gate of sixteen, so the vocabulary stands and QUIZ-229
proceeds unchanged.**

**Environments & Reproducibility clears it easily and is the richest unqueried
ground in the area.** Rahman's seven sins at ICSE 2019 carries 222 citations and
21,201 measured smell occurrences; Sharma's MSR 2016 catalogue covers 4,621
Puppet repositories; Cito at MSR 2017 finds 34% of a Dockerfile sample would not
build; Yin at SOSP 2011 characterises 546 real misconfigurations. Sixteen is a
floor here and thirty is plausible.

**Release & Change Control clears it, but not where the name suggests.** The
canary and blue-green literature is mostly practitioner assertion in
low-citation venues and must not be graded as measurement. The line's real
evidence is change risk and gating: Kamei at TSE 2013 (708 citations), Mockus on
change risk (439), McIntosh on review coverage (364), Shihab on risky changes
(161), and Mockus's TOSEM 2025 code-freeze work, where Meta landed 42% more
changes with 52% fewer outages by gating on risk rather than the calendar. So
QUIZ-235 aims at change risk first and deployment topology second.

**The finding that changes another ticket:** both subjects attract a large
volume of low-quality publication, so QUIZ-235 and QUIZ-236 both carry an
explicit source-quality caution. `devops-21` is already `unsupported` on exactly
this ground.

**Discovered by:** grilling E20 on 2026-09-10

Release & Change Control and Environments & Reproducibility open at zero keyable
claims and neither subject has ever been queried. Five categories is a one-way
door, and ADR 0002 records that a line whose subject is constitutionally
unmeasured cannot reach a gate of sixteen.

This ticket buys the right to commit the vocabulary. It is not the evidence
ticket for either line; QUIZ-235 and QUIZ-236 are.

**Acceptance Criteria:**
- Queries aimed at release strategy: canary release, blue-green deployment,
  rollback, progressive delivery, and change governance
- Queries aimed at environments: defects in provisioning code, configuration and
  container image smells, environment drift, and reproducibility
- Each line reports a plausible route to 16 keyable claims, or does not
- **If either line cannot get there, the vocabulary is redrawn before QUIZ-229**,
  and this ticket records what it would be redrawn to
- Every query is recorded verbatim under `### Queries already run`
- The ledger stays at L2. This is a probe and not a rung

---

### QUIZ-229 · Group the DevOps bank into five categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-228

**Shipped:** 2026-09-10. `devops-categories.ts` declares the five, the questioner
exposes them, and all forty questions carry the category first and a free tag
second. `'devops'` is in `UNDER_CONVERSION`. Domain 385 and server 319 passing.

**The grid, measured by `bank-grid.mjs`:**

| | rookie | sre | platform | staff | total |
|---|---|---|---|---|---|
| Integration & Build Pipelines | 2 | 2 | **0** | **0** | 4 |
| Branching, Merging & Feature Flags | **0** | 1 | **0** | 1 | 2 |
| Release & Change Control | 1 | 1 | **0** | 2 | 4 |
| Environments & Reproducibility | 7 | 6 | 6 | 3 | 22 |
| Adoption & Delivery Performance | **0** | **0** | 4 | 4 | 8 |

**Seven empty cells of twenty, a per-category floor of 2, tier spread 1.00x.**
The epic body predicted eight empty cells and a floor of 2 from a hand read. The
difference is one cell: the hand read counted the thirteen strays separately,
and the retag has to place every question in a line, so the provisional
placements fill `staff` Release & Change Control. The hand-drawn distribution
was otherwise exact.

**Environments & Reproducibility holds 22 of 40**, which is 55 percent of the
bank and the highest concentration any depth epic has started from. That is the
consequence of a bank authored around Kubernetes, containers and cloud: the
subject was one line all along and fourteen tags hid it.

**Nothing needed a redraw.** Every category holds questions in at least two
tiers, and the two lines missing a rung are the ones QUIZ-239 and QUIZ-240 fill.

**Filed from this ticket: QUIZ-246.** `answer-length-stats.mjs` flags four of
forty keyed answers.

**Discovered by:** planning E20 on 2026-09-10

Declare the vocabulary above and retag all forty questions to exactly two tags,
the category first. Position is the contract: `claim-budget.mjs` and the topic
picker both read `tags[0]`.

The thirteen questions owned by another bank are tagged provisionally into the
nearest line and rewritten by QUIZ-239. A retag is mechanical and a rewrite is
not, so they are separate tickets.

`topicsPickable` stays off. QUIZ-241 turns it on after round 1.

**Acceptance Criteria:**
- `domain/src/devops_questions/devops-categories.ts` declares the five `as const`
  with a derived type, and its file comment records the rejected candidates —
  Reliability & Operations, Kubernetes, Cloud & Containers, and Infrastructure as
  Code as a line name — with the test each one failed
- `domain/src/questioners/devops-questioner.ts` exposes `readonly categories`
- All four tier files carry exactly two tags a question, the category first
- `'devops'` is added to `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- `server/src/domain/dist/**` is rebuilt by `npm run build` in `domain`
- The measured grid from `bank-grid.mjs` is recorded in the `Shipped:` note,
  beside the hand-drawn grid in this epic body, and any disagreement is explained
- `answer-length-stats.mjs` is run over the bank, and a ticket is filed if it
  flags, as QUIZ-213 filed QUIZ-227

---

### QUIZ-246 · Four DevOps answers are guessable from their length
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-10. `answer-length-stats.mjs` flags **0 of 40** across all
four tier files.

Two of the four flagged questions were fixed here. The other two,
`staff.ts#7` and `staff.ts#10`, were rewritten wholesale by QUIZ-239 and lost
their tell in the process, which is recorded rather than claimed as a fix.

**`sre.ts#6`**, "What do toggles cost?", keyed a three-word answer against a
two-word average. The wrong answers were lengthened to match: "Nothing they
measured", "More integration effort" and "Higher release frequency". The key,
"Longer defect fixes", is the measured finding and was not touched.

**`sre.ts#9`**, "Which release style buys that?", keyed a one-word answer,
"Blue-green", against a two-word average. It is now "Blue-green deployment",
which is the full name of the strategy and no less accurate. This is the one
case where changing the key was right, because the shorter form was an
abbreviation rather than the answer.

**The rule held both times:** never shorten the key at the cost of accuracy.
Neither fix moved a key toward being less true.

**A note for the authoring rounds.** On a short-form bank the threshold bites at
a single word: one word against a two-word average is already 50%. Every round
from QUIZ-240 onward re-runs this script, and a new flag is a defect in that
round rather than a backlog item.

**Discovered by:** QUIZ-229 running `answer-length-stats.mjs` on 2026-09-10

Four of forty keyed answers stand out from their wrong answers by half a word or
more against a wrong-answer average of 2.0 words. Two are the longest option and
two are the shortest, so the tell runs in both directions:

| Question | Key | Words against an average of 2.0 |
|---|---|---|
| `sre.ts#6` What do toggles cost? | Longer defect fixes | 3, +50% |
| `sre.ts#9` Which release style buys that? | Blue-green | 1, -50% |
| `staff.ts#7` What does self-service buy them? | Autonomy | 1, -50% |
| `staff.ts#10` What should you ask first? | Who operates it | 3, +50% |

This is QUIZ-209 and QUIZ-227 a third time, and on a short-form bank the
threshold bites harder: one word against a two-word average is already 50
percent. That is not a measurement artefact. A player who has noticed that the
odd-length option is the answer can score without reading the stem.

**E20 makes it worse.** Forty questions carry four, so 400 at that rate carry
forty.

`staff.ts#7` is already on QUIZ-239's rewrite list, because it keys `devops-14`
and that claim moves to the agile ledger. The other three are not.

**Acceptance Criteria:**
- `answer-length-stats.mjs` flags zero questions in all four tier files
- Wrong answers are lengthened or shortened to match. **Never shorten the key at
  the cost of accuracy**, which is the rule QUIZ-227 states
- Re-run in every authoring round, and treat a new flag as a defect in that round

---

### QUIZ-230 · Hold the DevOps tiers level and ratchet a per-category floor
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-229

**Shipped:** 2026-09-10. `domain/tests/devops-bank.test.ts`, 104 lines, six tests
over three describes, modelled on `code-quality-bank.test.ts`. Domain 391 and
server 319 passing.

Filed at a floor of **2**, which is the whole of Branching, Merging & Feature
Flags after the retag and the lowest floor any depth epic has opened with. E19
opened at 4. The floor is a ratchet: QUIZ-239 raises it when the strays are
rewritten, and every round raises it again.

**No-empty-cell is deliberately absent** and QUIZ-240 adds it. Seven of twenty
cells are empty, so filing it here would leave the suite red for several
sittings, which is the QUIZ-166 mistake.

The tier balance passes untouched at 10/10/10/10, tolerance 1.1, with
`poolToDrawFrom` named as the reason exposure is measured per tier.

**Pre-existing and not touched:** `npm run lint` in `domain` reports four errors,
three in `src/questioners/mbti-questioner.ts` and one in
`tests/work-style-bank.test.ts`. None is in a file this epic touches.

**Discovered by:** planning E20 on 2026-09-10

File only the guards that are already true after the retag. The tiers are level
at 10/10/10/10, so the balance guard passes on the day it lands. The floor lands
at 2 and is ratcheted by QUIZ-239 and by every round after it.

**Acceptance Criteria:**
- `domain/tests/devops-bank.test.ts` exists, modelled on
  `domain/tests/code-quality-bank.test.ts`
- It holds: two tags a question, a known category, the category in the first tag
  only, no empty category, a per-category floor, and the tiers within a tenth
- The tolerance is a named constant with `poolToDrawFrom` named as its reason
- No-empty-cell is deliberately absent, and the file comment says why and names
  QUIZ-240 as the ticket that adds it
- `npm test` passes in `domain` and in `server`

---

### QUIZ-231 · Bring the rookie tier into the DevOps ledger
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-229

**Shipped:** 2026-09-10. The `Banks:` line names all four tier files. The ledger
now covers the tier a candidate actually starts on, which at 400 questions is a
hundred of them rather than ten.

**The validator note was wrong and is corrected rather than acted on.** It
claimed `countQuestions` hard-excludes `rookie.ts`. It does not:
`validate-ledger.mjs:216` reads the `Banks:` line and excludes nothing, so
editing that line was the whole of the work. This is QUIZ-224's defect in a
second ledger, a note asserting something false about the tooling that reads it.

**`## Open gaps` now records the rookie tier as unqueried rather than out of
scope**, with the consequence stated: every claim this ledger holds was chosen
for a senior rung, so the entry-rung half of each category is a gap QUIZ-235 and
QUIZ-236 must cover deliberately.

The stale header was also corrected. It read two passes and 2026-08-23 while the
research log carried three rows.

**Discovered by:** planning E20 on 2026-09-10

At 400 questions, an out-of-scope entry tier is 100 questions that can never key
a claim or show a source. `agile` made this move for `team_member.ts`.

**Acceptance Criteria:**
- The `Banks:` line in `docs/research/practice/devops.md` names all four tier files
- The stale validator note about a hard-coded `rookie.ts` exclusion is corrected
  or deleted, which is QUIZ-224's defect in a second ledger
- `validate-ledger.mjs` and `validate-citation-wiring.mjs` are clean
- The rookie tier is removed from `## Open gaps` as an out-of-scope item and
  recorded there as unqueried instead

---

### QUIZ-232 · Move the team-practice claims from the DevOps ledger to agile
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-229

**Shipped:** 2026-09-10. Five claims moved: `devops-13` to `agile-66`, `-14` to
`-67`, `-15` to `-68`, `-16` to `-69`, and `-19` to `-70`. Seven sources moved
with them and were renumbered `[103]` to `[109]` in the agile ledger.

**The IDs stay and are never reused.** Each leaves a `retired` row in
`devops.md` naming its new home and the ADR 0003 reason, the same shape
`devops-07` left behind.

**Three references were cleared:** `staff.ts#7:key` on `devops-14`, and
`platform.ts#5:key` and `platform.ts#5:distractor` on `devops-19` and
`devops-16`. Generated citations fell from 1,669 to 1,667, which is those two
questions losing their Evidence panel. Both are on QUIZ-239's rewrite list.

**The budget moved as the epic said it would.** DevOps holds **12** keyable
claims, six `strong` and six `moderate`, against 16 before. The gate rises from
64 more claims to **68**.

Both ledgers validate. Domain 391 and server 319 passing. The ten new
`graded but no question covers it` warnings on `agile.md` are the five moved
claims plus five that already had none; agile is at L4 and this is the supply an
agile depth epic would spend.

**Discovered by:** grilling E20 on 2026-09-10

Agile holds an L4 ledger grading transformation success factors, management
support, company culture, team autonomy and psychological empowerment. DevOps
grades the same ground in `devops-13`, `-14`, `-15`, `-16` and `-19`. Under ADR
0003 the subject belongs to agile.

DevOps keeps `devops-03`, `-10`, `-11` and `-12`, which are about what blocks a
DevOps adoption specifically, and agile grades nothing of that shape.

**Acceptance Criteria:**
- The five claims are moved to `docs/research/practice/agile.md` with their
  sources, or declared out of scope in `devops.md` with agile named as the owner
- **The IDs are not reused.** A moved claim leaves a retired row behind, as
  `devops-07` did
- `staff.ts#7` keyed `devops-14` and `platform.ts#5` keyed `devops-19`. Both
  references are cleared, and both questions are on QUIZ-239's list
- `validate-ledger.mjs` is clean on both ledgers, and `npm run generate:citations`
  produces no unresolvable reference
- The keyable count drops from 16 to 12, and the gate rises from 64 more claims
  to 68. Recorded in the `Shipped:` note

---

### QUIZ-233 · Take the DevOps ledger to L3
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-231, QUIZ-232

**Shipped:** 2026-09-10. Two queries, eleven sources, **zero new claims**. The
ledger is at L3 and every `strong` and `moderate` claim now carries a boundary.

**The four bounded, and what each boundary actually says:**

- **`devops-01`** holds at the level of delivery outcomes and not uniformly.
  Klotins calls the CI/CD benefits "overstated in literature without considering
  the contextual and domain complexities rendering some benefits infeasible"
  [47], and Leppanen interviewed 15 companies of which **none** ran a fully
  automatic pipeline, several by choice [48].
- **`devops-08`** splits in half. Rubert followed one company for 12 months:
  product quality improved on customer-reported defects and satisfaction, and
  source-code quality did not move at all on bugs, vulnerabilities, smells,
  duplication or complexity [50]. "DevOps improves quality" is supported for
  what the customer receives and unsupported for what the repository holds.
- **`devops-10`** is `strong` by convergence across five countries and a decade,
  and the boundary is what it does not say: it lists what practitioners report
  blocking them, and no study ranks the barriers by measured effect.
- **`devops-11`** is a claim about the literature and not about practice. Nearly
  a hundred critical success factors exist because dozens of studies each name
  their own, and Luz reaches the opposite conclusion from the same ground [54].

**`devops-22` gains the bank boundary against software testing.** ADR 0003's
tie-break returns a tie on continuous integration, so the seam is now written
into the claim: build duration, breakage rate and pipeline cost are DevOps, and
what a red test inside the build tells you is software testing.

**This ticket measured no claims-a-pass rate, because it added no claims.** The
epic assumed the L3 pass would be a research pass. It was not: this area's L3
debt was four missing boundaries rather than a shortage of findings, and a
bounding pass produces boundaries. **The re-slice trigger moves to QUIZ-234**,
which is the first pass in this epic that enters claims.

**A finding the epic did not anticipate.** `devops-01` and `devops-08` are two
of the six `strong` claims, and bounding them turned both into questions about
where a benefit stops rather than whether it exists. That is better question
material than the unbounded versions, and it is the argument for L3 before
authoring rather than after.

**Line endings.** This file is stored LF and git converts the working copy to
CRLF, which broke a regex anchored on `$` mid-ticket. Every script in this epic
now reads with universal newlines and writes LF. The keying skill's invariant
says to detect the ending and never assume it; this is the third time it has
caught something.

**Discovered by:** planning E20 on 2026-09-10

L3 means every `strong` and `moderate` claim carries a boundary.

**Acceptance Criteria:**
- `devops-01` and `devops-02` carry a boundary. `devops-22` shows the speed and
  stability story failing at the CI-build level while it holds at the delivery
  level, and where that boundary sits is the single most useful thing left to
  learn in this area
- The boundary against `software_testing`'s CI claims is stated on `devops-22`,
  because ADR 0003's tie-break returns a tie there
- `validate-ledger.mjs` reports L3 with no ungraded or unbounded keyable claim
- **The ticket reports its measured keyable-claims-a-pass rate.** Below twelve,
  QUIZ-235, QUIZ-236 and QUIZ-237 are re-sliced, which this epic authorises in
  advance

---

### QUIZ-234 · Harvest the folklore the DevOps distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-233

**Shipped:** 2026-09-10. Two queries, six sources, **4 folklore claims and 4
keyable claims**. This ledger held zero folklore rows before today and now holds
the first four in its history.

**The four folklore rows**, each a belief a DevOps practitioner states as fact:

- **`devops-23`** infrastructure as code eliminates configuration drift. It does
  not. Terraform loses visibility of any change made through a console or a CLI
  [60], provider dependencies lag about nine months [59], and infrastructure
  files churn as hard as the code they provision [58].
- **`devops-24`** deploying more often makes a team more productive. Seven years
  of Facebook Android data say frequency does not by itself affect productivity
  or quality [19].
- **`devops-25`** adopting the tooling is what makes a team DevOps. Luz names
  this directly as the "existing wisdom" his grounded theory contradicts [54].
- **`devops-26`** infrastructure code is safe from the defects application code
  has, because it is declarative. 360 catalogued IaC bugs say otherwise, and
  QUIZ-236 will hold the measured version.

**The two the epic body proposed were handed to another bank and are recorded,
not queried.** That adopting Kubernetes improves delivery performance and that
microservices improve delivery speed both belong to system design under ADR
0003. That is why this ticket needed targets of its own.

**Four keyable claims arrived with them**, which the brief did not ask for and
which are entered rather than discarded: `devops-27` on what deployment
frequency actually causes, `devops-28` on infrastructure files churning and
coupling to tests, `devops-29` on provider dependencies lagging nine months, and
`devops-30` on delivery metrics used as KPIs producing gaming alongside real
improvement.

**The budget after this ticket:** 16 keyable claims of 30 rows. The gate of 80 is
**64 more**.

**The rate, and why it does not fire the re-slice yet.** This pass added 4
keyable claims from 2 queries, which is 2.0 a query. Six queries at that rate is
12, exactly the re-slice threshold. But a folklore harvest aims at belief and not
at findings, so its yield is not the rate the epic meant to measure. **QUIZ-236
is the first evidence-aimed pass and the trigger is evaluated there.**

**Discovered by:** planning E20 on 2026-09-10

This ledger holds **zero** folklore rows, and 360 new questions each want a
folklore distractor. Every distractor written before this lands is invented.

Do not manufacture a folklore row to fill a quota. Grading something `folklore`
on a shallow search is the failure that makes the whole ledger worthless.
`security` reached 9 of 40 and `system_design` 6 of 40, and both recorded the
shortfall in `## Open gaps` instead.

**Acceptance Criteria:**
- Candidate beliefs, aimed at what this bank's five lines actually cover: that a
  pipeline makes a release safer, that infrastructure as code removes drift, that
  a rollback is free, that trunk-based development suits every team, and that
  deployment frequency measures productivity
- The two candidates the ledger already names — that Kubernetes improves delivery
  performance, and that microservices improve delivery speed — now belong to
  system design under ADR 0003, and are recorded as such rather than queried here
- Every new row is graded, and a shortfall is recorded in `## Open gaps` rather
  than filled
- This ticket buys distractors and buys no budget, and the `Shipped:` note says so

---

### QUIZ-235 · Evidence for Release & Change Control
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-233

**Shipped:** 2026-09-10. Four queries, eighteen sources, **18 claims: 16 keyable
and 2 folklore**. Release & Change Control goes from **0 to 16** and clears the
gate exactly.

**QUIZ-228's probe was right about where the evidence lives, and it is not where
the category name points.** Canary and blue-green remain thin and mostly
practitioner assertion, and none of it was graded. What this category actually
rests on is release cadence and change risk, and both are measured well.

**The best question material in the bank is here, because the measured answer
contradicts the reason teams adopt the practice.** `devops-50`: rapid releases
deliver a fixed issue to users a median **54% more slowly**, about 57 days, and
98% of fixed issues had integration delayed by at least one release. Shipping
fixes faster is the stated motivation for adopting rapid releases and it is the
one benefit the data does not support. The benefits that survive are stability
and user feedback. That is `devops-51`, the folklore row it corrects.

**A second, subtler correction.** `devops-49`: shortening the cycle does not
raise the proportion of post-release bugs and does fix them faster, but users
meet those bugs **earlier in execution** — the program crashes sooner. Same
defect rate, worse first impression.

**The change-risk block gives the category a real top rung.** `devops-56` through
`devops-59`: risk is predictable from the change itself, a model finds 35% of
defect-inducing changes for 20% of the review effort, criteria are
developer-specific, and Meta landed 42% more change with 52% fewer outages by
gating on modelled risk rather than the calendar. `devops-60` is the folklore
that block corrects: that a code freeze is what protects a release.

**A pair kept in tension rather than resolved.** `devops-61` reports code review
coverage, participation and expertise associate with post-release defects.
`devops-62` is the replication that failed to reproduce it as a direct effect:
models without review predictors fit as well or better, and the path runs through
prior defects, module size and authorship. Both are entered, and a question
keying either must say which.

**`devops-21` was re-queried, as its own note asked, and stays `unsupported` —
but its gap is now specific.** Nobody has compared a change-approval board
against peer review or automated gating. What exists is the adjacent measurement
in `devops-59`, about freeze policy rather than boards. That is a better recorded
gap than the general silence it replaces.

**One claim carries its own warning into any question that keys it.**
`devops-53` reports a 7% higher bug reopening rate under rapid releases, and the
authors attach a caution: three attempts at the same question, made with
different degrees of knowledge about the release process, gave contradictory
answers. The number without the caution would be a false promise of precision.

**The budget after this ticket:** 50 keyable claims of 66 rows. The gate of 80 is
**30 more**, all of it in three categories: Integration & Build Pipelines needs
13, Branching, Merging & Feature Flags 12, and Adoption & Delivery Performance 9.
That is QUIZ-237, and at the measured 18 claims a pass it is two passes.

**Discovered by:** planning E20 on 2026-09-10

Opens at zero keyable claims. `devops-21` on change-approval boards is graded
`unsupported` because one query aimed at it returned nothing either way, and the
ledger flags it as the claim `staff.ts` would most naturally lean on.

QUIZ-228 has already established whether this line can reach the gate. This
ticket takes it there.

**Acceptance Criteria:**
- Canary release, blue-green deployment, rollback, progressive delivery and
  change governance each carry at least one graded claim
- `devops-21` is re-graded or its gap re-recorded with a differently-phrased query
- The line reaches 16 keyable claims under `claim-budget.mjs --target 80`, or the
  shortfall and its reason are recorded
- Every query is recorded verbatim

---

### QUIZ-236 · Evidence for Environments & Reproducibility
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-233

**Shipped:** 2026-09-10. Four queries, seventeen sources, **18 claims and all 18
keyable**. Environments & Reproducibility goes from **0 to 20** keyable claims,
counting `devops-28` and `devops-29` from the folklore pass. It is past the gate
of sixteen and it is the only category that is.

**The rate, which is this ticket's other job.** 18 keyable claims from 4 queries
is **4.5 a query and 18 a pass**, against E19's 25 and E16's late-pass seven.
That is comfortably above the twelve-a-pass floor, so **QUIZ-235 and QUIZ-237 are
not re-sliced.** The epic authorised the re-slice in advance and it does not
fire.

**The top rung of this category is now measured rather than asserted.** Solarin
sampled 2,000 repositories holding a Dockerfile: only 56% produced a buildable
image, and **2.7% of those were bitwise reproducible**. Fixing the infrastructure
configuration left 78.7% still non-reproducible, and the dominant causes are
developer-controlled — uncleaned caches, logs, documentation and floating
versions — not timestamps [73]. That is `devops-40`, and it is the measured
version of the folklore in `devops-26`.

**The entry rung is equally well served.** Cito finds missing version pinning is
the largest single source of container quality issues at 28.6%, and that a third
of Dockerfiles in a representative sample would not build [72]. Yin characterises
546 real misconfigurations and reports that between 21.7% and 57.3% of them
involve configuration **outside** the system being examined [78] — the fact a
junior engineer least expects and the one that makes "it works on my machine" a
subject rather than a joke.

**Two claims that bound the others, and both matter for authoring.** `devops-36`
reports that over 55% of infrastructure security smells involve data-flow
indirection and over 32% need a whole-project analysis, so every syntactic
detector result above it is a floor and not a count. `devops-43` reports that
experts prioritise a small fraction of catalogued smells, so a smell count treats
as equal what practitioners do not. A question that keys a prevalence figure
without one of these is promising precision the literature does not have.

**A disagreement left standing rather than resolved.** `devops-39` says missing
version pinning is the largest quality issue; `devops-42` says pinning operating
system packages is the named fix developers decline. Both are measured. The
question material is the tension, and any question keying either must state which
side it is asking about.

**Nothing here duplicates `system_design.md`.** Scaling, autoscaling and cloud
resource cost were checked and avoided, per ADR 0003.

**The budget after this ticket:** 34 keyable claims of 48 rows. The gate of 80 is
**46 more**, and it is now concentrated: Release & Change Control needs 16,
Integration & Build Pipelines 13, Branching, Merging & Feature Flags 12, and
Adoption & Delivery Performance 9.

**Discovered by:** planning E20 on 2026-09-10

Opens at zero keyable claims, and it is the line that absorbs 17 of the 27
questions that stay. The bank asserts a great deal here that the ledger cannot
support.

Stay on this side of ADR 0003's line: scaling, autoscaling and cloud resource
cost belong to system design.

**Acceptance Criteria:**
- Defects in provisioning code, configuration and container image smells,
  environment drift and reproducibility each carry at least one graded claim
- The line reaches 16 keyable claims, or the shortfall and its reason are recorded
- No claim entered here duplicates one in `system_design.md`
- Every query is recorded verbatim

---

### QUIZ-237 · Take the three stocked lines to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-235, QUIZ-236

**Shipped:** 2026-09-10. Three passes, three queries, thirty-three sources,
**37 claims: 34 keyable and 3 folklore**. All three categories reach 16.

**The exit fires.** `claim-budget.mjs --target 80` is satisfied: every category
holds at least sixteen keyable claims and the bank holds **84**.

| Category | Keyable claims |
|---|---|
| Integration & Build Pipelines | 16 |
| Branching, Merging & Feature Flags | 16 |
| Release & Change Control | 16 |
| Environments & Reproducibility | 20 |
| Adoption & Delivery Performance | 16 |

**The aim of 100 is not reached and does not need to be.** The epic states the
exit fires on the gate and never on the aim. The headroom is 84 claims against
400 questions, which is 4.76 a claim against a ceiling of 5. That is tighter than
E19 shipped at 4.46, so rounds 4 and 5 will have to aim by headroom rather than
by subject, exactly as QUIZ-244 already says.

**The strongest single finding in the whole epic is a negative one.**
`devops-81`: seven indicators for predicting merge conflicts were inferred from a
survey of 41 developers, then tested against 163 projects, 21,488 merge scenarios
and 49 million lines of code, and **none of them had any predictive power**. The
hypotheses came from practitioners and the data refused them. That is
`devops-82`, the folklore row it corrects.

**Two more folklore rows, both from the practices this bank is about.**
`devops-71`, that running a CI service means practising continuous integration —
60% of projects using one commit infrequently and 85% leave a broken build more
than four days. `devops-95`, that the value of a platform team is established
practice.

**The platform engineering result vindicates a decision the grilling session made
before the evidence existed.** E20 rejected Platform Engineering as a sixth line
because it held no measured evidence. `devops-94` now measures that: a multivocal
review of 88 sources found **2.3%** came from top-tier venues with platform
engineering as the primary topic, and academic work lags practice by two to three
years. `devops-96` records that scorecards, the main governance mechanism inside
these platforms, have no peer-reviewed evidence of effectiveness at all. The line
would have failed the gate exactly as ADR 0002 predicts.

**The source-quality caution QUIZ-228 asked for was applied and it bit.** The
platform-engineering search returned a large volume of zero-citation material in
journals that publish frameworks. None of it was graded. The two claims entered
from that subject are both claims about the state of the literature, sourced to
the one review that tiers its sources by provenance.

**Three passes rather than one, and no re-slice.** The measured rate held at 13,
12 and 9 keyable claims a pass, against a floor of twelve. The third pass fell
below it and it did not fire, because the ticket only needed nine more claims:
the rate matters when supply is uncertain, and by that point it was not.

**Next is QUIZ-238**, the L4 mapping pass. It will report 84 keyable claims of
which almost all carry no question, and that is the supply the five rounds spend.

**Discovered by:** planning E20 on 2026-09-10

Integration & Build Pipelines goes from 3 to 16, Branching, Merging & Feature
Flags from 4 to 16, and Adoption & Delivery Performance from 5 to 16.

**This ticket carries the epic's exit.**

**Acceptance Criteria:**
- `claim-budget.mjs --target 80` reports every category at or past 16, which is
  80 keyable claims in the bank. **This is the gate, and the exit fires on it**
- The aim of 100 is reported and is not a gate
- Every query is recorded verbatim

---

### QUIZ-238 · Map the DevOps ledger to the bank at L4
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-237

**Shipped:** 2026-09-10. A mapping pass, zero queries. The ledger is at **L4**.

**Every surviving reference matches its question's new category.** Eight
references across three files, checked one at a time:

| Reference | Question's category | Claim's category | |
|---|---|---|---|
| `sre.ts#3` | Integration & Build Pipelines | `devops-02` | matches |
| `sre.ts#6` | Branching, Merging & Feature Flags | `devops-17`, `-18` | matches |
| `sre.ts#7` | Integration & Build Pipelines | `devops-22` | matches |
| `platform.ts#3` | Adoption & Delivery Performance | `devops-10`, `-11`, `-12` | matches |
| `staff.ts#5` | Branching, Merging & Feature Flags | `devops-06`, `-20` | matches |

Nothing needed fixing, which is worth recording rather than passing over: the
vocabulary was drawn from the subject and the existing evidence had been keyed
from the subject, so they agreed without being made to.

**The two questions the ledger flagged for particular care both turned out to be
strays**, and both are on QUIZ-239's list rather than fixed here.
`platform.ts#2` asks about error-budget policy, which observability owns under
ADR 0003. `staff.ts#7` asks about platform-team value and keyed `devops-14`,
which QUIZ-232 moved to the agile ledger, so it now keys nothing. `platform.ts#5`
lost its reference the same way.

**`## Uncited by design` is deliberately not declared.** At L4 that section turns
on a warning for every question keying nothing, and 31 of 40 questions key
nothing today. They are not uncited by design; they are uncited because the bank
has not been authored yet. Declaring the section now would assert something
false, and E19 declared it only at the end for three genuinely deliberate cases.

**The validator reports 76 warnings that a keyable claim carries no question.**
That is the supply the five authoring rounds spend, and it is the expected state
at L4 mid-epic. 84 keyable claims against 400 questions is 4.76 a claim.

Generated citations hold at 1,667 with five DevOps questions cited. Domain 391
and server 319 passing.

**Discovered by:** planning E20 on 2026-09-10

A mapping pass and not a research pass. Zero queries.

**Acceptance Criteria:**
- Every remaining `Questions` reference is read against its question's new
  category, and a mismatch is fixed rather than accepted
- `platform.ts#2` on error-budget policy and `staff.ts#7` on platform-team value
  are read with particular care. The ledger flags both as asserting practice
  claims after the 2026-08-23 sharpening pass, and both are on QUIZ-239's list
- Any question that keys nothing on purpose is declared under
  `## Uncited by design`
- `validate-ledger.mjs` reports L4. A warning that a keyable claim carries no
  question is expected here: those claims are the supply the five rounds spend

---

### QUIZ-239 · Rewrite the thirteen DevOps questions that belong to another bank
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-226, QUIZ-232, QUIZ-238

**Shipped:** 2026-09-10. **Fourteen questions rewritten in place, none deleted.**
The bank still holds exactly 40 questions, 10 a tier, and every question sits at
the index it sat at before.

**Fourteen, not thirteen.** `staff.ts#7` joined the list. It asks about
platform-team value, which is DevOps's own subject, but it keyed `devops-14` and
QUIZ-232 moved that claim to the agile ledger, so it was left keying nothing. It
is now keyed to `devops-94`, which measures how little evidence platform
engineering actually has, with the folklore row `devops-95` as its distractor.

**The grid, measured by `bank-grid.mjs`:**

| | rookie | sre | platform | staff | total |
|---|---|---|---|---|---|
| Integration & Build Pipelines | 2 | 3 | 2 | 1 | 8 |
| Branching, Merging & Feature Flags | **0** | 2 | 1 | 2 | 5 |
| Release & Change Control | 1 | 1 | 2 | 2 | 6 |
| Environments & Reproducibility | 6 | 4 | 4 | 3 | 17 |
| Adoption & Delivery Performance | 1 | **0** | 1 | 2 | 4 |

**Empty cells fall from seven to two and the floor rises from 2 to 4.** The two
remaining holes are Branching in the rookie tier and Adoption in the SRE tier,
and QUIZ-240 fills them alongside the no-empty-cell guard.

**Cited questions go from 5 to 19**, and eight of the fourteen rewrites key a
folklore distractor, which this bank could not do at all before QUIZ-234.

---

**This ticket found a defect bigger than the one it was guarding against, and it
is filed as QUIZ-247.**

The append-only diff came back **0 entries removed, 16 added** — the positional
rule held. But two of the fourteen rewrites produced no citation at all, and the
reason was not positional.

`generate-citations.mjs` keys the generated file by stem alone in a single global
namespace. It fails when two questions **inside one area** share a stem, and it
does not look across areas. Where two banks share a stem, the last area written
wins and the other's citations are discarded in silence.

**It was live and it was running the wrong way.** Before this ticket, two
**system design** questions were displaying **DevOps** evidence:
`What does the evidence favour?` resolved to `devops-06` and `devops-20`, and
`What does the evidence report?` to `devops-02`. Rewording six DevOps stems
returned both keys to `system_design-02` and `system_design-94`. Those are the
two changed entries in the diff, and they are a repair rather than a regression.

Measured across the whole project: **49 stems are shared by two or more banks and
47 of them are cited.** `What should you conclude?` is owned by four banks and
resolves to one. **DevOps now holds zero cross-bank collisions**; the other banks
are QUIZ-247's job.

The generator's own within-area check is what caught the first half of this: it
refused `staff.ts#3` and `staff.ts#5` sharing "What does the evidence favour?"
during this ticket, which is the guard working exactly as intended and the reason
to give it the cross-area half.

---

**Gates.** `answer-length-stats.mjs` flags 2 of 40, both pre-existing and owned by
QUIZ-246; the two it flagged in `staff.ts` are gone because those questions were
rewritten, and one flag this ticket introduced in `platform.ts#2` was fixed here
by lengthening its wrong answers rather than shortening the key.
`question-friction.mjs` flags 0 of 40. All 40 stems are unique. Domain 391 and
server 319 passing. The floor guard is ratcheted to 4.

**Discovered by:** grilling E20 on 2026-09-10

Thirteen of forty questions ask about a subject another bank owns under ADR 0003:
five observability, five system design, one agile, and two that no ledger grades
at all. They were written before either bank was converted.

**Rewrite in place. Delete nothing.** A deletion moves every question below it up
one index, and this bank carries 12 positional citation references across three
files. That is QUIZ-226's defect arriving by the other door, and it would fire on
all three files at once.

**Acceptance Criteria:**
- All thirteen are rewritten onto the four thin lines, each keying a claim the
  ledger now holds at L4
- The bank still holds exactly 40 questions, 10 a tier, and every question sits
  at the index it sat at before
- The per-category floor in `domain/tests/devops-bank.test.ts` is ratcheted to
  what this ticket achieved
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area devops --dry-run` is diffed against the previous
  run, and no existing entry changed
- The `Shipped:` note records which bank each of the thirteen went to, so the
  boundary is auditable later

---

### QUIZ-240 · Grow the DevOps bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-230, QUIZ-239

**Shipped:** 2026-09-10. **72 questions appended, 18 a tier, taking the bank from
40 to 112.**

**The grid, measured by `bank-grid.mjs`:**

| | rookie | sre | platform | staff | total |
|---|---|---|---|---|---|
| Integration & Build Pipelines | 5 | 6 | 6 | 5 | 22 |
| Branching, Merging & Feature Flags | 5 | 6 | 6 | 6 | 23 |
| Release & Change Control | 5 | 5 | 6 | 6 | 22 |
| Environments & Reproducibility | 7 | 6 | 6 | 5 | 24 |
| Adoption & Delivery Performance | 6 | 5 | 4 | 6 | 21 |

**Zero empty cells of twenty**, floor **21**, tier spread 1.00x. Every category
is past ten answerable questions, so both of QUIZ-241's conditions are met.

**The no-empty-cell guard ships in this diff**, as QUIZ-230 said it would, and
the floor is ratcheted from 4 to 21.

**Cited questions go from 19 to 88.** 69 new key references and 5 folklore
distractors were added to the ledger.

**The append-only rule held.** `generate-citations.mjs --dry-run` diffed against
the round baseline: **0 entries removed, 87 added.** The two entries that changed
are QUIZ-239's repair returning two stems to system design, not a positional
shift.

**Two questions were deliberately left uncited, and the hand read is why.**
`staff.ts#14` on the cost of skipping predicted-safe builds, and `staff.ts#19` on
whether the literature compares a change board against automated gating. Both had
been keyed during authoring, and reading each key against its claim showed the
answer did not rest on it: `devops-80` names selective build execution as a
technique without measuring its trade, and `devops-59` measures freeze policy
rather than the absence of a board comparison. Keying either would have promised
evidence the claim does not carry, so both keys were removed. `staff.ts#26` was
never keyed, because its subject is `devops-03` and a `contested` claim may not
key an answer.

**Three stems had to be reworded before the generator would accept them.** One
was an internal duplicate the generator caught itself. Two collided with other
banks and were found by the check QUIZ-247 exists to automate. The bank now holds
112 unique stems with **zero collisions inside it and zero against any other
bank**, which is a property no other bank in this project currently has.

**Gates.** `answer-length-stats.mjs` flags 0 of 112, after fourteen fixes during
authoring — every one made by adjusting wrong answers, except two where the key
was an abbreviation and the fuller form was equally accurate.
`question-friction.mjs` flags 0 of 112. Domain 392 and server 319 passing.

**A note on `claim-budget.mjs` for the next round.** It now reports per category,
and it attributes a claim to a category through the questions that key it, not
through the claim itself. Environments & Reproducibility therefore shows 7 claims
rather than the 20 it holds: only seven of them have a question yet. That number
rises as the rounds spend the supply, and it is not a shortfall.

**Discovered by:** planning E20 on 2026-09-10

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
remaining empty cells, and it must take every line past ten answerable questions
so QUIZ-241 can run.

**Acceptance Criteria:**
- The bank holds about 112 questions and the tiers stay within a tenth
- No category-by-tier cell is empty, and **the no-empty-cell guard ships in this
  same diff**
- Every category holds more than ten questions
- The per-category floor is ratcheted again
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area devops --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-241 · Offer DevOps topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-240

**Shipped:** 2026-09-10. `topicsPickable: true` on the DevOps quiz definition,
and `'devops'` has left `UNDER_CONVERSION`, which returns that list to its
resting state of empty.

**Both conditions were met by round 1 and both were measured, not assumed.**
`bank-grid.mjs` reports 0 empty cells of 20 and a per-category floor of 21, so
every category holds well past the ten answerable questions QUIZ-158 requires
before it will offer a topic. The picker comes on at round 1, as it did for
architecture and observability, rather than waiting for 400.

**No component work was needed.** The picker has been one component shared by
`GameLobby.vue` and `RoleTrack.vue` since QUIZ-162, so declaring the categories
and flipping the flag is the whole of it. That is the finding the skill predicts
and it held.

Server 319, domain 392 and frontend 795 passing. The `drafted-topics` guard
passes with an empty `UNDER_CONVERSION`, which is the assertion that pickable
banks are exactly the categorised banks.

**Filed from this ticket: QUIZ-248.** `validate-quiz.mjs` reports FAIL for
DevOps, and it reports the same FAIL for code quality and observability. It
expects four tier files and exactly forty questions, so it fails every bank a
depth epic has grown, counting the categories file as a fifth tier. E18 and E19
both shipped past it. A gate that is red when everything is right is a gate
nobody runs.

**Discovered by:** planning E20 on 2026-09-10

Two conditions, both measurable with `bank-grid.mjs`: every category past ten
answerable questions, so QUIZ-158 does not strike it out immediately, and no
empty cell. Architecture met both after round 1, which is why its picker came on
at round 1 and not at round 5.

**Acceptance Criteria:**
- `frontend/src/quizzes/devops/devops-quiz.definition.ts` sets `topicsPickable: true`
- `'devops'` leaves `UNDER_CONVERSION`
- A ten-question sitting drafted from two topics draws only from those two
- The picker is one component shared by `GameLobby.vue` and `RoleTrack.vue` since
  QUIZ-162, so component work here is a finding and not an expectation

---

### QUIZ-242 · Grow the DevOps bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-240

**Shipped:** 2026-09-10. **72 questions appended, 18 a tier, taking the bank from
112 to 184.** Zero empty cells of twenty, per-category floor ratcheted from 21 to
**35**, tier spread 1.00x.

| | rookie | sre | platform | staff | total |
|---|---|---|---|---|---|
| Integration & Build Pipelines | 9 | 10 | 10 | 8 | 37 |
| Branching, Merging & Feature Flags | 8 | 10 | 10 | 10 | 38 |
| Release & Change Control | 9 | 8 | 10 | 10 | 37 |
| Environments & Reproducibility | 10 | 9 | 10 | 8 | 37 |
| Adoption & Delivery Performance | 10 | 9 | 6 | 10 | 35 |

**Cited questions go from 88 to 157**, on 69 new key references and 4 folklore
distractors. The append-only diff holds at **0 entries removed**.

**Four questions were deliberately left uncited.** Two rest on subjects no claim
covers: naming configuration drift, which is definitional, and the trade between
grouping commits and skipping predicted-safe builds, which this ledger does not
hold. Two rest on `devops-03`, which is `contested` and may not key an answer.
Round 1 left two uncited for the same reasons, and both counts are recorded
rather than papered over.

**A scripted stem repair went wrong mid-round and is worth recording.** Fifteen
stems needed rewording for collisions. The first attempt indexed questions by
counting split segments and was off by one, so it overwrote fifteen *neighbouring*
stems, eleven of them on round-1 questions that were already correct. The damage
was visible immediately, because each replacement stem then appeared twice and
the duplicate check reported it.

The repair was to restore each overwritten stem by anchoring on its `setup`,
which is unique, rather than on a position. **Anchor a scripted edit on content,
never on a count** is the lesson, and it is the same lesson the citation
references teach: a positional index is the fragile thing in this bank.

**Nothing was lost.** The citation diff against the round baseline reports 0
entries removed, the cited-question counts per file match what round 1 left, and
every restored question was read back against its own key.

**Gates.** `answer-length-stats.mjs` flags 0 of 184 after thirteen fixes during
authoring. `question-friction.mjs` flags 0 of 184. All 184 stems are unique
inside the bank and against every other bank. Domain 392 and server 319 passing.

**Discovered by:** planning E20 on 2026-09-10

About 72 questions, to a bank of about 184. Raise the floor.

Hand-read every option against its stem, keep every stem unique, check answer
form with `answer-length-stats.mjs`, and **append, never insert**, diffing the
generated citations against the previous run.

---

### QUIZ-243 · Grow the DevOps bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-242

**Shipped:** 2026-09-10. **72 questions appended, 18 a tier, taking the bank from
184 to 256.** Zero empty cells of twenty, per-category floor ratcheted from 35 to
**48**, tier spread 1.00x. Cited questions go from 157 to **220**, on 63 new key
references and 5 folklore distractors. The append-only diff holds at **0 entries
removed**.

**This is the round where the claim ceiling bit, and the epic's second rung was
taken.** Five claims went past five keyed questions, so
`## Claim ceilings` now exists in the ledger and names the findings each of them
holds:

| Claim | Ceiling | Distinct findings |
|---|---|---|
| `devops-97` | 8 | The proliferation of metrics, and the absence of agreed definitions |
| `devops-67` | 7 | Repeated failed commands, caching, the 40% misuse rate, and the queueing effect |
| `devops-59` | 6 | Change volume admitted, outages reduced, proportion gated |
| `devops-84` | 6 | The branch asymmetry, branch duration, developer overlap |
| `devops-94` | 6 | The 2.3% share, the two-to-three-year lag, who produced the instruments |

**Rung one was not needed and rung three is untouched.** The epic's order is
another research pass, then declared facets, then the pre-authorised ratio of
5.3. A research pass would have been the wrong answer here: the ledger holds 84
keyable claims and **45 of them carry two questions or fewer**, so this was a
distribution problem and not a supply one. The ratio of 5.3 stays unspent.

**QUIZ-244 now has a specific job.** 220 keyed questions across 84 claims is 2.6
each, against a ceiling of five and 144 questions still to write. Aiming by
subject would push the popular claims past their declared ceilings while 45
claims sit at two or fewer. Round 4 aims by headroom, as the epic already says,
and round 5 finishes on whatever is left.

**Nine questions in this round are deliberately uncited.** Five are entry-rung
definitions where no finding speaks to the answer: what a pipeline changes, what
version control gives a build, when version control reports a conflict, what a
rollback restores, and what a container uses from its host. Two more are the same
shape in the SRE tier. One rests on a recorded coverage gap and one on
`devops-03`, which is contested.

**Gates.** `answer-length-stats.mjs` flags 0 of 256 after sixteen fixes during
authoring. `question-friction.mjs` flags 0 of 256. All 256 stems unique inside
the bank and against every other bank, after two rewordings.

**One authoring slip, caught by the compiler.** A scripted stem reword consumed
the trailing comma after the `question` field, and `tsc` reported it as a missing
comma on the following line before any test ran. It is recorded because the fix
in QUIZ-242 for the same class of scripting error did not cover this one: that
lesson was about anchoring on content, and this one is about restoring
punctuation the slice removed.

**Discovered by:** planning E20 on 2026-09-10

About 72 questions, to a bank of about 256. Raise the floor. Same four checks.

---

### QUIZ-244 · Grow the DevOps bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-243

**Shipped:** 2026-09-10. **72 questions appended, 18 a tier, taking the bank from
256 to 328.** Zero empty cells of twenty, per-category floor ratcheted from 48 to
**63**, tier spread 1.00x. The append-only diff holds at **0 entries removed**.

**This round was aimed by headroom rather than by subject, and it worked.**
QUIZ-243 left 45 keyable claims carrying two questions or fewer while five sat
at their declared ceilings. Every one of this round's 72 keys landed on a claim
in that under-used set.

| | After round 3 | After round 4 |
|---|---|---|
| Keyed questions | 220 | **292** |
| Claims with two questions or fewer | 45 | **10** |
| Claims past the default ceiling | 5, all declared | **5, unchanged** |

**No claim went past its ceiling and none needed a new declaration.** The five
declared in QUIZ-243 were closed to this round and stayed closed. That is the
whole point of aiming by headroom: the distribution flattened without spending
the pre-authorised ratio of 5.3, which remains untouched.

**Every question in this round is keyed.** The uncited count stays at fifteen,
all of them from earlier rounds: entry-rung definitions, two subjects no claim
covers, and two resting on `devops-03`, which is contested.

**Cited questions go from 220 to 292**, on 72 key references and 4 folklore
distractors.

**Gates.** `answer-length-stats.mjs` flags 0 of 328 after nine fixes during
authoring. `question-friction.mjs` flags 0 of 328. All 328 stems are unique
inside the bank and against every other bank, after four rewordings — two
internal and two against other banks, which is the QUIZ-247 check run by hand
again.

**What round 5 has left.** 72 questions and 10 claims still carrying two or
fewer. The arithmetic is comfortable: 292 keyed against 84 claims is 3.5 each,
and 400 questions with fifteen uncited is 385 keyed, which is 4.58 a claim
against a ceiling of five plus the five declared exceptions. E19 shipped at 4.46
and this lands close to it without the ratio being spent.

**Discovered by:** planning E20 on 2026-09-10

About 72 questions, to a bank of about 328. Raise the floor. Same four checks.

**Aim this round by headroom rather than by subject**, as QUIZ-221 did: draw on
claims carrying three questions or fewer, and avoid the claims already at five.

---

### QUIZ-245 · Grow the DevOps bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-244

**Shipped:** 2026-09-10. **72 questions appended, taking the bank to 400.** Every
category holds exactly 80 and every tier exactly 100.

| | rookie | sre | platform | staff | total |
|---|---|---|---|---|---|
| Integration & Build Pipelines | 20 | 21 | 20 | 19 | **80** |
| Branching, Merging & Feature Flags | 19 | 20 | 20 | 21 | **80** |
| Release & Change Control | 19 | 20 | 20 | 21 | **80** |
| Environments & Reproducibility | 20 | 19 | 20 | 21 | **80** |
| Adoption & Delivery Performance | 22 | 20 | 20 | 18 | **80** |

**0 empty cells of 20, per-category floor 80, tier spread 1.00x.** The ledger is
clean at L4 with no claim past its ceiling. The append-only diff holds at **0
entries removed** across all five rounds.

**352 keyed references over 84 keyable claims is 4.19 a claim**, against a
ceiling of five plus five declared exceptions. E19 shipped at 4.46. **The
pre-authorised ratio of 5.3 was never spent**, and neither was rung one: no extra
research pass was needed after QUIZ-237.

**This ticket ends with 48 questions declared uncited by design, and that is the
number worth arguing about.** Code quality declared three. The gap is not
carelessness and it is not one cause:

- **Thirty-one are entry-rung vocabulary** inherited from the bank's original
  forty and written in this epic's own entry tier. What a container packages,
  what a region contains, what version control gives a build. No finding speaks
  to what a word means.
- **Nine rest on something this ledger refuses to assert.** Five sit on the
  `devops-21` coverage gap and four on `devops-03`, which is `contested`. A
  question whose honest answer is that the evidence does not settle it must not
  key a claim implying it does.
- **Two have no claim at all**, on grouping commits against skipping
  predicted-safe builds.
- **Six were refused a key in this round rather than mis-keyed**, because their
  claim had reached its ceiling.

**Four keys were placed and then removed by the hand read, and that is the part
worth keeping.** A headroom-aware assigner filled `rookie#91` with `devops-66`,
`platform#86` with `devops-89`, `platform#100` with `devops-98` and `staff#89`
with `devops-90`. Every one passed the validator, the ceiling check and the
build. Reading each key against its own claim showed that none of the four
answers rested on the claim it now named. **The gates measure shape, ceilings and
resolution. Nothing measures whether the citation is true, and nothing can.**
That is QUIZ-068's lesson, arriving through a different door.

**Gates.** `answer-length-stats.mjs` flags 0 of 400. `question-friction.mjs`
flags 0 of 400. All 400 stems are unique inside the bank and against every other
bank in the project, which no other bank can currently say. Domain 392, server
319 and frontend 795 passing.

**This ticket closes E20.** `bank-grid.mjs` reports 400 questions, five declared
categories, 0 of 20 empty cells, a per-category floor of 80 and a tier spread of
1.00x. `validate-ledger.mjs` is clean at L4.

**Discovered by:** planning E20 on 2026-09-10

About 72 questions, to a bank of 400 and 100 a tier. Raise the floor to 80. Same
four checks.

**This ticket closes E20.** The epic is done when `bank-grid.mjs` reports 400
questions, five declared categories, 0 of 20 empty cells, a per-category floor of
80 and a tier spread at or under 1.10x, and when `validate-ledger.mjs` is clean
at L4 with no keyable claim left uncovered.

---

## E21 — Agile Bank Depth

E16 took Software Testing from 121 questions to 400. E17, E18, E19 and E20 ran
the same arc on architecture, observability, code quality and DevOps, and E20
finished on 2026-09-10. This epic runs it a sixth time, on
`domain/src/agile_questions/`.

E21 follows `.claude/skills/converting-a-bank-to-categories/` for the order, the
guard timing and the round size, and
`.claude/skills/keying-a-bank-to-its-ledger/` for the research and the citation
wiring.

Measured on 2026-09-11, before any change:

| | DevOps at E20 | Agile today |
|---|---|---|
| Questions | 40 | **40** |
| Tiers | 10/10/10/10 | **10/10/10/10** |
| Categories | fourteen free tags, picker off | **thirteen free first tags, picker off** |
| Ledger maturity | L2, two passes | **L4, four passes** |
| Keyable claims | 12 | **60** |
| Claims in the thinnest line | 0 | **6** |
| Folklore claims | 0 | **1** |
| Questions owned by another bank | 13 | **4** |
| Citations enabled | yes | **yes**, 27 references over 22 claims |

The tier order is team_member, scrum_master, agile_coach, enterprise_coach,
which is the order `AgileQuestioner` passes to `TieredQuestioner` as easy,
medium, hard and extreme. The ledger's `Banks:` line already names all four
files, so nothing of the kind QUIZ-231 did applies here.

**Agile goes before Security.** `NOW.md` named Security as the next conversion
because its ledger sits at L2. Agile's ledger sits at L4 with 60 keyable claims,
and the gate is 37 claims away against the 68 DevOps needed. It is the readiest
bank the project holds, and E21 is the epic before Security rather than instead
of it.

**This epic owes no tooling.** The four scripts under `.claude/skills/*/scripts/`
take a bank directory or a ledger path. `agile` is already in `ENABLED_AREAS` at
`scripts/generate-citations.mjs:36`.

**400 is fixed, and so is six.** A shortfall is answered with another research
pass, then with declared facets under `## Claim ceilings`, then with the
pre-authorised ratio of 5.3 that E19 named and E20 never spent. Never with a
smaller bank.

---

### The boundary with the other banks

ADR 0003 applies: when two banks want one subject, it belongs to the bank whose
ledger already grades its claims. Every neighbouring `*-categories.ts` was read
before the lines below were drawn.

| Subject | Goes to | On the count |
|---|---|---|
| DORA metrics, deployment frequency, lead time for changes | **devops** | Adoption & Delivery Performance holds them at 400-question depth against 0 graded here |
| Team structure mirroring system architecture, Conway's Law | **agile** | `agile-44` to `-47` against 0 in the system design ledger |
| Psychological safety, autonomy, norm clarity | **agile** | `agile-66` to `-70`, moved in from DevOps by QUIZ-232 |

The DevOps seam is symmetric. QUIZ-232 moved five team-practice claims from
`devops.md` into this ledger, and QUIZ-252 sends the four DORA questions the
other way by rewriting them in place. `## Open gaps` in `agile.md` named those
four on 2026-08-24, before ADR 0003 existed.

Conway's Law stays here but is not a line. Four claims cannot reach a gate of
sixteen, and the subject is a team-structure question, so it sits inside Teams,
Autonomy & Safety.

### The vocabulary

Six lines, cut by what a team does: estimates, reflects, limits work, scales,
organises itself, and asks whether any of it worked. Each line passes all three
tests in `CONTEXT.md`.

| Category | Entry rung | Top rung | Keyable claims today |
|---|---|---|---|
| Estimation & Planning | what is a story point? | planning poker beats the mechanical average and not the expert | **6** |
| Retrospectives & Improvement | what is a retrospective for? | a retrospective without data reflects opinion and not reality | **7** |
| Flow & Work-in-Progress | what does a WIP limit do? | WIP correlates with productivity, against the Kanban claim | **7** |
| Scaling & Transformation | what is SAFe? | the choice of scaling framework barely matters to team effectiveness | **14** |
| Teams, Autonomy & Safety | what makes a Scrum team effective? | learning behaviour mediates safety and performance | **15** |
| Outcomes & Method Effect | what does agile claim to deliver? | agile moves two of five success dimensions | **10** |

`agile-17`, `-18`, `-19`, `-22`, `-60` and `-61` sit in Estimation & Planning.
`-24` to `-28`, `-30` and `-59` sit in Retrospectives & Improvement. `-31` to
`-36` and `-62` sit in Flow & Work-in-Progress. `-11`, `-37` to `-43`, `-53`,
`-54`, `-56`, `-57`, `-58` and `-63` sit in Scaling & Transformation. `-12` to
`-16`, `-44` to `-47`, `-49`, `-51` and `-67` to `-70` sit in Teams, Autonomy &
Safety. `-01` to `-08`, `-64` and `-65` sit in Outcomes & Method Effect.
`-20`, `-21`, `-23` and `-66` are `contested` and may not be keyed. `-09`,
`-10`, `-29`, `-48` and `-50` are `unsupported`.

**Six, not five, because the claims fall into six clusters.** Merging Outcomes
into Scaling puts "does agile work" beside "how to scale it", which fails the
one-subject test. Merging Retrospectives into Teams puts a 22-claim line beside a
6-claim line, which makes the floor impossible to ratchet. Observability shipped
six and the tooling reads the count from the file.

**Scrum was rejected as a line.** It is the most common tag today at eleven
questions, and a named method is a ceremony and not a subject. E19 rejected the
same cut. Its questions distribute into Estimation, Retrospectives and Teams.

**Scaling as a bare name was rejected.** System design already declares Scaling
& Resource Cost, and two lines with the same first word in two pickers is the
confusion ADR 0003 exists to prevent.

**Delivery performance was rejected.** DevOps owns it.

### The grid, before anything changes

`bank-grid.mjs` reads the first tag and reports thirteen of them, 28 empty
cells of 52 and a floor of 1. That grid measures the tags and not the lines.
QUIZ-249 records the grid measured against the six lines after the retag, and it
is that grid the guards and the rounds are sized against.

### No probe pass

The skill's step 1 sends a bank to a probe first when its claims sit in fewer
than half the candidate lines. Here the thinnest line holds six and every subject
has been queried across four passes. The order is the skill's default: retag
first, so `claim-budget.mjs` reports per line and aims the research.

### The claim budget

400 over six categories is 67 each. `claim-budget.mjs` computes
`ceil(target / 5)`, so `--target 67` gives 14 and `--target 80` gives 16. **The
gate is 16**, the same as every earlier epic, so the five depth epics stay
comparable and every line carries headroom.

| | Flag | Claims a category | Job |
|---|---|---|---|
| The gate | `--target 80` | 16 | QUIZ-257 cannot pass below it |
| The aim | `--target 96` | 20 | what a pass is trying to reach |

The gate is **37 more** claims: 10 for Estimation, 9 for Retrospectives, 9 for
Flow, 6 for Outcomes, 2 for Scaling, 1 for Teams. **Folklore buys no budget:**
`folklore`, `contested` and `unsupported` rows may never key an answer.

**The ledger holds one folklore row against a rubric of one folklore distractor
a question.** `## Open gaps` names the candidates: that story points convert to
hours, that velocity is comparable across teams, and four more with measurements
already against them. QUIZ-253 harvests them.

**Every research ticket reports its measured claims-a-pass rate.** E20's L3
pass ran about 20 a pass. **Below twelve claims a pass, QUIZ-254 to QUIZ-257
are re-sliced into more tickets.** That re-slice is authorised here.

**The ledger stays at L4.** There is no rung above it, so each pass is recorded
under `### Queries already run` with its date and its yield.

**The exit fires on the gate and never on the aim.**

**Zero uncited stays the rule, decided 2026-09-15.** The ledger says the
definitional part of security may never enter it, and E22 finished at zero
uncited by design, so every one of the 400 questions keys a claim, the entry
tier included. At E22's 3.6 questions a claim that is 111 claims, so the aim of
120 is the working number and the gate of 96 is the floor. A line that cannot
reach 20 declares facets under `## Claim ceilings`, as E22 did for Indexes &
Query Plans, and never asks a definitional question.

### When a guard ships

The tiers are level at 10/10/10/10, so the balance guard is true the day the
retag lands. The per-category floor lands at whatever QUIZ-249 measures, and it
is ratcheted by QUIZ-252 before any round runs. No-empty-cell is false and ships
inside QUIZ-259.

### Append, never insert — and never delete

QUIZ-226 and QUIZ-247 are both still open. A ledger reference is a positional
index, and moving a question above one slides every later reference in that
file onto the wrong stem, with no error and no red test. This bank carries 27
references across all four files, eight of them in `team_member.ts`.

So every round appends to the end of each tier array, QUIZ-252 rewrites in place
and deletes nothing, and every ticket re-runs
`node scripts/generate-citations.mjs --area agile --dry-run` and diffs the
generated file against the previous run. Any change to an existing entry is a
shift, and the ticket stops.

### The rounds

Five rounds of 72, over 24 cells. This is E20's ladder with one more line, so
each round adds about three a cell instead of 3.6.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3 |
| Round 2 | ~184 | ~46 | ~3 |
| Round 3 | ~256 | ~64 | ~3 |
| Round 4 | ~328 | ~82 | ~3 |
| Round 5 | 400 | 100 | ~3 |

Authoring is sliced by round, never by tier and never by category, for the
reasons E20 records.

**Every round hand-reads every option against its stem.** Nothing verifies that
the key is the true answer, and nothing can.

**Every round keeps every stem unique.** The generator resolves a reference by
stem text.

**Check answer form with `answer-length-stats.mjs`**, not `short-form-stats.mjs`.

**The tickets below are in dependency order, not id order.**

---

### QUIZ-249 · Group the agile bank into six categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-11. `agile-categories.ts` declares the six, the questioner
exposes them, and all forty questions carry the category first and a free tag
second. `'agile'` is in `UNDER_CONVERSION`. Domain 392 and server 319 passing.
The citation dry run is unchanged at 23 questions cited.

**The grid, measured by `bank-grid.mjs`:**

| | team_member | scrum_master | agile_coach | enterprise_coach | total |
|---|---|---|---|---|---|
| Estimation & Planning | 3 | 4 | 3 | 1 | 11 |
| Retrospectives & Improvement | 1 | 1 | 1 | **0** | 3 |
| Flow & Work-in-Progress | **0** | 2 | 3 | **0** | 5 |
| Scaling & Transformation | **0** | **0** | **0** | 6 | 6 |
| Teams, Autonomy & Safety | 4 | **0** | 2 | 1 | 7 |
| Outcomes & Method Effect | 2 | 3 | 1 | 2 | 8 |

**Seven empty cells of 24, a per-category floor of 3, tier spread 1.00x.** No
line is below two, so the redraw trigger did not fire. Scaling & Transformation
holds all six of its questions in `enterprise_coach.ts`, which is why the tier
clause was dropped from the trigger before this ran.

The four DORA questions sit provisionally in Flow (`agile_coach.ts#1`, `#2`) and
Outcomes (`scrum_master.ts#4`, `agile_coach.ts#7`) until QUIZ-252 rewrites
them.

**Discovered by:** planning E21 on 2026-09-11

Declare the vocabulary above in `domain/src/agile_questions/agile-categories.ts`
and retag all forty questions to exactly two tags, the category first. Position
is the contract: `claim-budget.mjs` and the topic picker both read `tags[0]`.

The four DORA questions owned by DevOps are tagged provisionally into the
nearest line and rewritten by QUIZ-252. A retag is mechanical and a rewrite is
not, so they are separate tickets.

`topicsPickable` stays off. QUIZ-260 turns it on after round 1.

**Acceptance Criteria:**
- `agile-categories.ts` declares the six lines, with the rejected candidates
  recorded in its file comment
- `AgileQuestioner` exposes `readonly categories`
- Every question in the four tier files carries exactly two tags, the category
  first
- `'agile'` is added to `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The dist build is rebuilt, and domain and server tests pass
- The grid measured by `bank-grid.mjs` is recorded in this ticket, with the
  empty-cell count and the per-category floor
- **If any line holds fewer than two questions after the retag, the retag stops
  and the vocabulary is redrawn before QUIZ-251 ships.** A one-question line was
  drawn from the ledger and not from the bank. A clause on tier emptiness was
  drafted and dropped on 2026-09-11: it fired on Scaling & Transformation, the
  richest line at 14 claims, because every scaling question was authored into
  `enterprise_coach.ts`. It measured authoring history and not the subject
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed

---

### QUIZ-250 · Six agile answers are guessable from their length
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-11. `answer-length-stats.mjs` flags **0 of 40** across all
four tier files. Five were fixed in `00324db` by lengthening or shortening the
wrong answers and touching no key. `enterprise_coach.ts#1` went the other way:
the key "Visibility" is one word and the finding, so the wrong answers became
one word each. `agile_coach.ts#2` was rewritten wholesale by QUIZ-252 and lost
its tell there.

**Discovered by:** planning E21 on 2026-09-11

`answer-length-stats.mjs` flags six of forty keyed answers: `team_member.ts`
Q6 and Q9, `scrum_master.ts` Q7, `agile_coach.ts` Q2, and `enterprise_coach.ts`
Q1 and Q4. In five of them the key is three words against two-word distractors,
and in `enterprise_coach.ts#1` the key is one word against two. This is
QUIZ-246's defect in a second bank.

`agile_coach.ts#2` is also on QUIZ-252's DORA list, so it is rewritten
there and recorded here, as QUIZ-246 did with `staff.ts#7`. The other five are
this ticket's alone.

**Acceptance Criteria:**
- `answer-length-stats.mjs` flags zero questions in all four tier files
- Wrong answers are lengthened or shortened to match. **Never shorten the key at
  the cost of accuracy**, and never pad it, which is the rule QUIZ-246 states
- Every fix is in place, so no citation reference moves
- Re-run in every authoring round, and treat a new flag as a defect in that round

---

### QUIZ-251 · Hold the agile tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-249

**Shipped:** 2026-09-11. `domain/tests/agile-bank.test.ts`, six tests, all green
on landing: two tags, a known category, the category first only, no unused
category, `QUESTIONS_PER_CATEGORY = 3`, and tiers within a tenth. No-empty-cell
is left for QUIZ-259, as filed. Domain 398 passing.

**Discovered by:** planning E21 on 2026-09-11

Ship only the guards that already pass: two tags a question, a known category,
the category first, tiers within a tenth of each other, and a per-category floor
of 2, or the measured floor if higher. QUIZ-249 cannot leave a line below two.
`domain/tests/devops-bank.test.ts` is the template, with its
`QUESTIONS_PER_CATEGORY` constant that every round ratchets. The no-empty-cell
guard is false and ships inside QUIZ-259.

**Acceptance Criteria:**
- A domain test fails when any agile question carries a tag count other than
  two, an unknown category, or the category second
- A domain test fails when any tier drifts more than a tenth from the others
- A domain test fails when any category falls below `QUESTIONS_PER_CATEGORY`,
  which lands at 2 or at the measured floor if higher
- A domain test fails when a declared category has no question behind it, as
  `devops-bank.test.ts:56` does
- Every guard is green on the day it lands

---

### QUIZ-252 · Rewrite the four DORA questions in place
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-249, QUIZ-251

**Shipped:** 2026-09-11. All four rewritten in place, none deleted, each keyed to
an uncovered claim in its tier and aimed at the thinnest cell:

| Question | Was | Now | Keys |
|---|---|---|---|
| `scrum_master.ts#4` | the four DORA metrics | what a team gives up joining a release train | agile-56 |
| `agile_coach.ts#1` | deploy frequency and batch size | what a stalled transformation neglected | agile-41 |
| `agile_coach.ts#2` | DORA lead time against cycle time | data collected and not used in retrospectives | agile-27 |
| `agile_coach.ts#7` | change failure rate against restore time | agile leads on two of five success dimensions | agile-65 |

**The grid after:** Estimation 3/4/3/1, Retrospectives 1/1/2/0, Flow 0/2/1/0,
Scaling 0/1/1/6, Teams 4/0/2/1, Outcomes 2/2/1/2. **Five empty cells of 24**,
down from seven. The floor stays at 3, now Flow rather than Retrospectives, so
the guard did not move. Citations regenerated: 83 lines added, 0 removed, 27
agile questions cited. The ledger's DORA note is rewritten to say so.

**Discovered by:** planning E21 on 2026-09-11

`scrum_master.ts#4` and `agile_coach.ts#1`, `#2` and `#7` ask about DORA
metrics, which DevOps owns under Adoption & Delivery Performance. Each is
rewritten in the same index onto an uncovered agile claim in the same tier, so
no reference moves. The ledger has 38 keyable claims no question covers, so
the supply is there.

**Acceptance Criteria:**
- The four questions are rewritten in place, and none is deleted
- Each rewrite keys a claim in this ledger and cites it
- Each rewrite lands in the line that is thinnest in its tier at the time, and
  the ticket records the grid after, so QUIZ-259 sizes round 1 against it
- The per-category floor is ratcheted to the new measured floor
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-253 · Harvest the folklore the agile distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-249

**Shipped:** 2026-09-11. Six queries, nineteen sources, **31 claims: 15 folklore
and 16 keyable.** The ledger goes from 1 folklore row to 16, at least two in
every line, and `validate-ledger.mjs` passes.

| Line | Folklore rows added | Keyable claims after |
|---|---|---|
| Estimation & Planning | agile-71, -73, -75, -76 | 9 |
| Retrospectives & Improvement | agile-78, -79, -83 | 10 |
| Flow & Work-in-Progress | agile-84, -85 | 10 |
| Scaling & Transformation | agile-89, -90 | 15 |
| Teams, Autonomy & Safety | agile-92, -96 | 18 |
| Outcomes & Method Effect | agile-97, -98 | 13 |

**The best material is in estimation, where the belief is the method's stated
rationale.** agile-73 and -74: in an experiment with 102 professionals, relative
estimates in story points were less accurate and slower to produce than hours,
and far from developer-independent. agile-71 and -72: story points correlate
strongly with development time in 7 percent of 37 open-source projects. Both
contradict the reason teams adopt points.

**Querying the disconnect worked, as the skill says.** Each folklore query
returned both the belief and its correction, so the pass ran at about five
claims a query.

**A measurement note that binds QUIZ-254 to QUIZ-257.** `claim-budget.mjs`
counts a claim toward a line only through the questions that key it, so before
the rounds it reports keyed claims and not keyable ones. The per-line counts
above are by hand against the ledger. The rounds will make the script agree.

**Discovered by:** planning E21 on 2026-09-11

The ledger holds one folklore row, `agile-55`, against a rubric that asks for one
folklore distractor a question. `## Open gaps` names the targets: that story
points convert to hours, that velocity is comparable across teams, and four
beliefs with measurements already recorded against them.

**Acceptance Criteria:**
- At least twelve `folklore` rows, each with the source that measures against
  it. The four converted ledgers shipped with 8 to 13
- At least two folklore rows in every line, or the ticket records why a line
  cannot produce two
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes

---

### QUIZ-254 · Evidence for Estimation & Planning
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-249

**Shipped:** 2026-09-11. Two queries, thirteen sources, **13 keyable claims**, of
which ten sit in Estimation & Planning. The line goes from **9 to 19**, past the
gate and one short of the aim; the queries were still returning, and the ticket
stopped at the aim's edge because the next results were repeats of anchoring.
Three claims landed in other lines and are counted there: agile-112 in
Retrospectives, agile-113 and -114 in Outcomes.

**The evidence is deeper on bias than on method.** Anchoring is the best
measured finding in the area: 381 professionals anchored on numbers that were
imprecise and from low-credibility sources alike (agile-102), a bias workshop
halved the effect without removing it (agile-103), obsolete requirements
inflated estimates by twice their share (agile-104), and a first impression
outlasted instructions to forget it (agile-105). The same expert estimating the
same task twice differed by 71 percent (agile-106).

**A claim that corrects a belief the bank does not yet test.** agile-107: expert
judgement beat formal models in ten of sixteen studies, most often when the model
was not calibrated. The folklore that a model beats a guess is not yet a row.

**Measured claims-a-pass: 6.5 a query**, above the twelve-a-pass floor that
triggers a re-slice.

**Discovered by:** planning E21 on 2026-09-11

The line holds six keyable claims and three contested ones, and needs ten more
to reach the gate. The estimation literature is deep, so the risk is grading
rather than supply: `agile-20`, `-21` and `-23` are contested because the
studies disagree, and a pass must not resolve them by fiat.

**Acceptance Criteria:**
- Estimation & Planning reaches 16 keyable claims by `claim-budget.mjs --target 80`
- A pass that reaches the gate keeps going while the same query set still
  returns gradable sources, and stops at the aim of 20 or when the queries run
  dry
- The measured claims-a-pass rate is recorded
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes

---

### QUIZ-255 · Evidence for Retrospectives & Improvement
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-249

**Shipped:** 2026-09-11. One query, five sources, **five keyable claims and one
folklore row** in Retrospectives & Improvement, plus agile-121 for Teams. The
line goes from **11 to 16**, exactly the gate. The query was run in the same
sitting as QUIZ-256's and the two share a research-log row.

**The finding that matters is about what happens after the meeting.** agile-115:
about half of successful improvement projects backslide within a year and a
third within two, and the root cause is leaders withdrawing support. agile-116
is the folklore it debunks, that a continuous-improvement culture emerges on its
own. agile-119 is the software-specific echo: improvements validated inside a
team are lost unless the organisation changes to receive them.

**Measured claims-a-pass: 6 a query.** The line reached the gate and not the
aim; the keep-going rule was applied and the second query was spent on Flow.

**Discovered by:** planning E21 on 2026-09-11

The line holds seven keyable claims and needs nine more. `## Open gaps` already
names three uncovered strong claims here, `agile-25`, `-27` and `-28`, so the
first job is questions and the second is claims.

**Acceptance Criteria:**
- Retrospectives & Improvement reaches 16 keyable claims by
  `claim-budget.mjs --target 80`
- A pass that reaches the gate keeps going while the same query set still
  returns gradable sources, and stops at the aim of 20 or when the queries run
  dry
- The measured claims-a-pass rate is recorded
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes

---

### QUIZ-256 · Evidence for Flow & Work-in-Progress
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-249

**Shipped:** 2026-09-11. One query, five new sources plus two the ledger already
held, **six keyable claims** in Flow & Work-in-Progress. The line goes from **10
to 16**, exactly the gate.

**The source-quality caution was warranted.** The Kanban-labelled literature
returned little new; the supply was lean and waste research outside the label:
Sedano's nine wastes from two years of participant observation (agile-123),
Alahyari's ranking of task-switching first and extra features last across 14
organisations (agile-124), and Petersen's cumulative-flow measures (agile-127).
Middleton's BBC numbers, already a source since pass 2, now key a claim of
their own (agile-122). agile-125's training experiment is an unreviewed working
paper and its boundary says so.

**Measured claims-a-pass: 6 a query.**

**Discovered by:** planning E21 on 2026-09-11

The line holds seven keyable claims and needs nine more. `agile-34` and `-35`
record that the Kanban literature is largely descriptive and carries almost no
negative results, so the pass carries a source-quality caution of the kind
QUIZ-235 carried. Lean and flow measurement outside the Kanban label is the
likelier supply.

**Acceptance Criteria:**
- Flow & Work-in-Progress reaches 16 keyable claims by
  `claim-budget.mjs --target 80`
- A pass that reaches the gate keeps going while the same query set still
  returns gradable sources, and stops at the aim of 20 or when the queries run
  dry
- The measured claims-a-pass rate is recorded
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes

---

### QUIZ-257 · Take Outcomes, Scaling and Teams to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-254, QUIZ-255, QUIZ-256

**Shipped:** 2026-09-11. Two queries, nine new sources, **ten keyable claims**,
five each to Scaling & Transformation and Outcomes & Method Effect. Both reach
the aim of 20. Every line is now at or past the gate, and the ledger holds
**111 keyable claims and 17 folklore rows** across 159 sources.

| Line | Before E21 | After QUIZ-257 |
|---|---|---|
| Estimation & Planning | 6 | **19** |
| Retrospectives & Improvement | 7 | **16** |
| Flow & Work-in-Progress | 7 | **16** |
| Scaling & Transformation | 14 | **20** |
| Teams, Autonomy & Safety | 15 | **19** |
| Outcomes & Method Effect | 10 | **21** |

**Across QUIZ-253 to QUIZ-257: fourteen queries, 67 claims** (51 keyable, 16
folklore), **4.8 claims a query**. E20's L3 pass ran about 20 a pass over
several queries; this epic's passes ran two queries each, so the per-pass rate
is about ten. No re-slice was needed.

**The finding worth a question in every bank:** agile-133. Across 477 projects,
agile and hybrid raised stakeholder success over traditional while achieving
the same budget, time, scope and quality, and hybrid matched agile. Paired with
agile-134, where 88 Scrum professionals report no demonstrable benefit on cost,
schedule or scope, the belief that agile is faster and cheaper has its
correction.

**Discovered by:** planning E21 on 2026-09-11

Outcomes & Method Effect needs six, Scaling & Transformation needs two, and
Teams, Autonomy & Safety needs one. This ticket closes the research and reports
the whole ledger against the gate.

**Acceptance Criteria:**
- Every line reaches 16 keyable claims by `claim-budget.mjs --target 80`
- A pass that reaches the gate keeps going while the same query set still
  returns gradable sources, and stops at the aim of 20 or when the queries run
  dry
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes
- The ticket records the total claims added across QUIZ-253 to QUIZ-257 and
  the claims-a-pass rate, so the next epic can size its passes

---

### QUIZ-258 · Map the agile ledger to the bank
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-252, QUIZ-257

**Shipped:** 2026-09-11. **Uncovered keyable claims fell from 85 to 72**, thirteen
against a criterion of twelve. Every one of the forty questions now keys a
claim. The stale validator note is corrected. Citations regenerated at 2,032
with 40 agile questions cited, 0 entries removed. Domain 398 and server 319
passing. The floor guard is ratcheted to 4.

**Thirteen questions keyed nothing, and twelve were definitional**, which no
mapping can fix. They were rewritten in place onto uncovered claims, each in
its own index so no reference moved, and four were aimed at empty cells:
`team_member.ts#6` to Flow (agile-86), `#10` to Scaling (agile-53),
`scrum_master.ts#3` to Teams (agile-93) and `enterprise_coach.ts#5` to
Retrospectives (agile-115). `enterprise_coach.ts#8` on velocity ranking was
right as it stood and now keys agile-74, with its explanation naming the
measurement.

**The grid after:** Estimation 1/4/2/1, Retrospectives 1/1/2/1, Flow 1/1/2/0,
Scaling 1/1/1/6, Teams 4/1/1/1, Outcomes 2/2/2/1. **One empty cell of 24**,
down from five: Flow in `enterprise_coach`. Floor 4.

**QUIZ-247 fired on the first draft.** "What do practitioners report?" was
already a system design stem, and the regenerated citations file dropped that
bank's entry for it. The dry-run diff caught it: 17 lines removed. The stem is
now "What do users of INVEST report?" and every new stem was checked against
all fourteen banks. This is the check the rounds must keep running.

**Discovered by:** planning E21 on 2026-09-11

`validate-ledger.mjs` reports 38 keyable claims no question covers, including
`agile-66` to `-70`, which QUIZ-232 moved in and never keyed. A 40-question bank
cannot cover 96 claims, so the job is to key every existing question that can
key a claim, and record the rest as the supply the rounds spend. The validator
note in `agile.md` claiming `countQuestions` excludes `rookie.ts` is stale, as
QUIZ-231 found for DevOps.

**Acceptance Criteria:**
- The count of uncovered keyable claims reported by `validate-ledger.mjs` falls
  by at least twelve from the count QUIZ-257 leaves
- Every question whose `explanation` names a study or a finding graded in the
  ledger carries a `key` or `d` reference to it
- The stale validator note is corrected
- `validate-ledger.mjs` passes, and the count of uncovered keyable claims is
  recorded as the round supply
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed

---

### QUIZ-259 · Grow the agile bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-251, QUIZ-258

**Shipped:** 2026-09-11. **72 questions appended, 18 a tier, taking the bank from
40 to 112.** The no-empty-cell guard ships in this diff and the floor is
ratcheted to 18. Domain 399 and server 319 passing.

**The grid, measured by `bank-grid.mjs`:**

| | team_member | scrum_master | agile_coach | enterprise_coach | total |
|---|---|---|---|---|---|
| Estimation & Planning | 5 | 5 | 5 | 4 | 19 |
| Retrospectives & Improvement | 5 | 5 | 5 | 4 | 19 |
| Flow & Work-in-Progress | 5 | 5 | 5 | 4 | 19 |
| Scaling & Transformation | 4 | 4 | 4 | 6 | 18 |
| Teams, Autonomy & Safety | 5 | 4 | 4 | 5 | 18 |
| Outcomes & Method Effect | 4 | 5 | 5 | 5 | 19 |

**Zero empty cells of 24, floor 18, tier spread 1.00x.** Every line is past ten,
so QUIZ-260 can run. Uncovered keyable claims fell from 72 to 15; 71 distinct
claims are keyed by round 1's 72 questions, so no claim was stacked.

**Twenty of the first-draft stems collided with another bank.** The append
script checks every new stem against all fourteen banks before it writes, and
it refused the batch. Short interrogatives such as "What is missing?" and "What
does the evidence say?" are already taken several times over. Every stem was
made specific to its setup and the batch went in clean.

**Thirty-five answers were flagged for length on the first draft**, all keys of
three words against two-word distractors. The wrong answers were lengthened to
match and no key was touched. A round of 72 short-form questions should expect
this and budget the levelling pass.

**A line diff of the generated citations misleads.** `git diff` showed 37
removed lines after this round, all of them code quality entries that moved
because the file is sorted by stem. An entry-level comparison against `HEAD`
showed **72 added, 0 changed, 0 removed**, which is the check that matters.
Rounds 2 to 5 use the entry comparison.

**Discovered by:** planning E21 on 2026-09-11

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it must take every line past ten answerable questions so
QUIZ-260 can run.

**Acceptance Criteria:**
- The bank holds about 112 questions and the tiers stay within a tenth
- No category-by-tier cell is empty, and **the no-empty-cell guard ships in this
  same diff**
- Every category holds more than ten questions
- The per-category floor is ratcheted again
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-260 · Offer agile topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-259

**Shipped:** 2026-09-11. `topicsPickable: true` in
`frontend/src/quizzes/agile/agile-quiz.definition.ts`, `'agile'` removed from
`UNDER_CONVERSION`, which is empty again. Server 319 and frontend 795 passing;
the pickable-equals-categorised guard is green with the list empty. No component
work was needed, as expected since QUIZ-162.

Both conditions from `bank-grid.mjs` held: zero empty cells, and every line at
18 or 19 answerable questions. The accepted consequence stands: a line survives
one sitting a player until QUIZ-261.

**Discovered by:** planning E21 on 2026-09-11

Turn `topicsPickable` on in
`frontend/src/quizzes/agile/agile-quiz.definition.ts` and remove `'agile'` from
`UNDER_CONVERSION`. QUIZ-241 is the template.

**Accepted consequence.** A sitting is ten questions and each line holds about
18 after round 1, so a line survives exactly one sitting a player before the
picker stops offering it. It comes back when QUIZ-261 lands. DevOps shipped at
the same 112 and did not record this.

**Acceptance Criteria:**
- The lobby offers the six agile lines
- A drafted sitting on any one line fills without repeating a question
- `server/tests/drafted-topics.test.js` passes with `'agile'` removed from
  `UNDER_CONVERSION`

---

### QUIZ-261 · Grow the agile bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-259

**Shipped:** 2026-09-11. **72 questions appended, three a cell, taking the bank
from 112 to 184.** Floor ratcheted to 30. Domain 399 and server 319 passing.

| | team_member | scrum_master | agile_coach | enterprise_coach | total |
|---|---|---|---|---|---|
| Estimation & Planning | 8 | 8 | 8 | 7 | 31 |
| Retrospectives & Improvement | 8 | 8 | 8 | 7 | 31 |
| Flow & Work-in-Progress | 8 | 8 | 8 | 7 | 31 |
| Scaling & Transformation | 7 | 7 | 7 | 9 | 30 |
| Teams, Autonomy & Safety | 8 | 7 | 7 | 8 | 30 |
| Outcomes & Method Effect | 7 | 8 | 8 | 8 | 31 |

**Zero empty cells, floor 30, tier spread 1.00x.** This round spent the fifteen
claims no question covered, so **every keyable claim in the ledger now keys at
least one question** and none is past its ceiling. Citations: 72 entries added,
0 changed, 0 removed. Ten first-draft stems collided and were made specific;
nineteen answers needed levelling.

**Discovered by:** planning E21 on 2026-09-11

About 72 questions to a bank of about 184.

**Acceptance Criteria:**
- The bank holds about 184 questions and the tiers stay within a tenth
- No cell is empty, and the per-category floor is ratcheted again
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean
- `validate-ledger.mjs` reports no claim past its ceiling

---

### QUIZ-262 · Grow the agile bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-261

**Shipped:** 2026-09-11. **72 questions appended, three a cell, taking the bank
from 184 to 256.** Floor ratcheted to 42. Domain 399 and server 319 passing.
Citations: 72 entries added, 0 changed, 0 removed. No claim past its ceiling.

| | team_member | scrum_master | agile_coach | enterprise_coach | total |
|---|---|---|---|---|---|
| Estimation & Planning | 11 | 11 | 11 | 10 | 43 |
| Retrospectives & Improvement | 11 | 11 | 11 | 10 | 43 |
| Flow & Work-in-Progress | 11 | 11 | 11 | 10 | 43 |
| Scaling & Transformation | 10 | 10 | 10 | 12 | 42 |
| Teams, Autonomy & Safety | 11 | 10 | 10 | 11 | 42 |
| Outcomes & Method Effect | 10 | 11 | 11 | 11 | 43 |

**A levelling pass touched the wrong question once.** Two `scrum_master.ts`
questions key the same answer text, "Psychological safety", and the levelling
script matched the earlier one from round 2. The diff caught it, the round-2
answers were restored, and the script now searches only from the round's first
index. Rounds 4 and 5 use the bounded script.

**Discovered by:** planning E21 on 2026-09-11

About 72 questions to a bank of about 256. Same criteria as QUIZ-261 at the new
total.

**Acceptance Criteria:**
- The bank holds about 256 questions and the tiers stay within a tenth
- No cell is empty, and the per-category floor is ratcheted again
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean
- `validate-ledger.mjs` reports no claim past its ceiling

---

### QUIZ-263 · Grow the agile bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-262

**Shipped:** 2026-09-11. **72 questions appended, three a cell, taking the bank
from 256 to 328.** Floor ratcheted to 54. Domain 399 and server 319 passing.
Citations: 72 entries added, 0 changed, 0 removed. No claim past its ceiling.

| | team_member | scrum_master | agile_coach | enterprise_coach | total |
|---|---|---|---|---|---|
| Estimation & Planning | 14 | 14 | 14 | 13 | 55 |
| Retrospectives & Improvement | 14 | 14 | 14 | 13 | 55 |
| Flow & Work-in-Progress | 14 | 14 | 14 | 13 | 55 |
| Scaling & Transformation | 13 | 13 | 13 | 15 | 54 |
| Teams, Autonomy & Safety | 14 | 13 | 13 | 14 | 54 |
| Outcomes & Method Effect | 13 | 14 | 14 | 14 | 55 |

**Ceiling check for round 5.** Retrospectives and Flow hold sixteen claims each
against 55 questions, so their claims run at 3.4 each with twelve still to
place. Every claim in both lines has room, and no extra research pass is
needed. The other four lines are at or under 2.9 a claim.

**Discovered by:** planning E21 on 2026-09-11

About 72 questions to a bank of about 328. Same criteria as QUIZ-261 at the new
total. If any line is within five of its claim ceiling, this ticket says so, and
the extra research pass the epic body authorises runs before QUIZ-264.

**Acceptance Criteria:**
- The bank holds about 328 questions and the tiers stay within a tenth
- No cell is empty, and the per-category floor is ratcheted again
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean
- `validate-ledger.mjs` reports no claim past its ceiling

---

### QUIZ-264 · Grow the agile bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-263

**Shipped:** 2026-09-11. **72 questions appended, taking the bank to 400.** Every
tier holds exactly 100 and every line 66 or 67. Domain 399, server 319 and
frontend 795 passing.

| | team_member | scrum_master | agile_coach | enterprise_coach | total |
|---|---|---|---|---|---|
| Estimation & Planning | 17 | 17 | 17 | 16 | **67** |
| Retrospectives & Improvement | 17 | 17 | 17 | 16 | **67** |
| Flow & Work-in-Progress | 17 | 17 | 17 | 16 | **67** |
| Scaling & Transformation | 16 | 16 | 16 | 18 | **66** |
| Teams, Autonomy & Safety | 17 | 16 | 16 | 17 | **66** |
| Outcomes & Method Effect | 16 | 17 | 17 | 17 | **67** |

**0 empty cells of 24, floor 66, cap 68 held, tier spread 1.00x.** The ledger is
clean at L4. Citations: 72 entries added, 0 changed, 0 removed, and the
append-only record holds at **0 entries changed across all five rounds**.

**400 keyed references over 111 keyable claims is 3.60 a claim**, against a
ceiling of five. E20 shipped at 4.19 and E19 at 4.46. Six claims sit at exactly
five, all in Retrospectives and Flow, the two lines with sixteen claims; none is
past it. The pre-authorised ratio of 5.3 was never spent and no extra research
pass ran after QUIZ-257.

**Zero questions are uncited by design.** DevOps declared 48 and code quality
three. Every one of the 400 keys a strong or moderate claim, because the twelve
definitional questions were rewritten in QUIZ-258 before the rounds began
rather than carried.

**What the rounds cost.** Each round of 72 collided on six to twenty first-draft
stems and needed 17 to 35 answers levelled. The stem check and the bounded
levelling script are in the session scratchpad and not in the repo; the next
epic will want them in `.claude/skills/`, which is a ticket for the backlog.

**This ticket closes E21.** `bank-grid.mjs` reports 400 questions, six declared
categories, 0 of 24 empty cells, every category between 66 and 68, and a tier
spread of 1.00x. `validate-ledger.mjs` passes at L4 with no claim past its
ceiling. `NOW.md` is updated in this diff.

**Discovered by:** planning E21 on 2026-09-11

About 72 questions to a bank of 400, with every line at 66 to 68 and every tier
at 100.

**This ticket closes E21.** The epic is done when `bank-grid.mjs` reports 400
questions, six declared categories, 0 of 24 empty cells, every category between
66 and 68 questions, and a tier spread at or under 1.10x, and when
`validate-ledger.mjs` is clean at L4 with no claim past its ceiling.

**Acceptance Criteria:**
- The bank holds 400 questions and the tiers stay within a tenth
- No cell is empty, and every category holds between 66 and 68 questions, which
  is the tightest band 400 over six permits
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean
- `validate-ledger.mjs` reports no claim past its ceiling
- The ticket records the questions-a-claim ratio and the count of questions
  uncited by design, as QUIZ-245 did
- `NOW.md` is updated in the same diff

---

## E22 — Databases Bank Depth

E16 took Software Testing from 121 questions to 400. E17 through E21 ran the
same arc on architecture, observability, code quality, DevOps and agile, and E21
finished on 2026-09-11. This epic runs it a seventh time, on
`domain/src/databases_questions/`.

E22 follows `.claude/skills/converting-a-bank-to-categories/` for the order, the
guard timing and the round size, and
`.claude/skills/keying-a-bank-to-its-ledger/` for the research and the citation
wiring. The bank has no ledger, so the order is E18's and not E21's: **ledger
first, then retag**, because `claim-budget.mjs` reports nothing without both.

Measured on 2026-09-13, before any change:

| | Agile at E21 | Databases today |
|---|---|---|
| Questions | 40 | **40** |
| Tiers | 10/10/10/10 | **10/10/10/10** |
| Categories | thirteen free first tags, picker off | **eighteen free first tags, picker off, 43 empty cells of 72** |
| Ledger maturity | L4, four passes | **none** |
| Keyable claims | 60 | **0** |
| Folklore claims | 1 | **0** |
| Questions owned by another bank | 4 | **5** |
| Citations enabled | yes | **no**, `databases` is not in `ENABLED_AREAS` |
| Answers flagged for length | 6 of 40 | **33 of 40** |
| Stems flagged for friction | 0 of 40 | **7 of 40** |

The tier order is application_developer, backend_engineer, database_engineer,
principal_data_engineer, which is the order `DatabasesQuestioner` passes to
`TieredQuestioner` as easy, medium, hard and extreme. The file names are the
rung names, so nothing of the kind QUIZ-179 needed applies here.

**Databases goes before Security.** `NOW.md` named Security as the next
conversion because its ledger sits at L2. Databases has no ledger at all, and
it is the largest branch of the Backend Developer track. The user chose it on
2026-09-13, and E22 is the epic before Security rather than instead of it.

**This epic owes one piece of tooling, and it is already filed.** QUIZ-265
lands the stem-collision check, the bounded levelling script, the entry-level
citation diff and the claim-usage report in `.claude/skills/`. Every E21 round
needed all four and they exist only in a session scratchpad. **QUIZ-265 is the
second step of this epic, right after QUIZ-266**, so that the scripts exist
long before round 1 needs them and are not rebuilt in a scratchpad a third
time. It stays an E2 ticket. Grilled and decided on 2026-09-13. The other
scripts take a bank directory or a ledger path and need no change.

**`databases` is not in the research skill's Scope.** Neither is observability,
which E18 omitted. QUIZ-266 admits both.

**E22 is complete, 2026-09-13.** The bank holds 400 questions across six
categories, the ledger holds 130 rows at L4 with 111 keyable, and every form
and structural gate is clean. Fifteen tickets shipped and QUIZ-271 was
skipped as merged. The count the ledger decided was six, the transactions
kill condition never fired, and Indexes & Query Plans finished with nine
claims at the ceiling, which is where the next pass on this bank starts.

**400 is fixed. The count is not, and the ledger decides it.** `CONTEXT.md`
says the count is the number of subjects the ledger grades, and never a number
chosen first. The six lines below are candidates that aim the L1 and L2
passes. QUIZ-266 reports the clusters the graded claims fall into, and
QUIZ-267 declares that count, whether it is five, six, or a different six. A
shortfall in one line is answered with another research pass, then with
declared facets under `## Claim ceilings`, then with a merge. Never with a
smaller bank. Grilled and decided on 2026-09-13.

---

### The boundary with the other banks

ADR 0003 applies: when two banks want one subject, it belongs to the bank whose
ledger already grades its claims. Every neighbouring `*-categories.ts` was read
before the lines below were drawn, and the system design ledger was grepped for
every database subject.

| Subject | Goes to | On the count |
|---|---|---|
| Strong against eventual consistency and its throughput cost, consistency per operation, CAP | **system_design** | Consistency & Its Price holds `-14` to `-20` and `-43` at 400-question depth against 0 graded here |
| Whether an engine delivers the isolation level it advertises, and which level a workload needs | **system_design** | `-78` to `-83`, from Elle, black-box anomaly checkers and read-committed robustness, all keyed |
| Database decomposition in a microservice migration, shared databases as debt | **system_design** | `-07` and `-30` |
| Query cost in a time-series store | **observability** | `-45` and `-53` under Cardinality & Cost |
| SQL injection | **databases** | the security ledger grades nothing on it |
| Schema migrations run against production | **databases** | the DevOps ledger grades nothing on it |
| Locks, MVCC, deadlocks, and what an isolation level does to a workload inside one engine | **databases**, by a hand-drawn seam | see below |

**The transactions seam is drawn by hand and it is the risk in this epic.**
System design keeps whether an engine honours its advertised level and which
level a workload needs, which is what `[73]` to `[77]` measure. Databases keeps
the mechanism: what a lock, a snapshot and a deadlock detector do, what a
long-running transaction costs, and what an application-level check does under
concurrent writes. The literature on the second half exists outside those five
sources, and QUIZ-266 must show that it does before the line is kept. **A claim
that cites a source already in the system design ledger belongs to system
design.**

Four questions sit on system design's ground today: `backend_engineer.ts#5`
(read-your-writes after a replica read), `principal_data_engineer.ts#1` (the
dual write), `#4` (CAP) and `#8` (eventual consistency as a default). A fifth,
`principal_data_engineer.ts#6` (an idempotency key), is on no bank's graded
ground and is off this bank's subject: it asks about an API endpoint. All five
are tagged provisionally into the nearest line by QUIZ-267, which marks them
as provisional in its grid so QUIZ-274 subtracts them from its aim, and all
five are rewritten in place by QUIZ-272. None is deleted.

### The vocabulary

Six lines, cut by what a database does for an application: it answers a query,
finds the row, holds the shape, keeps the writes honest, changes shape without
an outage, and survives a crash. Each line passes all three tests in
`CONTEXT.md`.

| Category | Entry rung | Top rung | Today, by hand |
|---|---|---|---|
| Queries & SQL | what does NULL mean? | the N+1 pattern is the measured cost of an ORM in production applications | **6** |
| Indexes & Query Plans | what does an index save the database from doing? | cardinality misestimates, not the cost model, are what pick the bad plan | **7** |
| Schema Design & Constraints | what does a primary key guarantee? | a constraint the schema does not carry is a check the application forgets | **6** |
| Transactions & Concurrency Control | what is a transaction? | an application-level uniqueness check does not hold under concurrent writes | **6**, plus three strays |
| Schema Change & Migrations | what does a migration do? | schema and code co-evolve, and the schema change is what breaks the application | **3** |
| Storage & Durability | what does the write-ahead log guarantee? | most engines mishandle a failed fsync | **7**, plus two strays |

**The top rungs are what the L1 pass goes looking for, and none is a graded
claim until the ledger says so.** E21 could write its top rungs from an L4
ledger. This table is written from none. A rung the ledger contradicts is
replaced by what it found, and never kept.

The counts are a hand read of the forty stems folded into the lines, and the
retag ticket records the grid the script measures. Indexes and Query Performance
fold into Indexes & Query Plans, with EXPLAIN, the sequential scan and the
statistics check. SQL, Joins, Aggregation, the N+1 and the OFFSET page go to
Queries & SQL. Connections, Durability, Storage, Partitioning,
Sharding and the two workload-separation questions go to Storage &
Durability.

**Six, not five, because schema design and schema change are different
subjects.** One asks what shape to give the data and the other asks how to
change that shape under load without an outage. Merging them puts a
normalisation question beside a lock-timeout question. Migrations holds three
questions today, which is above the redraw trigger, and it is the fold
candidate if the evidence is thin.

**The expected merge, if the count is five.** Schema Change & Migrations folds
into Schema Design & Constraints as **Schema Design & Evolution**, and the gate
becomes 80 for five. QUIZ-266 may report a different merge, or a cluster none
of the six names, if that is where the claims land. 400 does not move either
way.

**Distributed Data & Consistency was rejected.** System design owns every graded
claim on it, and the DevOps lesson is that a line drawn on another bank's
ground gets withdrawn after it ships.

**Database Selection, NoSQL against Relational, and PostgreSQL were rejected.**
The first two are product choice, which `system_design-19` already grades, and
all three name a product or a tool rather than a subject.

**Performance was rejected.** It is a difficulty band and not a subject: every
line above has a performance question at its top rung.

**Operations & Reliability was rejected.** E20 drew it, filed it and withdrew
it, and observability holds the ground at 400-question depth.

### The grid, before anything changes

`bank-grid.mjs` reads the first tag and reports eighteen of them, 43 empty
cells of 72 and a floor of 1. That grid measures the tags and not the lines.
QUIZ-267 records the grid measured against the six lines after the retag, and
it is that grid the guards and the rounds are sized against.

### The claim budget

400 over six categories is 67 each. `claim-budget.mjs` computes
`ceil(target / 5)`, so `--target 80` gives 16 and `--target 96` gives 20. **The
gate is 16**, the same as every earlier epic.

| | Flag | Claims a category | Bank total | Job |
|---|---|---|---|---|
| The gate | `--target 80` | 16 | 96 | QUIZ-275 cannot pass below it |
| The aim | `--target 96` | 20 | 120 | what a pass is trying to reach |

The gate is **96 keyable claims from zero.** E18 opened observability at about
32 keyable claims an opening pass and E16's late passes ran at about seven.
E21's aimed passes ran at 4.8 claims a query, about ten a pass. Ninety-six is
therefore two opening passes and four to six aimed ones, which is why the
research is five tickets and not one.

**Folklore buys no budget.** `folklore`, `contested` and `unsupported` rows may
never key an answer. QUIZ-273 buys distractors and nothing else.

**Every research ticket reports its measured claims-a-pass rate. Below twelve
claims a pass, QUIZ-274 and QUIZ-275 are re-sliced into more tickets.** That
re-slice is authorised here.

**The exit fires on the gate and never on the aim.**

### When a guard ships

The tiers are level at 10/10/10/10, so the balance guard is true the day the
retag lands. The per-category floor lands at whatever QUIZ-267 measures, and it
is ratcheted by QUIZ-272 before any round runs. No-empty-cell is false and ships
inside QUIZ-276.

### Append, never insert — and never delete

QUIZ-226 and QUIZ-247 are both still open. A ledger reference is a positional
index, and moving a question above one slides every later reference in that
file onto the wrong stem, with no error and no red test. This bank carries no
references today, and it will carry forty by QUIZ-272.

So every round appends to the end of each tier array, QUIZ-272 rewrites in
place and deletes nothing, and every ticket after QUIZ-272 re-runs
`node scripts/generate-citations.mjs --area databases --dry-run` and compares the
generated file entry by entry against the previous run. Any change to an
existing entry is a shift, and the ticket stops.

### The form of the bank

Thirty-three of forty keys are longer than their distractors, and in
`database_engineer.ts` it is ten of ten. The keys are prose sentences of ten to
sixteen words. This is not six fixes as it was in agile. QUIZ-272 rewrites every
question that keys nothing or carries a length flag, and a rewrite lands
short-form, so the length defect is paid inside the rewrite and QUIZ-269 is
the closing check.

### The rounds

Five rounds of 72, over 24 cells, at three a cell. If QUIZ-267 declares five
lines, the ladder is E20's: 72 over 20 cells at 3.6 a cell, and the round size
does not change.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3 |
| Round 2 | ~184 | ~46 | ~3 |
| Round 3 | ~256 | ~64 | ~3 |
| Round 4 | ~328 | ~82 | ~3 |
| Round 5 | 400 | 100 | ~3 |

Authoring is sliced by round, never by tier and never by category, for the
reasons E20 records.

**Every round hand-reads every option against its stem.** Nothing verifies that
the key is the true answer, and nothing can.

**Every round keeps every stem unique across all fourteen banks.** QUIZ-265's
stem check runs before the append.

**Check answer form with `answer-length-stats.mjs`**, one tier file at a time,
since the script takes a file and not a directory.

**The tickets below are in dependency order, not id order.**

---

### QUIZ-266 · Open a databases evidence ledger and take it to L2
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-09-13. `docs/research/practice/databases.md` at L2 over two
passes: 87 rows, of which **71 are keyable** (3 `strong`, 68 `moderate`), one
`contested` and 14 `folklore`. Twelve queries, 87 sources. `validate-ledger.mjs`
passes at L2.

**The count is six and the kill condition does not fire.** Keyable claims by
line, counted by hand: Indexes & Query Plans 16, Schema Change & Migrations 13,
Storage & Durability 13, Queries & SQL 11, Transactions & Concurrency Control
9, Schema Design & Constraints 9. No two lines share a subject and the widest
is under twice the thinnest, so nothing merges. Transactions holds nine claims
that cite nothing in the system design ledger, from a different body of work
(application-level integrity, deadlock diagnosis, MVCC under long
transactions), and its unqueried subjects are on this side of the seam.

**The rate is about 36 keyable claims a pass**, which is E18's opening rate
and not E21's late one. The estimate for the gate of 96 is one aimed pass on
the three thinnest lines and one more on the rest, which QUIZ-274 and QUIZ-275
already are.

**One folklore query returned nothing usable.** `developers beliefs database
performance misconceptions contradicted by measurement` returned benchmarking
methodology, not beliefs. The fourteen folklore rows came from re-reading the
L1 sources for the belief each one corrects, and from the index and
benchmarking queries. The observability ledger found the same: the disconnect
query works in areas where practitioners publish their beliefs, and database
practitioners publish benchmarks instead.

**Normalisation is the one contested subject.** `-43`, `-44` and `-45` measure
normalisation winning and `-46` measures denormalisation winning by 99 percent.
`-46` is graded `contested` with the buffer-pool boundary named, and it keys
nothing.

`databases` and `observability` are added to the research skill's Scope. No
question keys anything yet.

**Discovered by:** planning E22 on 2026-09-13

There is no `docs/research/practice/databases.md`. Nothing in the bank can key
a claim, `claim-budget.mjs` cannot run, and the retag would aim nothing.
QUIZ-194 is the template: two invocations of
`evidence-based-practice-questions`, L1 then L2, one rung a run.

The L1 pass is also the probe the transactions seam needs. Locks, MVCC and
application-level concurrency control must show a route to sixteen keyable
claims that cite nothing already in the system design ledger. If they do not,
the line is redrawn before QUIZ-267 ships.

**Acceptance Criteria:**
- `docs/research/practice/databases.md` exists at L2, its `Banks:` line naming
  all four tier files, and `validate-ledger.mjs` passes at that rung
- L1 runs four queries across the six lines and records in `## Open gaps`
  which parts of the bank no claim can reach
- L2 grades every claim, and the ticket records a per-line count by hand
  against the six lines, since the tags do not carry the categories yet
- The ticket reports keyable claims a pass and estimates the total keyable
  supply per line. **If the estimate is below 96 across six, the fold fires and
  the ticket says so**
- **The kill condition for Transactions & Concurrency Control.** The ticket
  counts the keyable claims on locks, MVCC, deadlocks and application-level
  concurrency control that cite no source in `[73]` to `[77]` of the system
  design ledger. Below sixteen, with no route to sixteen the ticket can name,
  the line is not drawn: its questions distribute into the other lines as
  what the engine does to a write, and QUIZ-267 declares the count without it
- `databases` and `observability` are added to the Scope section of
  `.claude/skills/evidence-based-practice-questions/SKILL.md`
- No question keys anything yet. The `Questions` column is empty by design

---

### QUIZ-267 · Group the databases bank into six categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-266

**Shipped:** 2026-09-13. `databases-categories.ts` declares the six the ledger
decided, the questioner exposes them, and all forty questions carry the
category first and a free tag second. `'databases'` is in `UNDER_CONVERSION`.
Domain 399 and server 319 passing. The citation dry run reports no references,
which is the baseline: nothing is keyed until QUIZ-272.

**The grid, measured by `bank-grid.mjs`:**

| | application_developer | backend_engineer | database_engineer | principal_data_engineer | total |
|---|---|---|---|---|---|
| Queries & SQL | 4 | 2 | **0** | **0** | 6 |
| Indexes & Query Plans | 1 | 2 | 3 | 1 | 7 |
| Schema Design & Constraints | 3 | 2 | 1 | **0** | 6 |
| Transactions & Concurrency Control | 1 | 2 | 2 | 4 (3 provisional) | 9 |
| Schema Change & Migrations | **0** | 1 | 1 | 1 | 3 |
| Storage & Durability | 1 | 1 (provisional) | 3 | 4 (1 provisional) | 9 |

**Four empty cells of 24, a per-category floor of 3, tier spread 1.00x.** No
line is below two, so the redraw trigger did not fire. The five provisional
questions are `backend_engineer.ts#5` (Storage & Durability) and
`principal_data_engineer.ts#1`, `#6`, `#8` (Transactions & Concurrency
Control) and `#4` (Storage & Durability). Subtracting them, Transactions holds
6 and Storage & Durability 7, and QUIZ-274 aims against those.

**`claim-budget.mjs` reports nothing**, as QUIZ-253 recorded: it counts a
claim toward a line only through the questions that key it, and none does
yet. The per-line counts in QUIZ-266 are the aim until QUIZ-272 makes the
script agree.

Four lint errors in `mbti-questioner.ts` and `work-style-bank.test.ts`
predate this change and are left alone.

**Discovered by:** planning E22 on 2026-09-13

Declare the vocabulary above in
`domain/src/databases_questions/databases-categories.ts` and retag all forty
questions to exactly two tags, the category first. Position is the contract:
`claim-budget.mjs` and the topic picker both read `tags[0]`.

The four questions on system design's ground and the one off-subject question
are tagged provisionally into the nearest line and rewritten by QUIZ-272. A
retag is mechanical and a rewrite needs L2 claims, so they are separate
tickets.

`topicsPickable` stays off. QUIZ-277 turns it on after round 1.

**Acceptance Criteria:**
- `databases-categories.ts` declares the six lines, or five if the fold fired,
  with the rejected candidates recorded in its file comment
- `DatabasesQuestioner` exposes `readonly categories`
- Every question in the four tier files carries exactly two tags, the category
  first
- `'databases'` is added to `UNDER_CONVERSION` in
  `server/tests/drafted-topics.test.js`
- The dist build is rebuilt, and domain and server tests pass
- The grid measured by `bank-grid.mjs` is recorded in this ticket, with the
  empty-cell count and the per-category floor, and the five provisional
  questions are marked in it
- `claim-budget.mjs` is run against the new tags and its per-line report is
  recorded, which is the aim for QUIZ-274 and QUIZ-275
- **If any line holds fewer than two questions after the retag, the retag stops
  and the vocabulary is redrawn before QUIZ-268 ships**

---

### QUIZ-268 · Hold the databases tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-267

**Shipped:** 2026-09-13. `domain/tests/databases-bank.test.ts`, six tests, all
green on landing: two tags, a known category, the category first only, no
unused category, `QUESTIONS_PER_CATEGORY = 3`, and tiers within a tenth.
No-empty-cell is left for QUIZ-276, as filed. Domain 405 passing.

**Discovered by:** planning E22 on 2026-09-13

Ship only the guards that already pass: two tags a question, a known category,
the category first, tiers within a tenth of each other, and a per-category floor
of 2, or the measured floor if higher. `domain/tests/agile-bank.test.ts` is the
template, with its `QUESTIONS_PER_CATEGORY` constant that every round ratchets.
The no-empty-cell guard is false and ships inside QUIZ-276.

**Acceptance Criteria:**
- A domain test fails when any databases question carries a tag count other
  than two, an unknown category, or the category second
- A domain test fails when any tier drifts more than a tenth from the others
- A domain test fails when any category falls below `QUESTIONS_PER_CATEGORY`,
  which lands at 2 or at the measured floor if higher
- A domain test fails when a declared category has no question behind it
- Every guard is green on the day it lands

---

### QUIZ-270 · Take the databases ledger to L3
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-266

**Shipped:** 2026-09-13 as pass 3. One query, four sources, **three new
claims** and 74 boundaries. Maturity reads L3 and `validate-ledger.mjs` passes
at that rung.

**The one query was aimed at the in-memory concurrency results, and it paid.**
`-20` to `-24` were measured on main-memory engines and the bank runs on
PostgreSQL. `serializable snapshot isolation overhead PostgreSQL disk-based
OLTP measured throughput` returned the disk-based counterpart: PostgreSQL's
serializable level runs only slightly below snapshot isolation and beats
two-phase locking on read-heavy work (`-88`), making an application
serializable by hand costs a few percent to 60 percent depending on contention
(`-89`), and one long query collapses throughput on disk-resident MVCC too
(`-90`). The folklore row `-80`, that serializable is too slow to use, now
cites both settings against it. Transactions & Concurrency Control holds
twelve keyable claims.

**Four claims are bounded to stay weak.** `-04`, `-32`, `-49` and `-72` each
rest on a single low-citation study, and the boundary says so, so a question
may key the direction and not the number. `-41` says it measures distributed
stores. The crash-consistency rows name 2014 and 2020 engine versions.

**Discovered by:** planning E22 on 2026-09-13

A claim with no boundary cannot be keyed by a calibration question, because the
question cannot say where the finding holds. `validate-ledger.mjs` requires
boundaries at L3, and 360 new questions cannot be written against claims that
do not have them. QUIZ-195 is the template. Advance one rung and stop.

The boundaries this area needs most are the engine and the version. A finding
about PostgreSQL's vacuum or MySQL's clustered index is not a finding about
databases, and a benchmark on one storage engine says nothing about another.

**Acceptance Criteria:**
- Every keyable claim carries a boundary, or a stated reason why it needs none
- Every claim measured on one engine names the engine and the version
- Maturity reads L3 and `validate-ledger.mjs` passes at that rung
- Any claim whose direction is not established says so, so that no question
  may imply causation from it

---

### QUIZ-273 · Harvest the folklore the databases distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-267

**Shipped:** 2026-09-13 as pass 4. Two queries, six sources, **six rows: three
folklore and three keyable.** The ledger goes from 14 folklore rows to 17, at
least two in every line, and `validate-ledger.mjs` passes.

| Line | Folklore rows | Keyable after |
|---|---|---|
| Indexes & Query Plans | `-74`, `-75`, `-76` | 16 |
| Queries & SQL | `-79`, `-92` | 12 |
| Transactions & Concurrency Control | `-80`, `-82` | 12 |
| Schema Change & Migrations | `-83`, `-94` | 14 |
| Storage & Durability | `-81`, `-84`, `-85`, `-86` | 13 |
| Schema Design & Constraints | `-77`, `-78`, `-87`, `-96` | 10 |

**The L2 pass had already bought fourteen**, so this ticket's job was the two
lines with one row each. The migration query paid twice: schema-related
engine bugs (34 across six engines, where a schema built two ways answers the
same query differently) give both the folklore row `-94` and the keyable
`-93`, and constraint-testing research gives `-95` and `-96` to Schema Design.
The injection query returned mostly low-grade material; `-91` and `-92` rest
on the two usable sources and their boundary says so.

**The disconnect query does not work in this area.** As QUIZ-266 found,
database practitioners publish benchmarks and not beliefs, so a folklore row
comes from reading a measurement paper for the belief it corrects. Both
passes ran that way.

**Discovered by:** planning E22 on 2026-09-13

The ledger will open with few or no folklore rows, and the rubric asks for one
folklore distractor a question. This area is rich in stated belief: that an
index is free, that normalisation is always right, that SERIALIZABLE is too slow
to use, that a NoSQL store scales where a relational one cannot, that an ORM
hides the database, that a UUID key is harmless. Query the disconnect, as
QUIZ-253 did, so each query returns both the belief and its correction.

**Acceptance Criteria:**
- At least twelve `folklore` rows, each with the source that measures against
  it
- At least two folklore rows in every line, or the ticket records why a line
  cannot produce two
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes

---

### QUIZ-274 · Evidence for the three thinnest databases categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-267, QUIZ-270

**Shipped:** 2026-09-13 as pass 5. Six queries, 31 sources, **23 keyable claims
and one folklore row.** All three lines reach the gate and two pass the aim:

| Line | Before | After |
|---|---|---|
| Schema Design & Constraints | 10 | **16** |
| Queries & SQL | 12 | **20** |
| Transactions & Concurrency Control | 12 | **21** |

**Measured claims a pass: about four a query, twelve a pair**, at the
re-slice threshold and not below it. The expected thinnest line was Schema
Change & Migrations at 14, but the retag left it and Storage & Durability the
last two under the gate, so QUIZ-275 takes those.

**Transactions came from the application side, as the seam predicts.** Ad hoc
transactions in eight web applications, 53 of 91 with correctness issues
(`-113`); 22 verified concurrency attacks across twelve deployed e-commerce
applications (`-114`); 93 real concurrency bugs fixed with ad hoc solutions
(`-115`); 2,789 transactions and 418 isolation adjustments across 4,222 PHP
applications (`-116`). None cites a system design source. The folklore row
`-120`, that a transaction protects against races, is the belief every one of
those measures against.

**Queries & SQL came from the SQL-error literature.** Logical errors are the
ones writers never fix, across three cohorts and 33,000 queries (`-104`), and
join omission returns a wrong answer without an error for four confirmed
cognitive reasons (`-105`). Every study is on students, and the boundary says
so. The pagination claim `-103` rests on one zero-citation study.

**Schema Design came from constraint practice.** Real PostgreSQL databases and
deployed web applications miss the constraints their data needs (`-99`,
`-100`, graded `strong` across four independent measurements), and NULL
causes distinct problems that practitioners report and testers mispredict
(`-101`, `-102`).

**Discovered by:** planning E22 on 2026-09-13

`claim-budget.mjs --target 80`, run after the retag, names the three lines
furthest from sixteen. Schema Change & Migrations is the expected first, since
it holds three questions today. Aim the pass at those three and record the
rate.

**Acceptance Criteria:**
- Each of the three lines reaches 16 keyable claims by
  `claim-budget.mjs --target 80`, or the ticket records the measured rate and
  re-slices
- A pass that reaches the gate keeps going while the same query set still
  returns gradable sources, and stops at the aim of 20 or when the queries run
  dry
- Every query is recorded verbatim under `### Queries already run`
- The ticket reports measured claims a pass
- `validate-ledger.mjs` passes

---

### QUIZ-275 · Take the remaining databases categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-273, QUIZ-274

**Shipped:** 2026-09-13 as pass 6. Four queries, thirteen sources, **ten keyable
claims**, five each to Schema Change & Migrations and Storage & Durability.
Every line is now at or past the gate, and the ledger holds **111 keyable
claims and 18 folklore rows** across 141 sources at L3.

| Line | Before E22 | After QUIZ-275 |
|---|---|---|
| Indexes & Query Plans | 0 | **16** |
| Queries & SQL | 0 | **20** |
| Transactions & Concurrency Control | 0 | **21** |
| Schema Change & Migrations | 0 | **19** |
| Storage & Durability | 0 | **18** |
| Schema Design & Constraints | 0 | **16** |

**Across QUIZ-266 to QUIZ-275: 24 queries, 129 rows** (111 keyable, 18
folklore, one contested), **5.4 rows a query**. The opening passes ran at 36
claims a pass and the aimed passes at ten to twelve, which is E18's and E21's
shape. No re-slice was needed.

**The finding worth a question in every tier:** `-126`. Tuning five knobs
reaches 99 percent of what tuning many does, on Cassandra and again on
PostgreSQL. Paired with `-128`, that defaults leave 40 percent on the table,
the belief that a database is fast out of the box has its correction and its
remedy in two rows.

**Two lines came from the same seam.** Migrations gained the continuous
deployment literature: CI/CD for database applications cut failed deployments
in three industrial cases (`-124`), which questions fixed release windows.
Storage gained the tuning literature and the vacuum mechanism (`-129`,
`-130`), the second on a thin source and bounded as such.

**Discovered by:** planning E22 on 2026-09-13

The other three lines, to sixteen each. This ticket closes the research and
reports the whole ledger against the gate.

**Acceptance Criteria:**
- Every line reaches 16 keyable claims by `claim-budget.mjs --target 80`
- A pass that reaches the gate keeps going while the same query set still
  returns gradable sources, and stops at the aim of 20 or when the queries run
  dry
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes
- The ticket records the total claims added across QUIZ-273 to QUIZ-275 and
  the claims-a-pass rate, so the next epic can size its passes

---

### QUIZ-271 · Map the databases ledger to the bank at L4, and enable its citations
**Type:** Content | **Priority:** P1 | **Status:** ⏭️ Skipped
**Depends on:** QUIZ-267, QUIZ-270

**Skipped 2026-09-13, before any work started.** E18 split the map from the
rewrite because 26 of 40 observability questions already keyed a claim and 14
were rewritten. Here the ratio is reversed: 33 of 40 carry a length flag and
every flagged question is a rewrite, so a map ticket would record references
that the next sitting replaces. The work is merged into QUIZ-272, which maps
what survives, rewrites the rest, enables the area and records the first
citation baseline.

**Found by:** a grilling session on 2026-09-13, reading QUIZ-271 back against
the widened QUIZ-272.

---

### QUIZ-272 · Map the databases ledger to the bank at L4, and rewrite in place every question that keys nothing or is guessable from length
**Type:** Content | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-268, QUIZ-270, QUIZ-275

**Shipped:** 2026-09-13. **All forty questions rewritten in place**, none
deleted, each keying one `strong` or `moderate` claim, with twelve folklore
distractors placed. `databases` is in `ENABLED_AREAS`, the ledger reads L4,
and `generate-citations.mjs` cites 40 of 40. The entry-level baseline is
**40 added, 0 changed, 0 removed** against `HEAD`. Domain 405 and server 319
passing.

**Every question was a Replace.** Thirty-three carried a length flag and the
other seven were definitional (what a LEFT JOIN returns, what a foreign key is
for), which the keying skill triages as Replace on a bank with a ledger. The
four questions on system design's ground and the idempotency question are
gone: `backend_engineer.ts#5` now asks how common blocking schema changes are,
and `principal_data_engineer.ts#1`, `#4`, `#6` and `#8` ask about ORM data
access, CHECK constraints in production, raw-SQL anti-patterns and CI/CD for
database changes.

**The grid after:**

| | application_developer | backend_engineer | database_engineer | principal_data_engineer | total |
|---|---|---|---|---|---|
| Queries & SQL | 4 | 2 | **0** | 2 | 8 |
| Indexes & Query Plans | 1 | 2 | 3 | 1 | 7 |
| Schema Design & Constraints | 3 | 2 | 1 | 1 | 7 |
| Transactions & Concurrency Control | 1 | 2 | 2 | 1 | 6 |
| Schema Change & Migrations | **0** | 2 | 1 | 2 | 5 |
| Storage & Durability | 1 | **0** | 3 | 3 | 7 |

**Three empty cells of 24**, down from four. The floor is ratcheted from 3 to 5.

**One stem collided on the first draft.** "What is the likely cause?" is in
`system_design_questions/architect.ts`, and the rewrite script refused the
batch until it was reworded. Two answers were flagged for length and levelled
without touching the key. Friction 0 of 40. Every `c` was re-read against its
stem as a separate pass.

**Discovered by:** planning E22 on 2026-09-13

**The research runs first.** Grilled and decided on 2026-09-13: forty rewrites
onto a two-pass ledger would spend the claims the rounds need and land with
invented distractors, because QUIZ-273's folklore rows would not exist yet.
The keying skill's rule against converting straight after L1 is the same
argument one rung up. The retag already aims the research, so the rewrite
aims nothing and can wait.

First map: every question that already keys a `strong` or `moderate` claim
and carries no length flag gets its `<file>#<index>:key` reference in the
ledger's `Questions` column. QUIZ-196 is the template for that half. Then
every question that keys nothing, and every question
`answer-length-stats.mjs` flags, is rewritten in the same index onto an
uncovered keyable claim in the same tier, short-form, with one folklore
distractor where the ledger holds one. A prose key of fourteen words cannot be
levelled by lengthening its distractors without leaving short form, so a
length flag is a rewrite here and not a levelling. Grilled and decided on
2026-09-13. The four questions on system design's
ground and the off-subject idempotency question go first: `backend_engineer.ts#5`, `principal_data_engineer.ts#1`, `#4`,
`#6` and `#8`. Each lands in the line that is thinnest in its tier at the time.
None is deleted, so no reference moves.

Expect nearly all of the forty. The bank is "What is X?" stems keyed to prose
answers, which the keying skill triages as Replace and not Reword, and 33 of
the 40 carry a length flag before any claim is mapped.

**Acceptance Criteria:**
- Every question in the bank keys a `strong` or `moderate` claim and cites it
- `databases` is in `ENABLED_AREAS` in `scripts/generate-citations.mjs`
- `validate-citation-wiring.mjs` and `validate-ledger.mjs` pass, and the
  maturity reads L4
- The five strays no longer ask about consistency across replicas, CAP, the
  dual write or an idempotent endpoint
- The ticket records the grid after, so QUIZ-276 sizes round 1 against it
- The per-category floor is ratcheted to the new measured floor
- `generate-citations.mjs --area databases --dry-run` output is recorded as
  the baseline every later ticket compares against, entry by entry
- `answer-length-stats.mjs` and `question-friction.mjs` are clean across all
  four tier files
- Every `c` is re-read against its own stem as a separate pass

---

### QUIZ-269 · Thirty-three databases answers are guessable from their length
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-272

**Shipped:** 2026-09-13, inside QUIZ-272. `answer-length-stats.mjs` flags
**0 of 40** across all four tier files and `question-friction.mjs` flags 0 of
40. The rewrite landed thirty-eight clean; `application_developer.ts#7` and
`database_engineer.ts#10` were levelled by lengthening or shortening the wrong
answers, and no key was touched. Nothing was left for a separate diff.

**Discovered by:** planning E22 on 2026-09-13

`answer-length-stats.mjs` flags 33 of 40 keyed answers: 7 in
`application_developer.ts`, 7 in `backend_engineer.ts`, 10 in
`database_engineer.ts` and 9 in `principal_data_engineer.ts`. The keys are prose
sentences and the distractors are not. `question-friction.mjs` flags 7 stems
over ten words. This is QUIZ-246's defect in a fourth bank, at five times the
size.

QUIZ-272 rewrites every flagged question, so this ticket is the closing
check: it re-runs both scripts after QUIZ-272 and levels any flag a rewrite
introduced. It expects to touch few questions or none.

**Acceptance Criteria:**
- `answer-length-stats.mjs` flags zero questions in all four tier files
- `question-friction.mjs` flags zero
- Wrong answers are lengthened or shortened to match. **Never shorten the key
  at the cost of accuracy**, and never pad it
- Every fix is in place, so no citation reference moves
- Re-run in every authoring round, and treat a new flag as a defect in that
  round

---

### QUIZ-276 · Grow the databases bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-265, QUIZ-269, QUIZ-272

**Shipped:** 2026-09-13. **72 questions appended, 18 a tier, taking the bank from
40 to 112.** The no-empty-cell guard ships in this diff and the floor is
ratcheted to 17. Domain 406 and server 319 passing.

**The grid, measured by `bank-grid.mjs`:**

| | application_developer | backend_engineer | database_engineer | principal_data_engineer | total |
|---|---|---|---|---|---|
| Queries & SQL | 5 | 5 | 5 | 5 | 20 |
| Indexes & Query Plans | 4 | 5 | 5 | 5 | 19 |
| Schema Design & Constraints | 5 | 5 | 5 | 4 | 19 |
| Transactions & Concurrency Control | 4 | 5 | 5 | 5 | 19 |
| Schema Change & Migrations | 5 | 4 | 4 | 4 | 17 |
| Storage & Durability | 5 | 4 | 4 | 5 | 18 |

**Zero empty cells of 24, floor 17, tier spread 1.00x.** Every line is past ten,
so QUIZ-277 can run. 112 questions key 105 distinct claims, so no claim is
near the ceiling; `claim-usage.mjs` reports zero spent in every line.

**QUIZ-265's scripts ran the round.** The append refused the batch once, on
"What did a study of six engines find?", which QUIZ-272 had already used in
`database_engineer.ts`. Sixteen answers were flagged for length on the first
draft, all keys of one or three words against two-word distractors, and the
levelling script rewrote 48 wrong answers from index 11 up without touching a
key. The entry-level comparison against `HEAD` reads **72 added, 0 changed, 0
removed**. Friction 0 of 112.

**Discovered by:** planning E22 on 2026-09-13

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it must take every line past ten answerable questions so
QUIZ-277 can run. QUIZ-259 is the template, and the four scripts QUIZ-265 lands
run before the append.

**Acceptance Criteria:**
- The bank holds about 112 questions and the tiers stay within a tenth
- No category-by-tier cell is empty, and **the no-empty-cell guard ships in
  this same diff**
- Every category holds more than ten questions
- The per-category floor is ratcheted again
- Every option is hand-read against its stem, and every stem is unique across
  all fourteen banks
- The citation dry run is compared entry by entry against the previous run,
  and no existing entry changed
- No claim carries more than five questions without a declared facet
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-277 · Offer databases topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-276

**Shipped:** 2026-09-13. `topicsPickable: true` in
`frontend/src/quizzes/databases/databases-quiz.definition.ts`, `'databases'`
removed from `UNDER_CONVERSION`, which is empty again, and the frontend bundle
rebuilt in the same diff. Server 319 and frontend 795 passing; the
pickable-equals-categorised guard is green with the list empty. No component
work was needed, as expected since QUIZ-162.

Both conditions from `bank-grid.mjs` held: zero empty cells, and every line at
17 to 20 answerable questions. The accepted consequence stands: a line survives
one sitting a player until QUIZ-278.

**Discovered by:** planning E22 on 2026-09-13

Turn `topicsPickable` on in
`frontend/src/quizzes/databases/databases-quiz.definition.ts` and remove
`'databases'` from `UNDER_CONVERSION`. QUIZ-260 is the template.

**Accepted consequence.** A sitting is ten questions and each line holds about
18 after round 1, so a line survives one sitting a player before the picker
stops offering it. It comes back when QUIZ-278 lands.

**Acceptance Criteria:**
- The lobby offers the databases lines
- A drafted sitting on any one line fills without repeating a question
- `server/tests/drafted-topics.test.js` passes with `'databases'` removed from
  `UNDER_CONVERSION`
- The frontend bundle is rebuilt in the same diff, as `477b7f5` had to do for
  agile

---

### QUIZ-278 · Grow the databases bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-276

**Shipped:** 2026-09-13. **72 questions appended, 18 a tier, three a cell,
taking the bank from 112 to 184.** Every line holds 29 to 32, the floor is
ratcheted to 29, and no claim is at the ceiling. Domain 406 and server 319
passing. Entry comparison against `HEAD`: **72 added, 0 changed, 0 removed**.
Friction 0 of 184.

**Three stems collided on the first draft** ("What is the likely cause?",
"What is the risk?", "What did the comparison show?"), all short
interrogatives other banks already hold. Twenty-four answers were flagged for
length and levelled from index 29 up. One reference was written inverted, a
folklore row as the key and its correction as the distractor; the ledger
validator caught it before the citations were generated, and it was swapped.

**Discovered by:** planning E22 on 2026-09-13

About 72 more, 18 a tier, to a bank of about 184, three a cell. Aim each
question at the cell that is thinnest in its tier and at a claim with a free
slot.

**Acceptance Criteria:**
- The bank holds about 184 questions and the tiers stay within a tenth
- The per-category floor is ratcheted
- Every option is hand-read against its stem, and every stem is unique across
  all fourteen banks
- The citation dry run is compared entry by entry against the previous run,
  and no existing entry changed
- No claim carries more than five questions without a declared facet
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-279 · Grow the databases bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-278

**Shipped:** 2026-09-13. **72 questions appended, 18 a tier, three a cell,
taking the bank from 184 to 256.** Every line holds 41 to 44, the floor is
ratcheted to 41, and no claim is at the ceiling. Domain 406 and server 319
passing. Entry comparison against `HEAD`: **72 added, 0 changed, 0 removed**.
Friction 0 of 256.

One stem collided on the first draft ("What explains the difference?", in
system design). Twenty-three answers were flagged for length and levelled from
index 47 up, three of them twice, since a first levelling that lengthens the
distractors past a one-word key trips the gate the other way.

**Indexes & Query Plans is the line to watch.** It holds fourteen keyable
claims against a target of about 67 questions, which is 4.8 a claim against a
ceiling of five. Rounds 4 and 5 must place its 24 remaining questions on the
claims with two or fewer, and any claim that reaches five needs a declared
facet or the round stops.

**Discovered by:** planning E22 on 2026-09-13

About 72 more, to a bank of about 256. Same shape as QUIZ-278.

**Acceptance Criteria:**
- The bank holds about 256 questions and the tiers stay within a tenth
- The per-category floor is ratcheted
- Every option is hand-read against its stem, and every stem is unique across
  all fourteen banks
- The citation dry run is compared entry by entry against the previous run,
  and no existing entry changed
- No claim carries more than five questions without a declared facet
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-280 · Grow the databases bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-279

**Shipped:** 2026-09-13. **74 questions appended, taking the bank from 256 to
330**, at 82/83/83/82 a tier, which is within a tenth and leaves round 5 an
even 18/17/17/18 to reach 100 each. Every line holds 52 to 59, the floor is
ratcheted to 52. Domain 406 and server 319 passing. Entry comparison against
`HEAD`: **74 added, 0 changed, 0 removed**. Friction 0 of 330 after one setup
was trimmed by four words.

**Indexes & Query Plans took eleven, not twelve.** It holds fourteen keyable
claims and `databases-57` reached the ceiling of five this round, so round 5
places its remaining eleven on the thirteen claims still open. Queries & SQL
took the two spare, and the line totals stay within seven of each other.

Twenty answers were flagged for length and levelled from index 65 up. The
floor was first typed as 53 against a measured 52 and the guard caught it.

**Discovered by:** planning E22 on 2026-09-13

About 72 more, to a bank of about 328. Same shape as QUIZ-278.

**Acceptance Criteria:**
- The bank holds about 328 questions and the tiers stay within a tenth
- The per-category floor is ratcheted
- Every option is hand-read against its stem, and every stem is unique across
  all fourteen banks
- The citation dry run is compared entry by entry against the previous run,
  and no existing entry changed
- No claim carries more than five questions without a declared facet
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-281 · Grow the databases bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-280

**Shipped:** 2026-09-13. **70 questions appended, 18/17/17/18, taking the bank
from 330 to exactly 400 at 100 a tier.** This closes E22. Domain 406 and
server 319 passing. Entry comparison against `HEAD`: **70 added, 0 changed, 0
removed**. Friction 0 of 400, length 0 of 400 after 23 were levelled from
index 83 up.

**The final grid, measured by `bank-grid.mjs`:**

| | application_developer | backend_engineer | database_engineer | principal_data_engineer | total |
|---|---|---|---|---|---|
| Queries & SQL | 16 | 17 | 17 | 16 | 66 |
| Indexes & Query Plans | 16 | 17 | 16 | 16 | 65 |
| Schema Design & Constraints | 17 | 17 | 17 | 16 | 67 |
| Transactions & Concurrency Control | 16 | 17 | 16 | 17 | 66 |
| Schema Change & Migrations | 18 | 16 | 16 | 16 | 66 |
| Storage & Durability | 17 | 16 | 18 | 19 | 70 |

**Zero empty cells of 24, floor 65, tier spread 1.00x.**

**What the next epic needs.** 400 questions key 111 keyable claims at **3.60
a claim**, the same ratio E21 landed on, with **zero uncovered claims and zero
uncited by design**, since the definitional questions the old bank asked were
replaced rather than kept. 54 questions carry a folklore distractor from the
ledger's eighteen rows. Ten claims sit at the ceiling of five, nine of them
in Indexes & Query Plans, which held fourteen keyable claims against a line
of 65 and finished at 4.6 a claim. That line has no headroom: another round
there needs a research pass first, or declared facets.

**Across the five rounds:** 360 questions appended, five stem collisions
refused by the append script, 106 answers levelled by the bounded script,
one inverted reference caught by the ledger validator, one floor typed ahead
of the grid caught by the guard. Every round ran the four QUIZ-265 scripts in
the order the skill names.

**Discovered by:** planning E22 on 2026-09-13

The last 72, to exactly 400 at 100 a tier. This round closes the epic, so it
also records what the next epic needs: the final grid, the claims-a-question
ratio, the uncited-by-design count, and the per-line claim count against the
gate.

**Acceptance Criteria:**
- The bank holds exactly 400 questions at 100 a tier
- The per-category floor is ratcheted to its final value
- Every option is hand-read against its stem, and every stem is unique across
  all fourteen banks
- The citation dry run is compared entry by entry against the previous run,
  and no existing entry changed
- No claim carries more than five questions without a declared facet
- `answer-length-stats.mjs` and `question-friction.mjs` are clean
- `NOW.md` and the E22 row in the epics table record the completion date

---

## E23 — Security Bank Depth

E16 took Software Testing from 121 questions to 400. E17 through E22 ran the
same arc on architecture, observability, code quality, DevOps, agile and
databases, and E22 finished on 2026-09-13. This epic runs it an eighth time, on
`domain/src/security_questions/`.

E23 follows `.claude/skills/converting-a-bank-to-categories/` for the order, the
guard timing and the round size, and
`.claude/skills/keying-a-bank-to-its-ledger/` for the research and the citation
wiring. The ledger sits at L2, so the order is E17's and E21's and not E22's:
**retag first, then research**, because `claim-budget.mjs` reads a ledger and
the first tags, and the retag is what makes its report aim the passes.

Measured on 2026-09-15, before any change:

| | Databases at E22 | Security today |
|---|---|---|
| Questions | 40 | **40** |
| Tiers | 10/10/10/10 | **10/10/10/10** |
| Categories | eighteen free first tags, picker off | **ten free first tags, picker off, 19 empty cells of 40, floor 1** |
| Ledger maturity | none | **L2, two passes, last researched 2026-08-30** |
| Keyable claims | 0 | **47**, 10 `strong` and 37 `moderate`, plus one `contested` |
| Claims in the thinnest line | 0 | **7** |
| Folklore claims | 0 | **7** |
| Boundary column | — | **empty on every row**, which L3 requires |
| Questions that key a claim | 0 | **40 of 40** |
| Questions owned by another bank | 5 | **0**, by hand read |
| Citations enabled | no | **yes**, `security` is in `ENABLED_AREAS` at `scripts/generate-citations.mjs:36` |
| Answers flagged for length | 33 of 40 | **9 of 40** |

The tier order is security_analyst, penetration_tester, security_engineer,
ciso, which is the order `SecurityQuestioner` passes to `TieredQuestioner` as
easy, medium, hard and extreme. The file names are the rung names, so nothing of
the kind QUIZ-179 needed applies here.

**This epic owes no tooling.** The eight scripts under `.claude/skills/*/scripts/`
take a bank directory or a ledger path. `security` is in the research skill's
Scope and in `ENABLED_AREAS`.

**400 is fixed. The count is not, and the ledger decides it.** `CONTEXT.md`
says the count is the number of subjects the ledger grades. The six lines below
are candidates, and every one holds seven or more graded claims today, so the
"probe first" row of the skill does not fire. A shortfall in one line is
answered with another research pass, then with declared facets under
`## Claim ceilings`, then with a merge. Never with a smaller bank.

**E23 is complete, 2026-09-15.** The bank holds 400 questions across six
categories, 66 or 67 each, and the ledger holds 138 rows at L4 with 109 keyable
and 28 folklore, from 47 keyable and 7 folklore at the start. Every one of the
400 questions keys a `strong` or `moderate` claim, at **3.67 questions a claim**,
and zero are uncited by design. Fourteen tickets shipped in one day and one
defect was filed on the way, QUIZ-296. Five claims sit at the ceiling of five:
`-109` and `-111` in Passwords & Authentication, and `-12`, `-44` and `-46` in
Secure Code Review, so those two lines are where the next pass on this bank
starts and it needs research first. Eight banks now hold 400 and six hold about
40.

---

### The boundary with the other banks

ADR 0003 applies: when two banks want one subject, it belongs to the bank whose
ledger already grades its claims. Every neighbouring `*-categories.ts` was read
before the lines below were drawn, and every neighbouring ledger was grepped for
security subjects.

| Subject | Goes to | On the count |
|---|---|---|
| Infrastructure and cloud security smells, Kubernetes misconfiguration, encryption at rest | **devops** | `devops-31`, `-32`, `-36`, `-46` and `-48` at 400-question depth against 0 graded here |
| Release cadence and the vulnerability rate | **devops** | `devops-54` |
| SQL injection and prepared statements | **databases** | `databases-91` and `-92` |
| Alert fatigue in security operations, the on-call incident | **observability** | `observability-41`, and Incident Response & Debugging holds the incident at 400 |
| Code review's effect on post-release defects and design anti-patterns | **code_quality** | `code_quality-02` to `-05` and `-59` |
| Whether review finds *vulnerabilities*, and what makes a security review work | **security**, by a hand-drawn seam | `security-11`, `-12`, `-42` to `-46` and `-48` against 0 in the code quality ledger |

**Two seams are drawn by hand and go into the categories file.** The code
review seam is the outcome variable, decided 2026-09-15: a claim whose measured
outcome is a vulnerability belongs to security, and a claim whose outcome is a
defect, an anti-pattern or a review smell belongs to code quality. So
`security-43` and `-46` stay here although `code_quality-02` and `devops-61`
grade the same review metrics against defects. Security keeps disclosure, time to patch and bug bounty
outcomes, and observability keeps the on-call incident. Security never draws an
infrastructure line.

### The vocabulary

Six lines, cut by where a security outcome is decided: at the login, in the
person, in the reviewer, in the tool, in the design, and in the organisation.
Each line passes all three tests in `CONTEXT.md`. The counts are a hand read of
the ledger's keyable rows.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Passwords & Authentication | what makes a password hard to guess? | an attacker holding an old password derives the replacement, so expiry fails its own goal | **9**, security-25 to -33 |
| Awareness Training & Behaviour | what does awareness training teach? | the behavioural effect is not distinguishable from zero in meta-analysis | **7**, security-18 to -24 |
| Secure Code Review | what is a reviewer asked to look for? | more reviewers on a file predicts more vulnerabilities, not fewer | **8**, security-11, -12, -42 to -46, -48 |
| Automated Vulnerability Detection | what does a scanner report? | most warnings in a vulnerable function are unrelated to its vulnerability | **7**, security-34 to -40 |
| Secure Design & Lifecycle | which phase is cheapest to fix in? | no causal evidence exists that threat modelling makes shipped software safer | **7**, security-01, -02, -08, -13, -14, -41, -47 |
| Practice Adoption & Governance | what does a security policy file do? | mature, maintained and widely used projects gain more from the same practices than small or inactive ones (security-06, since -05 is `contested` and may not key) | **9**, security-03, -04, -06, -07, -09, -10, -15, -16, -17 |

The ledger's `## Open gaps` route to lines: MFA and account recovery to
Passwords & Authentication, cryptographic API misuse to Secure Design &
Lifecycle, supply chain, disclosure and bug bounties to Governance, and the
practitioner-belief folklore pass to all six.

**Static Analysis was rejected as a name, 2026-09-15.** It names a tool class,
which is the second `CONTEXT.md` test. The line is kept as Automated
Vulnerability Detection, which names the problem a machine is asked to solve
and leaves Secure Code Review as the human half of the same problem.

**Governance, Risk & Vulnerability Management was rejected as a name,
2026-09-15.** Three nouns listed is a line drawn around the leftovers. The nine
claims share one subject, how an organisation decides what to do about security
and whether the decision works, and Practice Adoption & Governance names it.

**Cryptography was rejected.** It is settled mathematics with nothing to grade,
as the ledger's own `## Open gaps` says. API misuse, if graded, sits under
Secure Design & Lifecycle.

**Web Application Vulnerabilities and OWASP were rejected.** The subject is
definitional, and SQL injection is on databases' ground.

**Infrastructure & Cloud Security was rejected.** DevOps owns five graded claims
on it at 400-question depth.

**Penetration Testing was rejected.** It is a tier name and a tool, and the
ledger grades nothing on it.

**Incident Response was rejected.** Observability holds the line at 400.
Security disclosure outcomes live inside Governance instead.

**Security Culture was rejected.** It is a facet of every line, so it is a
difficulty band and not a subject.

### The grid, before anything changes

`bank-grid.mjs` reads the first tag and reports ten of them, 19 empty cells of
40 and a floor of 1. That grid measures the tags and not the lines. QUIZ-282
records the grid measured against the six lines after the retag, and it is that
grid the guards and the rounds are sized against.

### The claim budget

400 over six categories is 67 each. `claim-budget.mjs` computes
`ceil(target / 5)`, so `--target 80` gives 16 and `--target 96` gives 20. **The
gate is 16**, the same as every earlier epic.

| | Flag | Claims a category | Bank total | Job |
|---|---|---|---|---|
| The gate | `--target 80` | 16 | 96 | QUIZ-288 cannot pass below it |
| The aim | `--target 96` | 20 | 120 | what a pass is trying to reach |

The gate is **49 keyable claims away from 47.** E21's aimed passes ran at 4.8
claims a query, about ten a pass, so the gate is about five aimed passes, which
is why the research is four tickets and not one.

**Folklore buys no budget.** `folklore`, `contested` and `unsupported` rows may
never key an answer. QUIZ-286 buys distractors and nothing else.

**Every research ticket reports its measured claims-a-pass rate. Below twelve
claims a pass, QUIZ-287 and QUIZ-288 are re-sliced into more tickets.** That
re-slice is authorised here.

**The exit fires on the gate and never on the aim.**

### When a guard ships

The tiers are level at 10/10/10/10, so the balance guard is true the day the
retag lands. The per-category floor lands at whatever QUIZ-282 measures and is
ratcheted by QUIZ-290 before any later round runs. No-empty-cell is false and
ships inside QUIZ-290.

### Append, never insert — and never delete

QUIZ-226 and QUIZ-247 are both still open. A ledger reference is a positional
index, and moving a question above one slides every later reference in that
file onto the wrong stem, with no error and no red test. This bank carries
forty references today.

So every round appends to the end of each tier array, QUIZ-284 rewrites in
place and deletes nothing, and every ticket after QUIZ-282 re-runs
`node scripts/generate-citations.mjs --area security --dry-run` and
`citation-entry-diff.mjs --area security`. Any change to an existing entry is a
shift, and the ticket stops.

### The form of the bank

Nine of forty keys are longer than their distractors, and every one is a
three-word `c` against two-word wrong answers. QUIZ-284 rewrites the nine in
place, and `answer-length-stats.mjs` is the closing check per tier file.

### The rounds

Five rounds of 72, over 24 cells, at three a cell.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3 |
| Round 2 | ~184 | ~46 | ~3 |
| Round 3 | ~256 | ~64 | ~3 |
| Round 4 | ~328 | ~82 | ~3 |
| Round 5 | 400 | 100 | ~3 |

Authoring is sliced by round, never by tier and never by category, for the
reasons E20 records.

**Every round hand-reads every option against its stem.** Nothing verifies that
the key is the true answer, and nothing can.

**Every round keeps every stem unique across all fourteen banks.** The stem
check in `append-questions.mjs` runs before the append.

**Check answer form with `answer-length-stats.mjs`**, one tier file at a time.

**The tickets below are in dependency order, not id order.**

---

### QUIZ-282 · Group the security bank into six categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-15. `security-categories.ts` declares the six lines, the
questioner exposes them, and all forty questions carry the category first and a
free tag second. `'security'` is in `UNDER_CONVERSION`, and
`drafted-topics.test.js` now uses `frontend` as its unconverted proof bank,
since `security` was that proof. Domain 406 and server 319 passing. The
citation dry run reports 40 questions cited, unchanged.

**The grid, measured by `bank-grid.mjs`:**

| | security_analyst | penetration_tester | security_engineer | ciso | total |
|---|---|---|---|---|---|
| Passwords & Authentication | 5 | **0** | **0** | 1 | 6 |
| Awareness Training & Behaviour | 2 | **0** | **0** | 4 | 6 |
| Secure Code Review | **0** | 3 | 3 | 1 | 7 |
| Automated Vulnerability Detection | 1 | 5 | 1 | **0** | 7 |
| Secure Design & Lifecycle | **0** | 2 | 4 | 1 | 7 |
| Practice Adoption & Governance | 2 | **0** | 2 | 3 | 7 |

**Eight empty cells of 24, a per-category floor of 6, tier spread 1.00x.** No
question is provisional: every one keys a security claim, so none sits on
another bank's ground.

**Discovered by:** planning E23 on 2026-09-15

Declare the six lines above in `security-categories.ts`, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-267 is the template.

**Acceptance Criteria:**
- `domain/src/security_questions/security-categories.ts` declares the six
  categories `as const`, a derived type, the six rejected lines with the test
  each failed, and the two hand-drawn seams
- `domain/src/questioners/security-questioner.ts` exposes `readonly categories`
- Every question in the four tier files carries exactly two tags, the category
  first
- `'security'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- `server/src/domain/dist/**` is rebuilt by `npm run build` in `domain`
- The `Shipped:` note carries the grid `bank-grid.mjs` measures, and any
  provisional question is marked in it
- `generate-citations.mjs --area security --dry-run` reports 40 references,
  unchanged from before the retag
- Domain and server tests pass

---

### QUIZ-283 · Hold the security tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-282

**Shipped:** 2026-09-15. `domain/tests/security-bank.test.ts`, six tests: two
tags, a known category, the category first only, no empty category, a floor of
6 and the tiers within a tenth. No-empty-cell is left for QUIZ-290. Domain 412
passing.

**Discovered by:** planning E23 on 2026-09-15

`domain/tests/security-bank.test.ts`, modelled on
`domain/tests/system-design-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum QUIZ-282 measured
- The tiers within a tenth, with the tolerance a named constant and the draw as
  its reason
- No no-empty-cell guard, which ships in QUIZ-290
- Domain tests pass

---

### QUIZ-284 · Nine security answers are guessable from their length
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-15. Twenty-seven wrong answers levelled to three words, no
key touched, no question moved. `answer-length-stats.mjs` reports 0 of 10 for
each tier file. The citation entry diff reads 0 changed, 0 removed. Domain 412
passing.

**Discovered by:** running `answer-length-stats.mjs` while planning E23 on
2026-09-15. Every flag is a three-word `c` against two-word distractors: ciso 1,
3 and 10; penetration_tester 9 and 10; security_analyst 6 and 10;
security_engineer 7 and 9.

**Acceptance Criteria:**
- The nine options are rewritten in place, no question moves and none is
  deleted
- `answer-length-stats.mjs` reports 0 flagged for each of the four tier files
- `citation-entry-diff.mjs --area security` reads 0 changed and 0 removed
- Domain tests pass

---

### QUIZ-285 · Take the security ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-09-15 as pass 3. Two queries, eight sources, **47 boundaries**
and **eight new rows**: seven `moderate` and one `folklore`. Maturity reads L3 and
`validate-ledger.mjs` passes. Keyable claims go from 47 to 54, so the gate is 42
away. Secure Code Review gained `-56` to `-59` (review coverage against security
bugs, the Chromium case-control attributes, developers not spontaneously
reviewing for security, and which issue kinds review catches). Practice Adoption
& Governance gained `-60` to `-62` on dependency persistence, coordinated
disclosure and issue resolution, plus folklore `-63`. security-05 stays
`contested` with its confounders named; -11 and -45 both hold as breadth against
frequency; -41 keys a claim about the literature. Measured rate: 3.5 keyable
claims a query.

**Discovered by:** planning E23 on 2026-09-15. Every keyable row has `—` in its
Boundary column, and the validator requires boundaries at L3.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/security.md`
  carries a Boundary
- security-05 is settled, either regraded or kept `contested` with the
  attention-against-exposure reading written down
- security-11 against security-45 has its breadth-against-frequency boundary
  stated
- security-41 records how it may be keyed: as a claim about the literature
- Every keyable claim the boundary queries return is graded and added, since a
  moderator is often a new claim, and the ticket reports how many. The exit is
  the boundaries, never a claim count. Decided 2026-09-15
- The research log records the pass and its verbatim queries
- `validate-ledger.mjs` passes at L3

---

### QUIZ-286 · Harvest the folklore the security distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-15 as pass 4. Two queries aimed at the disconnect, fifteen
sources, **six folklore rows** (`-65`, `-67`, `-69`, `-72`, `-80`, `-81`) each
beside the finding that corrects it, and **fourteen findings** banked on the way.
Folklore goes from 8 to 14. Keyable goes from 54 to 68, so the gate is 28 away.
Secure Design & Lifecycle gained five (conceptual misunderstanding over slips,
trust in insecure AI suggestions, app developers' security rationale, forum
snippets, AI shifting security to review) and Practice Adoption & Governance
gained eight (breach effect, developer motivation, six bounty rows). Measured
rate: 7 keyable claims a query, so no re-slice. Folklore per line: Passwords 3,
Awareness 1, Review 1, Automated 1, Design 3, Governance 5.

**Discovered by:** planning E23 on 2026-09-15. Seven folklore rows serve forty
questions today and the ledger's `## Open gaps` names this as the binding
shortage.

**Acceptance Criteria:**
- A practitioner-belief pass on scanner coverage, penetration-test value,
  secure-coding training, MFA and supply chain, graded as the literature returns
  it and never manufactured to fill a quota
- Each new folklore row names the line it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-287 · Evidence for the three thinnest security categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-282, QUIZ-285

**Shipped:** 2026-09-15 as pass 5. Two queries, 21 sources, **twenty findings
and five folklore rows**. By the time it ran, QUIZ-286 had lifted Secure Design
& Lifecycle to 12, so the pass took the two lines still at 7: Awareness
Training & Behaviour went to 19 (`-84` to `-98`, led by the randomised null on
annual and embedded training, graded `strong` on three converging studies) and
Automated Vulnerability Detection went to 15 (`-99` to `-108`, on how developers
handle warnings, suppressions and false-alarm filters). Keyable claims 88, gate
8 away. Rate 10 keyable a query, no re-slice. Lines: Passwords 9, Awareness 19,
Review 13, Automated 15, Design 12, Governance 20.

**Discovered by:** planning E23 on 2026-09-15

Aimed by `claim-budget.mjs --target 96` after the retag. Awareness Training &
Behaviour, Automated Vulnerability Detection and Secure Design & Lifecycle
hold seven each. Cryptographic API misuse lands under Secure Design if graded.

**Acceptance Criteria:**
- Each of the three lines gains keyable claims toward 20
- The ticket reports the measured claims a pass, and re-slices if below twelve
- Every claim that cites a source in another bank's ledger is sent to that bank
- `validate-ledger.mjs` passes

---

### QUIZ-288 · Take the remaining security categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-287

**Shipped:** 2026-09-15 as pass 6. Four queries, 24 sources, **21 findings and
nine folklore rows**. Passwords & Authentication went from 9 to 16 on MFA, its
adoption and account recovery (`-109` to `-118`). Secure Design & Lifecycle went
from 12 to 20 on cryptographic API misuse, graded `strong` on three converging
studies, and ad hoc threat modelling (`-119` to `-128`). Secure Code Review went
from 13 to 16 (`-129` to `-133`), Automated Vulnerability Detection to 17 and
Practice Adoption & Governance to 21. The shift-left cost multiplier is graded
folklore at `-138`: the aimed query returned simulations and position papers and
no measurement. **Keyable claims 109, every line at 16 or more by hand count**,
so the gate holds. `claim-budget.mjs` still reports 6 or 7 a line because it
counts referenced claims only, and QUIZ-289 is what makes it report the ledger.
Rate 5.25 keyable a query. Folklore 28. Lines: Passwords 16, Awareness 19,
Review 16, Automated 17, Design 20, Governance 21.

**Discovered by:** planning E23 on 2026-09-15

Passwords & Authentication via MFA, phishing-resistant factors and account
recovery. Secure Code Review via what makes a security review work. Governance
via supply chain, disclosure, time to patch and bug bounties.

**Acceptance Criteria:**
- `claim-budget.mjs --target 80` reports every line at 16 or more
- The ticket reports the measured claims a pass
- `validate-ledger.mjs` passes

---

### QUIZ-289 · Map the security ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-284, QUIZ-286, QUIZ-288

**Shipped:** 2026-09-15 as pass 7. Maturity reads L4. All forty questions
already keyed a claim and none rested on folklore, so nothing was rewritten and
no index moved. **69 keyable claims are uncovered** and listed by line in
`## Open gaps`, which is what the rounds draw from. The validator names each as
a warning and passes. `validate-citation-wiring.mjs` passes and the dry run
cites 40 of 40. The displaced CSP question stays displaced: no pass graded a
browser-enforced mitigation.

**Discovered by:** planning E23 on 2026-09-15

The mapping pass. All forty questions key a claim today, so the job is the
uncovered list and the displaced CSP question in `## Open gaps`.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered
- The displaced CSP question is recovered only if a browser-mitigation claim was
  graded, and by append in QUIZ-290, never by insert
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area security` reads 0 changed and 0 removed

---

### QUIZ-290 · Grow the security bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-283, QUIZ-289

**Shipped:** 2026-09-15. **72 questions appended, 18 a tier, taking the bank from
40 to 112.** The no-empty-cell guard ships in this diff and the floor is
ratcheted to 18. Domain 413 and server 319 passing. `returning-player.test.js`
now uses `frontend` as its 40-question bank, since it hard-coded `security` at
40.

**The grid, measured by `bank-grid.mjs`:**

| | security_analyst | penetration_tester | security_engineer | ciso | total |
|---|---|---|---|---|---|
| Passwords & Authentication | 8 | 3 | 3 | 4 | 18 |
| Awareness Training & Behaviour | 5 | 3 | 3 | 7 | 18 |
| Secure Code Review | 3 | 6 | 6 | 4 | 19 |
| Automated Vulnerability Detection | 4 | 8 | 4 | 3 | 19 |
| Secure Design & Lifecycle | 3 | 5 | 7 | 4 | 19 |
| Practice Adoption & Governance | 5 | 3 | 5 | 6 | 19 |

**Zero empty cells of 24, floor 18, tier spread 1.00x.** Every line is past ten,
so QUIZ-291 can run. 112 questions key 101 distinct claims and `claim-usage.mjs`
reports zero at the ceiling in every line. Twenty-six questions carry a folklore
distractor.

**The scripts ran the round.** The append refused nothing. Twelve answers were
flagged for length on the first draft, all keys of three words against two-word
distractors, and the levelling script rewrote 36 wrong answers from index 11 up
without touching a key. Friction 0 of 112 per tier file. The entry-level
comparison against `HEAD` reads **72 added, 40 changed, 0 removed**, and every
one of the 40 is a `boundary` field going from empty to the L3 text, because the
generated file had not been regenerated since QUIZ-285. No stem moved.

**Found and filed, not fixed:** `append-questions.mjs` writes no comma after the
last existing question, so a tier file whose tenth question ends without one
fails to parse after the append. All four security files did. QUIZ-296.

**Discovered by:** planning E23 on 2026-09-15

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it must take every line past ten answerable questions so
QUIZ-291 can run. QUIZ-276 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in this
  diff
- The floor is ratcheted to the new minimum
- Every question is appended, none inserted, and the citation entry diff reads
  72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-291 · Offer the six security topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-290

**Shipped:** 2026-09-15. `security-quiz.definition.ts` gains `topicsPickable:
true` and `UNDER_CONVERSION` is empty again, its resting state. `bank-grid.mjs`
shows every category at 18 or more and no empty cell. Server 319 and frontend
795 passing. No component work: the picker has been one component since
QUIZ-162.

**Discovered by:** planning E23 on 2026-09-15

**Acceptance Criteria:**
- `frontend/src/quizzes/security/security-quiz.definition.ts` gains
  `topicsPickable: true`
- `'security'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-292 · Grow the security bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-290

**Shipped:** 2026-09-15. **72 appended, 18 a tier, 112 to 184.** Floor ratcheted
to 30, zero empty cells, tier spread 1.00x. Every line holds 30 or 31. The
append refused two stems already in system design and agile, reworded before
the apply. Ten answers flagged for length on the first draft, levelled from
index 29 up without touching a key. Friction 0 of 46 per file. Entry diff
**72 added, 0 changed, 0 removed**. 184 questions over 106 claims, none at the
ceiling. Domain 413 and server 319 passing.

**Discovered by:** planning E23 on 2026-09-15

About 72 appended, to about 184. Same criteria as QUIZ-290 less the guard, and
the floor ratchets.

---

### QUIZ-293 · Grow the security bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-292

**Shipped:** 2026-09-15. **72 appended, 18 a tier, 184 to 256.** Floor ratcheted
to 42, zero empty cells, tier spread 1.00x. Aimed at claims still carrying one
question, and every one of the 109 keyable claims now carries at least one. The
append refused three stems, one already in this bank and two in agile and
system design, reworded before the apply. Fourteen answers flagged for length,
levelled from index 47 up. Friction 0 of 64 per file. Entry diff **72 added, 0
changed, 0 removed**. None at the ceiling. Domain 413 and server 319 passing.

**Discovered by:** planning E23 on 2026-09-15

About 72 appended, to about 256. The floor ratchets.

---

### QUIZ-294 · Grow the security bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-293

**Shipped:** 2026-09-15. **72 appended, 18 a tier, 256 to 328.** Floor ratcheted
to 54, zero empty cells, tier spread 1.00x. The append refused nothing.
Seventeen answers flagged for length, levelled from index 65 up, and three
stems or setups over the friction budget shortened by hand before the
citations were regenerated. Friction 0 of 82 per file. Entry diff **72 added, 0
changed, 0 removed**. None at the ceiling. Domain 413 and server 319 passing.

**Discovered by:** planning E23 on 2026-09-15

About 72 appended, to about 328. The floor ratchets.

---

### QUIZ-295 · Grow the security bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-294

**Shipped:** 2026-09-15. **72 appended, 18 a tier, 328 to exactly 400, 100 a
tier.** Floor ratcheted to 66, where every category holds 66 or 67. Zero empty
cells, tier spread 1.00x. The append refused one stem already in observability,
reworded. Twenty-two answers flagged for length, levelled from index 83 up, and
two setups and one stem over the friction budget shortened by hand. Friction 0
of 100 per file, no em or en dash in any file. Entry diff **72 added, 0 changed,
0 removed**. Five claims reached the ceiling of five: `-109` and `-111` in
Passwords & Authentication, `-12`, `-44` and `-46` in Secure Code Review, which
is where the next pass on this bank starts. Domain 413, server 319 and frontend
795 passing. `NOW.md` and the E23 rows record the completion.

**Discovered by:** planning E23 on 2026-09-15

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E23 row in
the epics table record the completion date, and the E23 header gains a
completion paragraph with the final questions-a-claim ratio and the line
nearest its ceiling, which is where the next pass on this bank starts.

---

## Summary Table

| ID | Title                                                                                                                         | Epic                                           | Priority | Complete? |
|----|-------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------|----------|-----------|
| QUIZ-164 | Decide whether every question must key a claim                                                                                | E16 Bank Depth                                 | P1 | Yes       |
| QUIZ-165 | Measure the claim budget, and warn when one claim carries too many                                                            | E16 Bank Depth                                 | P2 | Yes       |
| QUIZ-166 | Hold the four tiers level                                                                                                     | E16 Bank Depth                                 | P2 | Yes       |
| QUIZ-167 | Report the questions that ask the same thing twice                                                                            | E16 Bank Depth                                 | P2 | Yes       |
| QUIZ-168 | Harvest the folklore the distractors need                                                                                     | E16 Bank Depth                                 | P2 | Yes       |
| QUIZ-169 | Evidence for what the bank already tests without a claim                                                                      | E16 Bank Depth                                 | P2 | Yes       |
| QUIZ-170 | Evidence for the categories the budget reports thinnest                                                                       | E16 Bank Depth                                 | P2 | Yes       |
| QUIZ-171 | Grow the bank, round 1 of four                                                                                                | E16 Bank Depth                                 | P2 | Yes       |
| QUIZ-172 | Grow the bank, round 2 of four                                                                                                | E16 Bank Depth                                 | P2 | Yes       |
| QUIZ-173 | Grow the bank, round 3 of four                                                                                                | E16 Bank Depth                                 | P2 | Yes       |
| QUIZ-174 | Grow the bank, round 4 of four                                                                                                | E16 Bank Depth                                 | P2 | Yes       |
| QUIZ-175 | Let a ledger hold more than ninety-nine claims                                                                                | E16 Bank Depth                                 | P3 | Yes       |
| QUIZ-176 | Build a bank once per request, not three times                                                                                | E16 Bank Depth                                 | P3 | Yes       |
| QUIZ-177 | Redraw Test Doubles & Isolation into Test Isolation                                                                           | E16 Bank Depth                                 | P1 | Yes       |
| QUIZ-178 | Group the architecture bank into five categories                                                                              | E17 Architecture Bank Depth                    | P2 | Yes       |
| QUIZ-179 | Hold the architecture tiers level and ratchet a per-category floor                                                            | E17 Architecture Bank Depth                    | P2 | Yes       |
| QUIZ-180 | Take the architecture ledger to L3                                                                                            | E17 Architecture Bank Depth                    | P1 | Yes       |
| QUIZ-181 | Harvest the folklore the architecture distractors need                                                                        | E17 Architecture Bank Depth                    | P2 | Yes       |
| QUIZ-182 | Evidence for the two thinnest architecture categories                                                                         | E17 Architecture Bank Depth                    | P2 | Yes       |
| QUIZ-183 | Grow the architecture bank, round 1 of five                                                                                   | E17 Architecture Bank Depth                    | P2 | Yes       |
| QUIZ-184 | Grow the architecture bank, round 2 of five                                                                                   | E17 Architecture Bank Depth                    | P2 | Yes       |
| QUIZ-185 | Grow the architecture bank, round 3 of five                                                                                   | E17 Architecture Bank Depth                    | P2 | Yes       |
| QUIZ-186 | Grow the architecture bank, round 4 of five                                                                                   | E17 Architecture Bank Depth                    | P2 | Yes       |
| QUIZ-187 | Offer architecture topics in the picker                                                                                       | E17 Architecture Bank Depth                    | P2 | Yes       |
| QUIZ-188 | Map the architecture ledger to the bank at L4                                                                                 | E17 Architecture Bank Depth                    | P1 | Yes       |
| QUIZ-189 | Evidence for the remaining three architecture categories                                                                      | E17 Architecture Bank Depth                    | P2 | Yes       |
| QUIZ-190 | Grow the architecture bank, round 5 of five                                                                                   | E17 Architecture Bank Depth                    | P2 | Yes       |
| QUIZ-192 | Group the observability bank into six categories                                                                              | E18 Observability Bank Depth                   | P2 | Yes       |
| QUIZ-193 | Hold the observability tiers level and ratchet a per-category floor                                                           | E18 Observability Bank Depth                   | P2 | Yes       |
| QUIZ-194 | Open an observability evidence ledger and take it to L2                                                                       | E18 Observability Bank Depth                   | P1 | Yes       |
| QUIZ-195 | Take the observability ledger to L3                                                                                           | E18 Observability Bank Depth                   | P1 | Yes       |
| QUIZ-196 | Map the observability ledger to the bank at L4, and enable its citations                                                      | E18 Observability Bank Depth                   | P1 | Yes       |
| QUIZ-197 | Harvest the folklore the observability distractors need                                                                       | E18 Observability Bank Depth                   | P2 | Yes       |
| QUIZ-198 | Evidence for the three thinnest observability categories                                                                      | E18 Observability Bank Depth                   | P2 | Yes       |
| QUIZ-199 | Evidence for the remaining three observability categories                                                                     | E18 Observability Bank Depth                   | P2 | Yes       |
| QUIZ-200 | Map the observability ledger to the bank at L4                                                                                | E18 Observability Bank Depth                   | P1 | Skipped   |
| QUIZ-201 | Grow the observability bank, round 1 of five                                                                                  | E18 Observability Bank Depth                   | P2 | Yes       |
| QUIZ-202 | Grow the observability bank, round 2 of five                                                                                  | E18 Observability Bank Depth                   | P2 | Yes       |
| QUIZ-203 | Grow the observability bank, round 3 of five                                                                                  | E18 Observability Bank Depth                   | P2 | Yes       |
| QUIZ-204 | Grow the observability bank, round 4 of five                                                                                  | E18 Observability Bank Depth                   | P2 | Yes       |
| QUIZ-205 | Grow the observability bank, round 5 of five                                                                                  | E18 Observability Bank Depth                   | P2 | Yes       |
| QUIZ-206 | Offer observability topics in the picker                                                                                      | E18 Observability Bank Depth                   | P2 | Yes       |
| QUIZ-208 | Rewrite the fourteen observability questions that key nothing                                                                 | E18 Observability Bank Depth                   | P2 | Yes       |
| QUIZ-209 | The observability answers are guessable from their length                                                                     | E18 Observability Bank Depth                   | P1 | Yes       |
| QUIZ-210 | Group the code quality bank into five categories                                                                              | E19 Code Quality Bank Depth                    | P2 | Yes       |
| QUIZ-211 | Hold the code quality tiers level and ratchet a per-category floor                                                            | E19 Code Quality Bank Depth                    | P2 | Yes       |
| QUIZ-212 | Take the code quality ledger to L3                                                                                            | E19 Code Quality Bank Depth                    | P1 | Yes       |
| QUIZ-213 | Rewrite the four legacy-code questions that key nothing                                                                       | E19 Code Quality Bank Depth                    | P2 | Yes       |
| QUIZ-214 | Harvest the folklore the code quality distractors need                                                                        | E19 Code Quality Bank Depth                    | P2 | Yes       |
| QUIZ-215 | Evidence for the three thinnest code quality categories                                                                       | E19 Code Quality Bank Depth                    | P2 | Yes       |
| QUIZ-216 | Evidence for the remaining two code quality categories                                                                        | E19 Code Quality Bank Depth                    | P2 | Yes       |
| QUIZ-217 | Map the code quality ledger to the bank at L4                                                                                 | E19 Code Quality Bank Depth                    | P1 | Yes       |
| QUIZ-218 | Grow the code quality bank, round 1 of five                                                                                   | E19 Code Quality Bank Depth                    | P2 | Yes       |
| QUIZ-219 | Grow the code quality bank, round 2 of five                                                                                   | E19 Code Quality Bank Depth                    | P2 | Yes       |
| QUIZ-220 | Grow the code quality bank, round 3 of five                                                                                   | E19 Code Quality Bank Depth                    | P2 | Yes       |
| QUIZ-221 | Grow the code quality bank, round 4 of five                                                                                   | E19 Code Quality Bank Depth                    | P2 | Yes       |
| QUIZ-222 | Grow the code quality bank, round 5 of five                                                                                   | E19 Code Quality Bank Depth                    | P2 | Yes       |
| QUIZ-223 | Offer code quality topics in the picker                                                                                       | E19 Code Quality Bank Depth                    | P2 | Yes       |
| QUIZ-227 | Five code quality answers are guessable from their length                                                                     | E19 Code Quality Bank Depth                    | P2 | No        |
| QUIZ-228 | Probe the two unmeasured DevOps lines before the vocabulary is committed                                                      | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-229 | Group the DevOps bank into five categories                                                                                    | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-230 | Hold the DevOps tiers level and ratchet a per-category floor                                                                  | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-231 | Bring the rookie  tier into the DevOps ledger                                                                                 | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-232 | Move the team-practice claims from the DevOps ledger to agile                                                                 | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-233 | Take the DevOps ledger to L3                                                                                                  | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-234 | Harvest the folklore the DevOps distractors need                                                                              | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-235 | Evidence for Release & Change Control                                                                                         | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-236 | Evidence for Environments & Reproducibility                                                                                   | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-237 | Take the three stocked lines to the gate                                                                                      | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-238 | Map the DevOps ledger to the bank at L4                                                                                       | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-239 | Rewrite the thirteen DevOps questions that belong to another bank                                                             | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-240 | Grow the DevOps bank, round 1 of five                                                                                         | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-241 | Offer DevOps topics in the picker                                                                                             | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-242 | Grow the DevOps bank, round 2 of five                                                                                         | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-243 | Grow the DevOps bank, round 3 of five                                                                                         | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-244 | Grow the DevOps bank, round 4 of five                                                                                         | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-245 | Grow the DevOps bank, round 5 of five                                                                                         | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-246 | Four DevOps answers are guessable from their length                                                                           | E20 DevOps Bank Depth                          | P2 | Yes       |
| QUIZ-249 | Group the agile bank into six categories                                                                                      | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-250 | Six agile answers are guessable from their length                                                                             | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-251 | Hold the agile tiers level and ratchet a per-category floor                                                                   | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-252 | Rewrite the four DORA questions in place                                                                                      | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-253 | Harvest the folklore the agile distractors need                                                                               | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-254 | Evidence for Estimation & Planning                                                                                            | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-255 | Evidence for Retrospectives & Improvement                                                                                     | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-256 | Evidence for Flow & Work-in-Progress                                                                                          | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-257 | Take Outcomes, Scaling and Teams to the gate                                                                                  | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-258 | Map the agile ledger to the bank                                                                                              | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-259 | Grow the agile bank, round 1 of five                                                                                          | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-260 | Offer agile topics in the picker                                                                                              | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-261 | Grow the agile bank, round 2 of five                                                                                          | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-262 | Grow the agile bank, round 3 of five                                                                                          | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-263 | Grow the agile bank, round 4 of five                                                                                          | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-264 | Grow the agile bank, round 5 of five                                                                                          | E21 Agile Bank Depth                           | P2 | Yes       |
| QUIZ-266 | Open a databases evidence ledger and take it to L2                                                                            | E22 Databases Bank Depth                       | P1 | Yes       |
| QUIZ-267 | Group the databases bank into six categories                                                                                  | E22 Databases Bank Depth                       | P2 | Yes       |
| QUIZ-268 | Hold the databases tiers level and ratchet a per-category floor                                                               | E22 Databases Bank Depth                       | P2 | Yes       |
| QUIZ-269 | Thirty-three databases answers are guessable from their length                                                                | E22 Databases Bank Depth                       | P2 | Yes       |
| QUIZ-270 | Take the databases ledger to L3                                                                                               | E22 Databases Bank Depth                       | P1 | Yes       |
| QUIZ-271 | Map the databases ledger to the bank at L4, and enable its citations                                                          | E22 Databases Bank Depth                       | P1 | Skipped   |
| QUIZ-272 | Map the databases ledger to the bank at L4, and rewrite in place every question that keys nothing or is guessable from length | E22 Databases Bank Depth                       | P1 | Yes       |
| QUIZ-273 | Harvest the folklore the databases distractors need                                                                           | E22 Databases Bank Depth                       | P2 | Yes       |
| QUIZ-274 | Evidence for the three thinnest databases categories                                                                          | E22 Databases Bank Depth                       | P2 | Yes       |
| QUIZ-275 | Take the remaining databases categories to the gate                                                                           | E22 Databases Bank Depth                       | P2 | Yes       |
| QUIZ-276 | Grow the databases bank, round 1 of five                                                                                      | E22 Databases Bank Depth                       | P2 | Yes       |
| QUIZ-277 | Offer databases topics in the picker                                                                                          | E22 Databases Bank Depth                       | P2 | Yes       |
| QUIZ-278 | Grow the databases bank, round 2 of five                                                                                      | E22 Databases Bank Depth                       | P2 | Yes       |
| QUIZ-279 | Grow the databases bank, round 3 of five                                                                                      | E22 Databases Bank Depth                       | P2 | Yes       |
| QUIZ-280 | Grow the databases bank, round 4 of five                                                                                      | E22 Databases Bank Depth                       | P2 | Yes       |
| QUIZ-281 | Grow the databases bank, round 5 of five                                                                                      | E22 Databases Bank Depth                       | P2 | Yes       |
| QUIZ-282 | Group the security bank into six categories                                                                                   | E23 Security Bank Depth                        | P2 | Yes       |
| QUIZ-283 | Hold the security tiers level and ratchet a per-category floor                                                                | E23 Security Bank Depth                        | P2 | Yes       |
| QUIZ-284 | Nine security answers are guessable from their length                                                                         | E23 Security Bank Depth                        | P2 | Yes       |
| QUIZ-285 | Take the security ledger to L3                                                                                                | E23 Security Bank Depth                        | P1 | Yes       |
| QUIZ-286 | Harvest the folklore the security distractors need                                                                            | E23 Security Bank Depth                        | P2 | Yes       |
| QUIZ-287 | Evidence for the three thinnest security categories                                                                           | E23 Security Bank Depth                        | P2 | Yes       |
| QUIZ-288 | Take the remaining security categories to the gate                                                                            | E23 Security Bank Depth                        | P2 | Yes       |
| QUIZ-289 | Map the security ledger to the bank at L4                                                                                     | E23 Security Bank Depth                        | P1 | Yes       |
| QUIZ-290 | Grow the security bank, round 1 of five                                                                                       | E23 Security Bank Depth                        | P2 | Yes       |
| QUIZ-291 | Offer the six security topics in the picker                                                                                   | E23 Security Bank Depth                        | P2 | Yes       |
| QUIZ-292 | Grow the security bank, round 2 of five                                                                                       | E23 Security Bank Depth                        | P2 | Yes       |
| QUIZ-293 | Grow the security bank, round 3 of five                                                                                       | E23 Security Bank Depth                        | P2 | Yes       |
| QUIZ-294 | Grow the security bank, round 4 of five                                                                                       | E23 Security Bank Depth                        | P2 | Yes       |
| QUIZ-295 | Grow the security bank, round 5 of five                                                                                       | E23 Security Bank Depth                        | P2 | Yes       |
