# Adversarial review of E114

Reviewed on 2027-01-01: QUIZ-1459 to QUIZ-1476, with the phone fixes QUIZ-1455 and QUIZ-1477, on the branch `e114-rest-of-how-llms-work`.
The range is `624ff455..5105bf3f`. Eight fresh agents looked for defects, one for each toy and one for the 18 bosses, with about 120 deliberate
breaks in copies. Four more tried to refute the eleven findings that a player can meet. Ten stand, most of them smaller than first
reported, and one was refuted.

There is no blocker. The user said before the review that all 18 lessons ship.

The checks: domain tests 1706 of 1706, server 680 of 680, frontend 2618 of 2618. The domain build passes, and the domain and frontend linters
give 0 errors. Of the browser files, only the one for phone toys ran, before the review: 11 of 11.

## Findings that stand

| Severity | Place | Finding | Result |
|---|---|---|---|
| major | `DrawYourGuessToy.vue` | In `how-sure-a-model-says-it-is` at 390 by 664 px, the bottom of the screen cuts "0.6 points" and "5.4 points" after the reveal, and their captions are below it. At 390 by 844 px all of it fits. `what-makes-someone-good-at-prompting` hides its "1%" the same way | Filed as QUIZ-1479 |
| major | `PullAPageToy.vue` | On a short screen the pinned answer of QUIZ-1477 hides every part when the toy opens: 390 by 500, 320 by 568, and 844 by 390 (a phone on its side). A scroll brings them back. All five lessons have it | Filed as QUIZ-1480 |
| minor | `PullAPageToy.vue` | The same pinned answer leaves no room for one whole part at 400% zoom, and covers some of a focused part with large text | Filed as QUIZ-1480 |
| minor | `find-the-target.ts` | In `better-signals-of-confidence` the words say "Ten tries, nine answers.", and the picture shows ten separate dots. The story contradicts itself | Filed as QUIZ-1481 |
| minor | `FindTheTargetToy.vue` | In `debating-models` the two right dots stay in the middle, pale, after the argument. The story says that they are gone | Filed as QUIZ-1481 |
| minor | `MoveTheLensToy.vue` | On a phone, "You missed line 3." comes up with line 3 off the screen: in both new lessons on the second list, and on the first list after "Show me the answer". The reason is in view, but not the line. Older than this epic | Filed as QUIZ-1482 |
| minor | `stop-the-run.ts` | In `likely-text-over-right-text` a screen reader hears that words "were the same" and one "changed". Here they are right or wrong | Filed as QUIZ-1483 |
| minor | `StopTheRunToy.vue` | In the same lesson, words that match the message are painted as wrong when they come after the first mistake | Filed as QUIZ-1483 |
| minor | `stop-the-run.ts` | In `pushback-across-turns` one screen says "2 steps late" and "at message 8". The story asks for both | Filed as QUIZ-1483 |
| minor | `TemperatureToy.vue` | In `what-the-reader-believes` the names of two stops break over two lines in the table on a computer | Filed as QUIZ-1483 |
| minor | Tests of all seven toys and the bosses | The author said that every new behavior has a test. That is false: more than 60 breaks went unseen, most of them in words | Filed as QUIZ-1484 |

## Refuted

- "After the right pull only the last word of the answer changes." The whole line changes. It's true that the headline is below the screen and nothing points
  there, but that is older, and QUIZ-1477 doesn't ask for it.
- "Nobody searched for the two made-up papers of QUIZ-1465." The search was done on 2027-01-01 and found neither. Only the record was missing. It's in the log now.

## Older than this epic

- With a default font of 24 px on a window of 1280 px, the desktop layout of `PullAPageToy.vue` falls apart. Filed as QUIZ-1485.
- A question in a boss fight shows its backticks. QUIZ-1443 has it already.

## Limits

- The agents use the same model as the author.
- The gaps in the tests were shown by a break that no test caught. No second agent tried to refute them.
- The agents read more changed lines than the 150 that the skill asks for: 240 to 500 each.
- Nobody tried a real screen reader, a real phone, Firefox or Safari. The whole browser suite didn't run.
- Left out: the snapshot, the compiled output, and the sentences of the lessons, which two fresh readers compared with the research before.
