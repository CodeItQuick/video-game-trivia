# Adversarial review of E91 and E92

Date: 2026-12-22. Method: the `adversarial-pr-review` skill. Seven fresh agents
hunted, one for each chunk. Two fresh agents refuted the claims on the E91 code.

```
Scope: the E91 commits b3f74057, 346bb4d1, de4c1dac and e1be8561, and the
       working tree that became 1f39a097 and f8d14b67 (QUIZ-1209, QUIZ-1211)
Checks: npm test pass (domain 1308, server 616, frontend 1682, e2e 63 and
        1 skipped), build pass, lint pass (0 errors), skill tests pass (60)
Hunted: 7 chunks. On the E91 code: 16 claims proposed, 15 survived, 1 refuted.
```

Three steps differ from the skill.

- One refuter took several claims, and not one claim each. That limited the cost.
- The findings on the working tree had no refuter. The author reproduced each one
  and fixed it with a test before the commit.
- The author also made the fixes, so no fresh agent read them.

## The findings on the E91 code

None was fixed in the review, because the project rule asks for approval before a
bug fix. The user then approved the fix of QUIZ-1265. No bank
question has an `id` or an `intent` today, so each defect is latent.

1. **[major]** `server/src/learning-routes.js:67-85` — after a cosmetic edit of an
   answer with a pinned `id`, the mistakes page cannot mark the old answer.
   Evidence: `GET /api/mistakes` with the correct answer reworded gave
   `correctAnswerIndex` -1. With both answers reworded, both indexes were -1. The
   second cosmetic example of ADR 0006 is this case.
   Fix: show the stored text when the bank does not hold it. **Fixed** as QUIZ-1265.
2. **[major]** `sharpening-quiz-questions/references/intent-and-identity.md:150` and
   ADR 0006 — a material edit of the setup alone keeps the old key.
   Evidence: a changed fact in the setup of `junior-tester.ts` question 3 gave
   `Ejt4I3JOPmor` before and after, because the hash does not read the setup.
   Fix: a decision on how such an edit gets a new key. **Filed** as QUIZ-1266.
3. **[minor]** `domain/scripts/check-questions.ts` — `--since <ref>` reads the tip
   of the ref and not the merge base. The refuter lowered this from major, because
   it is a false alarm in a manual command. **Filed** as QUIZ-1267.
4. **[minor]** The same command: `--keys` is silent for a file that is no bank, an
   `id` of spaces passes, rule QQ027 passes a deleted intent, and `--keys` leaves a
   temporary folder. **Filed** as QUIZ-1267.
5. **[minor]** `domain/tests/question-check.test.ts` — no test proves that QQ027 sees
   a changed question sentence or a changed wrong answer, and no test runs
   `check-questions.ts`. Three more mutants pass. The refuter lowered this from
   major, because the code is correct today. **Filed** as QUIZ-1268.
6. **[minor]** `intent-and-identity.md` — no check row for a changed fact, a stale
   distractor reference after a replacement, and a `git show` path that fails from
   `domain/`. Graders 05 and 07 of its evaluation pass a wrong report. The refuter
   lowered the check row and grader 07 from major. **Filed** as QUIZ-1269.

## Refuted

One `id` in two banks loses an answer in one sitting. The mechanism is real, but
ADR 0006 permits one `id` in two banks. The procedure copies the hash of the
question, and none of the 11,345 current keys is in two banks. So a collision needs
an `id` that breaks the procedure.

## The findings on the new code

Fixed before the commit, each with a test:

- `--count` stopped with an error when `objective-results.json` was present.
- The comparison accepted reviews and comparisons that were out of date.
- The report hid the no-knowledge value of a question with no intent, and it hid
  the other readings.
- The schema passed a `keep` with more than one defensible answer.
- `SKILL.md` had stale text.

Not fixed: three gaps of the brief and the counter. **Filed** as QUIZ-1270.

## Not reviewed

- `docs/backlog/**`, `docs/question-quality/reviews/**` and the evaluation fixtures.
- The ten written intents in `docs/question-quality/fixtures/reviewed-questions.ts`.
  An agent wrote them from the old words, and the user has not confirmed them.
- `blind-form.ts` before `1f39a097`, which is E95 and not E91.
