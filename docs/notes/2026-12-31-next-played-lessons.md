# Which lessons should a player play next?

Prepared on 2026-12-31 for QUIZ-1421. After E109, seven of the 374 lessons are ones that a player plays.
This note is about the other 367. You decide, and the decision goes under [Your choice](#your-choice).

I looked closely at one subject, How LLMs Work. Its 36 learning objectives each name a misconception, and the
first lesson, about temperature, already uses one of them. That leaves 35 beliefs and 28 old lessons.

- **Toys:** 34 of the 35 beliefs fit one of the seven toys. One needs a new toy. In six of the 34, the toy
  shows that the belief is wrong, but not why.
- **Beliefs:** 25 are wrong enough to bet on. The other 10 are partly right, and the recipe needs a belief that
  is wrong.
- **Old lessons:** every old lesson has at least one belief. For six of them, all the beliefs are partly right.
- **Questions:** each belief has at least three questions in the bank, so nobody has to write new ones.

**Recommendation:** Go on with How LLMs Work, and start with six lessons: 7, 17, 20, 28, 31 and 35 in the
tables below. They use six of the toys a second time, so you find out whether a toy is still fun with other
words before anybody draws a new one. Choose between the rest of this subject and the other subjects after you
have played them.

## The ways on

| | Finish How LLMs Work | Two or three in each subject | A bet and three questions, no toy |
|---|---|---|---|
| **Lessons to write** | 21 | 17 to 29 | 367 |
| **New toys** | None | At least 5 | None |
| **Beliefs** | Ready, in the tables below | Most subjects have a list to pick from. AI-Assisted Workflow and Responsible AI don't | 85 lessons are in subjects with no list |
| **Old lessons replaced** | 22 of the 28 in this subject | About 14 to 24 | None. They get a new start and a new end |
| **Your time to play them** | About an hour and a half | One to two hours | Too many to play yourself |
| **Good** | The first subject a new player meets is done, and no toy has to be drawn | Every subject gets a taste of it | Every lesson changes |
| **Bad** | The other subjects wait | About 350 old lessons stay, so every subject is a mix of old and new | The pages in the middle are the ones you called bland |

What is behind these numbers:

- **The 21 lessons** are one belief for each old lesson that has a good one. "APIs your project does not have" gets
  none of its own, because 7 and 8 share it. Beliefs 5, 12, 24 and 26 are spares.
- **The subjects** are the 12 of the AI-Assisted Developer track. Seven have a toy after E109. Prompting, Building
  on LLM APIs, Agent Specs & Planning, Vibe Coding and Responsible AI have no drawing yet. The four subjects that
  only Forward Deployment Engineer has lessons for would add 8 to 12 lessons to the middle column.
- **A second use of a toy isn't free.** The stories of E109 keep the words and numbers of a toy in the toy's own
  file, so none of the seven can take other data yet. Each one needs that change once.
- **A lesson is short to write.** The stories of E109 have fewer than 200 words of lesson text each. The work is in
  the belief, the three calls and the check against the studies.
- **Your time** counts four minutes for each lesson, which is the estimate of E109. QUIZ-1412 times it.
- **The way with no toy** leaves a question open: what stands between the bet and the questions? If the old pages
  stay, so does the problem that started E109. If they go, nothing teaches the idea before the questions ask about
  it. QUIZ-1419 also adds a check that refuses a bet without a toy, and that check would have to go.

With any of these, you can stop after a few lessons. The old ones keep working beside the new ones.

## What the first seven cost

Ten sessions ran side by side on 2026-12-31, and each took less than half an hour. The time after that went
into putting the branches together and looking at every screen, which one session did alone.

- **The toy is most of the work.** Each one has 390 to 680 lines of its own, plus 160 to 450 lines of tests.
  No toy can take other words or numbers yet, so the second lesson with a toy pays once to open it up.
- **The words are small.** A lesson is about 40 lines of data, against 100 to 180 for an old one.
- **Fixes came from looking, not from the tests.** Two runs of the temperature toy could say "blue" equally often,
  right above a verdict that said otherwise. On a phone, a screen could open with its title under the header.
- **The questions can miss the lesson.** Two of the three questions of "Did it save you time?" are about outside
  experts, whom the lesson never mentions (QUIZ-1423). Read the three questions before you choose a belief.

## Your choice

On 2027-01-01 you chose the recommendation: the six lessons 7, 17, 20, 28, 31 and 35 of How LLMs Work. E111 in
`docs/backlog/interactive-lessons.md` holds their stories. What comes after them waits until you have played them.

Later that day you played them and chose what comes next: six lessons of Prompting (E112), and the other four of
Sampling & Reproducibility (E113), which use beliefs 1 and 2 below and two new ones.

After those ten you chose the rest of this subject: the other 18 lessons (E114). Twelve of them use a belief below. The six with no good belief got a new or a narrower
one, and their stories say which.

## The beliefs of How LLMs Work

The number is the place of the objective in `docs/learning-objectives/llm_fundamentals.json`. The numbers for
draw-your-guess come from the studies. Every other number in a toy would be made up, as in E109.

"Yes" means that the belief is wrong enough to bet on. "Yes, narrowed" means that the misconception in the file is
partly right, and that the belief here takes only the wrong part of it.

### Sampling & Reproducibility

| | The belief | Toy | What the toy would show | Old lesson it replaces | Wrong enough? |
|---|---|---|---|---|---|
| 1 | "It's at temperature 0. It'll say the same thing every time." | stop-the-run | Two replies to one request, side by side. You stop them where they part. One word changes, and nothing after it matches | Temperature zero still varies | Yes |
| 2 | "I ran it once and it passed. It works." | draw-your-guess | You draw on how many coding tasks no two runs had the same test results. For ChatGPT in 2023 it was 48% to 76% | One run is one draw | Yes |
| 3 | "Turn the temperature down and it gets smarter." | temperature | The first lesson of E109 | What temperature changes | See the note under this table |
| 4 | "Nine of ten runs agree, so it must be true." | find-the-target | Nine answers land close together, away from the right one | Many attempts and a way to pick | Yes, narrowed. A vote does help when an answer can be checked, as in math |
| 5 | "Same model, same settings, so we'll get the same score." | draw-your-guess | You draw how far a score moves when only the software that runs the model changes. It was up to 16.6 points | One run is one draw | Yes |
| 6 | "One temperature is fine for the whole file." | temperature | One line of code with two blanks. Turn it up, and the easy blank stays right while the hard one breaks. The toy needs a second blank | Choosing each token | **Partly right.** Somebody who calls a hosted model usually can't set it word by word anyway |

Belief 3 is partly right too. In the studies, a low temperature gave more working code, and a high one hurt math
(claims 07 and 115). The lesson answers this with "steadier, not smarter". When you play it in QUIZ-1412, check
whether that convinces you.

### Hallucination & Fabrication

| | The belief | Toy | What the toy would show | Old lesson it replaces | Wrong enough? |
|---|---|---|---|---|---|
| 7 | "If that package didn't exist, the model wouldn't suggest it." | move-the-lens | A list of 14 packages, and you can look up five. The one that doesn't exist has an ordinary name and no flag | Packages that do not exist, and part of APIs your project does not have | Yes |
| 8 | "Tell it our version number and it'll use the new calls." | shield | 100 calls to a library that changed. First no help, then the version number, then the docs. Only the docs help, and some old calls still get in | Code for an old API, and part of APIs your project does not have | Yes |
| 9 | "It has a DOI and real authors. That paper exists." | move-the-lens | A list of 14 references, and you can look up five. The fake one looks as good as the others | References that do not exist | Yes |
| 10 | "It says it ran the tests and they pass. Ship it." | stop-the-run | A chat that has no tools. You stop it when it reports something that it can't have done | What the reader believes | **Partly right.** An assistant that has the tool really does run them |
| 11 | "It's not on PyPI, so the model made it up." | move-the-lens | Three names are flagged "Not on PyPI". Two of them come with Python | Packages that do not exist | **Partly right.** For most names it's a good guess |
| 12 | "Ask it how sure it is. That'll catch the bad answers." | find-the-target | Ten answers to one question land all over the place, and each says that it's 95% sure | Saying "I do not know" | Yes |

### Confidence & Calibration

| | The belief | Toy | What the toy would show | Old lesson it replaces | Wrong enough? |
|---|---|---|---|---|---|
| 13 | "It's 95% sure, so I'd trust it." | draw-your-guess | You draw how much surer a model says it is when it's right. It was 0.6 to 5.4 points | How sure a model says it is | Yes |
| 14 | "It's better trained now, so it knows when it's unsure." | temperature | The dial adds rounds of training. The model sounds surer each time, and is right as often as before | Probabilities or words, Better signals of confidence | **Partly right.** Stronger models, and models that think first, do judge themselves better |
| 15 | "Use the logprobs. They show how sure it really is." | shield | 100 wrong answers against three signals: the logprobs, the model's own words, and ten tries that agree. Some get past each one | Probabilities or words, Better signals of confidence | **Partly right.** It holds for a model before its chat training |
| 16 | "Its confidence held up in testing. We can rely on it." | shield | One cut-off and three kinds of question. It stops most wrong answers on the first kind, and fewer on the other two | Probabilities or words, Better signals of confidence | **Partly right.** It holds while the questions stay like the ones in the test |
| 17 | "If it didn't know, it would say so." | shield | 100 questions that have no answer. First nothing, then a stern warning, then a check on how unsure the model is. Only the check helps, and it stops about half | Saying "I do not know" | Yes |
| 18 | "It explained every step, so I'd notice a mistake." | move-the-lens | An explanation of 14 lines, and you can check five. The mistake is in a line that reads well | What the reader believes | Yes |

### Tokens & Training

| | The belief | Toy | What the toy would show | Old lesson it replaces | Wrong enough? |
|---|---|---|---|---|---|
| 19 | "If it knows the fact, I can ask it either way round." | draw-your-guess | GPT-4 named a star's parent 79% of the time. You draw how often it named the star from the parent. It was 33% | A is B, but not B is A | Yes |
| 20 | "It read the whole internet, so it knows our library." | temperature | The dial sets how many pages mention the library. With few pages, the right answer is one guess among seven | How often a fact was seen | Yes |
| 21 | "It can't count letters because it only sees tokens." | **A new one** | You cut a number and a word into pieces yourself. The cuts change a sum, but a long word with repeated letters still gets miscounted | How text becomes tokens | **Partly right.** Tokens do matter for sums and for work on single letters. They aren't the only cause |
| 22 | "It's a simple rule. It'll get that right every time." | draw-your-guess | GPT-4 decoded a simple cipher 51% of the time when the answer was an ordinary sentence. You draw it for an odd sentence. It was 13% | Likely text over right text | Yes |
| 23 | "We tested it, and it doesn't repeat its training data." | temperature | The dial sets how much of a known text you paste in. The more you paste, the more often the model goes on word for word | Memorized or generalized | Yes, narrowed. The other half, "a high score means that it can reason", is partly right |
| 24 | "The examples are all correct, so tuning can't make it worse." | pull-a-page | Seven sets of training examples, all correct. Pull out the set about things the model never knew, and it makes less up | Saying "I do not know" | Yes |

### Self-Correction & Sycophancy

| | The belief | Toy | What the toy would show | Old lesson it replaces | Wrong enough? |
|---|---|---|---|---|---|
| 25 | "Ask it to double-check. It'll catch its own mistakes." | shield | 100 wrong answers. First no check, then "check your work", then the tests. Only the tests hold many back | Checking its own work | Yes |
| 26 | "A second model checked it, so we're fine." | find-the-target | The dots of two models land in the same wrong place | Checking its own work, and part of Pushback across turns | Yes, narrowed. A second model does catch some mistakes |
| 27 | "It said sorry and changed its answer, so I was right." | stop-the-run | A chat of 12 messages in which you push back. You stop it when it agrees with something wrong. Every later message builds on that | Pushback across turns, and part of Where agreement comes from | Yes |
| 28 | "Give it the docs and it'll stand its ground." | pull-a-page | Seven lines of a chat. Pull out the docs, and nothing changes. Pull out "I'm sure it's 30 days", and the right answer is back | What makes a model give way | Yes, narrowed. It leaves out the stern instruction, which may help a little |
| 29 | "Thumbs-up are way up, so it's right more often." | temperature | The dial adds rounds of training on thumbs-up. The thumbs go up, and the right answers don't | Where agreement comes from | Yes |
| 30 | "Let three copies argue it out. The best answer wins." | find-the-target | Each round of the argument moves the dots closer together, and no closer to the right answer. The toy needs dots that move | Debating models | Yes, narrowed. A debate between different models can help |

### Model Versions & Scale

| | The belief | Toy | What the toy would show | Old lesson it replaces | Wrong enough? |
|---|---|---|---|---|---|
| 31 | "Same model name, so it's the same model." | draw-your-guess | GPT-4 got 84% on a task about prime numbers in March 2023. You draw June. It was 51% | The same name, a different model | Yes |
| 32 | "It's the big model. It'll tell me when it's guessing." | temperature | The dial is the size of the model. The exam score goes up, and the bar for "I don't know" shrinks | Bigger is not better at everything | Yes |
| 33 | "Just use the biggest one. It's better at everything." | pull-a-page | Seven jobs, all done by the big model. Pull one out, and the small model does it. One of the seven gets better | Bigger is not better at everything | **Partly right.** Larger models do win on most tasks |
| 34 | "The small ones score zero. Testing them tells us nothing." | temperature | The dial is the size of the model, and the seven bars are the digits of one sum. Each digit gets better bit by bit, while the whole sum stays wrong until the end | Abilities that seem to jump | **Partly right.** Some jumps are real, and a small model that only guesses does tell you nothing |
| 35 | "Give it more time to think. It can only help." | stop-the-run | Twelve steps of thinking. It has the right answer at step 5 and talks itself out of it at step 8 | How long to let it think | Yes |
| 36 | "It's wrong because it didn't think long enough." | pull-a-page | A problem in seven sentences, and one of them doesn't belong. Pull it out, and the answer is right with no extra thinking | Where reasoning models break | **Partly right.** More thinking does help on some hard problems |

## Old lessons with no good belief

Every old lesson shares its claims with at least one belief, so none is left out completely. These six have
only beliefs that are partly right:

| Old lesson | Its beliefs |
|---|---|
| Choosing each token | 6 |
| How text becomes tokens | 21, which also needs a new toy |
| Probabilities or words | 14, 15, 16 |
| Better signals of confidence | 14, 15, 16 |
| Abilities that seem to jump | 34 |
| Where reasoning models break | 36 |

They can stay as they are, go, or wait until somebody finds a sharper belief.

A lesson that a player plays teaches one idea, and most of these old lessons teach three to five. So the
other findings go out of sight. Question 4 of QUIZ-1412 asks what should happen to them.

## Before you build one of these

- **The six that show a number and not a reason** are 2, 5, 13, 19, 22 and 31, all with draw-your-guess. One of the
  complaints behind E109 was that a page says what was measured and rarely why it happens. Five of these six in
  one subject would bring some of that back.
- **Some lessons would say nearly the same thing.** Beliefs 4, 26 and 30 all end where QUIZ-1416 ends: agreeing isn't
  being right. Belief 25 is close to QUIZ-1413, "It'll notice its own mistake". Beliefs 12 and 13 come from one
  misconception, and so nearly do 17 and 32.
- **Belief 1 argues with the first lesson.** At temperature 0, the toy of that lesson says "blue" 20 times out of 20.
  Lesson 1 would then have to say that one word can hold still while a long reply doesn't.
- **Other subjects may have the same share of partly right beliefs.** Here it was 10 of 35. That is one subject, so
  take it as a guess.
