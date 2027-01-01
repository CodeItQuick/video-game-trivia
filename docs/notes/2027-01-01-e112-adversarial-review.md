# Adversarial review of E112

Reviewed on 2027-01-01: QUIZ-1444 to QUIZ-1450, on the branch `e112-played-prompting-lessons`. The range is
`066a239f..53a86dca`. Six fresh agents looked for defects, one for each toy, with about 95 deliberate breaks in copies.
One more tried to refute the three findings that a player can meet. Another read every sentence of the six lessons beside its
row in the ledger first, and its three findings were fixed in `4524e417`.

There is no blocker. A player can meet three defects. The rest are gaps in the tests, where the code is right today.

The checks: domain tests 1688 of 1688, server 680 of 680, frontend 2418 of 2418. Both builds pass, and the linters of all three
packages give 0 errors. The browser files for contrast, phone toys and motion ran against the built app: 14 of 15 pass. The other
one looks for `160ms`, which the build writes as `.16s`, so it only works on the dev server.

After the fixes: domain 1688 of 1688, server 680 of 680, frontend 2420 of 2420, and 0 lint errors. The browser files for contrast and
phone toys pass, 13 of 13, with one new test for the chart and one for the button under the mouse.

## Findings that stand

| Severity | Place | Finding | Result |
|---|---|---|---|
| major | `DrawYourGuessToy.vue` | In `what-makes-someone-good-at-prompting` at 390 by 664 px, the toy opens with its handle and bars below the screen (the handle is at 823 to 853). At 390 by 844 px the handle is cut off by 9 px. QUIZ-1452 fixed this only for a bar that starts at 0. `the-same-name-a-different-model` is cut off by 11 px at 664 | Fixed in `f3090e61`, in all three lessons whose bars stand on the ground |
| minor | `temperature.ts`, `hint` | In `what-an-expert-persona-does`, a player who skips "No role" gets no verdict, and the hint never says what is missing. The dial starts on "No role" and "Show me the answer" stays there, so few get stuck. The story gives this hint word for word | Fixed in `440e40af`: the hint asks for a run with no role until there is one |
| minor | `PullAPageToy.vue`, status line | In `is-the-stated-reason-the-real-reason` it says "The bot says", and the rest of the lesson says "the model" | Fixed in `868a6c41` |
| minor | Tests of `draw-your-guess` | No test fails when the line about tricks shows before the guess, or when a bar leaves the ground or its column | Filed as QUIZ-1458 |
| minor | Tests of `find-the-target` | No test fails when the rings of the first lesson never come, or when the later dots are drawn in the wrong place | Filed as QUIZ-1458 |
| minor | Tests of `shield` | No test counts the dots on the drawing, or checks the size of a dot and of the core | Filed as QUIZ-1458 |
| minor | Tests of `temperature` | No test holds the role on its own line, which keeps the slider still on a phone, or the name of the list | Filed as QUIZ-1458 |
| minor | Tests of `pull-a-page` | No test fails when the file name leaks through an attribute, or when the receipt costs more than the rule allows | Filed as QUIZ-1458 |
| minor | Tests of the bosses | No test checks the eyes of a lifted bar, two lines with one `x` after a hit, or that a shape stays on the canvas | Filed as QUIZ-1458 |

## Older than this epic

- The buttons of the target toy lose their words under the mouse, in two lessons. Filed as QUIZ-1457, and fixed in `a6996ece`.
- In the second round of the lens toy the study is on the screen while the player searches, as in the other lessons with this toy. Here it
  says "one extra space at the end of a prompt", and the space of that round is in the middle. It gives nothing away, but it can mislead.

## Limits

- The agents use the same model as the author.
- The six gaps in the tests were shown by a break that no test caught. No second agent tried to refute them.
- Most agents read more changed lines than the 150 that the skill asks for.
- Nobody tried a real screen reader, a real phone, Firefox or Safari. The whole browser suite didn't run.
- Left out: the documents, the snapshot and the compiled output.
