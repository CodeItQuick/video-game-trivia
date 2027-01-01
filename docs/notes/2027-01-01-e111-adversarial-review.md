# Adversarial review of E111

Reviewed on 2027-01-01: QUIZ-1436 to QUIZ-1442, on the branch `e111-six-played-lessons`. The range is
`167c5704..963b9192`, 25 commits. Ten fresh agents looked for defects, each in one part. Four more tried to refute
what they found, one of them with 64 deliberate breaks in a copy. Another had done the interface review before, and
its five findings were fixed in `989c9677`.

There is no blocker and nothing major. Two small defects can be seen or heard by a player. The rest are gaps in
the tests, where the code is right today.

The checks: domain tests 1682 of 1682, server 680 of 680, frontend 2247 of 2247, and 15 of 15 in the two browser test
files for lessons and contrast. Both builds pass, and the domain linter gives 0 errors.

## Findings that stand

| Severity | Place | Finding | Result |
|---|---|---|---|
| minor | `TemperatureToy.vue`, `.toy-dial` | In `how-often-a-fact-was-seen` the label wraps when the number gets wide, and the slider moves 21 px while the player drags. Measured at 390 px and 360 px. 430 px and 1280 px are fine | Fixed. The number has its own line below 1024 px, and the slider stands still at eight widths from 320 to 1280 px |
| minor | `draw-your-guess.ts`, `resultFor` | A screen reader hears that GPT-4 was right 84% and then 51% of the time, without "about prime numbers" | Fixed. It says "right about prime numbers" |
| minor | Tests of `draw-your-guess`, `move-the-lens` and `stop-the-run` | No test fails when one of these toys gives its answer away before the end | Tests added |
| minor | Tests of `pull-a-page` | No test fails when a lesson names this toy and has no words in it, or when "Show me the answer" takes the wrong line in the chat | Tests added |
| minor | Tests of `stop-the-run` | In the second run nothing checks which step loses the answer, or its name | Tests added |
| minor | Tests of `draw-your-guess`, `shield` and `temperature` | No test fails when the chart leaves the ground, its bars lose their height, a dot leaves the shield's core, the highlighted name is lost, or the stop of 1,000 pages gets other odds | Tests added for each of these |
| minor | Tests of all six toys | Most of the words that moved into data are in no test. A test would mostly repeat the text | Left as they are, apart from the sums of the price run. The user agreed to add only the tests that matter |

The user chose to fix both defects and add the tests that matter. Eighteen deliberate breaks in a copy each fail a test
now. After the fixes 2259 of 2259 frontend tests pass.

## Refuted, or meant to be so

- After five different stops the page table drops its oldest row. QUIZ-1408 asks for that: at most four, and the oldest
  leaves. It only happens after the verdict, and the table never goes against it.
- The library toy with the wrong rule for its verdict does fail a test, and so do wrong odds at 10 and 100,000 pages.

## Limits

- No fresh agent reviewed the fixes.
- The agents use the same model as the author.
- Eight of the ten agents read more changed lines than the 150 that the skill asks for, up to 226.
- Nobody tried a real screen reader, a real phone, Firefox or Safari.
- The whole browser suite didn't run, only its lesson and contrast files.
- Not reviewed here: the words of the lessons, the documents, the snapshot and the compiled output.
