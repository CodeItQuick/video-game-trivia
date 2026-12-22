# Adversarial review of E96 (QUIZ-1227 and QUIZ-1228)

Date: 2026-12-22. Method: the `adversarial-pr-review` skill. Seven fresh agents hunted,
one for each chunk. Twenty other fresh agents each tried to refute one merged claim.

```
Scope: 9f2bd287..b47c31c8 on e96-quiz-1227-1228, 4 commits, 11 files in scope,
       excluded: docs/backlog/**, docs/question-quality/reviews/** (run records)
Checks: domain 1847, server 620, frontend 1682, build pass, lint pass (0 errors),
        skill tests 137 pass. The 64 e2e tests did not start: the Playwright browser
        is not installed ("Executable doesn't exist ... npx playwright install").
Hunted: 7 chunks, 27 findings. After the merge of duplicates: 20 claims,
        17 stand, 3 refuted.
```

The findings against QQ033 kept QUIZ-1228 open. All 15 are now fixed: see "What was done".
QUIZ-1227 is done: its findings are a test gap and two wrong sentences.

## Stand: QQ033 gives an Error that its own contract does not allow

The header of the rule and the commit say that an Error needs exactly one number in the
claim column, with no negation before it. These give an Error anyway, so the command
exits 1.

1. **[major]** `comparable`, lines 223-235: the two "confused" branches, a percentage
   against points and a relative change against a share, check no column, no negation
   and no count. "It does not show that 30 percent of the users improved", in the
   boundary, fails the key "About 30 percent faster".
2. **[major]** `comparable` passes the list filtered by kind to `isClearMiss`. "Task time
   fell 30 percent, and 10 percent of tasks failed" with "What percentage of task time
   did the tool save?" fails the correct key "About 30 percent" against 10 percent.
3. **[major]** `normalized`, line 66: "pass@200 of 77.0 percent" becomes the share
   "200 out of 77.0", and the key "About 77 percent" fails. The form is in
   agent_specs-102 and vibe_coding-43, which hold other numbers today.
4. **[major]** The 2 Errors on the banks (QUIZ-1285) compare a key with a number about
   something else: the top two against the middle four, and prefix reuse against
   eviction. The explanation of each question holds its key. A reader has to decide,
   so they are not an Error as the README of the rules defines it.
5. **[minor]** `NEGATED` misses "didn't", "isn't" and "wasn't". No ledger has one before
   a number today.

## Stand: QQ033 does only part of the ticket

6. **[major]** The tolerance is 20 percent of the key's number in the code, and 20
   percent of the measured number in the header. "About 8 times faster" fails "10 times",
   and "About 33 percent" fails 40 percent, which the header passes.
7. **[major]** The `by` of `relativeBefore` never matches, because the reader puts "by"
   inside the quantity. "Pass rates differed by 20 percent" is not a relative change,
   and a share key passes against it.
8. **[minor]** "60 of the 100 prompts" loses its kind and its whole after the rewrite to
   "out of", so a relative-change key passes and the whole is not checked.
9. **[minor]** `heldIssues` compares only a wrong answer with the same words as the key.
   "About 59 percent of prompts" holds 59 percent and is not flagged.
10. **[minor]** The `version` setting matches "Copilot", "release" and "version
    control", so 26 date reviews are hidden. `models` matches "No model generation
    applies" and clinical prediction models, which gives 3 false date reviews.
11. **[minor]** A `%` before a space has no word boundary, so "49 against 74%" gives 49
    no unit.

## Stand: tests that cannot fail

12. **[major]** These mutations of QQ033 leave all 28 tests green: no cap or floor of the
    tolerance, no negation, no boundary column, no column check in `isClearMiss`, intent
    claims together with key rows, and no version check. The negation case passes
    because its number is a range.
13. **[minor]** In `evidence-scope.test.mjs`, nothing tests that a minor overstatement
    with no fix is refused, or that the check prints a minor one.

## Stand: wording

14. **[minor]** `evidence-scope.mjs` counts a question that fails only on a material
    overstatement as "outside the evidence".
15. **[minor]** SKILL.md says version 1 failed "the 5 defective questions": the runs
    hold 6 questions in 7 runs. It names the certainty and the limits of the diagnosis
    fixture, and the run also names its population. The fixture file calls the
    generalization "the fourth way", and it is the fifth.

## Refuted

- The overstated fixtures fail on the six aspects anyway, so no run shows an
  overstatement on its own. Refuted as a defect: the ticket asks that each way be
  flagged, and a minor note is printed. A unit test covers a material overstatement on
  a question whose six aspects match. The design is weak, but it is not wrong.
- The "because" rule of the brief conflicts with an experimental design. Refuted: the
  brief limits `cause` to an observational finding, and says to judge it against the
  design.
- An empty `basis` for an `unknown` design is refused. Refuted: the schema refuses every
  empty text on purpose, and the template asks for words.

## What was done

On 2026-12-22, after the review. No fresh agent reviewed these fixes.

- 1 to 3: fixed first, in `afdb0cdb` and `36b4e312`. The fix of 3 stopped the rule from reading "44 of
  61." at the end of a sentence, which made the correct key of `principal-api-architect.ts` #63 an
  Error. That is fixed also.
- 4: QQ033 gives a Warning and no Error. The rule cannot see that a number measures something else.
- 5: a word that ends in "n't", and "cannot", negate a number.
- 6: the tolerance is a fraction of the measured number, as the header said.
- 7: "by 20 percent" is a relative change, and "by 61 percent of the teams" is a share.
- 8: "60 of the 100 prompts" is a share of prompts. The name of a whole also stops at a word such as "and".
- 9: a wrong answer is compared when it or the key names no noun, or when both name the same one.
- 10: a version needs a number, so "Copilot" and "version control" hide no date review. A claim with
  "No model generation applies", "no LLM" or a clinical prediction model asks for no date.
- 11: a `%` needs no word boundary after it.
- 12: each listed mutation now fails a test. So do 18 more, one or more for each fix above.
- 13 to 15: two tests, a summary line that counts "only overstated" apart, and the two sentences.

On all banks, QQ033 went from 3 Errors and 447 Reviews to 2 Warnings and 465 Reviews.

## Not reviewed

- `docs/question-quality/reviews/**`: records of agent runs, read by the hunters only
  as evidence.
- `docs/backlog/**`: owned by `maintaining-the-backlog`.
