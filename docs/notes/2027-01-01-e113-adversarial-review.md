# Adversarial review of E113

Reviewed on 2027-01-01: QUIZ-1451 to QUIZ-1454, on the branch `e113-four-sampling-lessons`. The code is in `57ffa129`.
Six fresh agents looked for defects, each in at most 131 changed lines. Three more tried to refute what they found, and
19 deliberate breaks ran in throwaway copies. Five control breaks were caught, so those runs can be trusted.

There is no blocker. Two defects make a toy harder to play on a phone. The rest are gaps in the tests, where the code is
right today, and one older defect.

The checks: domain tests 1682 of 1682, server 680 of 680, frontend 2307 of 2307, and 15 of 15 in the two browser test files
for lessons and contrast. Both builds pass, and the domain and frontend linters give 0 errors.

## Findings that stand

| Severity | Place | Finding | Result |
|---|---|---|---|
| major | `StopTheRunToy.vue`, `temperature-zero-still-varies` | On a phone the first answer is under the Stop bar or below the screen while the words come, so the player can't compare. Measured at 360x640, 390x664, 390x740 and 430x780. It just fits at 390x844. QUIZ-1451 asks that both can be read at the same time | Fixed in `21f51540`: while the words come, the answer stands right under the loop, above the Stop bar |
| major | `DrawYourGuessToy.vue`, `one-run-is-one-draw` | The bar starts at 0, and its handle is below the screen when the toy opens: at 360x640, 390x664 and 390x844, and at 1280x720. The player sees an empty chart with a line. QUIZ-1452 asks that the bar is easy to find | Fixed in `654ced4a`: the chart is lower on a short screen, and the page scrolls to the bar where that is not enough |
| minor | Tests of the four toys | 19 of 19 breaks pass the tests. Among them: the wrong word marked in the museum answer, the next word shown a step early, dots of round 3 outside the core, a fourth flag in the script, and a slider that stops at 50 | Tests added in `1d0e51c0` and the two fixes. They catch 16 of the 19. The other three only change a drawing: the size of the core, the side on which a name stands, and the place of one bar of a boss |
| minor | `DrawYourGuessToy.vue`, `ShieldToy.vue` | On a phone the site header can cover the verdict, or the page stays below it. Older than this epic | QUIZ-1455 |
| minor | `StopTheRunToy.vue`, `temperature-zero-still-varies` | The first answer goes away when the run ends, and QUIZ-1451 asks for it the whole time. The first version of this note left this finding out, and nobody tried to refute it | QUIZ-1456 |

## Refuted, or not a defect of this epic

- A swipe up on the right of the chart moves the bar and not the page. It does, but on purpose and since the first version of the toy.
- In rounds 2 and 3 the shield doesn't move the focus to a headline under the header. It doesn't move the focus at all. The headline is out of sight for another reason, which QUIZ-1455 describes.
- The boss shapes, the order in which the bars fall, and the older lessons with the same toys hold.

## After the fixes

Both phone fixes were measured at nine sizes from 360x640 to 1280x800, and `e2e/phone-toys.spec.ts` checks them at 390x664. The
chart of `the-same-name-a-different-model` has the same height as before. The checks ran again: frontend tests 2319 of 2319,
domain 1682 of 1682, server 680 of 680, 17 of 17 in the three browser files, both builds, and 0 lint errors. Nobody reviewed the
fixes again.

## Limits

- The agents use the same model as the author.
- Nobody tried a real phone, Safari, Firefox or a real screen reader.
- The older lessons were checked mostly by reading the diff, with a light run in the browser.
- The whole browser suite didn't run, only its lesson and contrast files.
- Left out of the hunt: the documents, the snapshot and the compiled output. Another fresh agent had read the words of the lessons beside their claims before the user played them.
