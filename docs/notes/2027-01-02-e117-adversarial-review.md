# E117 adversarial review (2027-01-02)

The 40 lessons of Building on LLM APIs, turned into play (QUIZ-1583 to QUIZ-1623).

- **Scope:** `f7068111..529de9a2`, the toy files, `bosses.ts` and their tests. Left out: built output, snapshots, research and backlog. A fresh agent had already checked the lesson text of each group against its evidence rows.
- **Checks:** domain 1,836, server 680 and frontend 4,392 tests passed, with 0 type and lint errors. The e2e suite didn't run, because another program holds port 3000.
- **Hunters:** six fresh agents, one for each toy file or pair, which are larger chunks than the 150 lines that the skill asks for. They had 24 findings.
- **No second round:** no fresh agents tried to refute the findings. The author read the code for each one and agreed.

## Fixed

1. The magnifying glass covered a mark in four lists at 1280 px. The lines are shorter, and a script measured all ten lists: no overlap in 140 looks.
2. In both lists of `a-valid-output-can-be-wrong`, the wrong value gave itself away (6 minutes for 10 km, and a child of 94). Both are plausible now.
3. The bridge bot still said "148" without the page that holds the height. It says "I don't know." now.
4. Two verdicts in the slider toys named something that a player who stopped at the fourth step had never seen.
5. Three screen reader labels for the running agent were wrong or ungrammatical.
6. Two lines there spoke of words that weren't on the screen yet.
7. Smaller ones: "1 seconds", two sentences that weren't true at each guess, a line about all 100 people when 80 waited, no price in the table of the routing lesson, hard questions that were also the longest, three comments on bosses, and four test patterns that couldn't fail.
8. New tests: each cable of the 40 bosses is plugged in, stays on the canvas and overlaps no other.

## Left as it is

- The bars of `fewer-tools-in-front-of-the-model` add up to 101 or 102 at two stops. That's rounding, and the older slider toys do the same.
- `batching-the-work` says that the bat is also wrong in a call of its own. The player only reads that, and doesn't try it.
