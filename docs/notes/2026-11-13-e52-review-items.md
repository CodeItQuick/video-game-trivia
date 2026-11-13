# E52 review items

All 24 Evaluating LLM Output lessons are on `fill-out-epics` (not pushed), in
the reading order of the plan. QUIZ-745 to QUIZ-752 stay open until you read
each batch (`writing-a-lesson`, step 8). The decision log holds the reasons,
under entries that start with each ticket id or numbered 351 to 364.

Checks on 2026-11-13 after the last merge: domain 702 tests, server 358 tests
and frontend 1154 tests pass. The domain lint and both builds pass. Three
claims have no lesson: `-20`, `-22` and `-98`, as the plan says. A render
check loaded all 249 step pages at 1280 px and at 375 px. No page scrolled
sideways, failed to load, logged an error, or showed an empty boss fight.

## Decisions that are yours

- `-98` is taught by `a-model-upgrade-breaks-prompts`, and `-20` and `-22` sit
  on the seam with llm_fundamentals. Keep them out, or give them a lesson.
- Rows with no model generation give only the year, and some lessons say
  "the finding names no model". Log entry 164 asks for that sentence. Decide
  whether it applies to audits of practice (`-38`, `-39`, `-109`, `-123`).
- No boss fight across batches has a `seeLessonId` to its neighbor in the
  plan, because the batches ran in parallel.

## Sentences and choices to judge

### QUIZ-745 Judge Bias & Mitigation (1 to 3)
- `surface-over-substance` shows the `-07` lineup as its recap, not a table.
- The `-65` gloss: "Balanced position calibration, which averages over both orders".
- The `-66` limit: "The finding links the two strengths, and it does not say that one causes the other."
- Idea humor: "It never asks for a coffee break." and "Or does it?"
- The detective case of `what-a-judge-knows-about-the-author` is invented.
- The gap guesser on `-85` has one round.

### QUIZ-746 Judge Bias and Judge Validation (4 to 6)
- Lessons 4 and 5 have a gap guesser, not the roulette of the plan. The plan table now matches.
- `-69`: "Note the limit: the data targets known biases, and the finding covers those biases only."
- `-125`: "So two reports on one judge can disagree on its accuracy while its verdicts are identical."
- `-106`: the ROUGE-L limit sentence on short English answers.
- `-19` (temperature buys consistency, not accuracy) stays in "Fixes for judge bias".
- The lesson 6 scenario uses an invented "92 percent" agreement.

### QUIZ-747 Judge Validation and Repeatability (7 to 9)
- `-10`: "a 2024 study found leniency across 13 judges".
- `-63`: "The judges were DeepSeek-R1-32B and other popular 2025 judges".
- Lesson 9 idea humor: "That is the hope, anyway."
- Lesson 9 has four gap rounds. `-21` asks for 15 percent, not the 70 percent spread.
- The three ship-it takeaways are our advice.

### QUIZ-748 Repeatability (10 to 12)
- `-53`: "The finding compares training choices, not finished models from different providers."
- `-114` adds "That is pass@k", which reports no finding.
- `-113`: "The finding names no model, so this lesson gives its year."
- Lesson 12 shows "84 to 51 percent" in an aside, and no game asks for it.
- The commit is marked `! C`, as the ticket says. The other batches used `! F`.

### QUIZ-749 Benchmark Contamination (13 to 15)
- Roulette round 3 of lesson 14 is invented: a support-ticket set (3) against a code-review set (11).
- Roulette round 2 asks "Which score rose more?" on a boundary that says "dropped up to 8 percent".
- `-118`: "Repeated exposure is the boundary of this result."
- `-117` and `-118` add "the finding names its year, not its models".
- Term sentences: benchmark contamination, membership inference, "An AUC of 0.5 is the score of a coin flip."

### QUIZ-750 Contamination and Benchmark Validity (16 to 18)
- Lesson 16 idea humor: "the vendor will not mail it to you".
- The aside "What construct validity means" reports no finding.
- `-122`: "So when you read a published result, ask which models led on the day that it ran."
- The lineup bins of `what-a-benchmark-measures`.
- New checks, for example "Every gap between adjacent models on a leaderboard is a real difference." (False)

### QUIZ-751 Benchmark Validity and Building Eval Sets (19 to 21)
- Framing with no finding: "Nobody likes to grade a test and then find a typo in the answers."
- `-101` names MMLU-Redux, but does not credit it with the 6.49 percent.
- `-40`: "so the figures speak for health care only".
- The `-59` slider runs from 0 to 1 percent, so 0.003 is hard to hit.
- The `-109` round uses 8 as its low and its high value.

### QUIZ-752 Building Eval Sets (22 to 24)
- Lesson 23 has an invented detective case, not the gap guesser on `-73` of the plan. The plan table now matches.
- Four rows say "Our review names no model generation" (`-33`, `-74`, `-75`, `-124`).
- The `-73` aside on 100 reference instances up to GPT-4 of January 2024.
