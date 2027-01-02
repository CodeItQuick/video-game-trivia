# Adversarial review of the second half of E116

Reviewed on 2027-01-02: QUIZ-1555 to QUIZ-1577 on the branch `e116-evaluating-llm-output`, commit `a1eeeb31`. Four fresh agents looked for defects. Two others tried to
refute six of the seven findings, and the author confirmed the seventh from a screenshot. All seven are true. Another fresh agent then ran the `interface-review` on the
frontend with most of the fixes in, and approved it.

After the fixes the domain, server and frontend tests pass, both packages build, and the three linters give 0 errors. Of the browser files, the ones for phone toys and
contrast ran, 38 of 38, against another port.

## Findings that stand

| Severity | Place | Finding | Result |
|---|---|---|---|
| major | `llm-evaluation.ts` | In `fresh-and-rewritten-test-items` the study sentence said that three studies put problems into other words with the same meaning. Only one did | Fixed, the lesson names that one. The ledger row and its questions are QUIZ-1582 |
| major | `DrawYourGuessToy.vue` | At 320 px the third line of a caption was white on white, in two new lessons and two older ones. One of them had it up to 375 px | Fixed, with a browser test |
| minor | `DrawYourGuessToy.vue` | On a screen of 320 by 568 the handle was off the screen in three lessons | Fixed, with a browser test |
| minor | `move-the-lens.ts` | The glass covered "You looked here" on the line that wins in `how-test-items-leak-into-training` | Fixed with a shorter line |
| minor | `temperature-toy.test.ts` | Two patterns of a test for leaked answers held old words | Fixed |
| minor | `temperature.ts` | In `what-contamination-does-to-a-score` another number than the likeliest comes up most often in about a quarter of the draws | Left, see below |
| minor | `temperature.ts` | The hint of the same toy offers a smaller model after the smallest one | Left, see below |
| low | `temperature.ts` | From the interface review: "empty" and "unsafe" read as one word at 320 px | Fixed, two words changed places |

The fix for the handle first made two things worse, and both were put right. The header covered up to 27 px of a question at 320 by 664, and the handle was partly off the
screen when the font arrived late, in 11 of 32 loads. The toy now scrolls again when the font is there, and 0 of 32 loads show the fault.

## Left as it is

- The "Likeliest" column is about the bars and is true of them. Only a player who counts the 20 numbers sees the difference.
- The hint is the text of the story. It says "or", and one of its two directions always works.
- On a screen of 320 by 568 the header covers the first line of the question in `what-a-reported-gap-says` and more of it in `fewer-tokens-better-answers`, because the handle comes first there. On a
  phone that lies on its side, three of the new drawing toys open with their question 19 to 75 px under the header, and older ones do so, too.

## Limits

- No mutation tests ran, and no real screen reader. Only Chromium was used.
- No boss fight was played to its end.
- A hunter got a whole toy and not a piece of 150 lines, and a refuter got a few findings at once.
- The fixes themselves had no second review, and the last ones came after the interface review.
- The sources of claim 89 were read because a finding named them. The other lessons were compared with their ledger rows, and not with the papers.
