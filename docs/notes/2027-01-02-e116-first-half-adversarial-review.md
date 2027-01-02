# Adversarial review of the first half of E116

Reviewed on 2027-01-02: QUIZ-1518 to QUIZ-1554, QUIZ-1293 and QUIZ-1578, on the branch `e116-retrieval-and-evaluation`, commit `907fbf58`. Eight fresh agents looked for
defects, one for each toy and one for the bosses and the small files. Six other fresh agents tried to refute the 17 findings. 16 stand, all of them minor.

After the fixes the domain, server and frontend tests pass, the frontend builds, and the three linters give 0 errors. Of the browser files, the ones for phone toys
and contrast ran, 32 of 32, as a copy against another port.

## Findings that stand

| Severity | Place | Finding | Result |
|---|---|---|---|
| minor | `ShieldToy.vue` | In `what-each-chunk-carries` and `duplicates-and-diversity` the table named the last move, which is the answer, from round 1 on | Fixed, its row waits for its button |
| minor | `DrawYourGuessToy.vue` | In `fewer-tokens-better-answers` the handle was below the screen of a phone | Fixed, with a browser test |
| minor | `find-the-target.ts` | In `reading-a-vector-search-benchmark` the two near pages that helped weren't on any of the nearest ten | Fixed |
| minor | `pull-a-page.ts` | Two lines said what a page says "now", and no page on the screen said it | Fixed |
| minor | `temperature.ts` | In `lost-in-the-middle` two times broke over two lines at 320 px and lifted their bars | Fixed |
| minor | `DrawYourGuessToy.vue` | The large number of a small bar ran over its neighbor below 360 px, in two new lessons and an older one | Fixed |
| minor | `StopTheRunToy.vue` | A name beside the loop came too close to the edge of the panel at 1280 px | Fixed |
| minor | `MoveTheLensToy.vue` | At the end the glass covered "You looked here" in `citations-that-do-not-back-the-answer` | Fixed there. Two older lists are QUIZ-1580 |
| minor | `find-the-target.ts` | In `how-to-judge-a-retrieval-system` "Six landed there" had nothing to point at | Fixed |
| minor | `checks.yml` | The job for `check:tokens` threw away a lowered baseline | Fixed, the job now asks for the new baseline |
| minor | `ShieldToy.vue` | The header covered the headline of a round below 340 px | Fixed |
| minor | `temperature.ts` | In `lost-in-the-middle` the status line said again what the headline said | Fixed |
| minor | `MoveTheLensToy.vue` | The status line ended in two periods after a quote | Fixed, with a test |
| minor | `stop-the-run.test.ts` | No test tied the two spoiled answers of `retrieve-less-attach-less` to their questions | Test added |
| minor | `bosses.ts` | The books of `the-whole-repository-is-too-much` floated in the air | Fixed |
| minor | `checks.yml` | The comment said more than `check:tokens` counts | Comment corrected, the count is QUIZ-1579 |

## Left as it is

- A finding about a wrong digit in QUIZ-1533 was refuted.

## Limits

- No mutation tests ran, and no real screen reader. Only Chromium was used.
- One boss fight was played to its end.
- A hunter got a whole toy and not a piece of 150 lines, and a refuter got a few findings at once.
- The fixes themselves had no second review.
- The other half of E116, Evaluating LLM Output, needs its own review.
