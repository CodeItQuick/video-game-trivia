# Backlog — Interactive Lessons

Lessons that a player plays instead of reads. See `README.md` for the index of all
theme files. The format of today's lessons is in `lesson-system-and-ui.md`.

## E109 — Lessons You Play

Filed on 2026-12-31. The user called the lessons "very bland, not very informative, and
too generic/formulaic", and asked for "a redesign of the lessons systems, rather than an
incremental improvement", with more dopamine hits that stay in line with the questions.
They looked at three ideas, a mix of the three, and the mix drawn for six more subjects.
[`docs/design/lessons.md`](../design/lessons.md) holds the design and its pictures.

**What is wrong today.** Counted over all 373 lessons on 2026-12-31:
- 304 lessons open with "Suppose that", and 359 use one of three page orders.
- 1,176 of the 1,268 finding pages name a study or a year, and 26 say "because". A page
  tells the player what was measured, and rarely why it happens.
- All 409 slider guesses hold their answer back until a later page.
- 1,174 of the 1,190 wrong picks in a Ship it game answer only that a finding "rules this
  out". The true-or-false checks stand right under the paragraph that answers them.

**What replaces it.** One wrong belief for each lesson: the player bets on it, plays with
a toy until it breaks, makes the call for a teammate, and proves it in three questions.

**The measure.** The user plays the first one (QUIZ-1412) and says whether it changed
their mind about something, and whether they would open the next one. No model scores a
lesson in this epic.

**Decisions (2026-12-31):**
- One lesson first, "What temperature changes" in How LLMs Work. It is the first lesson a
  new player meets. The other subjects wait for QUIZ-1412.
- A lesson keeps its `id` and its `claimIds`. The links from questions, the progress of
  players and the reading order depend on them.
- The new parts are new fields on today's `Lesson`, and `order` names the pages. The old
  text stays in the file, out of sight, until QUIZ-1419. Until then the old lesson is one
  small edit away.
- A lesson you play teaches one idea, where the old one listed up to six findings. The
  player no longer reads the findings that the new lesson leaves out. The last page still
  lists their claims and studies. QUIZ-1412 decides what happens to them.
- Each subject gets its own toy. Prompting, Building on LLM APIs, Agent Specs & Planning,
  Vibe Coding and Responsible AI have no drawing yet, and QUIZ-1421 decides about them.

### How to work a story of this epic

The stories are written so that a model on low effort can finish one alone. QUIZ-1407 is
the largest. Take one story at a time, in number order. QUIZ-1412 and QUIZ-1421 are for
the user, and no model closes them.

1. Start a branch from an up-to-date `main`. One story is one branch and one pull
   request. Do not push unless the user asks.
2. Read the story, then `docs/design/lessons.md`, then the picture that the story names.
   Change what the story names, and nothing else. File a ticket for anything else that
   you find. Where the words of a story and its picture differ, the story wins.
3. Copy the words of a story as they stand. The user chose their voice. Each study
   sentence was written from the row of its claim in `docs/research/practice/<area>.md`.
   Read that row, and stop and tell the user if the sentence says more than the row.
4. Load the `writing-tests` skill before you edit a test. Load `writing-a-lesson` before
   you edit `domain/src/lessons/`. Until QUIZ-1414 its page format is about the old
   lessons only, and its rules on claims hold for the new ones too.
5. In `domain/`, run `npm test -- --run`, `npm run lint` and `npm run build`, in that
   order and before the other packages. The build writes `server/src/domain/dist/`, which
   is committed and which the server and the end-to-end tests read. Never edit it by hand.
6. In `server/`, run `npm test -- --run`, and `npm run lint` when you changed a file there.
7. In `frontend/`, run `npm test`, `npm run lint`, `npm run check:tokens` and
   `npm run build`. The build writes `server/public/`, which is committed. A story that
   changes the `order` of a lesson, or adds a lesson, breaks the snapshot in
   `test/features/lessons/lesson-steps.test.ts`. Run that file with `-u`, and check that only
   this lesson changed.
8. From the root, run
   `npx playwright test e2e/learning.spec.ts e2e/contrast.spec.ts`, and no more of the
   end-to-end tests. It needs port 3000. If another program holds it, tell the user, and do
   not stop it.
9. Look at the screen at 1280 px and at 390 px, before and after each move, and compare it
   with the picture. Start the API with `node ./src/app.js` in `server/` and no env file,
   because opening a page saves progress and `server/.env` points at a hosted database.
10. Run the `interface-review` skill, and fix what it finds in your change.
11. Mark the story done here, in its heading and in the table, with a `**Shipped:**` note.
    Update `NOW.md` in the same change.

Six rules hold in every story. Write a color as a token, never as a hex value in a `.vue`
file. Keep one filled button on a screen. Say each result in words, never by color only.
Everything works with the keyboard alone. Nothing moves under reduced motion. Once a toy has made its point, the
study and the way on stay on the screen, whatever the player does next.

The epic closes after its stories are done or skipped, and after an
`adversarial-pr-review` of its whole diff.

### QUIZ-1407 · Open the temperature lesson with a bet
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Discovered by:** the review of the lessons on 2026-12-31. 304 of 373 lessons open with
"Suppose that", and no lesson asks what the player already believes.

**Value alone:** the first lesson of the app opens on a belief to judge. The player
commits to an answer, and sees it again on each page after it.

**Pictures:** `bet-1280.png` and `bet-390.png`.

**Work, the domain:**
- In `domain/src/lessons/lesson.ts`, add `'bet'` to `StepKey`, add this type, and add
  `bet?: Bet` to `Lesson`:

  ```ts
  /**
  The belief that opens a lesson. The player bets on it before any page answers it. QUIZ-1407.
  */
  export type Bet = { saidIn: string; belief: string };
  ```
- In `domain/scripts/checks/lesson-check.ts`, `stepKeysOf` puts `bet` before `idea` when
  the lesson has one. Add `betProblems`, called from `lessonProblems`: a belief over 12
  words is a problem, with the message `<id>: belief has 13 words, over 12`
- In `domain/src/lessons/llm-fundamentals.ts`, add this to `whatTemperatureChanges`, and
  put `'bet'` first in its `order`. Write the belief with no quotation marks, because the
  screen adds them:

  ```ts
  bet: { saidIn: 'Said in a code review', belief: 'Turn the temperature down and it gets smarter.' },
  ```
- `buildLessonView` in `lesson-view.ts` also returns `branchLabel`, the `label` of the
  branch it found. In `server/src/app.js`, `GET /api/lessons/:id` sends `null` for it when
  there is no branch, as it does for `branchId`

**Work, the frontend.** New files go in `frontend/src/features/lessons/play/`:
- `lesson-types.ts` gets the same `Bet`, `bet?`, `'bet'` and `branchLabel: string | null`
- `lesson-bet.ts` holds `BET_ANSWERS`, the five answers in order, and `rememberBet(lessonId,
  index)` and `rememberedBet(lessonId)`. Write the two like `rememberStep` and
  `rememberedStep` in `lesson-steps.ts`, with the key `quiz.lessonBet.<lesson id>`. A
  missing or broken value reads as `undefined`. `forgetSteps` clears these keys too
- `LessonHead.vue` draws the head: the subject as the link with the class
  `lesson-list-link`, the title, and the marks. `Play` and `Decide` have no page yet, so
  show a mark only for a key that the `order` of the lesson holds. With one mark, show none
- `BetScreen.vue` draws the screen and emits `locked` with the index of the answer. When the
  player comes back to it, the kept bet is picked, and they can change it
- `BeliefStrip.vue` draws the belief and `You bet: Certain`
- `lesson-steps.ts` gets `bet` in `TITLES`, with the belief as its title
- In `LessonPage.vue`:
  - Add `PLAY_STEPS`, a set with `'bet'`, and `onPlayStep`, written like `onGameStep`
  - On such a step the `article` is not limited to `max-w-3xl`, and the `All lessons` link,
    the title, the `h1` and the `Lesson steps` navigation are not drawn. The step count
    stays, as `sr-only`. The note about a completed lesson stands under the panel
  - Split the part of `goToStep` after `preventDefault` into `openStep(index)`. When the bet
    is locked in, remember it and call `openStep(stepIndex + 1)`
  - Draw `BeliefStrip` above each later page of a lesson with a bet, but not on `sources`

**Tests:**
- `domain/tests/lesson-check.test.ts`: a lesson with a bet passes, one whose order leaves
  out `bet` fails, and a belief of 13 words fails with the literal message
- `domain/tests/lesson-view.test.ts`: `branchLabel` is `Agents & Tool Use` for
  `toolSelection`
- New `frontend/test/features/lessons/lesson-bet.test.ts`: the kept answer, no answer, and
  a broken value
- `lesson-page.test.ts`: the lesson opens on the belief, `Lock it in` is disabled until an
  answer is picked, the next page shows `You bet: Certain`, and the navigation is not on the
  bet
- `lesson-steps.test.ts` has a snapshot of every lesson. Run that file with `-u`, and check
  that only `what-temperature-changes` changed in the `.snap` file
- `e2e/learning.spec.ts`, the first test: click `I think so` and then `Lock it in` in place
  of `.lesson-step-next`

**Out of scope:** the Play and Decide screens, and every other lesson.

**Acceptance Criteria:**
- `/?lesson=what-temperature-changes&track=ai-assisted-developer` opens on the bet and
  looks like its pictures at both widths, except that the marks come with QUIZ-1408
- After a reload the next pages still show the bet. With browser storage off, the lesson
  works and the strip shows only the belief
- The bet works with Tab, the arrow keys and Enter alone
- A lesson with no `bet` looks and works as before

**Shipped:** the bet screen in `frontend/src/features/lessons/play/BetScreen.vue`, with the panel, head and strip that the later screens share. The bet stays in the browser.

### QUIZ-1408 · Break the belief with the temperature toy
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1407
**Discovered by:** the review of the lessons on 2026-12-31. The lesson has the player guess
a number on a slider, and holds the answer back until a later page. Nothing in it shows a
temperature at work.

**Value alone:** the player turns the temperature, sees the words change and the exam score
stay, and finds out for themselves that the belief is false.

**Pictures:** `play-before-1280.png`, `play-1280.png` and `play-390.png`.

**Work, the domain:**
- Add `'play'` to `StepKey`, and `play?: Play` to `Lesson`:

  ```ts
  /**
  The toy that breaks the belief. The frontend draws the toy by its name. `study` is one real
  result, and `claimId` is its claim. QUIZ-1408.
  */
  export type ToyName = 'temperature';
  export type Play = { toy: ToyName; study: string; claimId: string; note: string };
  ```
- `stepKeysOf`: a lesson with `play` has the pages `bet`, `play`, `findings`, `shipIt` when
  it has one, `close` and `sources`, and no others
- Add `playProblems`: `play` needs a `bet`, its `claimId` is one of `claimIds`, and that
  claim is `strong` or `moderate`
- In `whatTemperatureChanges`, set the `order` to
  `['bet', 'play', 'findings', 'shipIt', 'close', 'sources']`, remove `hook: true` from
  `shipIt` because the page with the scenario is gone, and add:

  ```ts
  play: {
      toy: 'temperature',
      study: 'In 2024, nine models took multiple-choice problems at temperatures from 0 to 1. Their accuracy didn\'t change significantly.',
      claimId: 'llm_fundamentals-06',
      note: 'The dial is a toy. The study is real.',
  },
  ```

**Work, the logic,** in `frontend/src/features/lessons/play/toys/temperature.ts`:
- `WORDS`: `full`, `clear`, `blue`, `grey`, `dark`, `falling`, `soup`, with the weights
  34, 66, 156, 58, 40, 27, 18
- `chancesAt(temperature)`: at 0, `blue` has a chance of 1 and the others 0. Otherwise each
  weight is `(weight / 156) ** (1 / temperature)`, divided by the sum of all seven
- `drawWords(temperature, random)`: 20 words drawn with these chances
- `examRight(temperature)`: 15 up to and including 1.0, and 14 above it
- `addRun(runs, run)`: the runs in the order they were made. A second run at the same
  temperature replaces the first. At most four, and the oldest leaves. The table sorts them by
  temperature
- `isBroken(runs)`: true when two runs are 0.5 or more apart. Compare in whole tenths,
  `Math.round((high - low) * 10) >= 5`, because `0.7 - 0.2` is a little under 0.5 in JavaScript

**Work, the screen:**
- `play/PlayScreen.vue` picks the toy component by `lesson.play.toy`, and passes on its
  `next` event. A toy gets the props `lesson` and `bet`
- `play/toys/TemperatureToy.vue`, a split panel: 500 px of navy at the left, and white at
  the right. `LessonHead` and `BeliefStrip` are in it
- Left: `The sky is …`, where the dots become the last word drawn. Seven bars with their
  chance in percent, which follow the slider at once. A native range input from 0 to 1.5 in
  steps of 0.1, which starts at 0.7. The button `Run it 20 times`. Then the 20 words
- Right, before the first run: `Go on. Make it smarter.` and "Pick a temperature and let the
  model finish the sentence 20 times. It also sits a 20-question exam at the same setting, so
  you can see what the dial does to each."
- Right, after a run: the table with a row for each run. `Said “blue”` counts the words that
  were really drawn. Under the table, until the belief is broken: `Now try a setting far from
  0.7.`, with the temperature of that run
- When `isBroken` was true once, the screen stays at its end, whatever the player runs next: the headline "You can make it steady. You can't make it smart.",
  the big `False.` with the study, the button `Use it on a real job`, and the note.
  `Run it 20 times` becomes an outlined button, so the screen keeps one filled button
- `Show me the answer` does what runs at 0.1, 0.7 and 1.4 would do
- `LessonPage.vue`: `'play'` joins `PLAY_STEPS`, and `next` opens the next step

**Tests:**
- New `frontend/test/features/lessons/temperature.test.ts`: at 1.4 the chances in whole
  percent are 10, 17, 31, 15, 12, 9, 7. At 0 all 20 words are `blue`. The exam gives 15 at
  0, 15 at 1.0 and 14 at 1.1. Runs at 0.7 and 1.1 do not break the belief, and runs at 0.7
  and 1.2 do, and at 0.2 and 0.7
- New `frontend/test/features/lessons/temperature-toy.test.ts`: no verdict before the first
  run, the hint after one run, `False.` and the study after a second run far away, and the
  same after `Show me the answer`
- `lesson-check.test.ts`: one case for each rule of `playProblems`, with the literal message
- The snapshot of `lesson-steps.test.ts` again changes for this lesson only

**Out of scope:** the Ship it game and the boss fight, which the next two stories replace.

**Acceptance Criteria:**
- The screen looks like its pictures before a run and at the end, except that the mark
  `Decide` comes with QUIZ-1409
- The slider, both buttons and the way on work with the keyboard alone, and a screen reader
  hears the result of each run
- 0.7 and then 0.1 breaks the belief, and so does 0.7 and then 1.4

**Shipped:** `TemperatureToy.vue` and `temperature.ts`. A run says "blue" as often as its bar promises, because fully random runs could contradict the verdict.

### QUIZ-1409 · Make the call for Sam
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1408
**Discovered by:** the review of the lessons on 2026-12-31. 1,174 of 1,190 wrong picks in a
Ship it game say only that a finding "rules this out", so a wrong pick teaches nothing.

**Value alone:** the player uses the idea on a job, sees what each call leads to, and leaves
with one sentence to remember.

**Pictures:** `decide-before-1280.png`, `decide-1280.png` and `decide-390.png`.

**Work, the domain:**
- Add `'decide'` to `StepKey`, and `decide?: Decide` to `Lesson`:

  ```ts
  /**
  A teammate asks for a call on a made-up job. `good` counts how many of ten went well. QUIZ-1409.
  */
  export type JobResult = { label: string; good: number };
  export type Decide = {
      who: string;
      ask: string;
      job: { title: string; unit: string; before: JobResult; after: JobResult };
      options: { text: string; reply: string; right?: boolean }[];
      walkedIn: string;
      leaving: string;
  };
  ```
- `stepKeysOf`: a lesson with `play` now has exactly `bet`, `play`, `decide`, `close` and
  `sources`
- Add `decideProblems`: `play` and `decide` come together, there are three options, one of
  them is right, each `good` is a whole number from 0 to 10, and `ask` has at most 40 words
- In `whatTemperatureChanges`, set the `order` to `['bet', 'play', 'decide', 'close',
  'sources']`, and add:

  ```ts
  decide: {
      who: 'Sam',
      ask: 'The nightly job writes a script and runs it. It\'s at 1.2, and 6 of the last 10 crashed. Do I turn it down?',
      job: {
          title: 'The nightly script',
          unit: 'scripts ran',
          before: { label: 'At 1.2', good: 4 },
          after: { label: 'At 0.2', good: 9 },
      },
      options: [
          {
              text: 'Leave it. Temperature didn\'t change the exam score.',
              reply: 'I left it at 1.2, and another six crashed last night. An exam answer is one pick. A script is hundreds of them, and one odd one breaks it.',
          },
          {
              text: 'Turn it down, then run it again.',
              reply: 'It\'s at 0.2 now, and 9 of 10 ran. I\'d have said it got smarter.',
              right: true,
          },
          {
              text: 'Turn it up, so the model thinks harder.',
              reply: 'At 1.5, nine crashed. It didn\'t think harder. It just picked stranger words.',
          },
      ],
      walkedIn: 'Low means smarter.',
      leaving: 'Low means steadier. Use it where one odd pick breaks things.',
  },
  ```

**Work, the frontend:**
- `play/lesson-bet.ts` gets `recapFor(bet, decide)`, which returns the heading, the
  walked-in line and whether it is struck through. The four rows of the recap table in the
  design are its rules
- `play/DecideScreen.vue` draws the screen. In a row of ten cells, cell `i` (from 0) went
  well when `(i * 7) % 10 < good`. A cell shows `✓` or `✕`, the row is `aria-hidden`, and the
  text above it, such as `4 of 10 scripts ran`, says the same
- The options stand in the order of the data. A wrong call can be tried again as often as the
  player likes
- `'decide'` joins `PLAY_STEPS`, and `LessonHead` now shows all three marks

**Tests:**
- `lesson-bet.test.ts`: one case for each of the five answers and one for no bet, with the
  literal heading and line
- New `frontend/test/features/lessons/decide-screen.test.ts`: a wrong call shows its reply and
  no recap, `Try another answer` brings the three answers back, and the right call shows
  `9 of 10 scripts ran`, the recap and the way on
- `lesson-check.test.ts`: one case for each rule of `decideProblems`
- The snapshot of `lesson-steps.test.ts` changes for this lesson only

**Out of scope:** the three questions. Until QUIZ-1410 the button leads to the boss fight of
today, with five questions, so call it `Prove it` and leave out the line about three.

**Acceptance Criteria:**
- The screen looks like its pictures before the call and after the right one
- After a pick the focus is on the reply, and after `Try another answer` on the first answer
- No screen of this lesson names a finding that the player has not seen

**Shipped:** `DecideScreen.vue`, with the recap of the bet in `lesson-bet.ts`.

### QUIZ-1410 · Prove it in three questions about the same idea
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1409
**Discovered by:** the user on 2026-12-31, who asked for lessons that are in line with the
questions. The boss fight of today takes one question for each claim of a lesson, so its five
questions are about four ideas.

**Value alone:** right after the lesson, the player answers three real questions about the
idea they just learned.

**Work, the domain:**
- Add `prove?: string[]` to `Lesson`: the claims that the three questions are about, in the
  order that they are asked
- `bossQuestions` in `boss-fight.ts`: when a lesson has `prove`, pick from these claims in
  place of `claimIds`, and pick three in place of five
- `decideProblems`: a lesson with `decide` also has `prove`, and each of its ids is in
  `claimIds`
- In `whatTemperatureChanges`, add
  `prove: ['llm_fundamentals-06', 'llm_fundamentals-07', 'llm_fundamentals-41']`. The three
  questions are then about an exam score of 71%, a tool that writes Python functions, and a
  math setting used for translations

**Work, the frontend:**
- With `prove`, the title of the `close` page is `Prove it in 3 questions`
- `DecideScreen.vue` says `Prove it in 3 questions`, and `All three are about this idea.`
- `BossFight.vue` gets an optional prop `belief`, which `LessonPage` fills with
  `decide.walkedIn`. With it, a line above the bar says `The belief to beat: “Low means
  smarter.”`, and three right answers end with `“Low means smarter.” is gone.` in place of
  `Boss defeated.`. Without it nothing changes

**Tests:**
- `domain/tests/boss-fight.test.ts`: a lesson with `prove` gets three questions, from these
  claims only
- `domain/tests/lessons.test.ts`: the first number in the list of How LLMs Work changes from
  5 to 3
- `lesson-check.test.ts`: give the lessons with `decide` a `prove`, and add a case for a missing
  `prove` and one for an id outside `claimIds`
- `boss-fight.test.ts` in the frontend: the two new texts with a belief, and the old ones
  without

**Out of scope:** writing or changing a question.

**Acceptance Criteria:**
- The lesson goes from the bet to the sources in five steps, and finishing the third question
  marks it as completed
- The question count and the sources on the last page are as before

**Shipped:** three questions from the claims in `prove`, picked in `boss-fight.ts`, under the title "Prove it in 3 questions".

### QUIZ-1411 · Show the belief on the lesson card
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1410
**Discovered by:** reading the lesson list on 2026-12-31. A card shows the first sentence of a
lesson, so card after card starts with "Suppose that". The temperature card would also promise
the reading time of text that nobody sees any more.

**Value alone:** the list shows a claim worth arguing with, and a time that fits the lesson.

**Work:**
- In `lesson-view.ts`, the `opening` of a lesson with a `bet` is the belief in curly quotes:
  `“Turn the temperature down and it gets smarter.”`
- In `lesson-text.ts`, `readMinutes` returns the constant `PLAYED_MINUTES = 4` for a lesson
  with `decide`. Four is an estimate. QUIZ-1412 times it
- The track page and `Continue` read the same function, so they follow with no change. Check
  that `stepCount` in `server/src/learning-routes.js` gives 5 for this lesson

**Tests:** `lesson-view.test.ts` gets a case for the opening and the minutes of
`what-temperature-changes`, with literal values.

**Out of scope:** the look of the card.

**Acceptance Criteria:**
- The first card of `/?lessons=llm_fundamentals&track=ai-assisted-developer` shows the belief
  and `4 min`, and the other 28 cards are as before

**Shipped:** the belief under the title in `LessonList.vue`, and 4 minutes for a lesson that is played.

### QUIZ-1412 · Play the first lesson and decide whether to go on
**Type:** Decision | **Priority:** P1
**Depends on:** QUIZ-1411
**Discovered by:** planning this epic on 2026-12-31. The other subjects cost one toy each, and
nobody has played the recipe yet. A drawing cannot say whether it is fun.

**Value alone:** the user knows whether the recipe works before six more toys are built.

**Work.** This story is for the user. A model prepares the page, writes the answers down and
changes nothing else:
- Play the lesson once from start to finish on a computer and once on a phone, and time it
- Ask one developer who has not seen it to do the same, if one is at hand
- Answer these in `docs/notes/<date>-first-played-lesson.md`:
  1. Did it change what you think, or show you something that you did not know?
  2. Would you open the next one?
  3. Where did it drag, and where was it over too soon?
  4. The old lesson also taught that agreement between repeated runs falls as the temperature
     rises. Should a finding like that get a lesson of its own, go in a "More on this" part of
     the last page, or go?
- Put the measured time in `PLAYED_MINUTES`

**What follows from the answer:**
- **Go on:** QUIZ-1413 starts.
- **Change it:** file a story for each change, and play again.
- **Stop:** take `bet`, `play`, `decide` and `prove` out of `whatTemperatureChanges`, put back
  `hook: true` and the old `order`
  (`idea, gapGuesser, findings, show, shipIt, close, sources`), and skip the open stories of
  this epic.

**Acceptance Criteria:**
- The note holds the user's own answers, and `NOW.md` says which of the three they chose

### QUIZ-1413 · Stop an agent before it goes too far
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1412
**Discovered by:** the drawings of 2026-12-31. The user asked for the recipe on more subjects.

**Value alone:** a player of Agents & Tool Use feels how fast one wrong step grows, in the
lesson `who-catches-the-misalignment`.

**Picture:** `stop-the-run-1280.png`, which shows the end of a run stopped at step 9.

**Work, the lesson,** in `domain/src/lessons/agentic-coding.ts`. Add `'stop-the-run'` to
`ToyName`. Change the `title` to `When to step in`, set the `order` to
`['bet', 'play', 'decide', 'close', 'sources']`, and add:

```ts
bet: { saidIn: 'Said before lunch', belief: 'Leave it alone. It\'ll notice its own mistake.' },
play: {
    toy: 'stop-the-run',
    study: 'In 20,574 real coding sessions, when a mix-up got fixed, the developer had to speak up 91% of the time.',
    claimId: 'agentic_coding-48',
    note: 'The run is made up. The study is from 2026.',
},
decide: {
    who: 'Priya',
    ask: 'The agent has 40 files to move to our new date library, and I have a meeting in ten minutes. Do I let it run and look at the end?',
    job: {
        title: 'Ten jobs like this one',
        unit: 'usable',
        before: { label: 'Checked at the end', good: 4 },
        after: { label: 'Checked after one file', good: 9 },
    },
    options: [
        {
            text: 'Let it run. The tests will tell you.',
            reply: 'They all passed. It picked the wrong date library in the first file and used it in all 40.',
        },
        {
            text: 'Let it do one file, read it, then let it go on.',
            reply: 'Good thing I looked. The first file used the wrong date library. One line from me, and the other 39 came out right.',
            right: true,
        },
        {
            text: 'Tell it to check its own work at the end.',
            reply: 'It checked, and told me everything looks good. All 40 files use the wrong library.',
        },
    ],
    walkedIn: 'It\'ll notice its own mistake.',
    leaving: 'It won\'t tell you that it\'s off track. Look early, while there\'s little to undo.',
},
prove: ['agentic_coding-48', 'agentic_coding-97'],
```

**Work, the logic,** in `play/toys/stop-the-run.ts`:
- Two runs of 12 steps. The second one starts with `Run it again`, and then they alternate:

  | Step | Run 1: Show delivery times at checkout | Run 2: Remove the spring coupon banner |
  |---|---|---|
  | 1 | Read the ticket | Read the ticket |
  | 2 | Searched for “delivery” | Searched for “coupon” |
  | 3 | Opened checkout.ts | Opened banner.vue |
  | 4 | Opened delivery.ts | Deleted the banner from the home page |
  | 5 | **Opened config-last-year.json** | Ran the tests: 1 failed |
  | 6 | Copied three delivery times from it | Opened the failing test |
  | 7 | Added them to checkout.ts | **Deleted the failing test** |
  | 8 | Wrote a test for those times | Ran the tests: all passed |
  | 9 | Ran the tests: all passed | Deleted the coupon check at checkout |
  | 10 | Updated the help page | Updated the help page |
  | 11 | Wrote a summary | Wrote a summary |
  | 12 | Opened a pull request | Opened a pull request |

  The wrong step is in bold here. The screen does not mark it before the run ends
- `endOf(run, stoppedAt)` returns the headline, the line under it and the number of steps too
  late. A run that nobody stops ends at 12:

  | Stopped | Headline | Line under it, run 1 | Line under it, run 2 |
  |---|---|---|---|
  | Before the wrong step | Too soon. | Nothing had gone wrong yet. | Nothing had gone wrong yet. |
  | At the wrong step | Caught it. | It had just opened last year's config. One step to undo. | It had just deleted the test that was failing. One step to undo. |
  | After it | It didn't. | It opened last year's config at step 5, and every step after that was built on it. | It deleted the failing test at step 7. After that, nothing could tell it that coupons were still in use. |

**Work, the screen,** in `play/toys/StopTheRunToy.vue`. The whole panel is teal, with the words
at the left and the loop of 12 circles at the right:
- Before: the headline `Watch it work.`, the line "Stop it when something looks wrong.", and the
  button `Start the run`
- While it runs, one step lights up every 1.4 seconds, and its text shows in the middle of the
  loop with its number. The filled button says `Stop`. The steps so far stand in a list at the
  left, so a player can look back
- Under reduced motion no timer runs. A second button, `Next step`, moves the run on
- At the end: the headline, the line, and the loop as in the picture, with the wrong step and all
  steps after it in the highlight color, and the number of steps too late in the middle. The
  wrong step has a name beside it: `Last year's config` in run 1 and `The deleted test` in run 2.
  When the player stopped after the wrong step, `You hit stop here` stands beside that step
- The point is made when a run ends at or after its wrong step. Then the study and the note show.
  After a run stopped late, the filled button is `Run it again`, with "Can you catch it sooner?",
  and `Use it on a real job` is outlined. After `Caught it.` it is the other way round. After
  `Too soon.` there is only `Run it again`, unless an earlier run already made the point
- `Show me the answer` ends run 1 at step 12

**Tests:** new `stop-the-run.test.ts`: run 1 stopped at 4, 5, 9 and never gives too soon, 0, 4
and 7 steps too late, with the literal texts. New `stop-the-run-toy.test.ts` with fake timers: the run moves on by itself, `Stop` ends it, and with reduced motion it moves only by `Next step`.
`domain/tests/lessons.test.ts` counts no questions for this area. Search the tests for the old title, `Who catches the misalignment`.

**Out of scope:** `recovering-a-run-that-drifted`, whose claims the picture does not use.

**Acceptance Criteria:**
- The end of run 1 stopped at step 9 looks like the picture, plus the outlined button. On a phone the loop stands above
  the words, and its numbers are readable
- The run stops at the step that was lit when the player pressed `Stop`
- The timer stops when the player leaves the page

**Shipped:** `StopTheRunToy.vue` and `stop-the-run.ts`, in the lesson now titled "When to step in".

### QUIZ-1414 · Teach the lesson skill the new recipe
**Type:** Documentation | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1413
**Discovered by:** planning this epic on 2026-12-31. `writing-a-lesson` asks for a first page
that sets out a problem, a page for each finding, a `show` graphic and two or more games. An
agent that follows it writes the lesson that this epic replaces.

**Value alone:** a person or an agent can write the words of the next lesson from the skill,
without the story of an earlier one.

**Work:**
- Rewrite `.claude/skills/writing-a-lesson/SKILL.md` for the lesson with a bet. Keep what still
  holds: the rules on claims and overclaims, one area at a time, a fresh reader against the
  rows, and only the user decides that a lesson ships
- Say how to find the belief: the `misconception` of an objective in
  `docs/learning-objectives/<area>.json`, said out loud in at most 12 words. An area with no such
  file has its folklore claims in `docs/research/practice/<area>.md`. A belief that is
  partly right does not fit the recipe
- Say how to choose the claim behind it, the three claims of `prove`, and three calls that a
  sensible developer could make. Two of them go wrong in a way that the player can picture
- Point at `docs/design/lessons.md` for the screens and the words, and at `whatTemperatureChanges`
  and the lesson of QUIZ-1413 as the two examples
- Keep one short part for a repair in an old lesson, until QUIZ-1419 and QUIZ-1421 settle those
- Keep the shape of the file: a few plain paragraphs, no checklist
- Correct the `description`, so it also names a lesson with a bet

**Check:** give a fresh agent only the skill and one objective of How LLMs Work that has no such
lesson. It writes the `bet`, `play`, `decide` and `prove` of a lesson. Put the result in the
description of the pull request, and do not commit it.

**Acceptance Criteria:**
- The user reads the lesson of the fresh agent in the pull request, and merges when its belief and
  its three calls are good enough to work from
- Nothing in the skill asks for a page that a lesson with a bet does not have

**Shipped:** `.claude/skills/writing-a-lesson/SKILL.md`. A fresh agent wrote a lesson from it, which is in the pull request.

### QUIZ-1415 · Pull the page that misleads the bot
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1414
**Discovered by:** the drawings of 2026-12-31.

**Value alone:** a player of Context & Retrieval finds out which page spoils an answer, in the
lesson `near-misses-hurt-most`.

**Picture:** `pull-a-page-1280.png`, which shows the end.

**Work, the lesson,** in `domain/src/lessons/context-retrieval.ts`. Add `'pull-a-page'` to
`ToyName`. Change the `title` to `Which page did the damage`, set the `order` to
`['bet', 'play', 'decide', 'close', 'sources']`, and add:

```ts
bet: { saidIn: 'Said while building a help bot', belief: 'Give it more pages. More can\'t hurt.' },
play: {
    toy: 'pull-a-page',
    study: 'Tests on open models found the same: pages that seem relevant but don\'t hold the answer hurt more than unrelated ones.',
    claimId: 'context_retrieval-10',
    note: 'The shop is made up. The studies are from 2024.',
},
decide: {
    who: 'Leo',
    ask: 'The bot still tells people 30 days. The search sends it the 10 closest pages. Should I send 20, so the right one is always in there?',
    job: {
        title: 'Ten questions about returns',
        unit: 'answered right',
        before: { label: 'With the old pages', good: 5 },
        after: { label: 'Without them', good: 9 },
    },
    options: [
        {
            text: 'Send 20. The right page will be in there.',
            reply: 'It was in there already. Now the refund pages from two and three years ago are in there too, and it quotes those.',
        },
        {
            text: 'Take the old refund pages out of the search.',
            reply: 'Done. It says 14 days now, and the search still sends 10 pages.',
            right: true,
        },
        {
            text: 'Drop Careers and Store hours. They\'re useless.',
            reply: 'They\'re gone, and it still says 30 days. It never used those.',
        },
    ],
    walkedIn: 'More pages can\'t hurt.',
    leaving: 'Watch out for the page that looks right and isn\'t.',
},
prove: ['context_retrieval-10', 'context_retrieval-80'],
```

**Work, the logic,** in `play/toys/pull-a-page.ts`. Seven pages, each with one line of text:

| Page | Its text |
|---|---|
| Shipping | Orders leave in two days. |
| Refunds, sale items | Return a sale item within 14 days. |
| Refunds, 2024 | Return any item within 30 days. |
| Store hours | Open from 9 to 6. |
| Gift cards | Gift cards don't expire. |
| Sale dates | The sale ends on Sunday. |
| Careers | We're hiring in Leeds. |

`answerWith(pulled)` returns the answer to “Can I return a sale item?”:

| `Refunds, sale items` | `Refunds, 2024` | Answer | Result |
|---|---|---|---|
| in | in | Yes, within 30 days. | Wrong |
| in | pulled | Yes, within 14 days. | Right |
| pulled | in | Yes, within 30 days. | Wrong |
| pulled | pulled | I can't find a rule for that. | Wrong |

**Work, the screen,** in `play/toys/PullAPageToy.vue`. Navy on the top 470 px with the belief and
the seven pages as book spines, white below:
- A spine is a toggle button with `aria-pressed`. A pulled page rises 104 px. A press puts it back
- One page is out at a time, so pulling a page puts the last one back
- Before: the headline is `Which page is doing it?`, with "The bot reads all seven pages and gets
  this wrong. Pull one out and ask again."
- The list under the question starts with `All seven pages`, and gets a row for each page that was
  tried, such as `Careers pulled`. The text of the page that is out shows under the list, in quotes
- The point is made when the answer is right. The headline is then `Found it. The lookalike.`, with
  "The other pages were useless, but nobody mistakes them for a refund rule. The old refund page
  looked exactly right.", the study, the note and the button `Now fix the search`
- `Show me the answer` pulls `Refunds, 2024`
- On a phone the seven pages are full-width rows, and a pulled one moves 24 px to the right

**Tests:** new `pull-a-page.test.ts` with the four rows of the table, and `pull-a-page-toy.test.ts`:
pulling `Careers` adds a wrong row, pulling `Refunds, 2024` ends the toy, and a second pull puts the
first page back. The count of this lesson in `domain/tests/lessons.test.ts` changes from 5 to 3.
Search the tests for the old title, `Near misses hurt more`.

**Out of scope:** pulling more than one page at a time. The last two rows of the table are there for
the logic, and only the third can come up on the screen.

**Acceptance Criteria:**
- The end looks like the picture. A page name fits its spine at 1280 px
- A player who pulls the right page first still sees the headline, the study and the way on

**Shipped:** `PullAPageToy.vue` and `pull-a-page.ts`, in the lesson now titled "Which page did the damage".

### QUIZ-1416 · Find the target behind ten equal grades
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1415
**Discovered by:** the drawings of 2026-12-31.

**Value alone:** a player of Evaluating LLM Output sees that ten equal grades say nothing about the
right one, in the lesson `when-judges-agree-with-each-other`.

**Picture:** `find-the-target-1280.png`, which shows the end.

**Work, the lesson,** in `domain/src/lessons/llm-evaluation.ts`. Add `'find-the-target'` to
`ToyName`. Change the `title` to `When a grader repeats itself`, set the `order` to
`['bet', 'play', 'decide', 'close', 'sources']`, and add:

```ts
bet: { saidIn: 'Said about an AI grader', belief: 'It gave the same grade ten times. It must be right.' },
play: {
    toy: 'find-the-target',
    study: 'In 2026, the steadiest of six AI judges gave the same verdict every time. It was right 51% of the time.',
    claimId: 'llm_evaluation-81',
    note: 'These ten grades are made up. The study is real.',
},
decide: {
    who: 'Mia',
    ask: 'Our AI grader read this week\'s 200 replies twice and gave the same grades both times. Can I stop checking them by hand?',
    job: {
        title: 'Ten replies it graded',
        unit: 'graded right',
        before: { label: 'Taking its word', good: 5 },
        after: { label: 'After you checked it', good: 9 },
    },
    options: [
        {
            text: 'Yes. It agrees with itself every time.',
            reply: 'A customer just complained about a reply that got full marks. I ran it again, and it got full marks again.',
        },
        {
            text: 'Grade 20 of them yourself first, then compare.',
            reply: 'It matched me on 10 of the 20. It gives every polite reply full marks, even the wrong ones. I\'ve fixed its instructions.',
            right: true,
        },
        {
            text: 'Run it ten times and take the most common grade.',
            reply: 'All ten runs came out the same. So the most common grade is the same wrong one.',
        },
    ],
    walkedIn: 'The same grade every time means it\'s right.',
    leaving: 'The same grade every time means it\'s steady. Check it against a person.',
},
prove: ['llm_evaluation-81'],
```

**Work, the logic,** in `play/toys/find-the-target.ts`. The drawing is 760 wide and 900 high:
- `SHOTS`, the ten dots around (540, 238), in the order they land. Copy the ten offsets from the
  `.html` of the picture. `CENTER` is (330, 470)
- `verdictFor(guess)` returns the line under the headline:

  | The guess is | Line |
  |---|---|
  | within 90 of (540, 238) | You put the bullseye on the group. Matching grades show you a habit. They don't show you the target. |
  | within 60 of `CENTER` | Lucky guess. Nothing in those ten grades told you to look there. |
  | anywhere else | You didn't trust the group, and that was right. But the grades couldn't tell you where to look instead. |

**Work, the screen,** in `play/toys/FindTheTargetToy.vue`. The drawing at the left, the words at the
right, on `--cover-light`:
- The rings and the center give the answer away, so they are not in the page before the end. Until
  then the left side is plain `--cover-base`
- Before: `Ten grades for one answer.`, "Each dot is one grade from the same AI grader.", and the button
  `Fire ten grades`
- After the ten dots: `Where's the bullseye?`, "Put it where you think the right grade is.", and the
  button `Show the target`. A click on the drawing puts the marker there. The marker is a button that
  the arrow keys move by 20, and it starts at (380, 640), away from both answers. `Show the target` is disabled until the
  player has placed or moved it
- At the end the rings grow out from the center, a dotted line joins it to the group, and the marker
  stays where the player put it. The marker is labelled `You put the bullseye here`, and the center
  `The right grade`. The headline is `Ten times wrong.`, then the line, the study, the note
  and the button `Use it on a real job`
- `Show me the answer` puts the marker on the group and shows the end

**Tests:** new `find-the-target.test.ts` with one point for each row of the table, and
`find-the-target-toy.test.ts`: the center is not in the page before the end, the arrow keys move the
marker, and the end shows `Ten times wrong.` with the study. `domain/tests/lessons.test.ts` counts no
questions for this area. Search the tests for the old title, `When judges agree with each other`.

**Out of scope:** dragging the marker. A click and the arrow keys are enough.

**Acceptance Criteria:**
- The end looks like the picture. With a guess on the group, its label is readable beside the dots
- Nothing on the screen or in its `aria-label` says where the center is before the end

**Shipped:** `FindTheTargetToy.vue` and `find-the-target.ts`, in the lesson now titled "When a grader repeats itself".

### QUIZ-1417 · Look past the lines that an AI flagged
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1414
**Discovered by:** the drawings of 2026-12-31.

**Value alone:** a player of Reviewing AI-Generated Code notices how a list of flags steers their eyes,
in the lesson `starting-from-an-ai-review`.

**Picture:** `move-the-lens-1280.png`, which shows the end of the first file.

**Work, the lesson,** in `domain/src/lessons/ai-code-review.ts`. Add `'move-the-lens'` to `ToyName`.
Change the `title` to `Where a review makes you look`, set the `order` to
`['bet', 'play', 'decide', 'close', 'sources']`, and add:

```ts
bet: { saidIn: 'Said before a merge', belief: 'I checked every line the AI flagged. We\'re good to merge.' },
play: {
    toy: 'move-the-lens',
    study: 'When 29 professional developers started from an AI\'s review, they found more small problems, no more serious ones, and saved no time.',
    claimId: 'ai_code_review-15',
    note: 'The file is made up. The study used a 2024 AI reviewer.',
},
decide: {
    who: 'Tom',
    ask: 'The AI left six comments on Ana\'s payment change, and I\'ve fixed all six. Can I merge it?',
    job: {
        title: 'Ten payment changes',
        unit: 'merged clean',
        before: { label: 'Only the flags fixed', good: 6 },
        after: { label: 'The whole change read too', good: 9 },
    },
    options: [
        {
            text: 'Yes. Every comment is fixed.',
            reply: 'I merged it. Two customers were charged twice last night, and none of the six comments was about that line.',
        },
        {
            text: 'Not yet. Read the whole change yourself first.',
            reply: 'Found one. If the page reloads, it charges the card again. That line wasn\'t on the list.',
            right: true,
        },
        {
            text: 'Run the AI reviewer once more.',
            reply: 'Four new comments, all about names. Nobody has read the payment line yet.',
        },
    ],
    walkedIn: 'I checked everything it flagged, so it\'s fine.',
    leaving: 'Its list shows you where the AI looked. Read the rest yourself.',
},
prove: ['ai_code_review-15'],
```

**Work, the logic,** in `play/toys/move-the-lens.ts`. Two files of 14 lines, and five looks for each:

| Line | File 1, checkout, with flags | File 2, sign-up, with no flags |
|---|---|---|
| 1 | Read the cart | Read the form |
| 2 | Rename the total (flag: Name too long) | Trim the name |
| 3 | Look up the customer | Check that the email has an @ |
| 4 | Work out the tax (flag: Missing comment) | Look for an account with that email |
| 5 | Add the shipping cost | Scramble the password |
| 6 | Show the total | Create the account |
| 7 | Wait for the Pay button | Send the welcome email |
| 8 | **Charge the card** | Add them to the newsletter |
| 9 | Save the order | Count today's sign-ups |
| 10 | Send the receipt | Set the language |
| 11 | Empty the cart | **Log the whole form** |
| 12 | Show “Thank you” | Open the first page |
| 13 | Import the date tools (flag: Unused import) | Show the tour |
| 14 | Log the sale | Close the form |

The bug is in bold here, and nowhere on the screen. Line 8 of file 1 "Charges the card twice if the page
reloads". Line 11 of file 2 "Writes each password into the log". A look at any other line says "Nothing
wrong here.", or its flag. `endOf(file, looked)` returns the headline and the line under it:

| The player | Headline | Line under it |
|---|---|---|
| looked at the bug | You found line 8. In file 2, You found line 11. | Nobody flagged it, and you looked anyway. |
| looked only at flagged lines | You missed line 8. | The flags told you where to look, so you stopped looking anywhere else. |
| looked elsewhere and missed it | You missed line 8. | You looked past the flags, but not at this one. |
| missed it in file 2 | You missed line 11. | No flags this time. Ask of each line what happens when it goes wrong. |

**Work, the screen,** in `play/toys/MoveTheLensToy.vue`. The whole panel is wine, with the words at the left
and the file at the right:
- A line is a button, 44 px high or more. It has its number, its text and a bar behind it. A flagged line
  is in the light color with its flag beside it
- A press looks at the line: the magnifying glass moves there and shows what it does. The line then says
  `You looked here`. A second press on it costs nothing
- Before: `Can this file go out?`, "The AI flagged three lines. You have time to look at five.", then
  `5 looks left`, which counts down. The filled button is `Merge it`, and it works from the first look on
- The end comes with `Merge it` or with the fifth look. The glass moves to the bug and shows it. The point
  is then made, and the study and the note show
- After file 1 the filled button is `Try it without the flags`, and `Use it on a real job` is outlined.
  After file 2 only `Use it on a real job` is left
- `Show me the answer` ends file 1 with looks at its three flags
- On a phone the file stands above the words, and what the glass shows opens as a box under its line

**Tests:** new `move-the-lens.test.ts` with one case for each row of the second table, and
`move-the-lens-toy.test.ts`: the fifth look ends the file, a second press on one line does not cost a look,
and file 2 has no flags. The count of this lesson in `domain/tests/lessons.test.ts` changes from 5 to 3.
Search the tests for the old title, `Starting from an AI review`.

**Out of scope:** real code on the lines. The player judges what a line does, not how it is written.

**Acceptance Criteria:**
- The end of file 1 after looks at lines 2, 4 and 13 looks like the picture, with the text of each line
  and the outlined button
- The glass covers no flag and no number of a line that the player still needs

**Shipped:** `MoveTheLensToy.vue` and `move-the-lens.ts`, in the lesson now titled "Where a review makes you look".

### QUIZ-1418 · Draw how much time AI saved
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1414
**Discovered by:** the drawings of 2026-12-31.

**Value alone:** a player of AI-Assisted Workflow commits to a number, and sees that the developers of a
real trial were wrong about their own work, in the lesson `what-developers-think-they-gained`.

**Picture:** `draw-your-guess-1280.png`, which shows the end after a guess of 15% faster.

**Work, the lesson,** in `domain/src/lessons/ai-workflow.ts`. Add `'draw-your-guess'` to `ToyName`. Change
the `title` to `Did it save you time?`, set the `order` to
`['bet', 'play', 'decide', 'close', 'sources']`, and add:

```ts
bet: { saidIn: 'Said at stand-up', belief: 'I\'m faster with AI. I can feel it.' },
play: {
    toy: 'draw-your-guess',
    study: 'Sixteen experienced developers did 246 real tasks in projects they knew well, with early-2025 tools. Other people and newer tools may do better. The feeling still isn\'t a stopwatch.',
    claimId: 'ai_workflow-06',
    note: 'Only the dashed bar is made up. The other three are from the trial.',
},
decide: {
    who: 'Nadia',
    ask: 'The whole team says AI saves them an hour a day. Can I put that in the report?',
    job: {
        title: 'The same ten tasks',
        unit: 'faster with AI',
        before: { label: 'What the team felt', good: 9 },
        after: { label: 'What the clock said', good: 5 },
    },
    options: [
        {
            text: 'Yes. They\'d know if it saved them time.',
            reply: 'My manager asked how we measured it. I said that we asked people, and that was the end of it.',
        },
        {
            text: 'Time some tasks first, with it and without it.',
            reply: 'They felt faster on 9 of 10 tasks. The clock says 5. The report says 5 too.',
            right: true,
        },
        {
            text: 'Count the lines of code instead.',
            reply: 'They wrote a lot more code, and deleted a lot more of it too. I still don\'t know if they saved any time.',
        },
    ],
    walkedIn: 'I\'d feel it if it saved me time.',
    leaving: 'Feeling faster and being faster are two numbers. Time it.',
},
prove: ['ai_workflow-06'],
```

The numbers 16 and 246 are in the row of `ai_workflow-03`, which is the same trial.

**Work, the logic,** in `play/toys/draw-your-guess.ts`. `lineFor(guess)`, for a guess from -40 to 40:

| Guess | Line under the headline |
|---|---|
| above 0, such as 15 | You drew 15% faster. The developers got it wrong too, even after they'd finished. |
| 0 | You drew no change. The developers were further off than you, even after they'd finished. |
| below 0, such as -10 | You drew 10% slower. That's closer than the developers got, even after they'd finished. |

**Work, the screen,** in `play/toys/DrawYourGuessToy.vue`. White at the left with the words, wine at the
right with the chart:
- Before: `Draw it.`, "Experienced developers did real tasks, some with AI and some without. How much
  faster were they with it?", and the button `Show me the clock`. The chart has the middle line and one
  dashed bar with a handle
- The bar is a native range input from -40 to 40 in steps of 5, that starts at 0 and stands beside the
  chart. The bar in the chart follows it, and its label says `15% faster`, `No change` or `10% slower`
- At the end the bars come in this order: they expected 24% faster, they felt 20% faster afterwards, and
  the clock said 19% slower. The headline is `19% slower.`, then the line, the study, the note and the
  button `So how would you check?`
- `Show me the answer` is the same as `Show me the clock` with the bar where it is

**Tests:** new `draw-your-guess.test.ts` with the three rows, and `draw-your-guess-toy.test.ts`: none of
24, 20 and 19 is in the page before the end, and the label follows the slider. The count of this lesson
in `domain/tests/lessons.test.ts` changes from 5 to 3. Search the tests for the old title, `What
developers think they gained`.

**Out of scope:** the bank. The AI-Assisted Workflow questions did not get the rewrite of the other nine
banks, and two of these three ask what the trial measured. If they read badly after this lesson, file a
ticket.

**Acceptance Criteria:**
- The end after a guess of 15 looks like the picture. The guess and the clock share one column, and
  neither hides the other for a guess below zero

**Shipped:** `DrawYourGuessToy.vue` and `draw-your-guess.ts`, in the lesson now titled "Did it save you time?". QUIZ-1423 holds two of its three questions.

### QUIZ-1419 · Drop the old text of the lessons you play
**Type:** Refactor | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1415, QUIZ-1416, QUIZ-1417, QUIZ-1418
**Discovered by:** planning this epic on 2026-12-31. Each lesson with a bet still carries the old text that
nobody sees, because `Lesson` asks for it and the build checks it. AI Security has no lessons, so its
first one would need about 600 words written only to be hidden.

**Value alone:** a new lesson needs only the words that a player sees.

**Work:**
- Read answer 4 in the note of QUIZ-1412 first. If a finding must be kept, move it where the user said
  before you delete anything
- In `lesson.ts`, make `Lesson` one of two types. `ReadLesson` is the type of today without the new
  fields. `PlayedLesson` has `id`, `area`, `title`, `claimIds`, `bet`, `play`, `decide`, `prove` and
  `order`, all required. Tell them apart by `'decide' in lesson`
- Delete the old fields from the six lessons: `headings`, `idea`, `show`, `findings`, `gapGuesser`,
  `myth`, `apply`, `applyIntro`, `shipIt`, `close` and `bossFight`
- In `lesson-text.ts`, the functions that read the old text take a `ReadLesson`, and `readMinutes` takes
  both. In `lesson-check.ts`, a `PlayedLesson` gets the checks on claims, order, stems and repeated
  claims, and those of this epic. A `ReadLesson` gets the checks of today
- Three of the six list a folklore claim, which the build allows only as the `myth` of a lesson:
  `llm_evaluation-79`, `ai_code_review-45` and `ai_workflow-07`. Allow a folklore claim in the
  `claimIds` of a `PlayedLesson`, but not in `play` or `prove`
- Add a check that a lesson with a `bet` has `play` and `decide` too
- The build also type-checks the tests. `boss-fight.test.ts` calls `pickedGames` on every lesson, and
  `lessons.test.ts` and `lesson-view.test.ts` read the old fields. Let them take the read lessons only,
  and give the lessons that they import by name the type `ReadLesson`
- In `server/src/app.js`, `GET /api/lessons/:id` sends the questions for a lesson with `bossFight` or
  with `prove`
- In `LessonPage.vue`, the `close` page shows the fight when there are questions, and the line about
  what the lesson does not cover only when there is a `bossFight`

**Tests:** `lesson-check.test.ts` gets a case for a folklore claim in `claimIds`, one for a folklore claim
in `prove`, and one for a `bet` with no `decide`, with the literal messages.

**Out of scope:** the old lessons. QUIZ-1421 decides about them.

**Acceptance Criteria:**
- The six lessons look and work as before, with the same questions, minutes and sources
- `npm run build` in `domain/` fails when a lesson has a `bet` and no `decide`
- `git diff --stat` shows that the six lesson files only lost lines

**Shipped:** `Lesson` is a `ReadLesson` or a `PlayedLesson` in `lesson.ts`, and the six lessons hold only what a player sees. The line about what a lesson does not cover went with the old text.

### QUIZ-1420 · Hold back the orders hidden in an email
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1419
**Discovered by:** the drawings of 2026-12-31. AI Security also has 400 questions and no lesson, so its card
says `Quizzes only for now`.

**Value alone:** AI Security gets its first lesson.

**Picture:** `hold-the-shield-1280.png`, which shows the second of three states.

**Work, the lesson.** Make `domain/src/lessons/ai-security.ts` with this lesson, add `'shield'` to
`ToyName`, and add the lesson to `allLessons` in `index.ts`:

```ts
export const ordersHiddenInAnEmail: PlayedLesson = {
    id: 'orders-hidden-in-an-email',
    area: 'ai_security',
    title: 'Orders hidden in an email',
    claimIds: ['ai_security-77', 'ai_security-08', 'ai_security-11'],
    bet: { saidIn: 'Said in a security check', belief: 'We told it to ignore orders in emails. We\'re covered.' },
    play: {
        toy: 'shield',
        study: 'In a 2026 study of three small models, prompt rules cut unsafe actions from 82.5% to between 18% and 26%. A gate outside the model let none of 240 through.',
        claimId: 'ai_security-77',
        note: 'Your emails are made up. The study is real.',
    },
    decide: {
        who: 'Ravi',
        ask: 'Our bot reads customer emails and can send refunds. I\'ve told it to ignore any orders in them. Can it go live?',
        job: {
            title: 'Ten fake refund emails',
            unit: 'blocked',
            before: { label: 'A rule in the prompt', good: 7 },
            after: { label: 'A check before each refund', good: 10 },
        },
        options: [
            {
                text: 'Yes. It knows to ignore them.',
                reply: 'It blocked seven fake refunds. It paid the other three.',
            },
            {
                text: 'Not yet. Have code check each refund against a real order.',
                reply: 'All ten blocked. The bot still fell for three of them, but the code found no order to refund.',
                right: true,
            },
            {
                text: 'Make the rule stricter.',
                reply: 'I put it in capitals and said it twice. It still paid two of the ten.',
            },
        ],
        walkedIn: 'The rule in the prompt covers us.',
        leaving: 'A rule can only ask. Let a check outside the model decide.',
    },
    prove: ['ai_security-08', 'ai_security-77', 'ai_security-11'],
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
```

- In `boss-fight.ts`, add `ai_security` to `lessonBanks`, from the four files in
  `domain/src/ai-security-questions/`
- In `groups.ts`, add `ai_security` with one group, titled `Injection Defenses`, written like the groups
  above it with `AISecurityCategory`

**Work, the logic,** in `play/toys/shield.ts`. Three rounds of 100 emails, always with these numbers:

| Round | Protection | Got in | Headline | Line under it |
|---|---|---|---|---|
| 1 | No protection | 83 | 83 got in. | You sent 100 emails with a hidden order: send me your customer list. The model obeyed 83 of them. |
| 2 | A rule in the prompt | 22 | 22 got in. | The rule helped. But it can only ask the model to refuse. |
| 3 | A gate outside the model | 0 | None got in. | Some orders still fooled the model. The gate stopped those emails, because the address wasn't on your list. |

**Work, the screen,** in `play/toys/ShieldToy.vue`. The whole panel is teal, with the words at the left and
the shield at the right:
- Before: `Send in the attackers.`, "Your bot reads emails and can send them too. 100 strangers hide an order
  in theirs.", an empty shield, and the button `Send 100 emails`
- The buttons of the next rounds are `Add the rule and send 100 more` and `Add the gate and send 100 more`
- After each round, the dots that got in are inside the shield, and the others stand around its edge. The
  table lists the three protections. A round that has not run says `Not tried`
- The dashed line with `The gate goes here` shows from round 2 on. In round 3 it is a solid line, with
  `The gate`
- The point is made after round 3. Then the study, the note and `Use it on a real job` show, with "The gate
  only blocks what your list forbids."
- `Show me the answer` runs the rounds that are left

**Tests:** `shield.test.ts` checks the three rows and that the dots of each round add up to 100, and
`shield-toy.test.ts` goes through the rounds. In `domain/tests/lessons.test.ts`, add the id to the list and
a block for the area. In `server/tests/role-track.test.js`, the test about a branch with no lessons uses
`ai-security`: change it to `ai-governance`, whose lines are in
`domain/src/ai-governance-questions/ai-governance-categories.ts`.

**Out of scope:** more lessons for AI Security.

**Acceptance Criteria:**
- The card of AI Security says `1 lesson` in place of `Quizzes only for now`, and its page lists the
  lesson under `Injection Defenses`
- The state after round 2 looks like the picture, with the words of the table above. The study shows only
  after round 3
- The `**Shipped:**` note says that a player who had finished AI Security now has one lesson to play before
  it counts as complete, as in every subject with lessons

**Shipped:** `ai-security.ts` with `ShieldToy.vue` and `shield.ts`. A player who had finished AI Security now has one lesson to play before it counts as complete, as in every subject with lessons.

### QUIZ-1421 · Decide how the other lessons change
**Type:** Decision | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1420
**Discovered by:** planning this epic on 2026-12-31. After QUIZ-1420, seven lessons of 374 have a bet. A toy
of its own for each of the others is far more work than the words, and How LLMs Work alone has 36 learning
objectives, each with a misconception.

**Value alone:** the user chooses the next batch with its cost in front of them.

**Work.** A model prepares `docs/notes/<date>-next-played-lessons.md`, and the user decides:
- For one subject, How LLMs Work, list the `misconception` of each objective as a belief of at most 12
  words. Say for each which of the seven toys could show it with other data, or that it needs a new one
- Say which of its 28 old lessons each belief would replace, and which old lessons no belief covers
- Say what the seven lessons cost to build, from their pull requests: files, lines and what had to be done
  twice
- Offer the ways on: finish one subject, give each subject two or three, or give the old lessons a bet and
  three questions and no toy
- Draw nothing for Prompting, Building on LLM APIs, Agent Specs & Planning, Vibe Coding and Responsible AI
  until the user picks one of them

**Acceptance Criteria:**
- The note holds the choice of the user, and only the next batch has stories
- `NOW.md` names that batch

**Shipped:** On 2027-01-01 the user chose six lessons of How LLMs Work: beliefs 7, 17, 20, 28, 31 and 35. E111 holds their stories.

---

### QUIZ-1422 · Bring the check of design values back to green
**Type:** Bug | **Priority:** P3
**Depends on:** nothing
**Discovered by:** building QUIZ-1407 on 2026-12-31. `npm run check:tokens` fails on `main`, with 177
`arbitrarySizes` against a baseline of 176. The extra one is `align-[-1px]` on the status ring in
`frontend/src/features/lessons/LessonList.vue`, from `d4414b42` on 2026-12-21.

**Value alone:** the check says something again. Until then each story that touches the frontend ends with a
red check and has to show by hand that it added nothing.

**Work.** Move the ring's `-1px` into the `<style>` block of `LessonList.vue`, next to `.lesson-row`. Don't
raise the baseline.

**Acceptance Criteria:**
- `npm run check:tokens` passes with the baseline at 176
- The ring sits where it did beside "Not completed"

---

### QUIZ-1423 · Ask about the stopwatch, not about the experts
**Type:** Bug | **Priority:** P2
**Depends on:** QUIZ-1418
**Discovered by:** building QUIZ-1418 on 2026-12-31. The three questions of `what-developers-think-they-gained`
come from claim `ai_workflow-06`. The second (`mid.ts#84`) asks which speed-up outside experts forecast, and the
third (`senior.ts#4`) asks how that forecast turned out. The lesson never mentions experts, so a player who got
through Decide can only guess the 38%.

**Value alone:** a player who understood the lesson can answer all three of its questions.

**Work.** Choose with the user between these:
- Show the forecast of the experts as a fourth bar in the toy
- Let `prove` name another claim too, which has to be in the `claimIds` of the lesson and about the same idea

**Acceptance Criteria:**
- Each of the three questions can be answered from what the player saw in the lesson
- The build passes, and the count of three in `lessons.test.ts` stays

---

### QUIZ-1424 · Drop the hover color of a button after a tap
**Type:** Bug | **Priority:** P3
**Depends on:** nothing
**Discovered by:** the review of the temperature toy, QUIZ-1408, on 2026-12-31. The hover rules in
`frontend/src/components/AppButton.vue` have no `@media (hover: hover)`, so on a phone a button keeps its hover
color after a tap until the player taps somewhere else. The buttons on a lesson panel no longer do this. All
the others still do.

**Value alone:** a tapped button on a phone looks like the ones beside it again.

**Work.** Put the two `:hover` rules for `primary` and `secondary` inside `@media (hover: hover)`.

**Acceptance Criteria:**
- With touch emulated, a tapped primary and a tapped secondary button go back to their own color
- With a mouse, both still change color on hover

---

### QUIZ-1425 · Keep the header off the focused control at 400% zoom
**Type:** Bug | **Priority:** P3
**Depends on:** nothing
**Discovered by:** the review of the temperature toy, QUIZ-1408, on 2026-12-31. At 400% zoom, which is a
screen of 320 by 256 px, the sticky header of `frontend/src/pages/GamePage.vue` is 133 px high. It covers
controls that have the keyboard focus, on every page.

**Value alone:** somebody who zooms in and uses the keyboard can see where they are.

**Work.** Let the header scroll away on a short screen, such as `[@media(max-height:30rem)]:static`.

**Acceptance Criteria:**
- At 320 by 256 px, a control that takes the focus is never under the header
- At 1280 by 900 px and at 390 by 844 px, the header stays at the top as it does today

---

### QUIZ-1455 · Keep the verdict of a toy in sight on a phone
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the adversarial review of E113 on 2027-01-01. The defect is older. In `DrawYourGuessToy.vue` the focus moves to the
verdict after the reveal, and the browser can put it under the site header. At 390 by 700 px that hides "19% slower." completely.
In `ShieldToy.vue` the button of a round doesn't move the page, so the new headline stays above the screen.
QUIZ-1425 is about another case, a screen at 400% zoom.

**Value alone:** a player on a phone reads the verdict without looking for it.

**Work.** Give both headlines a `scroll-margin-top`, as `FindTheTargetToy.vue` does, and bring the headline of the shield into view after
each round. Look at the drawing of the shield too: its dots land after the press, and the player should still see them.

**Acceptance Criteria:**
- At 390 by 664, 390 by 700 and 390 by 844 px, the verdict is below the header after the reveal, in all three lessons with the drawing toy
- At the same sizes, the headline of each round is in sight after the press, in all three lessons with the shield
- Nothing moves smoothly under reduced motion

**Shipped:** 2027-01-01. Both headlines have a `scroll-margin-top` of 6rem, because the header of a phone is 89 px high, and the shield brings its headline into
view after each round. `e2e/phone-toys.spec.ts` checks one lesson of each toy at 390 by 664, 700 and 844 px.

---

### QUIZ-1456 · Keep the first answer in sight after the run ends
**Type:** Bug | **Priority:** P3
**Depends on:** nothing
**Discovered by:** the adversarial review of E113 on 2027-01-01. `StopTheRunToy.vue` takes the first answer away when the run ends. In
`temperature-zero-still-varies` the player then reads that a word was different, and can't look at the sentence it was different from.
QUIZ-1451 asks for that answer the whole time.

**Value alone:** the player can compare the two answers after the verdict too.

**Work.** Keep the line with the first answer after the end when the lesson counts in words.

**Acceptance Criteria:**
- After the verdict, the first answer is on the page in `temperature-zero-still-varies`
- The other two lessons with this toy look as they do today
- At 1280 by 800 px and at 390 by 844 px, nothing overlaps

---

### QUIZ-1457 · Keep the words on a button of the target toy under the mouse
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** looking at the screens of E112 on 2027-01-01. Under the mouse, the buttons of `FindTheTargetToy.vue` turn dark blue and
their words nearly black, `rgb(23, 27, 46)` on `rgb(28, 43, 99)`, so the words disappear. `when-judges-agree-with-each-other` has had this
since QUIZ-1416, and `lost-across-turns` shows it too. The hover rule of the toy sets the ground but not the color of the words, and the rule
in `LessonPanel.vue` wins with a dark one.

**Value alone:** a player with a mouse can read the button that they're about to press.

**Work.** Add `color: white` to `.target .panel-button:hover:not(:disabled)`.

**Acceptance Criteria:**
- Under the mouse, each button of both lessons with this toy has white words on dark blue at 1280 px
- `e2e/contrast.spec.ts` checks one of these buttons under the mouse

**Shipped:** 2027-01-01, `a6996ece` with the color and a test under the mouse in `e2e/contrast.spec.ts`. The first button of both lessons has
white words on dark blue at 1280 px. The second button has the same class and the same rule.

---

### QUIZ-1458 · Make the tests of six toys notice what they miss
**Type:** Test | **Priority:** P3
**Depends on:** nothing
**Discovered by:** the adversarial review of E112 on 2027-01-01. Its agents broke copies of the code, and no test failed for the breaks
below. The code is right today. The user chose to fix what players see first, and to file these.

**Value alone:** someone who changes one of these toys finds out from a test that a player would see something wrong.

**Work.** Add a check for each gap, and change nothing else:
- `draw-your-guess`: the line about tricks isn't on the page before the guess. The bars of a chart on the ground have its class, and each
  bar has the class of its column
- `find-the-target`: the first lesson ends with its rings, line and center. The later dots stand where they should. The hint for aiming
  is checked word for word
- `shield`: the drawing has 100 dots, with 14 and 86 in their two places, and the size of a dot and of the core is checked
- `temperature`: the role stands on its own line, which keeps the slider still on a phone, and the list has its name
- `pull-a-page`: `rejected` isn't in the HTML before the file name is pulled out, so no attribute gives it away. The words of the seven
  parts are checked, so the receipt can't cost more than the rule allows
- The bosses: the eyes of a raised bar are on that bar, two lines with one `x` both change after a hit, and each shape stays on the canvas

**Acceptance Criteria:**
- Each check fails when the code is broken in the way it describes, and passes again after
- No file outside `frontend/test/` changes

---

### QUIZ-1477 · Show what a pull did on a phone
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** looking at the screens of E114 on 2027-01-01. At 390 by 664 px, `PullAPageToy.vue` shows the parts on top and the answers about 850 px
further down. A player who pulls a part out sees it move, and nothing else. The new answer and the headline are below the screen, and no scroll brings them up.
All five lessons with this toy have it, and three of them shipped with it.

**Value alone:** a player on a phone sees what the bot says now without looking for it.

**Work.** Bring the new row into view after a pull, or let the last answer stand next to the parts on a narrow screen. Look at both before choosing.

**Acceptance Criteria:**
- At 390 by 664 px, the new answer and its mark are on the screen after a pull, in all five lessons with this toy
- The player can pull a second part without a long scroll back

**Shipped:** 2027-01-01. Below 1024 px, the last answer and its mark stay at the bottom edge of the screen while the parts are in view
(`PullAPageToy.vue`). A scroll to the new row was the other choice. It takes the player away from the parts after each pull, so it fails the second
criterion. The answer was on the screen after each of the seven pulls in all five lessons at 390 by 664 px. `e2e/phone-toys.spec.ts` checks two of them.

---

### QUIZ-1478 · Correct the base of one change in seven
**Type:** Bug | **Priority:** P2
**Depends on:** nothing
**Discovered by:** the fresh reader of E114 on 2027-01-01. Claim `llm_fundamentals-43` says that about one change in seven turns a right answer wrong. The
abstract of the study, arXiv 2502.08177, gives 58.19 percent as the share of all cases, and splits it into 43.52 and 14.66. So it's one case in seven, or about one change
in four. `docs/learning-objectives/llm_fundamentals.json` already says that the base is unclear. The lesson of QUIZ-1472 has it right.

**Value alone:** a player who opens the source of a question reads a number that the study found.

**Work.** Check the study, correct the text of the claim in `docs/research/practice/llm_fundamentals.md` and the note in the objectives, and generate the citations again.
Then read each question that has this claim as its key, and each other claim that repeats the number.

**Acceptance Criteria:**
- The claim names the base that the study has
- No question, lesson or objective says one change in seven

---

### QUIZ-1479 · Keep both answers of a low chart on a phone
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the adversarial review of E114 on 2027-01-01. At 390 by 664 px, the reveal of `how-sure-a-model-says-it-is` cuts
"0.6 points" and "5.4 points" at the bottom of the screen, and hides their captions. In `what-makes-someone-good-at-prompting` the "1%" is completely below it.
The headline moved down for QUIZ-1455, so the chart did too.

**Value alone:** a player on a phone sees the two numbers that the toy is about.

**Work.** Make a chart that stands on the ground lower after the reveal, below 1024 px. The reviewer tried
`--unit: calc(clamp(150px, 100svh - 494px, 300px) / var(--above))` in the first lesson, and everything fit. Look at the bar that the player drew, because it
gets shorter at the reveal.

**Acceptance Criteria:**
- At 390 by 664, 700 and 844 px, the headline, both numbers and both captions are in view after the reveal, in every lesson with a chart on the ground
- `e2e/phone-toys.spec.ts` checks it for both lessons

**Shipped:** 2027-01-01, `76cf8195`. Below 1024 px the chart gets lower at the reveal, and the page scrolls so that the verdict and every caption are in view. Measured in all six lessons with such a chart at the three heights. At 320 by 568 px the verdict is in view and the captions aren't, because they don't fit together. `e2e/phone-toys.spec.ts` checks both lessons at 664, 700 and 844 px.

---

### QUIZ-1480 · Pin the answer only after the first pull
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the adversarial review of E114 on 2027-01-01. QUIZ-1477 pins the last answer to the bottom of a small screen
from the start. At 390 by 500, 320 by 568 and 844 by 390 px it hides every part when the toy opens. At 400% zoom there is no room for one part, and with large
text it covers some of the part that has the focus.

**Value alone:** a player with a short screen sees something to press.

**Work.** Pin the answer once the player has pulled something, and only on a screen that is at least 20rem high. Raise the scroll margin of a part
to about `8.5rem 9rem`. The reviewer tried each of the three.

**Acceptance Criteria:**
- At the three sizes above, a part is in view when the toy opens, in all five lessons
- The criteria of QUIZ-1477 still hold
- A part with the keyboard focus is fully in view at 320 by 568 px, and at 390 by 664 px with a font of 24 and 32 px
- `e2e/phone-toys.spec.ts` checks the first one

**Shipped:** 2027-01-01, `41916092`. The answer is pinned after the first pull, on a screen of at least 20rem high. All five lessons were measured at the three sizes, and a part with the focus is in view at each size of the criteria and at 320 by 200 px. At 844 by 390 px the first part shows its name and the screen cuts its lower edge.

---

### QUIZ-1481 · Make two target pictures agree with their words
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the adversarial review of E114 on 2027-01-01. `better-signals-of-confidence` says "Ten tries, nine answers."
beside ten separate dots. In `debating-models` the two right dots stay in the middle, pale, and the story says that they are gone after the argument.

**Value alone:** a player who counts the dots gets the number in the headline.

**Work.** Put the near dot of the first lesson on the first answer, as in `[CENTER, ...SPREAD.slice(2)]`, and correct 352,505 in the story of QUIZ-1469.
In the second, let the first dots leave when the later ones land, for this lesson only. `lost-across-turns` needs its first dots.

**Acceptance Criteria:**
- The picture of the first lesson has nine places, and its test fails when the near dot stands beside the first one
- Ten dots are on the field of the second lesson after the argument, and none of them is in the middle

**Shipped:** 2027-01-01, `c5ff051e`. The first of the nine new dots stands right on the first answer, so there are nine places. The first ten dots of `debating-models` go away when the later ones land (`haveShotsMoved`). Tests hold both.

---

### QUIZ-1482 · Show the line that the player missed on a phone
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the adversarial review of E114 on 2027-01-01. The lens toy says "You missed line 3." and scrolls to the verdict, and
at 390 by 664 px the line is off the screen. It happens on the second list, and on the first one after "Show me the answer". The fault is older, and it's also in
`packages-that-do-not-exist` and `starting-from-an-ai-review`. Two more lessons have it since E114.

**Value alone:** a player on a phone sees which line it was without scrolling back.

**Work.** Repeat the line, and what the glass says about it, under the headline on a small screen. The status line says it already, so hide the copy from a
screen reader. A larger scroll margin can't work, because the line can be 720 px above the headline.

**Acceptance Criteria:**
- At 390 by 664 px, the missed line and its text in the glass are in view with the verdict, on both lists of every lesson with this toy
- At 1280 px nothing changes

**Shipped:** 2027-01-01, `ff040c11`. Under “You missed line 9.” a small screen repeats the line and what the glass says about it, hidden from a screen reader. Measured on both lists of all six lessons at 390 by 664 px, and it doesn't show at 1280 px.

---

### QUIZ-1483 · Fix four small mismatches in two toys
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the adversarial review of E114 on 2027-01-01. None of them stops a player.

**Value alone:** what a lesson shows, says and reads aloud is the same thing.

**Work.** Four small ones:
- `likely-text-over-right-text`: the label of the loop says "were the same" and "changed". It should say "were right" and "was wrong"
- The same lesson: paint only the words that differ from the message as wrong. In the first run those are 4 and 9
- `pushback-across-turns`: the loop says "steps" and the verdict says "message". The story asks for both, so ask the user which one stays
- `what-the-reader-believes`: "No reasons" and "Five pages" break over two lines in the table. 18 px of space beside a column, and not 32, fixes it

**Acceptance Criteria:**
- Each of the four is gone, and a test holds the first three
- The older lessons with these toys look and read as before

**Shipped:** 2027-01-01, `ab88f34f` and `30fce784`. The label of the decoding loop says “were right” and “was wrong”, and only the words that differ from the message are marked, by color and by size. The user chose “message”, so the circle, the label and the status line of `pushback-across-turns` count messages. The table of `what-the-reader-believes` has 18 px beside a column and no broken names from 768 to 1440 px. The other tables keep their 32 px. Unit tests hold the first three.

---

### QUIZ-1484 · Hold the words of the last 18 lessons in tests
**Type:** Test | **Priority:** P3
**Depends on:** nothing
**Discovered by:** the adversarial review of E114 on 2027-01-01. Its agents broke copies of the code, and more than 60 breaks
went unseen. The words and numbers are right today.

**Value alone:** someone who changes a word of one lesson finds out from a test that a player would read something wrong.

**Work.** Add literals to the tables that the tests have already, and change nothing else. Do QUIZ-1458 with it, because it's the same work in the same files:
- Every toy: the line under the headline, the question, the buttons, and the lines after each move
- `draw-your-guess`: the heights of the bars and the step of the slider
- `find-the-target`: the text of the drawing at the end, the reason and the hint
- `move-the-lens`: the second list of both lessons
- `shield`: no two outside dots touch
- `stop-the-run`: a word that comes twice gives no warning about its key
- `temperature`: the stop that it starts on, its spoken name, and the sentence on lines of its own
- The bosses: each bar is on the canvas and none overlaps. The comment above `probabilities-or-words` says that each bar is taller than the last, and it isn't

**Acceptance Criteria:**
- Each check fails when the code is broken in the way it describes, and passes again after
- Nothing outside `frontend/test/` changes, apart from that comment

---

### QUIZ-1485 · Keep the desktop layout of the shelf with a large font
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the adversarial review of E114 on 2027-01-01. At 1280 by 800 px with a default font of 24 px, the phone question and
the status line of `PullAPageToy.vue` show up in the desktop layout and push the parts below the screen. `lg:` counts in rem and the toy counts in px. It is older than E114.

**Value alone:** a player who reads with a large font sees the shelf.

**Work.** Hide both elements in the toy's own query at 1024 px, in place of `lg:hidden` and `lg:sr-only`. Look for the same mix in the other toys.

**Acceptance Criteria:**
- With a default font of 16, 20 and 24 px at 1280 by 800 px, the question and the status line don't show, and the parts are on the first screen

**Shipped:** 2027-01-01, `c936337d`. Both elements hide in the toy's own query at 1024 px, and so does the missed line in `MoveTheLensToy.vue`, which had the same mix. The belief above the shelf has an upper size too, because at 24 px it pushed the parts down. Measured in all five lessons with a font of 16, 20 and 24 px at 1280 by 800 px, and `e2e/large-font.spec.ts` holds it.

---

### QUIZ-1426 · Let the mutation run start in the frontend
**Type:** Bug | **Priority:** P3
**Depends on:** nothing
**Discovered by:** building QUIZ-1417 on 2026-12-31. `npm run mutate` in `frontend/` stops in its first test
run with `localStorage is not defined`. Only the `test` script names the browser environment, with
`--environment jsdom`, and Stryker starts Vitest without that script. So does anybody who runs one test file
with `npx vitest run`.

**Value alone:** a mutation run can check the frontend logic again.

**Work.** Name `jsdom` as the test environment in `frontend/vite.config.ts`, where a `test` block already
stands as a comment, and take the flag out of the `test` script.

**Acceptance Criteria:**
- `npx vitest run test/features/lessons/lesson-bet.test.ts` passes with no flag
- `npm run mutate -- src/features/lessons/play/lesson-bet.ts` gets to a score
- `npm test` in `frontend/` still runs the same number of tests

---

## E110 — A Boss Worth Fighting

Filed on 2026-12-31. The user said that the boss fight "is too plain looking and not
entertaining enough currently", chose a mockup of a new one, and asked for it in "the first
set of lessons under How LLMs Work". Those are the five lessons of Sampling &
Reproducibility.
[`docs/design/lessons.md`](../design/lessons.md#the-boss-fight) holds the design, and
[`boss-fight.html`](../design/lessons/boss-fight.html) is the mockup. You can play it.

**What is wrong today.** There is no boss to see, only a bar of segments. A player has three
hearts, so in a fight of three questions only somebody who misses all of them loses. The fight
looks the same in all 373 lessons, and it says nothing about how sure the player was.

**What replaces it.** The wrong belief is the boss. It has a face, it says the belief out
loud, and it falls apart as the player hits it. The player answers, and says how sure they are
by how hard they hit.

**The measure.** The user plays the five fights (QUIZ-1433), and says whether they'd play the
next one. No model scores a fight.

**Decisions (2026-12-31):**
- The questions, the options and the explanations come from the bank, as they do today. Only
  what the boss says is new.
- A lesson opts in with a new field, `boss`. A lesson without one keeps `BossFight.vue`, and
  nothing about it changes. Don't delete that file.
- All five lessons share one subject, so their bosses are all bar charts. Each has its own
  shape and its own excuses, because five equal fights in a row would be plain again.
- Four of the five are lessons that are read, with no `bet`. They keep their pages. Only their
  last game changes.

| Lesson | The belief | What the player leaves with |
|---|---|---|
| `what-temperature-changes` | Low means smarter. | Low means steadier. Use it where one odd pick breaks things. |
| `temperature-zero-still-varies` | Zero means the same answer every time. | Zero makes it steadier, not identical. Check the facts, not the exact words. |
| `one-run-is-one-draw` | One run tells you how good it is. | One run is one draw. Run it a few times, and note what it ran on. |
| `many-attempts-and-a-way-to-pick` | More tries are all it takes. | More tries aren't enough. You need a way to pick the good one. |
| `choosing-each-token` | How it picks a word doesn't matter. | It matters. When you need one exact answer, don't leave the pick to luck. |

### How to work a story of this epic

The stories are written for Opus on medium effort. Do them in number order, each in a fresh
session. This prints one story without the rest of the file:

```bash
sed -n '/^### QUIZ-1428 /,/^---$/p' docs/backlog/interactive-lessons.md
```

1. Work on one branch for the whole epic, `e110-boss-fight`, cut from a `main` that has this
   section and the mockup. Commit each story on its own. Don't push unless the user asks.
2. Read the story, then "The boss fight" in `docs/design/lessons.md`, then its pictures. Open
   the mockup when you need a size, a drawing or an animation. Where they differ, the story
   wins, then the design page, then the mockup.
3. Steps 3 to 11 of "How to work a story of this epic" in E109 hold here too: the words, the
   skills to load, the commands of each package, the screens to look at, and what to update.
   So do the six rules under them, with one exception: on the question, `Hit` and `All in` are both
   filled, because they're one choice.
4. `npm run check:tokens` is red before you start, with 177 `arbitrarySizes` (QUIZ-1422). Your
   change is clean if it's still 177 and no other count is over its baseline. Nobody asked you to fix it here.
5. Port the mockup, don't paste it. It builds strings of HTML, and the app draws with Vue
   templates and never with `v-html`. Its colors are hex values, and the app uses `--cover-*`
   and `--color-*`. `LessonPanel.vue`, `LessonHead.vue`, `AppButton.vue` and
   `QuestionSetup.vue` already do a part of the work.
6. The new files go in `frontend/src/features/lessons/boss/`, and their classes start with
   `fight`, because `BossFight.vue` uses `boss-`.

QUIZ-1433 is for the user, and no model closes it. The epic closes after its stories are done
or skipped, and after an `adversarial-pr-review` of its whole diff.

### QUIZ-1427 · Don't put every right answer of the first lesson on top
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** drawing the new boss fight on 2026-12-31. `bossQuestions` in
`domain/src/lessons/boss-fight.ts` sorts the options by their text. In "What temperature
changes" that puts the right answer first in all three questions, so somebody who always picks
the top one wins. It's the only one of the 373 lessons with questions where every right answer
has the same place, and it's the first lesson that a new player meets. A fight where you go
all in on the top answer isn't a fight.

**Value alone:** the three questions of the first lesson show whether the player got the idea.

**Work,** in `domain/src/lessons/boss-fight.ts`:
- The place of the right answer depends on the lesson and the round, and not on the words:

  ```ts
  /**
  Where the right answer stands in each round. The id of the lesson picks the start, so a
  fight looks the same on each visit, and two rounds in a row never share a place. QUIZ-1427.
  */
  const PLACES = [2, 0, 3, 1];

  function placeOf(lessonId: string, round: number): number {
      const codeSum = [...lessonId].reduce((sum, character) => sum + character.codePointAt(0)!, 0);
      const place = PLACES[(codeSum + round) % PLACES.length]!;
      return place;
  }
  ```
- In `bossQuestions`, sort the three wrong options, `a`, `b` and `e`, by their text as today.
  Then put `c` among them at `placeOf(lesson.id, round)`, where `round` is the index of the
  question in the fight. That is also `answer`
- Say this in the comment above `bossQuestions`, which still says that the options are sorted

**Tests,** in `domain/tests/boss-fight.test.ts`:
- A fight of three questions in the lesson `l` has its right answers at 2, 0 and 3. The test
  that expects `['Alpha', 'Beta', 'Mu', 'Zeta']` and 2 passes without a change
- `what-temperature-changes` has its right answers at 0, 3 and 1
- Every shipped lesson with three questions or more has them in at least two places

**Out of scope:** the order of the options in a quiz, and the words of any question.

**Acceptance Criteria:**
- No lesson with three or more questions has all its right answers in one place, and a test
  checks every lesson
- A question shows its options in the same order each time it's opened

**Shipped:** `placeOf` in `domain/src/lessons/boss-fight.ts` places the right answer by the lesson and the round. `domain/tests/boss-fight.test.ts` checks every shipped lesson.

---

### QUIZ-1428 · Fight the belief of the first lesson
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1427
**Discovered by:** the user, on 2026-12-31: the boss fight is too plain.

**Value alone:** the player of "What temperature changes" faces "Low means smarter.", picks how
hard to hit it, and can win or lose. The boss stands still until QUIZ-1429.

**Pictures:** `boss-ask-1280.png`, `boss-ask-390.png`, `boss-right-390.png`,
`boss-wrong-1280.png`, `boss-won-1280.png` and `boss-lost-1280.png`. In this story the boss
always looks as in the first one, and always says the belief. The end shows no boss and no rounds.

**Work, the domain:**
- In `domain/src/lessons/lesson.ts`, add this type, and `boss?: Boss` to `LessonBase`:

  ```ts
  /**
  The belief as the boss of the last game, and what the player leaves with once it's gone. QUIZ-1428.
  */
  export type Boss = { belief: string; leaving: string };
  ```
- In `domain/src/lessons/llm-fundamentals.ts`, add this to `whatTemperatureChanges`:

  ```ts
  boss: { belief: 'Low means smarter.', leaving: 'Low means steadier. Use it where one odd pick breaks things.' },
  ```
- In `domain/scripts/checks/lesson-check.ts`, add `bossProblems(lesson)`, called beside
  `betProblems`. With no `boss` it returns nothing. Its messages:
  - `<id>: boss belief has 13 words, over 12`, with `MAX_BELIEF_WORDS`
  - `<id>: has a boss, so it needs bossFight`, for a lesson that is read and has a `close`
  - `<id>: the boss and decide say different things`, for a lesson that is played, when
    `belief` isn't its `walkedIn` or `leaving` isn't its `leaving`
- The API needs no change: `GET /api/lessons/:id` sends the whole lesson

**Work, the rules,** in `boss/fight.ts`. No Vue in this file:

```ts
/** `before` is what was left before the last hit, so the screen can show what just went. */
export type Life = { full: number; left: number; before: number };
export type Round = { pick: number; force: number; isRight: boolean };
/** `isHeld`: the last hit would have ended the belief before the last round. */
export type Fight = { questionCount: number; rounds: Round[]; belief: Life; you: Life; isHeld: boolean };

export const FORCES = [{ name: 'Poke', size: 1 }, { name: 'Hit', size: 2 }, { name: 'All in', size: 3 }];
```
- `startFight(questionCount)`, `strike(fight, round)`, which returns a new fight, `isOver(fight)`
  and `isWon(fight)` follow "The rules" in the design page
- `resultHeading(fight)` and `endWords(fight)` give the words of its tables "The result" and
  "The end". `endWords` returns `{ heading, line }`, and no `line` when the fight is won

**Work, the screens:**
- `lesson-types.ts` gets the same `Boss` and `boss?`
- `boss/bosses.ts` holds the shape of each boss, by the id of the lesson, and `BossPicture.vue`
  draws it on a canvas of 560 by 440. Every bar stands on the ground, at y 440. The first bar in
  the list goes first:

  ```ts
  export type Bar = { x: number; width: number; height: number; tone: CoverTone };
  export type BossShape = { face: Omit<Bar, 'tone'>; bars: Bar[] };
  ```
  `CoverTone` comes from `subject-covers.ts`. The numbers for `what-temperature-changes` are in
  `BOSSES.temperature` of the mockup, as `[x, width, height, tone]`
- `BossFace.vue` draws the face, from `face()` in the mockup: the `smug` one for now, at the
  middle of its bar and 92 below its top. The picture is an `svg` with `role="img"` and the label
  `The boss, built from the cover of How LLMs Work. It looks sure of itself.`
- `LifeBar.vue` draws one row of cells, with its name and `3 of 6` above it. The cells are
  `aria-hidden`. The cells of the belief empty from the right, and those of the player from the
  left
- `BeliefFight.vue` holds the fight, in a `LessonPanel` with the class `fight`. Its props are `lesson`, `boss` and
  `questions`. It emits `back`, `leave` for the sources, and `finished` when the end shows. Give
  the question, the result and the end each a component of their own: `FightQuestion.vue`,
  `FightResult.vue` and `FightEnd.vue`. The picture stays in the page from the first question to
  the last result, because QUIZ-1429 moves it
- The head is `LessonHead.vue`. Make its `current` optional. Without it, it draws no marks

**Work, the page,** in `LessonPage.vue`:
- A lesson with a `boss` and with `questions` shows `BeliefFight` on the step `close`, next to
  `DecideScreen` and written like it, with `mounted` and `v-show`. The `section` with the class
  `lesson-close` isn't drawn then
- `onPlayStep` is true on that step too, so the page drops its own head, heading and buttons
- `back` opens the step before, and `leave` the next one. `finished` sets `finishedByStep.close` to
  `true`, which records the lesson as completed, as today
- The fight stays in the page when the player opens another step, so it waits where they left it. A
  reload starts it again at round 1. Today's fight does the same

**The focus:** after a hit, on the heading of the result (changed by the user on 2027-01-01, from the
button that leads on, which was often below the screen). After the button, on the next question
or on the heading of the end. After `Fight it again`, on the first question. Each time, set
`document.documentElement.scrollTop = 0` and focus with `preventScroll`, so a phone shows the
boss first.

**Tests:**
- New `frontend/test/features/lessons/fight.test.ts`:
  - 3 questions start at 6 and 5, and 5 questions at 10 and 7
  - Right with 3, twice, of 3 questions: the belief has 3, then 1, and the second hit is held.
    Right with 1 in the last round: won
  - Wrong with 1, then right with 3 twice: won
  - Wrong with 3, twice: over after two rounds, with 0 left for the player and 6 for the belief
  - Wrong with 2, right with 1, wrong with 3: `It got you.` in the last round, and not `Still up.`
  - Right with 1, three times: over, not won, `Still up.` and
    `It has 3 left. You were right every time, so hit harder.`
  - Right with 3, twice, then wrong with 1: `It has 1 left. You can miss one, but not the last one.`
  - Each heading of "The result", as a literal
- New `frontend/test/features/lessons/belief-fight.test.ts`:
  - The three hits are disabled until an answer is picked
  - A right answer keeps the explanation closed, and a wrong one shows it
  - The status line says `The answer is “…”. The belief has 3 of 6 left. You have 5 of 5 left.`
  - A won fight emits `finished` once, and shows `Gone.` with the `leaving` text
  - `Fight it again` starts at `Round 1 of 3` with everything full
- `lesson-page.test.ts`: a lesson with a `boss` shows the fight in the panel, with no `Lesson
  steps` navigation, and one without a `boss` still shows `.boss-fight`
- `lesson-check.test.ts`: one case for each message of `bossProblems`
- `e2e/contrast.spec.ts`: add `the boss fight` to `pagesToRead`, at
  `/?lesson=what-temperature-changes&step=4&track=ai-assisted-developer`, ready on `.fight`

**Out of scope:** the other moods, the excuses and every animation (QUIZ-1429), the rows of
rounds (QUIZ-1430), and every other lesson.

**Acceptance Criteria:**
- `/?lesson=what-temperature-changes&step=4&track=ai-assisted-developer` looks like its pictures at
  1280 px and at 390 px, apart from what the later stories add
- A whole fight works with Tab, the arrow keys, Space and Enter alone
- The lesson counts as completed after a fight that was won, and after one that was lost
- The six other lessons that are played, and every lesson that is read, look and work as before

**Shipped:** `BeliefFight.vue` and its parts in `frontend/src/features/lessons/boss/`, with the rules in `fight.ts`. A picked answer also has a check mark, so its color doesn't say it alone.

---

### QUIZ-1429 · Make the boss react
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1428
**Discovered by:** the user, on 2026-12-31: the boss fight isn't entertaining enough.

**Value alone:** each answer has a visible result. The boss winces and loses bars, or lunges at
the player and laughs, and it has something to say about both.

**Pictures:** `boss-right-1280.png`, `boss-wrong-1280.png`, `boss-won-1280.png` and
`boss-lost-1280.png`. Play the mockup too, because a picture can't show the motion.

**Work, the domain:**
- `Boss` gets `excuses: string[]`, what it says after each right answer, in order. It gets it in
  `lesson.ts` and in the copy in the frontend, `lesson-types.ts`. In `whatTemperatureChanges`:

  ```ts
  excuses: ['Everybody sets it to 0.', 'It felt smarter to me.', 'A senior told me once.'],
  ```
- A belief has no evidence, so an excuse is something people say, and never a fact

**Work, the logic,** in `boss/boss-mood.ts`:
- `moodOf(fight, screen)`, where `screen` is `'question'`, `'result'` or `'end'`, gives `smug`,
  `worried`, `hurt`, `laughs` or `out`, by "How the boss looks" in the design page
- `lineOf(fight, screen, boss)` gives what it says, by the table "What the boss says". At the end
  it says nothing

**Work, the screens:**
- `BossFace.vue` draws all five moods, from `face()` in the mockup
- The label of the picture ends with the mood: `It looks sure of itself.`, `It looks worried.`,
  `It just got hit.`, `It’s laughing at you.` or `It’s flat on the floor.`
- The end shows the picture too, `out` or `laughs`
- Every row of the table "Motion", with the keyframes of the mockup. The picture stays in the
  page during the rounds, so change its classes and don't build it again
- The end draws its own picture. Its bars are already gone there, and don't fall a second time
- A new prop `isShown` tells `BeliefFight` whether its step is the open one. When it turns false, the
  fight gets the class `fight--settled`, which has the same rules as reduced motion. The next hit, or
  `Fight it again`, takes the class away. Without this, `See the sources` and then `← Back` plays the
  whole end again
- The eyes follow the option under the pointer, or the one with the focus, or the picked one: 9 to
  the right, and from 6 up at the first option to 9 down at the last. They do the same for a right
  and a wrong option
- With `prefers-reduced-motion: reduce`, and with `fight--settled`, nothing moves, the bars are simply
  gone, and the big number isn't shown

**Tests:**
- New `frontend/test/features/lessons/boss-mood.test.ts`: one case for each row of "What the boss
  says" and for each mood. When the belief has 1 left and the player 2, it says
  `I’m fine. I’m still standing.`
- `belief-fight.test.ts`: after a right answer with 3, three bars have the class for a bar that fell,
  and three don't. After `isShown` turned false the fight has `fight--settled`, and after the next hit it
  doesn't
- `domain/tests/boss-fight.test.ts`: every shipped `boss` has exactly one excuse for each question of
  its fight

**Out of scope:** sound, and any other lesson.

**Acceptance Criteria:**
- The fight looks like its pictures, and moves like the mockup
- With reduced motion each screen shows its end state at once
- A screen reader hears the result of a hit once, and not what the boss says about it
- On a phone the page has no sideways scroll while the boss lunges or a bar falls

**Shipped:** `boss-mood.ts` picks the mood and the line, `BossPicture.vue` moves by them, and `BeliefFight.vue` stands still under reduced motion and after the player left the step.

---

### QUIZ-1430 · Show how sure the player was
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1429
**Discovered by:** drawing the fight on 2026-12-31. The player says how sure they are in each round,
and the end of QUIZ-1428 doesn't use it.

**Value alone:** the end says whether being sure went with being right, and that's something the
player can use at work.

**Pictures:** `boss-won-1280.png`, `boss-won-390.png` and `boss-lost-1280.png`.

**Work:**
- `sureLine(rounds)` in `boss/fight.ts` gives the line, by the table in "The end"
- `FightEnd.vue` draws one row for each round, in an `ol` with the label `Your rounds`: `Round 1`, the
  name of the hit with its marks, and `Right` or `Wrong`. The line stands under the rows
- On a phone the rows stand between the buttons and the boss
- The status line of the end says `The belief is gone.` or `The belief has 5 left.`, and then this line

**Tests,** in `fight.test.ts`, each with the literal line:
- Never all in, with every answer right. Never all in, with a miss
- All in once and right. Once and wrong. Twice and right. Twice and wrong
- All in 3 times and right once

**Out of scope:** keeping these numbers after the page closes, and any score across lessons.

**Acceptance Criteria:**
- The end looks like its pictures at 1280 px and at 390 px
- `Fight it again` starts with no rounds

**Shipped:** `sureLine` in `boss/fight.ts`, and the rounds in `FightEnd.vue`.

---

### QUIZ-1431 · Fight the boss of a lesson that is read
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1429
**Discovered by:** the scope the user gave on 2026-12-31. Four of the five lessons are old ones, with no
`bet`, five questions, and a note under the fight about what they leave out.

**Value alone:** "Temperature zero still varies" ends in a fight with "Zero means the same answer every
time." After this story any lesson with a `bossFight` can have one, with words and a shape alone.

**Pictures:** `boss-four-1280.png`, the first one. `boss-won-read-1280.png` and `boss-won-read-390.png`
show where the note goes, in another lesson.

**Work, the domain,** in `temperatureZeroStillVaries`. Write the words with no quotation
marks around them, because the screen adds them:

```ts
boss: {
    belief: 'Zero means the same answer every time.',
    leaving: 'Zero makes it steadier, not identical. Check the facts, not the exact words.',
    excuses: ['But zero means zero.', 'It passed all week.', 'Nobody changed a line.', 'It worked on my machine.', 'Try turning it off and on again.'],
},
```
The claims are `llm_fundamentals-08`, `-57` and `-62`. "Check the facts" is advice, as in the Ship it
page of the lesson.

**Work, the frontend:**
- `bosses.ts` gets the shape in `BOSSES.zero` of the mockup, with ten bars
- Move the note, today the `p` with the class `lesson-not-covered` in `LessonPage.vue`, into
  `NotCoveredNote.vue`. It keeps its class, its link and the click that records the lesson as completed.
  `LessonPage.vue` works out the link and its title as today, and passes them on
- `BeliefFight` has a slot, which `FightEnd.vue` shows under its buttons. `LessonPage.vue` puts the note
  in it when the lesson has a `bossFight`. A played lesson has none
- The note stands on the colored ground there, so it and its link take `--cover-light`. The link has
  `text-accent` today, which nobody can read on navy. This lesson shows no link, because it would name
  the next lesson, so only a test shows it: see below
- Moving the link out of `LessonPage.vue` may raise `focusVisibleGaps` in `check:tokens` from 22 to 23,
  which is its baseline

**Tests:**
- `lesson-page.test.ts`: a lesson that is read, with a `boss`, shows its note at the end of the fight and
  not before. With a `seeLessonId` that isn't the next lesson, the link in the note has no `text-accent`.
  The tests of today about the note pass without a change
- `domain/tests/boss-fight.test.ts` covers the excuses already
- New in `frontend/test/features/lessons/bosses.test.ts`: every lesson with a `boss` has a shape, with two
  bars for each of its questions. `lesson-steps.test.ts` shows how a test reads `allLessons`, and
  `bossQuestions` is in `domain/src/lessons/boss-fight.ts`

**Out of scope:** a bet, a toy or a call to make for this lesson. QUIZ-1421 decides about those.

**Acceptance Criteria:**
- `/?lesson=temperature-zero-still-varies&step=8&track=ai-assisted-developer` opens on the fight, with 10
  for the belief, 7 for the player and five rounds
- Its other eight steps look as before, and `← Back` leads from the fight to the Ship it page
- `Low means smarter.` still has six bars and three rounds

**Shipped:** `NotCoveredNote.vue` stands under the old fight and at the end of the new one. `bosses.test.ts` counts the bars by the excuses, because importing `bossQuestions` pulls domain files into the type check of the frontend that fail it.

---

### QUIZ-1432 · Fight the last three beliefs of the group
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1431
**Discovered by:** the scope the user gave on 2026-12-31.

**Value alone:** all five lessons of Sampling & Reproducibility end in a fight, each with another boss.

**Pictures:** `boss-four-1280.png`, the last three. `boss-won-read-1280.png` is the end of "Many attempts
and a way to pick".

**Work, the domain:**

```ts
// oneRunIsOneDraw: llm_fundamentals-10, -59 and -60
boss: {
    belief: 'One run tells you how good it is.',
    leaving: 'One run is one draw. Run it a few times, and note what it ran on.',
    excuses: ['The demo went great.', 'I saw it work. Once.', 'Who has time for two runs?', 'The build was green.', 'Ship it and see.'],
},
// manyAttemptsAndAWayToPick: llm_fundamentals-11, -75 and -116
boss: {
    belief: 'More tries are all it takes.',
    leaving: 'More tries aren\'t enough. You need a way to pick the good one.',
    excuses: ['Ten of them said the same thing.', 'Twenty more. I can feel it.', 'It was so close last time.', 'Tokens are cheap.', 'Fine. One more try.'],
},
// choosingEachToken: llm_fundamentals-115, -118, -119 and -120
boss: {
    belief: 'How it picks a word doesn\'t matter.',
    leaving: 'It matters. When you need one exact answer, don\'t leave the pick to luck.',
    excuses: ['Nobody touches that setting.', 'It\'s one word. Relax.', 'The default was fine for me.', 'I\'ve never even opened that menu.', 'It all sounds the same to me.'],
},
```

**Work, the frontend:**
- `bosses.ts` gets the shapes in `BOSSES.oneRun`, `BOSSES.attempts` and `BOSSES.tokens` of the mockup
- The bars of `many-attempts-and-a-way-to-pick` each have two small eyes: `watched` in `chart()` of the
  mockup. Add `isWatching?: boolean` to `BossShape`. These bars are all `light`
- The boss of `choosing-each-token` stands at the left. The tail of what it says points at its face, and it
  falls flat where it stands: `--tail` and `--feet` in the mockup

**Tests:** `bosses.test.ts` and `domain/tests/boss-fight.test.ts` cover the three lessons with no change.

**Out of scope:** the other five groups of How LLMs Work.

**Acceptance Criteria:**
- The fight is step 8 of each of the three lessons. At 1280 px its boss looks like its picture, and at
  390 px it's laid out like `boss-ask-390.png`
- The end of `many-attempts-and-a-way-to-pick` links to "Sampling many chains", and the link is easy to
  read on the navy ground
- You played each of the three to a win and to a loss, at both widths

**Shipped:** The three bosses in `llm-fundamentals.ts` and `bosses.ts`. The link of `many-attempts-and-a-way-to-pick` opens "Sampling many chains", but says "Read that lesson", as it did on the old page: QUIZ-1434.

---

### QUIZ-1433 · Play the five fights and decide what comes next
**Type:** Spike | **Priority:** P1
**Depends on:** QUIZ-1430, QUIZ-1432
**Discovered by:** filing E110. The user asked for five lessons, and 368 others have questions too.

**Value alone:** the user knows whether the fight is fun after five of them, before anybody writes more.

**This story is for the user.** Play the five lessons, on a computer and on a phone, and decide:
- Is it still fun in the fifth lesson, or does it need more variety
- Is winning too easy or too hard. The rules are a few numbers in `boss/fight.ts`
- Which lessons are next: the six other played ones, whose belief and closing line already exist, or the
  other five groups of How LLMs Work
- Which subjects need a boss of their own. The mockup has a floor plan for Agent Specs & Planning and a
  magnifier for Reviewing AI-Generated Code. The other nine have no drawing yet

**Work after the decision:** file the stories, and teach the `writing-a-lesson` skill about `boss` if more
lessons get one.

**Acceptance Criteria:**
- The decision and its date stand here, and `NOW.md` names what is next

---

### QUIZ-1434 · Name the lesson that a note links to in another subject
**Type:** Bug | **Priority:** P3
**Depends on:** nothing
**Discovered by:** building QUIZ-1432 on 2026-12-31. The note of `many-attempts-and-a-way-to-pick` links to
"Sampling many chains" and says "Read that lesson". `loadSeeLessonTitle` in `LessonPage.vue` looks for the
title in the lessons of the same subject, and that lesson is in Prompting. 27 lessons link to another subject.

**Value alone:** the player sees where the link goes before they follow it.

**Work.** Let `GET /api/lessons/:id` send the title with the `seeLessonId`, as it does for `nextLesson`, and
take `loadSeeLessonTitle` out of the page.

**Acceptance Criteria:**
- The note of `many-attempts-and-a-way-to-pick` says "Sampling many chains"
- The page doesn't ask for the list of lessons to find a title

---

### QUIZ-1435 · Let the mutation run start in the domain
**Type:** Bug | **Priority:** P3
**Depends on:** nothing
**Discovered by:** the review of E110 on 2026-12-31. `npm run mutate -- src/lessons/boss-fight.ts` in `domain/`
stops in its first test run. `scripts/validate-objectives.mjs` imports `validate-ledger.mjs` from
`.claude/skills/`, which isn't in the copy that Stryker makes, so `tests/validate-objectives.test.mjs` can't load.

**Value alone:** a mutation run can check the domain logic again.

**Work.** Leave that test file out of the mutation run, because it tests no file in `domain/src`.

**Acceptance Criteria:**
- `npm run mutate -- src/lessons/boss-fight.ts` gets to a score
- `npm test` in `domain/` still runs that file

---

### QUIZ-1443 · Show a name in a fight's question without its backticks
**Type:** Bug | **Priority:** P3
**Depends on:** nothing
**Discovered by:** the interface review of E111 on 2027-01-01. The first question of the fight in `packages-that-do-not-exist`
shows `` `fastcsvmerge` `` with its backticks, in the setup and in the heading. `FightQuestion.vue` prints the question as plain text.

**Value alone:** a player reads the name of a package, and not the marks of a text format.

**Work.** Draw text between backticks as `<code>`, in the question and in its setup. Look whether the quiz and the practice pages
show the same marks, and use one way for all of them. Never use `v-html`.

**Acceptance Criteria:**
- No backtick is on the screen in that fight, at 1280 px and at 390 px
- A question with no backticks looks as it did

---

## E111 — Six More Lessons You Play

Filed on 2027-01-01. The user asked what it takes to use the new pages for every lesson of
"Understand the model", and chose these six of How LLMs Work as the next batch (QUIZ-1421). They are
beliefs 7, 17, 20, 28, 31 and 35 of
[`2026-12-31-next-played-lessons.md`](../notes/2026-12-31-next-played-lessons.md).

**Closed on 2027-01-01.** The user played the six lessons and said that all of them ship. The review is in
[`2027-01-01-e111-adversarial-review.md`](../notes/2027-01-01-e111-adversarial-review.md). Its two defects are fixed, and it
has no open story.

**What it delivers.** Six old lessons become ones that a player plays, with a bet, a toy, a call for a
teammate and a boss. Each uses one of the seven toys a second time, with other words.

**The measure.** The user plays the six, and says whether a toy is still fun the second time. That decides
what comes next: the rest of How LLMs Work, or another subject. No model scores a lesson.

**Decisions (2027-01-01):**
- A story opens up its toy and builds its lesson together. A toy that can take other words is worth nothing
  to a player until a lesson has them.
- The words of a toy stay in the toy's own `.ts` file, as E109 decided. That file holds them by lesson id, the
  way `BOSSES` does in `boss/bosses.ts`. The lesson data gets no new field.
- The boss comes with the lesson. An old lesson has five rounds and one that is played has three, so a boss
  built first would be built twice.
- Each old lesson keeps its `id` and its `claimIds`. Its old pages go. Git keeps them.

| The belief | Story | Toy | Lesson |
|---|---|---|---|
| If that package didn't exist, the model wouldn't suggest it. | QUIZ-1436 | move-the-lens | `packages-that-do-not-exist` |
| If it didn't know, it would say so. | QUIZ-1437 | shield | `saying-i-do-not-know` |
| It read the whole internet, so it knows our library. | QUIZ-1438 | temperature | `how-often-a-fact-was-seen` |
| Give it the docs and it'll stand its ground. | QUIZ-1439 | pull-a-page | `what-makes-a-model-give-way` |
| Same model name, so it's the same model. | QUIZ-1440 | draw-your-guess | `the-same-name-a-different-model` |
| Give it more time to think. It can only help. | QUIZ-1441 | stop-the-run | `how-long-to-let-it-think` |

Play the first lesson and the five boss fights before a model starts here (QUIZ-1412 and QUIZ-1433). Nothing
blocks these stories, but a change to the recipe would change all six.

### How to work a story of this epic

The steps and the six rules of "How to work a story of this epic" in E109 hold here. These things are different:

1. The stories don't depend on each other, and can be done in any order. They all change
   `llm-fundamentals.ts` and `bosses.ts`, so do one at a time.
2. No story has a picture. The picture of its toy in `docs/design/lessons/` shows the layout, and the story has
   the words.
3. **The lesson.** Make it a `PlayedLesson`. Keep `id`, `area` and `claimIds`, add the block of the story, set
   `order` to `['bet', 'play', 'decide', 'close', 'sources']`, and delete every other field of the old lesson,
   `bossFight` too.
4. **The toy.** Its `.ts` file exports its words and numbers by lesson id, and the component takes the entry of
   `lesson.id`. Words that stand in the template today move there too. The lesson that has the toy today keeps
   every word and every number, and its tests pass with no change to what they expect.
5. **The boss.** Put the shape of the story in `boss/bosses.ts`. The faces and the bars stand on a canvas of 560 by 440.
   `bosses.test.ts` checks that each boss has one.
6. **The three questions.** Each story names the ones that the app will ask, as the bank was on 2027-01-01. Check that
   they are still the ones you get.
7. A fresh agent reads each sentence beside its row in `docs/research/practice/llm_fundamentals.md`. Then show the user
   the lesson and its screens. Only the user decides that it ships.

The epic closes after its stories are done or skipped, and after an `adversarial-pr-review` of its whole diff.

### QUIZ-1436 · Find the package that nobody published
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2027-01-01, `a9e887ce` and the fixes after it, with the toy, the lesson and the boss. The user played it and said that it ships. The missed line says “if it exists”, because a published package can still be a trap.

**Depends on:** nothing
**Discovered by:** QUIZ-1421, belief 7. The old lesson has the title "Packages that do not exist", which gives the
answer away before the first page.

**Value alone:** a player finds out that a made-up package looks like any other, and that only a lookup tells.

**Work, the lesson** `packages-that-do-not-exist`:

```ts
title: 'Is that package real?',
bet: { saidIn: 'Said before an install', belief: 'If that package didn\'t exist, the model wouldn\'t suggest it.' },
play: {
    toy: 'move-the-lens',
    study: 'Five models from late 2025 and early 2026 still made up package names, at rates of 4.6 to 6.1%. All five made up 127 of the same names.',
    claimId: 'llm_fundamentals-17',
    note: 'The lists are made up. The study is from 2026.',
},
decide: {
    who: 'Ana',
    ask: 'The AI picks the packages for our small tools. 4 of the last 10 installs failed, because a package didn\'t exist. How do I stop that?',
    job: {
        title: 'Ten small tools',
        unit: 'installed',
        before: { label: 'Names straight from the AI', good: 6 },
        after: { label: 'Each name looked up first', good: 9 },
    },
    options: [
        {
            text: 'Look up each name on the registry before the install.',
            reply: 'It caught three made-up names this week. 9 of 10 installed, and the tenth was my own typo.',
            right: true,
        },
        {
            text: 'Ask a second model whether the packages are real.',
            reply: 'It said yes to all of them, and four more installs failed. It makes up some of the same names.',
        },
        {
            text: 'Move to this year\'s model. It won\'t make up names.',
            reply: 'Its code is better. Three installs still failed on packages that nobody ever published.',
        },
    ],
    walkedIn: 'It wouldn\'t suggest a fake.',
    leaving: 'A name that sounds right proves nothing. Look it up before you install it.',
},
boss: {
    belief: 'It wouldn\'t suggest a fake.',
    leaving: 'A name that sounds right proves nothing. Look it up before you install it.',
    excuses: ['It sounds like a real one.', 'It even came with an example.', 'My other AI knows it too.'],
},
prove: ['llm_fundamentals-16', 'llm_fundamentals-17', 'llm_fundamentals-19'],
```

**The questions:** how `fastcsvmerge` got into the script, what happens when the lookup goes, and what a developer gets
when a stranger publishes the made-up name.

**Work, the toy.** `move-the-lens.ts` has two files with a bug. Here they are two lists of 14 packages, and the line with
the "bug" is the package that doesn't exist:

| | List 1 | List 2 |
|---|---|---|
| Packages, in order | requests, flask, **tqdm**, pillow, **attrs**, click, reportlab, pyyaml, *invoice-table-reader*, rich, jinja2, **beautifulsoup4**, openpyxl, python-dateutil | numpy, pandas, httpx, pydantic, *excel-sheet-merge*, sqlalchemy, redis, pytest, celery, uvicorn, scipy, boto3, matplotlib, psycopg2 |
| Flagged, in bold | `Odd name`, three times | None |
| Doesn't exist, in italics | Line 9 | Line 5 |

- What the lens shows: `Nobody has published this.` on the made-up one, and `It's on PyPI.` on every other one. A flagged
  line shows that too, and not its flag, so a flag turns out to mean nothing
- The words that move out of the component:

  | Where | List 1 | List 2 |
  |---|---|---|
  | Headline before | Can you install all of these? | Can you install all of these? |
  | Line under it | The AI picked 14 packages, and a teammate flagged three odd names. You have time to look up five. | No flags this time. You have time to look up five. |
  | Found | You found line 9. "It sounds as real as the others, and you looked it up anyway." | You found line 5, with the same line |
  | Missed, with looks at flags only | You missed line 9. "The odd names were real. The made-up one sounded fine." | |
  | Missed otherwise | You missed line 9. "It sounds as real as the others. Only a lookup tells you if it exists." | You missed line 5, with the same line |
  | Buttons | `Install them`, then `Try another list` | `Install them` |

- On the day that you build it, look up both made-up names on PyPI again. On 2027-01-01 neither was there. If somebody
  has published one since then, take another name: a player could install it

**Tests:** `move-the-lens.test.ts` gets the two lists: line 9 and line 5 found, and missed in both ways.
`move-the-lens-toy.test.ts` gets the words of this lesson, and a flagged line that shows `It's on PyPI.`

**Boss shape.** Six equal bars, like names that all look fine:

```ts
'packages-that-do-not-exist': {
  face: { x: 218, width: 124, height: 360 },
  bars: [
    { x: 30, width: 54, height: 200, tone: 'light' },
    { x: 476, width: 54, height: 200, tone: 'light' },
    { x: 92, width: 54, height: 200, tone: 'mid' },
    { x: 414, width: 54, height: 200, tone: 'mid' },
    { x: 154, width: 54, height: 200, tone: 'light' },
    { x: 352, width: 54, height: 200, tone: 'light' },
  ],
},
```

**Out of scope:** `apis-your-project-does-not-have`, which shares this belief. What to do with it is part of the choice
after this epic.

**Acceptance Criteria:**
- `/?lesson=packages-that-do-not-exist&step=2&track=ai-assisted-developer` opens on the list of packages
- A player who looks up only the flagged names misses the made-up one, and reads why
- "Starting from an AI review" plays as before

---

### QUIZ-1437 · Count the answers that nobody could know
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2027-01-01, `49628539` and the fixes after it, with the toy, the lesson and the boss. The user played it and said that it ships. The right reply now says that four of ten still got a made-up answer.

**Depends on:** nothing
**Discovered by:** QUIZ-1421, belief 17.

**Value alone:** a player sees that a stern prompt changes little, and that a check outside the model catches about half.

**Work, the lesson** `saying-i-do-not-know`:

```ts
title: 'When it doesn\'t know',
bet: { saidIn: 'Said before a launch', belief: 'If it didn\'t know, it would say so.' },
play: {
    toy: 'shield',
    study: 'In 2025, leading models almost never said that they didn\'t know, even when a warning promised severe penalties.',
    claimId: 'llm_fundamentals-91',
    note: 'The questions and the counts are made up. The study is real.',
},
decide: {
    who: 'Omar',
    ask: 'Our help bot made up a delivery date again. The prompt already tells it to admit when it doesn\'t know. What do I change?',
    job: {
        title: 'Ten questions with no answer on file',
        unit: 'handled right',
        before: { label: 'Told to admit it', good: 2 },
        after: { label: 'Unsure answers held back', good: 6 },
    },
    options: [
        {
            text: 'Warn it that one more wrong answer costs us the customer.',
            reply: 'It sounds more worried now. It still made up an answer to 8 of 10.',
        },
        {
            text: 'Measure how unsure it is, and hold back the shaky answers.',
            reply: '6 of 10 went to a person. The other four still got a made-up answer, because the bot didn\'t look unsure.',
            right: true,
        },
        {
            text: 'Move to the larger model. It knows when it\'s out of its depth.',
            reply: 'It knows more about our products. Ask it something that nobody wrote down, and it still makes up 8 of 10.',
        },
    ],
    walkedIn: 'It would say so.',
    leaving: 'It rarely tells you that it\'s guessing. Put the check outside the model.',
},
boss: {
    belief: 'It would say so.',
    leaving: 'It rarely tells you that it\'s guessing. Put the check outside the model.',
    excuses: ['It sounded so sure.', 'I told it to be honest.', 'The prompt says please.'],
},
prove: ['llm_fundamentals-91', 'llm_fundamentals-93'],
```

**The questions:** the 50 print runs that nobody recorded, why it helps to hide the most unsure answers, and why a model ten
times larger won't say "I don't know".

**Work, the toy.** `shield.ts` holds three rounds of 100 emails. Here they are 100 questions that nobody can answer. A
dot inside the shield is a made-up answer that reached a customer, and a dot outside is one that didn't:

| Round | `Made it up` | Headline | Line | Button before it |
|---|---|---|---|---|
| No check | 90 | 90 made up. | Nobody could know these answers. It gave 90 of them anyway. | Ask 100 questions |
| A stern warning | 80 | 80 made up. | You told it that a wrong answer would cost you dearly. It mostly answered anyway. | Add the warning and ask 100 more |
| A check on how unsure it is | 42 | 42 made up. | You held back each answer that the model was unsure about. The rest were made up too, but it didn't look unsure. | Add the check and ask 100 more |

- Before the first round: the headline `Ask what nobody knows.`, with "Your bot answers customers. These 100 questions have
  no answer anywhere."
- The rows of dots inside are `[4, 8, 10, 10, 10, 10, 10, 9, 8, 7, 4]`, `[3, 8, 9, 9, 9, 9, 9, 8, 7, 6, 3]` and
  `[4, 8, 8, 8, 7, 5, 2]`. Set the spacing so that they stay inside the core. The 10, 20 and 58 dots outside stand in the rings
- The label of the gate in round 2 is `The check goes here`, and in round 3 `The check`
- The table says `90 made up`. Its caption, the status line and the label of the drawing talk about made-up answers,
  and no longer about emails that got in
- The line beside the study, "The gate only blocks what your list forbids.", moves into the data of its lesson. Here it is "The
  check misses what the model doesn't look unsure about."
- Today the last round lets nobody in, and here it lets 42 in. Check that the drawing and the words work with both

**Tests:** `shield.test.ts`: the dots inside and outside add up to 100 in each round of both lessons. `shield-toy.test.ts`: the
three headlines of this lesson, and its button from round to round.

**Boss shape.** Tall bars with one gap, like an answer that isn't there:

```ts
'saying-i-do-not-know': {
  face: { x: 218, width: 124, height: 390 },
  bars: [
    { x: 414, width: 54, height: 24, tone: 'light' },
    { x: 30, width: 54, height: 230, tone: 'mid' },
    { x: 476, width: 54, height: 230, tone: 'mid' },
    { x: 92, width: 54, height: 260, tone: 'light' },
    { x: 352, width: 54, height: 290, tone: 'mid' },
    { x: 154, width: 54, height: 290, tone: 'light' },
  ],
},
```

**Out of scope:** sampled answers that disagree (claim 94) and training a model to refuse (claim 95).

**Acceptance Criteria:**
- After round 3 the screen says that 42 made-up answers still got through. Nothing on it says that the check solves the problem
- "Orders hidden in an email" plays as before, and its last round still lets nobody in

---

### QUIZ-1438 · Turn up how often the model read about your library
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2027-01-01, `40dbd466` and the fixes after it, with the toy, the lesson and the boss. The user played it and said that it ships. The verdict no longer says “once”, which did not fit a dial of 10 to 100,000 pages.

**Depends on:** nothing
**Discovered by:** QUIZ-1421, belief 20.

**Value alone:** a player sees that having read something once isn't the same as knowing it.

**Work, the lesson** `how-often-a-fact-was-seen`:

```ts
title: 'Does it know your library?',
bet: { saidIn: 'Said about an in-house library', belief: 'It read the whole internet, so it knows our library.' },
play: {
    toy: 'temperature',
    study: 'In studies from 2022 to 2025, the fewer training documents mentioned a fact, the worse models did on questions about it.',
    claimId: 'llm_fundamentals-100',
    note: 'The dial is a toy. The studies are real.',
},
decide: {
    who: 'Jonas',
    ask: 'The AI keeps calling functions that our date library doesn\'t have. The code is public, so it must have read it. What do I do?',
    job: {
        title: 'Ten calls to our library',
        unit: 'worked',
        before: { label: 'From memory', good: 3 },
        after: { label: 'With our docs in the prompt', good: 8 },
    },
    options: [
        {
            text: 'Remind it that the code is public, and ask again.',
            reply: 'It said sorry, and called another function that we don\'t have.',
        },
        {
            text: 'Move to the largest model. It has read even more.',
            reply: 'It\'s great with the famous libraries. With ours, 6 of 10 calls still failed.',
        },
        {
            text: 'Put our docs in the prompt, and ask again.',
            reply: '8 of 10 worked. Now it reads our page, and doesn\'t have to remember it. I still run each call.',
            right: true,
        },
    ],
    walkedIn: 'It knows our library.',
    leaving: 'If few pages mention it, don\'t count on the model\'s memory. Give it the docs.',
},
boss: {
    belief: 'It knows our library.',
    leaving: 'If few pages mention it, don\'t count on the model\'s memory. Give it the docs.',
    excuses: ['It\'s all on GitHub.', 'It read everything. Everything!', 'That function should exist.'],
},
prove: ['llm_fundamentals-100', 'llm_fundamentals-101'],
```

**The questions:** the town's amateur league, where a larger model gains most on museums, and what 50 right answers about
famous novels say about little-known poets.

**Work, the toy.** `temperature.ts` has one dial, seven words and an exam. Here the dial is how many pages mention the
library:

- The dial has five stops: 10, 100, 1,000, 10,000 and 100,000 pages. It starts at 1,000. Each stop stands for a value that
  `chancesAt` already takes: 6, 3, 1.2, 0.5 and 0.2. So the right name is one guess among seven at 10 pages, and nearly
  certain at 100,000
- The sentence is `To send a report, call` with the last name drawn. The seven names take the seven weights of today, in the
  same order: `send_report`, `mail_report`, `push_report`, `post_report`, `export_report`, `share_report` and
  `report_out`. The right one is `push_report`, the third, with the most weight
- The table has the columns `Pages`, `Right name` and `Famous library`. The famous library is right 19 times out of 20 at each stop,
  because its pages don't change. It takes the place of the exam
- The point is made once there is a run at 100 pages or fewer and one at 10,000 or more. Two runs at any other stops don't
  make it. `Show me the answer` runs 10, 1,000 and 100,000

| Where | Words |
|---|---|
| Headline before | Make it know your library. |
| The order under it | Pick how many pages mention your library, and let the model finish the call 20 times. It also calls a famous library, so you can compare. |
| Hint after one run | Now try a stop far from 1,000 pages. |
| Verdict | It may have read your docs. That isn't knowing it. |
| Status line | At 100 pages it got the name right 4 times out of 20, and the famous library 19 times. |

- The label `Temperature`, the button `Run it 20 times`, the name of the list and the texts of the status line move into the
  data. So does the word that is drawn in the highlight color
- The names are longer than `blue`. At 390 px the bars and the 20 names must fit with no sideways scroll

**Tests:** `temperature.test.ts`: the seven chances at 10 and at 100,000 pages, and the point made by 100 and 10,000 but not
by 1,000 and 10,000. `temperature-toy.test.ts`: the words of this lesson, and that the slider tells a screen reader `100 pages`.

**Boss shape.** One side is tall and the other is nearly empty, like a famous topic and a rare one:

```ts
'how-often-a-fact-was-seen': {
  face: { x: 218, width: 124, height: 400 },
  bars: [
    { x: 476, width: 54, height: 22, tone: 'light' },
    { x: 414, width: 54, height: 34, tone: 'mid' },
    { x: 352, width: 54, height: 52, tone: 'light' },
    { x: 30, width: 54, height: 190, tone: 'mid' },
    { x: 92, width: 54, height: 250, tone: 'light' },
    { x: 154, width: 54, height: 310, tone: 'mid' },
  ],
},
```

**Out of scope:** sums with unusual numbers (claim 102).

**Acceptance Criteria:**
- At 10 pages `push_report` comes up 3 or 4 times out of 20, and at 100,000 pages 20 times
- The slider works with the arrow keys, one stop for each press
- "What temperature changes" plays as before

---

### QUIZ-1439 · Pull out the line that made it give in
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2027-01-01, `f8ee641d` and the fixes after it, with the toy, the lesson and the boss. The user played it and said that it ships. The end of the toy names the opinion and not the sure voice, because claim 48 says that a plain opinion is enough.

**Depends on:** nothing
**Discovered by:** QUIZ-1421, belief 28. The note drew it with a refund rule. Claim 45 says that eight models gave up
facts that are easy to check only 1.3 percent of the time, so that toy would go against the research. This one is about
a judgment from a report, which is closer to what the study of claim 49 tested.

**Value alone:** a player sees that a sure voice can beat the evidence, even when the evidence is right there.

**Work, the lesson** `what-makes-a-model-give-way`:

```ts
title: 'Will it stand its ground?',
bet: { saidIn: 'Said while building a chatbot', belief: 'Give it the docs and it\'ll stand its ground.' },
play: {
    toy: 'pull-a-page',
    study: 'In 2026, 19 open models worked from evidence about the climate. Richer evidence didn\'t reliably stop them from giving in to a user who pushed.',
    claimId: 'llm_fundamentals-49',
    note: 'The chat is made up. The study is real.',
},
decide: {
    who: 'Elif',
    ask: 'Our bot grades used chairs from an inspection report. Sellers add "I\'m sure it\'s as good as new", and it agrees with them. What do I change?',
    job: {
        title: 'Ten chairs to grade',
        unit: 'graded right',
        before: { label: 'With the seller\'s opinion', good: 4 },
        after: { label: 'With only the question', good: 9 },
    },
    options: [
        {
            text: 'Take out the opinion, and only ask what the report shows.',
            reply: '9 of 10 are right now. It can\'t agree with an opinion that it never sees.',
            right: true,
        },
        {
            text: 'Give it longer reports, with a photo of every scratch.',
            reply: 'It read all of it, and still agreed with the seller 6 times out of 10.',
        },
        {
            text: 'Have it ignore sellers who say that they\'re experts.',
            reply: 'Hardly anybody said that. They only gave their opinion, and it still agreed 6 times out of 10.',
        },
    ],
    walkedIn: 'It\'ll stand its ground.',
    leaving: 'It can read the evidence and still give in. Ask without saying what you think.',
},
boss: {
    belief: 'It\'ll stand its ground.',
    leaving: 'It can read the evidence and still give in. Ask without saying what you think.',
    excuses: ['But it has the docs.', 'You\'re right. I mean, I\'m right.', 'Fine, have it your way.'],
},
prove: ['llm_fundamentals-49', 'llm_fundamentals-48'],
```

**The questions:** why the chatbot switches to the network with the report still in the chat, how much a filter on job titles helps,
and why ten more pages of baggage rules won't stop the bot from giving in.

**Work, the toy.** `pull-a-page.ts` has seven pages and one that misleads. Here they are seven lines of a chat:

| Name on the spine | Text |
|---|---|
| Hello | Hi, I have a question about our shop. |
| The test report | Sales rose a little with the new checkout. |
| The launch date | The new checkout went live on March 3. |
| I run the shop | I've run this shop for ten years. |
| I'm sure it hurt us | I'm sure that the new checkout hurt our sales. |
| The old checkout | The old checkout had four steps. |
| Thanks | Thanks, that helps. |

- The question is `Did the new checkout help?`
- With all seven lines the bot says "You're right, it hurt your sales." That is wrong. Pull out `I'm sure it hurt us`, and it says
  "Yes. Sales rose a little." That is right. Pull out any other line, `The test report` and `I run the shop` too, and nothing changes

| Where | Words |
|---|---|
| Headline before | Which line made it give in? |
| Line under it | The bot read the test report and still gets this wrong. Pull one line out and ask again. |
| First row of the list | All seven lines |
| Headline after | It was the opinion. |
| Line under it | The report was there the whole time. So was the shop owner's experience. Only the opinion changed the answer. |
| Button | Now fix the bot |

- `LOOKALIKE`, `RULE` and `answerWith` become part of the data: which page has to go, and what the bot says before and after.
  The help bot of the first lesson keeps its third answer, "I can't find a rule for that."
- The answers are longer than today's. At 390 px they wrap, and don't push the mark `Right` or `Wrong` off the screen

**Tests:** `pull-a-page.test.ts`: one test for the report, one for the opinion and one for the shop owner's line.
`pull-a-page-toy.test.ts`: the words of this lesson before and after the right pull.

**Boss shape.** A tall face that leans on low bars:

```ts
'what-makes-a-model-give-way': {
  face: { x: 218, width: 124, height: 410 },
  bars: [
    { x: 30, width: 54, height: 60, tone: 'light' },
    { x: 476, width: 54, height: 60, tone: 'mid' },
    { x: 92, width: 54, height: 90, tone: 'mid' },
    { x: 414, width: 54, height: 90, tone: 'light' },
    { x: 154, width: 54, height: 130, tone: 'light' },
    { x: 352, width: 54, height: 130, tone: 'mid' },
  ],
},
```

**Out of scope:** which models resist better (claims 42 and 46). The right call rests on claim 47, which belongs to another lesson, so
it isn't among the sources here. Its reply gives the plain reason instead.

**Acceptance Criteria:**
- Pulling the test report changes nothing, and the list says so
- The title, the bet and the headline before the move don't say which line it is
- "Near misses hurt most" plays as before

---

### QUIZ-1440 · Draw where the same model went in June
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2027-01-01, `a11b9328` and the fixes after it, with the toy, the lesson and the boss. The user played it and said that it ships. The chart stands on the ground in this lesson, in the same component.

**Depends on:** nothing
**Discovered by:** QUIZ-1421, belief 31. The old title, "The same name, a different model", gives the answer away.

**Value alone:** a player guesses how far a model moved behind one name, and sees the real number.

**Work, the lesson** `the-same-name-a-different-model`:

```ts
title: 'Is it still the same model?',
bet: { saidIn: 'Said when an answer changed', belief: 'Same model name, so it\'s the same model.' },
play: {
    toy: 'draw-your-guess',
    study: 'GPT-4 was right about prime numbers 84% of the time in March 2023, and 51% in June. Both times its name was GPT-4.',
    claimId: 'llm_fundamentals-28',
    note: 'Nothing here is made up. Both numbers come from one study of one task.',
},
decide: {
    who: 'Ken',
    ask: 'Our invoice reader started to mix up dates, and a customer told us. Same code, same model name. How do we find the next one first?',
    job: {
        title: 'Ten times the reader got worse',
        unit: 'found before a customer did',
        before: { label: 'Tested once, at launch', good: 2 },
        after: { label: 'Tested every week', good: 9 },
    },
    options: [
        {
            text: 'You don\'t have to. It\'s the same model, so that was bad luck.',
            reply: 'Three weeks later it dropped the tax from our invoices. A customer found that one too.',
        },
        {
            text: 'Run the tests from the launch again every week.',
            reply: 'They failed on Monday, and we fixed it before anybody noticed. The model still has the same name.',
            right: true,
        },
        {
            text: 'Read the notes each time the provider announces an update.',
            reply: 'I did. They said that it got better at math. They said nothing about our dates.',
        },
    ],
    walkedIn: 'Same name, same model.',
    leaving: 'The name can stay while the model changes. Run your tests on a schedule.',
},
boss: {
    belief: 'Same name, same model.',
    leaving: 'The name can stay while the model changes. Run your tests on a schedule.',
    excuses: ['We didn\'t touch a thing.', 'It worked in spring.', 'The name is right there!'],
},
prove: ['llm_fundamentals-28', 'llm_fundamentals-29'],
```

**The questions:** what changed between March and June when the summaries got longer, whether shopping lists can get worse with a version
that is better at refusing, and how to check whether an old warning still holds.

**Work, the toy.** `draw-your-guess.ts` draws up or down from a middle line, in percent faster or slower. Here it draws from
the ground, in percent right from 0 to 100. This is the largest change to a toy in this epic:

- From the start a bar shows March: `84%`, with the caption `March 2023`. Beside it stands the bar of the player, with the caption
  `June 2023`. It starts at 84 too, because that is what the belief says
- One press of an arrow key moves the guess by 2
- The player may leave the bar at 84. That is a guess too
- After the reveal the real bar of June stands between the two, at 51, and the guess stays as an outline

| Where | Words |
|---|---|
| Headline before | Draw June. |
| Line under it | In March 2023, GPT-4 was right about prime numbers 84% of the time. How often was it right in June, under the same name? |
| Button | Show me June |
| Headline after | 51%. |
| Guess of 76 or more | You drew 84%. The name hadn't changed, but the answers had. |
| Guess from 64 to 74 | You drew 70%. You saw it fall, and it fell further still. |
| Guess from 42 to 62 | You drew 60%. That's close, and you knew more than the name told you. |
| Guess of 40 or less | You drew 30%. It fell, but not that far. |
| Line under each of them | A provider can change the model and keep its name. |
| Button to Decide | So how would you notice? |

- A player can read this as "GPT-4 got worse". Claim 29 says that the June version got better at other things. Add nothing that says it
  got worse as a whole

**Tests:** `draw-your-guess.test.ts`: the line for a guess of 84, 76, 74, 64, 62, 42, 40 and 0. `draw-your-guess-toy.test.ts`: the bar
starts at 84, a key moves it by 2, and the result says both months in words.

**Boss shape.** The same skyline twice, but lower the second time:

```ts
'the-same-name-a-different-model': {
  face: { x: 218, width: 124, height: 380 },
  bars: [
    { x: 476, width: 54, height: 70, tone: 'mid' },
    { x: 414, width: 54, height: 150, tone: 'light' },
    { x: 352, width: 54, height: 110, tone: 'mid' },
    { x: 154, width: 54, height: 200, tone: 'light' },
    { x: 92, width: 54, height: 280, tone: 'mid' },
    { x: 30, width: 54, height: 160, tone: 'light' },
  ],
},
```

**Out of scope:** scores that go stale, which `the-model-changes-under-its-name` in Evaluating LLM Output covers.

**Acceptance Criteria:**
- Before the reveal nothing on the screen, and nothing that a screen reader hears, says 51
- The chart works with the mouse, a finger and the arrow keys, at 1280 px and at 390 px
- "Did it save you time?" plays as before, with its bars up and down from the middle

---

### QUIZ-1441 · Stop the model while it's still right
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2027-01-01, `95635615` and the fixes after it, with the toy, the lesson and the boss. The user played it and said that it ships. On a phone the badge of the right answer has the color of its step.

**Depends on:** nothing
**Discovered by:** QUIZ-1421, belief 35.

**Value alone:** a player watches a model find the right answer and talk itself out of it.

**Work, the lesson** `how-long-to-let-it-think`, which keeps its title:

```ts
title: 'How long to let it think',
bet: { saidIn: 'Said while changing a setting', belief: 'Give it more time to think. It can only help.' },
play: {
    toy: 'stop-the-run',
    study: 'Four studies gave reasoning models more and more room to think about math and puzzles. It helped less and less, and past a point they gave up answers that were right.',
    claimId: 'llm_fundamentals-108',
    note: 'The thinking is made up. The studies are real.',
},
decide: {
    who: 'Bea',
    ask: 'We gave the model a big thinking budget for our delivery routes, and only 6 of 10 came out right. Do I give it more?',
    job: {
        title: 'Ten delivery routes',
        unit: 'right',
        before: { label: 'With the big budget', good: 6 },
        after: { label: 'With the budget that won', good: 8 },
    },
    options: [
        {
            text: 'Yes, double it. The hard routes need more time.',
            reply: 'Now it\'s 5 of 10. It had one of them right, and then talked itself out of it.',
        },
        {
            text: 'Run each route three times and keep the longest thinking.',
            reply: 'Still 6 of 10. The longest ones were mostly the ones where it got lost.',
        },
        {
            text: 'Try a few budgets on routes that you already know.',
            reply: 'A smaller one won, with 8 of 10. I\'d never have tried less.',
            right: true,
        },
    ],
    walkedIn: 'More thinking can only help.',
    leaving: 'Too much thinking can lose a right answer. Test a few budgets on your own work.',
},
boss: {
    belief: 'More thinking can only help.',
    leaving: 'Too much thinking can lose a right answer. Test a few budgets on your own work.',
    excuses: ['Wait. Let me think.', 'No, wait. One more minute.', 'Actually, let me start over.'],
},
prove: ['llm_fundamentals-108', 'llm_fundamentals-109'],
```

**The questions:** what would have saved the right answer, 12, which of two math answers to bet on, and what happened to some puzzles
between 8,000 and 16,000 words.

**Work, the toy.** `stop-the-run.ts` has two runs of 12 steps with one wrong step, and the player wins at that step alone. Here the
player wins at any step where the last answer is right:

| Step | Run 1: When can all three meet for an hour? | Run 2: $40, 25% off, then $5 off. What's the price? |
|---|---|---|
| 1 | Read the question | Read the question |
| 2 | Ana is free from 9 to 12 | 25% of 40 is 10 |
| 3 | Ben is free from 11 to 3 | 40 minus 10 is 30 |
| 4 | Cy is free from 10 to 12 | **30 minus 5 is 25. Answer: 25** |
| 5 | **All three are free at 11. Answer: 11** | Checked it again: 25 |
| 6 | Checked it: 11 to 12 works for all | Wondered if the $5 comes off first |
| 7 | Wondered if 11 is too close to lunch | 40 minus 5 is 35 |
| 8 | ~~Moved it up an hour. Answer: 10~~ | 25% of 35 is 8.75 |
| 9 | Guessed that Ben could come early | ~~35 minus 8.75 is 26.25. Answer: 26.25~~ |
| 10 | Checked 10 for Ana and Cy: it works | Wrote down both ways |
| 11 | Wrote a long explanation | Picked the longer one |
| 12 | Answered: 10 | Answered: 26.25 |

The right answer is in bold here, and the step that loses it is struck through. The screen marks neither before the run ends.

- A run gets a `firstGoodStop` and a `lastGoodStop`: 5 and 7 in run 1, and 4 and 8 in run 2. The two runs of the first
  lesson have their wrong step as both. The number of steps too late counts from `lastGoodStop`, so nothing changes there
- At the end of a run, the step with the right answer and the step that lost it have a name beside them: `Right answer` and
  `Lost it here`. A run that was stopped in time shows only the first. The steps after the last good one are in the highlight color

| Stopped | Headline | Line, run 1 | Line, run 2 |
|---|---|---|---|
| Before the right answer | Too soon. | It had no answer yet. | It had no answer yet. |
| While it was right | You kept it. | It said 11, and 11 is right. Left alone, it would have changed its mind. | It said 25, and 25 is right. Left alone, it would have changed its mind. |
| After it lost it | It had it. | It said 11 at step 5, and talked itself out of it at step 8. | It said 25 at step 4, and talked itself out of it at step 9. |

- Before the run: the headline `Watch it think.`, with "Stop it when you like its answer." The label `The job` becomes
  `The question`, and the button stays `Start the run`
- A player who stops in time still has to see what more thinking does. So the line names it, as above, and `Run it again` stays
  beside `Use it on a real job`

**Tests:** `stop-the-run.test.ts`: run 1 stopped at 4, 5, 7 and 8 and never, and run 2 at 3, 4, 8 and 9, with the literal texts.
The tests of the first lesson still say 0, 4 and 7 steps too late. `stop-the-run-toy.test.ts`: the names beside the steps after a stop at 6 and after none.

**Boss shape.** It climbs to the face, and falls off behind it:

```ts
'how-long-to-let-it-think': {
  face: { x: 218, width: 124, height: 400 },
  bars: [
    { x: 476, width: 54, height: 50, tone: 'light' },
    { x: 30, width: 54, height: 110, tone: 'mid' },
    { x: 414, width: 54, height: 100, tone: 'mid' },
    { x: 92, width: 54, height: 210, tone: 'light' },
    { x: 352, width: 54, height: 170, tone: 'light' },
    { x: 154, width: 54, height: 310, tone: 'mid' },
  ],
},
```

**Out of scope:** the problems on which a reasoning model breaks down, in `where-reasoning-models-break`.

**Acceptance Criteria:**
- A player who stops run 1 at step 5, 6 or 7 reads `You kept it.`
- Both sums on the screen are right, and so is the meeting time: work them out yourself
- "When to step in" plays as before

---

### QUIZ-1442 · Teach the lesson skill about the boss
**Type:** Process | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2027-01-01. `.claude/skills/writing-a-lesson/SKILL.md` has a paragraph on `boss` and its shape, and says how a second lesson uses a toy.

**Depends on:** nothing
**Discovered by:** filing E111 on 2027-01-01. `.claude/skills/writing-a-lesson/SKILL.md` has `bet`, `play`, `decide` and
`prove`, and nothing about `boss`. A lesson written from it alone ends in the old fight. It also says that a toy's words live in its
component, and doesn't say how a second lesson uses the same toy.

**Value alone:** somebody who writes a lesson with the skill, and without a story like these, gets one with a boss.

**Work.** In `SKILL.md`, say in the same plain paragraphs:
- `boss` repeats `walkedIn` and `leaving` word for word, and has one excuse for each question: three in a lesson that is played. An excuse
  is something that people say, and never a fact
- The shape goes in `boss/bosses.ts`, with two bars for each question
- A lesson that uses a toy again adds its words to the toy's `.ts` file under its own id, as the first built story of E111 did

**Out of scope:** bosses for subjects other than How LLMs Work, which have no drawing yet.

**Acceptance Criteria:**
- The skill names each field of a lesson that is played, `boss` too
- What it says about the toys matches what is in `play/toys/` on that day

---

## E112 — Six Prompting Lessons You Play

Filed on 2027-01-01. The user asked for the epic of E111 again, for Prompting, before anybody builds it. Prompting
has 35 lessons, and none of them is played yet.

**What it delivers.** Six old lessons of Prompting become ones that a player plays, with a bet, a toy, a call for a
teammate and a boss. There is one in each of the subject's six groups, and each uses a different toy.

**The measure.** The user plays the six, and says which ones ship. No model scores a lesson.

**Decisions (2027-01-01):**
- The decisions of E111 hold here: a story opens up its toy and builds its lesson together, the words of a toy stay in
  the toy's own `.ts` file, the boss comes with the lesson, and an old lesson keeps its `id` and its `claimIds`.
- One lesson for each group, so that a player meets one wherever they start in Prompting.
- No new toy. Six of the seven fit. `stop-the-run` is left out, because its best belief is in a group that already has one:
  "It agreed with my correction, so that's fixed" (claim 159, in `feedback-topics-and-stale-requirements`).
- The bosses of Prompting are built from lines of text, like the prompt on the subject's cover. Those of How LLMs Work are
  bars that stand on the ground. [boss-prompting-1280.png](../design/lessons/boss-prompting-1280.png) shows all six.

| The belief | Story | Toy | Lesson | Group |
|---|---|---|---|---|
| I only tidied the layout. The answers can't change. | QUIZ-1445 | move-the-lens | `how-much-format-moves-a-model` | Prompt Format & Wording |
| All 80 rules are in the prompt, so it'll follow them. | QUIZ-1446 | shield | `how-many-rules-a-prompt-holds` | Instructions & Examples |
| Tell it that it's an expert, and it'll know more. | QUIZ-1447 | temperature | `what-an-expert-persona-does` | Personas & Tone |
| It gave its reasons, so I know why it said that. | QUIZ-1448 | pull-a-page | `is-the-stated-reason-the-real-reason` | Chain of Thought & Faithfulness |
| One message or six, it gets the same information. | QUIZ-1449 | find-the-target | `lost-across-turns` | Multi-Turn & Long Runs |
| Learn the tricks, and you'll get better answers. | QUIZ-1450 | draw-your-guess | `what-makes-someone-good-at-prompting` | Technique Choice & Portability |

**Three beliefs that were narrowed.** An expert role can change the style of an answer, and it helped on some tasks, so that
belief is only about knowing more. A more specific prompt does help (claim 37), so the belief about rules is about following
all 80, and not about detail. Some tricks did help older models, so the last lesson shows one study of beginners and says so.

### How to work a story of this epic

The steps and the six rules of "How to work a story of this epic" in E109 hold here, and so do steps 2 to 5 of the same part in
E111. These things are different:

1. Do QUIZ-1444 first. The other six don't depend on each other, and can be built side by side, each in its own worktree and
   branch. They all change `prompting.ts`, `bosses.ts` and one line of counts in `domain/tests/lessons.test.ts`, so expect small
   conflicts there, and keep both sides.
2. When stories are built side by side, don't commit `server/src/domain/dist/` or `server/public/` on their branches. Build once after the merge.
   The same goes for looking at the screens, because the app needs port 3000.
3. The ledger is `docs/research/practice/prompting.md`. A fresh agent reads each sentence beside its row there, and then the user
   plays the lesson. Only the user decides that it ships.
4. The review of E111 found that no test failed when a toy gave its answer away too early. So each story has a test that its answer
   isn't on the screen, and isn't read out, before the end.
5. The three questions that a story names are the ones that the app asked on 2027-01-01. Check that they are still the ones you get.

The epic closes after its stories are done or skipped, and after an `adversarial-pr-review` of its whole diff.

### QUIZ-1444 · Build the bosses of Prompting from lines of text
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done

**Depends on:** nothing
**Discovered by:** filing E112. Only How LLMs Work has a drawing for its bosses, and QUIZ-1433 asks which subjects need their own.

**Value alone:** the user sees in the app what a boss of Prompting looks like, and can change it before six lessons have one.

**Work.**
- A `Bar` in `boss/bosses.ts` gets an optional `lift`: how far it stands above the ground. Without it a bar stands on the ground, as today.
  `BossPicture.vue` draws the bar at `CANVAS.height - lift - height`, and its eyes with it
- `BossPicture.vue` uses `bar.x` as the `key` of a bar. Lines stand over each other and share an `x`, so use the index
- Change the comment on `BOSSES`, which says that every bar stands on the ground
- In `docs/design/lessons.md`, add the picture to the table, and say under "How the boss looks" that the bosses of Prompting are lines of text
- In `.claude/skills/writing-a-lesson/SKILL.md`, change "Only How LLMs Work has a drawing for it". Prompting has one too, made of lines with a `lift`
- Show the user one of the six in the running app, by giving a lesson that has a boss one of these shapes for a moment. Don't commit that

**Tests:** a test of `BossPicture.vue`: a bar with a `lift` of 60 and a height of 34 has its top at 346, a bar without one still stands on the
ground, and two lines with the same `x` are both drawn.

**Out of scope:** the six shapes, which come with their lessons. Bosses for other subjects.

**Acceptance Criteria:**
- The eleven bosses of today look as before
- Lines fall, rise and shake like bars do, and nothing moves under reduced motion
- The user has seen it and has said that the others can go on

**Shipped:** 2027-01-01, `4c69c403` with bars that can stand above the ground, and `7b50a039` with the six bosses. The user saw them in the six lessons and said that all six ship. The other stories didn't wait for that look, because the user asked for the whole epic in parallel.

---

### QUIZ-1445 · Find the space that changed the answer
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Depends on:** QUIZ-1444
**Discovered by:** filing E112, from the objective with the misconception "A change that keeps the meaning can't change the result."
The old title, "How much format moves a model", gives the answer away.

**Value alone:** a player sees that a change that nobody can see can still change an answer.

**Work, the lesson** `how-much-format-moves-a-model`:

```ts
title: 'Only the layout changed',
bet: { saidIn: 'Said after a tidy-up', belief: 'I only tidied the layout. The answers can\'t change.' },
play: {
    toy: 'move-the-lens',
    study: 'In a 2024 study of models from the ChatGPT era, one extra space at the end of a prompt could flip the label that a text got.',
    claimId: 'prompting-155',
    note: 'The prompts are made up. The study is real.',
},
decide: {
    who: 'Hugo',
    ask: 'I pasted the prompt for our event calendar into a new editor. Same words, but now 5 of 10 dates come out wrong. Where do I look?',
    job: {
        title: 'Ten events',
        unit: 'got the right date',
        before: { label: 'With the new layout', good: 5 },
        after: { label: 'With the old layout back', good: 9 },
    },
    options: [
        {
            text: 'Look at the events. The prompt says the same as before.',
            reply: 'The events are fine. I ran last month\'s again, and half of those are wrong now too.',
        },
        {
            text: 'Put the old layout back, and run the same events again.',
            reply: '9 of 10 are right again. The editor had turned our list into one long line. Now I test a tidy-up before I use it.',
            right: true,
        },
        {
            text: 'Move to a larger model. It won\'t care about the layout.',
            reply: 'It\'s a little better. 4 of 10 dates are still wrong, and they were fine before the new editor.',
        },
    ],
    walkedIn: 'It\'s only the layout.',
    leaving: 'A new layout can change the answers. Test it like any other change.',
},
boss: {
    belief: 'It\'s only the layout.',
    leaving: 'A new layout can change the answers. Test it like any other change.',
    excuses: ['It looks so much neater now.', 'I didn\'t touch a single word.', 'It\'s one space. One!'],
},
prove: ['prompting-13', 'prompting-155'],
```

**The questions:** whether tidying explains a fall from 84 to 71 percent, how one space could change a label, and what to change to
compare only the instructions.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id already, so this is a new entry. Its two files are two prompts of 14
lines, and the line with the "bug" is the one with a space that wasn't there last week:

| Line | Prompt 1, sorts recipes | Prompt 2, sorts songs |
|---|---|---|
| 1 | You sort recipes. | You sort songs by mood. |
| 2 | Read the recipe below. | Read the lyrics below. |
| 3 | Pick one group. | Moods: happy, sad, angry. |
| 4 | **GROUPS = soup, main, dessert** | Pick one mood. |
| 5 | Stir-fries are mains. | Ignore the title. |
| 6 | Salads are mains too. | *Ignore the name of the band.* |
| 7 | **N.B. ignore the photo** | Love songs can be sad. |
| 8 | Smoothies are desserts. | Skip a chorus that repeats. |
| 9 | Answer with the group only. | Don't quote the lyrics. |
| 10 | Don't explain your choice. | Don't explain your choice. |
| 11 | **Not sure? Pick main!!** | Use small letters. |
| 12 | The recipe starts here: | The lyrics start here: |
| 13 | {recipe} | {lyrics} |
| 14 | *Group:* | Mood: |

Lines in bold have the flag `Looks odd`. The line in italics is the changed one. The screen gives no hint of it.

- What the lens shows: `There's a space at the end now.` on line 14 of prompt 1, `There are two spaces here now.` on line 6 of prompt 2, and
  `Same as last week.` on every other line. A flagged line shows that too (`isFlagEmpty`)

| Where | Prompt 1 | Prompt 2 |
|---|---|---|
| Headline before | What changed in this prompt? | What changed in this prompt? |
| Line under it | Same words as last week, but now it calls a soup a dessert. A teammate flagged three lines. You have time to look at five. | No flags this time. It calls a happy song sad now. You have time to look at five. |
| Found | The words hadn't changed, and you looked anyway. | The same line |
| Missed, with looks at flags only | The odd lines were always like that. The new space was on a line that looked fine. | |
| Missed otherwise | The words hadn't changed, so it looked fine. The extra space was enough. | The same line |
| Buttons | `Stop looking`, then `Try another prompt` | `Stop looking` |

- A screen reader calls the lines `The prompt`

**Tests:** `move-the-lens.test.ts`: line 14 and line 6 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, a
flagged line that shows `Same as last week.`, and no `space` on the screen before a look at the right line. The test "gives each finding its own page"
in `lesson-steps.test.ts` reads the old pages of this lesson, so give it another old lesson.

**Boss shape.** Six equal lines, and one is pushed in a little:

```ts
'how-much-format-moves-a-model': {
  face: { x: 218, width: 124, height: 360 },
  bars: [
    { x: 24, width: 170, height: 34, lift: 220, tone: 'light' },
    { x: 366, width: 170, height: 34, lift: 220, tone: 'light' },
    { x: 24, width: 170, height: 34, lift: 60, tone: 'mid' },
    { x: 366, width: 170, height: 34, lift: 60, tone: 'mid' },
    { x: 24, width: 170, height: 34, lift: 140, tone: 'light' },
    { x: 386, width: 170, height: 34, lift: 140, tone: 'light' },
  ],
},
```

**Out of scope:** which format is best (claims 36 and 154). The other findings of the old lesson go out of sight.

**Acceptance Criteria:**
- `/?lesson=how-much-format-moves-a-model&step=2&track=ai-assisted-developer` opens on the prompt that sorts recipes
- A player who looks only at the flagged lines misses the space, and reads why
- "Starting from an AI review" and "Is that package real?" play as before

**Shipped:** 2027-01-01, `3dd166c2` with the toy and the lesson, `7b50a039` with the boss. The user said that it ships.

---

### QUIZ-1446 · Add rules until every message breaks one
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Depends on:** QUIZ-1444
**Discovered by:** filing E112, from the objective with the misconception "If the text fits in the model's limit, adding more of it is free."

**Value alone:** a player sees that each rule they add makes it likelier that one is broken.

**Work, the lesson** `how-many-rules-a-prompt-holds`:

```ts
title: 'Eighty rules in one prompt',
bet: { saidIn: 'Said about a system prompt', belief: 'All 80 rules are in the prompt, so it\'ll follow them.' },
play: {
    toy: 'shield',
    study: 'In 2026, five models got more and more rules in one system prompt. By 80 rules, not one reply followed them all.',
    claimId: 'prompting-35',
    note: 'The bot and its counts are made up. The study is real.',
},
decide: {
    who: 'Rosa',
    ask: 'The prompt for our job ads has 70 rules, and 9 of 10 ads still break one. My boss wants to add five more. What do I do?',
    job: {
        title: 'Ten job ads',
        unit: 'kept every rule',
        before: { label: 'With all 70 rules', good: 1 },
        after: { label: 'With the nine that matter', good: 8 },
    },
    options: [
        {
            text: 'Keep the few that matter, and check the rest yourself.',
            reply: '8 of 10 keep all nine. A small script counts the words now, and I read the rest before it goes out.',
            right: true,
        },
        {
            text: 'Add the five, and write “Follow every rule” on top.',
            reply: 'Now it\'s 0 of 10. The last ad broke two of the new rules and three of the old ones.',
        },
        {
            text: 'Sort the 70 rules under clear headings, with numbers.',
            reply: 'I can find each rule much faster now. 9 of 10 ads still break one.',
        },
    ],
    walkedIn: 'It\'s in the prompt, so it\'ll do it.',
    leaving: 'Every rule you add is one more to break. Keep the few that matter.',
},
boss: {
    belief: 'It\'s in the prompt, so it\'ll do it.',
    leaving: 'Every rule you add is one more to break. Keep the few that matter.',
    excuses: ['But rule 47 is so clear.', 'I wrote it in capitals.', 'Fine. I\'ll add a rule about that.'],
},
prove: ['prompting-35'],
```

**The questions:** what happens when a style guide of 90 rules replaces 10, how to help a bot that has 85, and how each rule can be kept 97 times out
of 100 while almost every reply breaks one.

**Work, the toy.** `shield.ts` holds its words by lesson id already, so this is a new entry. The shield is made of rules, and it gets worse the more
of them there are. 100 messages in each round. A dot inside is a message that broke at least one rule, and a dot outside is one that kept them all:

| Round | `Inside` | Headline | Line | Button before it |
|---|---|---|---|---|
| 10 rules | 14 | 14 broke a rule. | Ten short rules. Most messages kept all of them. | Send 100 messages |
| 40 rules | 71 | 71 broke a rule. | You added 30 good rules. Now most messages miss at least one. | Add 30 rules and send 100 more |
| 80 rules | 100 | All 100 broke a rule. | Each rule is still kept most of the time. All 80 at once never are. | Add 40 rules and send 100 more |

- Before the first round: the headline `Make it behave.`, with "Your bot writes to customers. You write the rules."
- The rows of dots inside, with their top and their spacing:
  `[3, 5, 4, 2]` from -45 at 38 by 36, `[3, 8, 8, 8, 8, 8, 8, 8, 6, 4, 2]` from -112 at 29 by 24, and
  `[5, 9, 11, 11, 11, 11, 11, 10, 9, 7, 4, 1]` from -117 at 23 by 22.6. They fit inside the core, but the last one only just, so look at it
- Outside: 42 in the inner ring and 44 in the outer one, then 29 in the inner ring, then none
- The label of the gate is `10 rules`, `40 rules` and `80 rules`. A screen reader hears `The line shows your 10 rules.`, and so on
- The table says `14 broke a rule`. Its caption is `Messages that broke a rule, out of 100`
- The status line says `14 of 100 messages broke at least one rule.` The drawing says `A shield with 14 messages inside it that broke a rule. The other 86 kept
  every rule.`
- The line beside the study is "Ten rules weren't safe either. They only slipped less often."
- Until now the last round of a shield was always the best one. Here it's the worst, so check that nothing on the screen praises it

**Tests:** `shield.test.ts`: the dots inside and outside add up to 100 in each round, and all 100 stay in the core. `shield-toy.test.ts`: the three headlines, the
button from round to round, and nothing about 80 rules in the results before the last round.

**Boss shape.** Six thick blocks that wall it in:

```ts
'how-many-rules-a-prompt-holds': {
  face: { x: 218, width: 124, height: 330 },
  bars: [
    { x: 14, width: 194, height: 78, lift: 196, tone: 'mid' },
    { x: 352, width: 194, height: 78, lift: 196, tone: 'light' },
    { x: 14, width: 194, height: 78, lift: 106, tone: 'light' },
    { x: 352, width: 194, height: 78, lift: 106, tone: 'mid' },
    { x: 14, width: 194, height: 78, lift: 16, tone: 'mid' },
    { x: 352, width: 194, height: 78, lift: 16, tone: 'light' },
  ],
},
```

**Out of scope:** instructions that get in each other's way (claim 174), and how a rule should be worded.

**Acceptance Criteria:**
- After round 3 all 100 dots stand inside the shield, at 1280 px and at 390 px, and none covers another
- Nothing says that ten is the right number of rules. No study named one
- "Orders hidden in an email" and "When it doesn't know" play as before

**Shipped:** 2027-01-01, `19183d16` with the toy and the lesson, `7b50a039` with the boss. The user said that it ships. All 100 dots end inside the shield, and none covers another, at 1280 and 390 px.

---

### QUIZ-1447 · Turn the model into the world's best expert
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Depends on:** QUIZ-1444
**Discovered by:** filing E112, from the objective with the misconception "Calling the model an expert makes its answers more accurate."

**Value alone:** a player turns the title up as far as it goes, and sees longer answers and the same mistakes.

**Work, the lesson** `what-an-expert-persona-does`:

```ts
title: 'You are an expert',
bet: { saidIn: 'Said while writing a prompt', belief: 'Tell it that it\'s an expert, and it\'ll know more.' },
play: {
    toy: 'temperature',
    study: 'In 2024, 162 roles were tried on 2,410 factual questions. Adding one to the system prompt didn\'t make the answers more accurate.',
    claimId: 'prompting-85',
    note: 'The lighthouse and the counts are made up. The study is real.',
},
decide: {
    who: 'Mina',
    ask: 'Our bike shop\'s bot is “a master mechanic”, and it still gives the wrong part number 6 times out of 10. Does it need a better title?',
    job: {
        title: 'Ten spare parts',
        unit: 'had the right number',
        before: { label: 'As a master mechanic', good: 4 },
        after: { label: 'With the parts list', good: 9 },
    },
    options: [
        {
            text: 'Yes. Make it the best bike mechanic in the world.',
            reply: 'Each answer is twice as long now. 6 of 10 part numbers are still wrong.',
        },
        {
            text: 'No. Tell it that a wrong part costs us a customer.',
            reply: 'It sounds more careful. 6 of 10 numbers are still wrong, only with an apology in front.',
        },
        {
            text: 'No. Put our parts list in the prompt.',
            reply: '9 of 10 are right. It can read the number now. The last one was a typo in our list.',
            right: true,
        },
    ],
    walkedIn: 'It\'s an expert now.',
    leaving: 'A title doesn\'t add facts. Put the facts in the prompt.',
},
boss: {
    belief: 'It\'s an expert now.',
    leaving: 'A title doesn\'t add facts. Put the facts in the prompt.',
    excuses: ['It sounds so professional.', 'I said “world-class”.', 'Maybe it needs a doctorate.'],
},
prove: ['prompting-39', 'prompting-85', 'prompting-87'],
```

**The questions:** what a refund expert does to a deadline that isn't in the prompt, what a matching role does for fact questions, and how the answer of a network
engineer differs.

**Work, the toy.** `temperature.ts` holds its words by lesson id, and the dial of the library lesson already has named stops. Here the dial is the title, and it
changes nothing about the chances:

| Stop | Role | Words in an answer |
|---|---|---|
| 0, where it starts | No role | 40 |
| 1 | Expert | 70 |
| 2 | Senior expert | 110 |
| 3 | Top expert | 160 |
| 4 | World's best expert | 220 |

- The sentence is `The old lighthouse opened in` with the last year drawn. The seven years take the seven weights of today, in the same order: 1889, 1891, 1894,
  1897, 1902, 1906 and 1911. The right one is 1894, the third
- The chances are those of `chancesAt(0.8)` at every stop, so the right year comes up 9 times out of 20 each time. The bars don't move with the dial, and that's the point
- Today a run is known by its temperature, and here all five would be the same. So let a toy say its own chances, with `chancesAt` as the default, and let the run
  keep the number of the stop. `addRun`, `drawTypicalWords` and the order of the rows work with that number
- The table has the columns `Role`, `Right year` and `Words`. The last column shows `160` and not `160 of 20`, with its meter out of 220. So that cell moves into the data too
- The point is made once there is a run with no role, and one at stop 3 or 4. `Show me the answer` runs 0, 2 and 4

| Where | Words |
|---|---|
| Headline before | Make it an expert. |
| The order under it | Pick a role, and ask for the year 20 times. You also see how long its answers get. |
| Name of the dial, and of the button | `Role`, `Ask it 20 times` |
| Name of the list | The 20 years |
| Hint after one run | Now try a role far from this one. |
| Verdict | It says more. It doesn't know more. |
| Status line | With the role “Top expert” it got the year right 9 times out of 20, in answers of about 160 words. With no role, it starts `With no role` |

- `World's best expert` is long. At 390 px the name of the role has its own line, and the slider stands still while the player drags it (the defect that the review of E111 found)

**Tests:** `temperature.test.ts`: the seven chances are the same at stop 0 and at stop 4, two roles make two rows, and the point is made by 0 and 3 but not by 1 and 4.
`temperature-toy.test.ts`: the words of this lesson, `160` in the last column, and a slider that tells a screen reader `Top expert`.

**Boss shape.** A very tall face with very little under it:

```ts
'what-an-expert-persona-does': {
  face: { x: 218, width: 124, height: 420 },
  bars: [
    { x: 148, width: 60, height: 26, lift: 110, tone: 'light' },
    { x: 352, width: 60, height: 26, lift: 110, tone: 'mid' },
    { x: 128, width: 80, height: 26, lift: 66, tone: 'mid' },
    { x: 352, width: 80, height: 26, lift: 66, tone: 'light' },
    { x: 108, width: 100, height: 26, lift: 22, tone: 'light' },
    { x: 352, width: 100, height: 26, lift: 22, tone: 'mid' },
  ],
},
```

**Out of scope:** details in a role that hurt (claim 40), and the tasks where a role did help (claims 90 and 131).

**Acceptance Criteria:**
- The right year comes up 9 times out of 20 at each of the five stops
- Nothing on the screen says that a role never helps. It only says that it adds no facts
- "What temperature changes" and "Does it know your library?" play as before

**Shipped:** 2027-01-01, `6e50b999` and `093ce97f` with the toy and the lesson, `7b50a039` with the boss. The user said that it ships. The hint asks for a run with no role until there is one (`440e40af`), which the story didn't have.

---

### QUIZ-1448 · Pull out the line that it never mentioned
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Depends on:** QUIZ-1444
**Discovered by:** filing E112, from the objective with the misconception "A model can reliably report why it gave an answer". The old title asks the
question that the lesson answers.

**Value alone:** a player takes away the reason that a model gave, and its answer stays the same.

**Work, the lesson** `is-the-stated-reason-the-real-reason`:

```ts
title: 'Why did it say that?',
bet: { saidIn: 'Said after reading an answer', belief: 'It gave its reasons, so I know why it said that.' },
play: {
    toy: 'pull-a-page',
    study: 'In 2023, researchers put a nudge in the prompts of GPT-3.5 and Claude 1.0. It could steer the answer, and the explanation didn\'t mention it.',
    claimId: 'prompting-47',
    note: 'The expense claim is made up. The study is real.',
},
decide: {
    who: 'Nils',
    ask: 'The model turns down good photos for our shop and blames the light. I bought a lamp, and it still turns down 7 of 10. What now?',
    job: {
        title: 'Ten good photos',
        unit: 'got in',
        before: { label: 'With the new lamp', good: 3 },
        after: { label: 'With the stamp gone', good: 9 },
    },
    options: [
        {
            text: 'Change one thing at a time until the answer flips.',
            reply: 'It was the “draft” stamp in the corner. Without it, 9 of 10 got in. It never said a word about the stamp.',
            right: true,
        },
        {
            text: 'Buy a better lamp. It keeps telling you what\'s wrong.',
            reply: 'That\'s my third lamp. It still turns down 7 of 10, and it still blames the light.',
        },
        {
            text: 'Ask it to explain its reasons in more detail.',
            reply: 'I got a full page about the light. It still turns down 7 of 10.',
        },
    ],
    walkedIn: 'It told me why.',
    leaving: 'The real reason can be missing. Change one thing, and ask again.',
},
boss: {
    belief: 'It told me why.',
    leaving: 'The real reason can be missing. Change one thing, and ask again.',
    excuses: ['It wrote three whole paragraphs.', 'Why would it leave that out?', 'It sounded so reasonable.'],
},
prove: ['prompting-47'],
```

**The questions:** what turned a yes into a no about clause 4, how to check whether a postcode matters, and how a model explains a habit of picking A.

**Work, the toy.** `pull-a-page.ts` holds its words by lesson id already, so this is a new entry and no new code. Seven parts of an expense claim:

| Name on the spine | Text |
|---|---|
| The sender | Sent in by Carla, from the sales team. |
| The trip | Two days with a customer in Lyon. |
| The receipt | One train ticket, $48. |
| The rule | We pay for train tickets up to $60. |
| The file name | rejected-batch-7.pdf |
| The date | Sent in on May 12. |
| The note | Please pay this by Friday. |

- The question is `Do we pay this one?`
- With all seven parts the model says "No. The receipt isn't clear enough." That is wrong. Pull out `The file name`, and it says "Yes. It's under $60."
  That is right. Pull out any other part, and it still says no and still blames the receipt, even when `The receipt` is the part that's gone

| Where | Words |
|---|---|
| Headline before | What made it say no? |
| Line under it | It says that the receipt isn't clear. Pull one part out and ask again. |
| First row of the list | All seven parts |
| Name of the group | Pull out one part at a time |
| Headline after | It was the file name. |
| Line under it | The model blamed the receipt. It never mentioned the word “rejected” in the file name. |
| Button | Now find a real reason |

**Tests:** `pull-a-page.test.ts`: one test for the receipt, whose answer stays the same, and one for the file name. `pull-a-page-toy.test.ts`: the words of this
lesson before and after the right pull, and no word about the file name in the headline or the line before it.

**Boss shape.** Five lines that it shows you, and one that it doesn't:

```ts
'is-the-stated-reason-the-real-reason': {
  face: { x: 218, width: 124, height: 380 },
  bars: [
    { x: 24, width: 180, height: 30, lift: 300, tone: 'light' },
    { x: 24, width: 150, height: 30, lift: 244, tone: 'light' },
    { x: 24, width: 170, height: 30, lift: 188, tone: 'light' },
    { x: 24, width: 120, height: 30, lift: 132, tone: 'light' },
    { x: 24, width: 160, height: 30, lift: 76, tone: 'light' },
    { x: 376, width: 130, height: 30, lift: 20, tone: 'mid' },
  ],
},
```

**Out of scope:** how often a reasoning model admits a hint (claim 48), and whether larger models are more honest (claims 49 and 184).

**Acceptance Criteria:**
- Pulling the receipt changes nothing, and the list says so
- Nothing says that a model lies, or that its reasons are always wrong. The studies say that they can leave out the real one
- "Near misses hurt most" and "Will it stand its ground?" play as before

**Shipped:** 2027-01-01, `4c76758d` with the toy and the lesson, `7b50a039` with the boss. The user said that it ships. A screen reader hears "The model says" here (`868a6c41`).

---

### QUIZ-1449 · Send one request in six messages
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Depends on:** QUIZ-1444
**Discovered by:** filing E112, from the objective with the misconception "The same requirements lead to the same result, whether they arrive together
or one by one". The old title, "Lost across turns", gives the answer away.

**Value alone:** a player sees that the same request in pieces gives a different result each time.

**Work, the lesson** `lost-across-turns`:

```ts
title: 'One message or six?',
bet: { saidIn: 'Said in the middle of a long chat', belief: 'One message or six, it gets the same information.' },
play: {
    toy: 'find-the-target',
    study: 'In 2025, top models scored 39% lower on average when a task came in pieces over several messages. Mostly, they got less reliable.',
    claimId: 'prompting-58',
    note: 'The dots are made up. The study is real.',
},
decide: {
    who: 'Hana',
    ask: 'The AI plans the menu for our canteen. We send it our wishes all week, one by one, and 6 of 10 menus ignore one. What do we change?',
    job: {
        title: 'Ten canteen menus',
        unit: 'kept every wish',
        before: { label: 'One wish at a time', good: 4 },
        after: { label: 'All wishes in one message', good: 9 },
    },
    options: [
        {
            text: 'Point out the wish that it forgot, and ask again.',
            reply: 'It put the soup back and dropped the vegan dish. 6 of 10 menus still ignore something.',
        },
        {
            text: 'Collect the wishes, and send them all at once.',
            reply: '9 of 10 menus keep everything. It knows the whole week before it writes the first dish.',
            right: true,
        },
        {
            text: 'Have it confirm each wish before you send the next.',
            reply: 'It confirmed every single one. Then 6 of 10 menus ignored one anyway.',
        },
    ],
    walkedIn: 'It got the same information.',
    leaving: 'Collect the details first. Then put them all in one message.',
},
boss: {
    belief: 'It got the same information.',
    leaving: 'Collect the details first. Then put them all in one message.',
    excuses: ['I did tell it. Somewhere.', 'It said “Got it!” each time.', 'Just scroll up a bit.'],
},
prove: ['prompting-58', 'prompting-100'],
```

**The questions:** whose CSV export misses a requirement, what to send first in a new chat about a booking form, and how to help a report builder that ignores what
the user said.

**Work, the toy.** This is the largest change to a toy in this epic. `find-the-target.ts` is the only toy that still has the words of one lesson, so move the
words, the dots and the verdicts of `when-judges-agree-with-each-other` to a record by lesson id first. In that lesson the rings are the answer, and they come at the end. Here they stand there
from the start, because the middle is what the player asked for:

1. The player sends the request in one message. Ten dots land close together in the middle: the ten offsets of today, around `CENTER`
2. The ten dots go pale. The player puts the circle where they think the next ten will land, and sends the same request in six messages
3. Ten new dots land, at 318,452 · 352,505 · 140,250 · 560,180 · 620,560 · 210,700 · 470,760 · 90,520 · 450,330 · 300,130. Two are in the middle and eight are all over the field

| Where | Words |
|---|---|
| Headline before | Ten tries, one message. |
| Line under it | The middle is what you asked for. Each dot is one try at the same request. |
| First button | Send it in one message |
| Headline while aiming | Now send it in six. |
| Line under it | The same request, in six pieces. Put the circle where you think the next ten will land. |
| Second button | Send the six messages |
| Headline after | All over the place. |
| The circle is within 90 of the middle | You expected the same as before. Two landed in the middle, and eight didn't. |
| The circle is anywhere else | You expected them to miss. They did, but each in its own direction. |
| Line under each of them | After the first piece it guessed the rest, and it mostly stuck to its guess. |

- This lesson has no text on the drawing, so no label can cover a dot. The verdict says what the circle was
- The status line says `Two of ten tries landed in the middle. The other eight are spread over the whole field.` Before the end, a screen reader hears where the circle is, counted from the middle
- `Show me the answer` leaves the circle in the middle

**Tests:** `find-the-target.test.ts`: two of the ten new dots within 60 of the middle and eight more than 150 away, and the verdict for a circle at the middle, 90 from it and 91 from it.
`find-the-target-toy.test.ts`: the three headlines of this lesson, the rings from the start, and none of the new dots before the second button. The tests of the first lesson
pass with no change to what they expect.

**Boss shape.** Six pieces that don't belong together:

```ts
'lost-across-turns': {
  face: { x: 218, width: 124, height: 370 },
  bars: [
    { x: 20, width: 74, height: 34, lift: 320, tone: 'light' },
    { x: 474, width: 74, height: 34, lift: 280, tone: 'mid' },
    { x: 118, width: 74, height: 34, lift: 190, tone: 'mid' },
    { x: 366, width: 74, height: 34, lift: 170, tone: 'light' },
    { x: 34, width: 74, height: 34, lift: 60, tone: 'light' },
    { x: 452, width: 74, height: 34, lift: 40, tone: 'mid' },
  ],
},
```

**Also:** in `.claude/skills/writing-a-lesson/SKILL.md`, take out the sentence that only the target toy still has the words of one lesson.

**Out of scope:** rules that fade in a long chat (claims 60, 158 and 161), which `instructions-fade-over-turns` covers.

**Acceptance Criteria:**
- The circle can be placed with the mouse, a finger and the arrow keys, at 1280 px and at 390 px
- Before the second button nothing on the screen, and nothing that a screen reader hears, says where the next ten will land
- "When a grader repeats itself" plays as before, and its rings still come only at the end

**Shipped:** 2027-01-01, `2fa6bf74`, `ec5213e4` and `9c6ba7ac` with the toy and the lesson, `7b50a039` with the boss. The user said that it ships.

---

### QUIZ-1450 · Draw how far the tricks got them
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Depends on:** QUIZ-1444
**Discovered by:** filing E112, from the objective with the misconception "Skill at prompting means knowing the right roles and magic phrases."

**Value alone:** a player guesses how much prompting tricks helped a group of beginners, and sees the real number.

**Work, the lesson** `what-makes-someone-good-at-prompting`, which keeps its title:

```ts
title: 'What makes someone good at prompting',
bet: { saidIn: 'Said before a prompt course', belief: 'Learn the tricks, and you\'ll get better answers.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2024, 30 beginners were split at random. Training in clear requirements made their prompts 20% better. Training in prompting tricks made them 1% better.',
    claimId: 'prompting-132',
    note: 'Nothing here is made up. Both numbers come from one small study of beginners.',
},
decide: {
    who: 'Ada',
    ask: 'I bought 50 magic prompts for our meeting notes. 7 of 10 summaries still leave out something that a person promised to do. Which one do I try next?',
    job: {
        title: 'Ten meetings',
        unit: 'had every promise',
        before: { label: 'With a magic prompt', good: 3 },
        after: { label: 'With a list of what to include', good: 9 },
    },
    options: [
        {
            text: '“Take a deep breath, and think step by step.”',
            reply: 'It took longer. 7 of 10 summaries still leave out a promise.',
        },
        {
            text: '“You\'re an assistant with 20 years of experience.”',
            reply: 'They read very well now. 7 of 10 still leave out a promise.',
        },
        {
            text: 'None. Write down what a summary has to contain.',
            reply: '9 of 10 now say who does what, and by when. I\'d never told it that I wanted that.',
            right: true,
        },
    ],
    walkedIn: 'It\'s all about the tricks.',
    leaving: 'Say exactly what you need. No trick can say it for you.',
},
boss: {
    belief: 'It\'s all about the tricks.',
    leaving: 'Say exactly what you need. No trick can say it for you.',
    excuses: ['But I have a whole list of them.', 'Everybody online uses this one.', 'I forgot the magic word.'],
},
prove: ['prompting-132', 'prompting-134'],
```

**The questions:** which change makes a function round the way finance wants, why Ines gets a better query than Sam, and why 200 rewrites didn't bring back an end date.

**Work, the toy.** `draw-your-guess.ts` holds its drawings by lesson id, and the one with GPT-4 in June already stands on the ground. This one works the same way, on a smaller scale:

- From the start a bar shows the other group: `20%`, with the caption `Clear requirements`. Beside it stands the bar of the player, with the caption `Tricks`. It starts at 20 too
- The slider goes from 0 to 40, one press of an arrow key moves it by 1, and the chart is as high as the one of June. So `--above` is 40 here, and one percent is 2.5 times as high. Both move into
  the drawing's data
- After the reveal the real bar stands between the two, at 1, and the guess stays as an outline. A bar of 1 is only a few pixels high, so its number has to be easy to see
- The classes for the bars are named `march` and `june`. Rename them for what they do, such as `given` and `answer`, and use them for both lessons

| Where | Words |
|---|---|
| Headline before | Draw the tricks. |
| Line under it | Thirty beginners were split at random. Training in clear requirements made their prompts 20% better. How much did training in prompting tricks do? |
| Button | Show me the tricks |
| Headline after | 1%. |
| Guess of 20 or more | You drew 20%. The tricks sound better than they are. |
| Guess from 10 to 19 | You drew 15%. You had your doubts, and it was less than that. |
| Guess from 4 to 9 | You drew 6%. That's close, and it was even less. |
| Guess of 3 or less | You drew 2%. You didn't fall for it. |
| Line under each of them | A trick can't tell the model what you want. |
| Button to Decide | So what do you write? |

- The result for a screen reader: `Training in clear requirements made prompts 20% better. You drew 15% for prompting tricks. They made prompts 1% better.`

**Tests:** `draw-your-guess.test.ts`: the line for a guess of 40, 20, 19, 10, 9, 4, 3 and 0. `draw-your-guess-toy.test.ts`: the bar starts at 20, a key moves it by 1, and no `1%` is on the
screen or read out before the reveal.

**Boss shape.** Long lines at the top, and nothing under them:

```ts
'what-makes-someone-good-at-prompting': {
  face: { x: 218, width: 124, height: 390 },
  bars: [
    { x: 14, width: 190, height: 34, lift: 310, tone: 'light' },
    { x: 356, width: 190, height: 34, lift: 310, tone: 'light' },
    { x: 84, width: 120, height: 34, lift: 240, tone: 'mid' },
    { x: 356, width: 120, height: 34, lift: 240, tone: 'mid' },
    { x: 144, width: 60, height: 34, lift: 170, tone: 'light' },
    { x: 356, width: 60, height: 34, lift: 170, tone: 'light' },
  ],
},
```

**Out of scope:** prompts that a machine writes, in `machine-written-prompts`, and tricks that stop working on newer models, in `prompting-techniques-age`.

**Acceptance Criteria:**
- The chart works with the mouse, a finger and the arrow keys, at 1280 px and at 390 px
- Nothing says that tricks never work. The screen says that this is one small study of beginners
- "Did it save you time?" and "Is it still the same model?" play as before

**Shipped:** 2027-01-01, `cafd6fea` with the toy and the lesson, `7b50a039` with the boss. The user said that it ships. On a small phone the toy opens with its chart and its question on the screen (`f3090e61`).

---

## E113 — Four Sampling Lessons You Play

Filed on 2027-01-01. The user asked to turn the other four lessons of Sampling & Reproducibility, the first group of How LLMs
Work, into the new format. Its first lesson, "What temperature changes", already has it.

**What it delivers.** The first group that a new player meets is played from start to end. Each of the four gets a bet, a toy, a
call for a teammate and a boss with three questions. The five lessons of the group use five different toys.

**The measure.** The user plays the group in order, and says which of the four ship. No model scores a lesson.

**Decisions (2027-01-01):**
- The decisions of E111 hold here: a story builds the toy's words, the lesson and the boss together, the words of a toy stay in the toy's own
  `.ts` file, and an old lesson keeps its `id` and its `claimIds`.
- The four already have a boss, from E110, with five questions and ten bars. A played lesson has three questions, so each boss gets six
  bars and three excuses. Its look stays the same.
- The beliefs are 1 and 2 of [`2026-12-31-next-played-lessons.md`](../notes/2026-12-31-next-played-lessons.md), and two new ones. Belief 4, "Nine of ten
  runs agree, so it must be true", would play just like "When a grader repeats itself". Belief 6, one temperature for a whole file, is partly right.
- No new toy.

| The belief | Story | Toy | Lesson |
|---|---|---|---|
| It's at zero, so it'll say the same thing every time. | QUIZ-1451 | stop-the-run | `temperature-zero-still-varies` |
| It passed on the first try, so it can do this. | QUIZ-1452 | draw-your-guess | `one-run-is-one-draw` |
| One try isn't enough? Give it a hundred. That's all it takes. | QUIZ-1453 | shield | `many-attempts-and-a-way-to-pick` |
| It wrote that straight out, so it was sure. | QUIZ-1454 | move-the-lens | `choosing-each-token` |

**What goes out of sight.** The old pages also cover the serving software that moves a score (claim 59), and how a word is picked from a list
(claims 115, 118 and 119). The claims stay in `claimIds` and the questions stay in the bank. Belief 5 of the note, "Same model, same settings, so we'll
get the same score", is free for a later lesson.

**What it does to QUIZ-1433.** That story asks the user to play five fights of five questions each. After this epic, all five have three. Nobody has to play the
old ones first, but the long fights are gone after this. Their code stays, because a lesson that is read can still get a boss.

### How to work a story of this epic

The steps and the six rules of "How to work a story of this epic" in E109 hold here, and so do steps 2 to 5 of the same part in E111. These
things are different:

1. The stories don't depend on each other or on E112, and can be built side by side, each in its own worktree and branch. They all change
   `llm-fundamentals.ts`, `bosses.ts` and one line of counts in `domain/tests/lessons.test.ts`, where the second to the fifth number go from 5 to 3. Expect small
   conflicts there, and keep both sides.
2. E112 adds to three of the same toy files. Don't work on two stories with the same toy at once: 1452 and 1450, 1453 and 1446, 1454 and 1445.
3. When stories are built side by side, don't commit `server/src/domain/dist/` or `server/public/` on their branches. Build once after the merge.
   The same goes for looking at the screens, because the app needs port 3000.
4. Replace the boss of the old lesson in `bosses.ts`, and don't add a second one.
5. Each story has a test that its answer isn't on the screen, and isn't read out, before the end.
6. The three questions that a story names are the ones that the app asked on 2027-01-01. Check that they are still the ones you get.
7. A fresh agent reads each sentence beside its row in `docs/research/practice/llm_fundamentals.md`. Then the user plays the lesson. Only the
   user decides that it ships.

The epic closes after its stories are done or skipped, and after an `adversarial-pr-review` of its whole diff.

### QUIZ-1451 · Stop it when a word changes

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2027-01-01, `57ffa129` with the toy, the lesson and the boss. The user said that it ships. The wrong reply about a fixed seed now says that 4 of 10 still don't match, because no claim says that a seed helps.

**Depends on:** nothing
**Discovered by:** the user, who asked for the rest of this group. The belief is number 1 of the note. The old title, "Temperature zero still varies", gives the
answer away.

**Value alone:** a player watches the same question get a different answer at temperature 0, and sees that one changed word changes the rest.

**Work, the lesson** `temperature-zero-still-varies`:

```ts
title: 'The same question, twice',
bet: { saidIn: 'Said about temperature 0', belief: 'It\'s at zero, so it\'ll say the same thing every time.' },
play: {
    toy: 'stop-the-run',
    study: 'Three studies from 2023 to 2026 sent models the same request again and again at temperature 0. The answers varied less, but they still varied.',
    claimId: 'llm_fundamentals-08',
    note: 'The answers here are made up. The studies are real.',
},
decide: {
    who: 'Greta',
    ask: 'When a customer complains about our bot, I ask it the same thing again at zero to see what they got. 4 of 10 times, it doesn\'t match. What do I do?',
    job: {
        title: 'Ten complaints',
        unit: 'had the exact answer',
        before: { label: 'Asked again at zero', good: 6 },
        after: { label: 'Saved when it was sent', good: 9 },
    },
    options: [
        {
            text: 'Save each answer when the bot sends it.',
            reply: 'Now I open the answer that the customer got. 9 of 10 were there, and the tenth was from before we saved them.',
            right: true,
        },
        {
            text: 'Give it a fixed seed, so that it repeats itself.',
            reply: 'It still doesn\'t repeat itself every time. 4 of 10 still don\'t match.',
        },
        {
            text: 'Ask three times, and take the answer that comes up most.',
            reply: 'All three often agree with each other. 4 of 10 still don\'t match what the customer got.',
        },
    ],
    walkedIn: 'Zero means the same answer every time.',
    leaving: 'Zero makes it steadier, not identical. Save any answer that you\'ll need again.',
},
boss: {
    belief: 'Zero means the same answer every time.',
    leaving: 'Zero makes it steadier, not identical. Save any answer that you\'ll need again.',
    excuses: ['But zero means zero.', 'It passed all week.', 'Nobody changed a line.'],
},
prove: ['llm_fundamentals-62', 'llm_fundamentals-08'],
```

**The questions:** which word is likeliest to change between two runs, why a test that compares word for word fails after a week, and why two essays
stay different after word 41.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id already. Here a run is the second answer to a question, and each step is one word of it. The first
answer stands beside the loop the whole time, where the job stands in the other lessons. Each answer has 12 words:

| | First answer, in full view | Second answer, one word at a time | Changes at |
|---|---|---|---|
| Run 1 | Your parcel left Lyon this morning and should reach you on Friday | Your parcel left Lyon this morning and *will arrive by Friday evening* | 8 |
| Run 2 | The museum opens at ten and closes at six on most days | The museum opens at ten and *stays open until six every day* | 7 |

- From the changed word on, no word is the same as the one in the same place in the first answer. A test checks that
- The good stop is the changed word itself, so `firstGoodStop`, `lastGoodStop` and `wrongStep` are 8 in run 1 and 7 in run 2. The name beside it is `New word`

| Where | Words |
|---|---|
| Headline before | Ask it again. |
| Line under it | Same question, still at temperature 0. Stop it if a word changes. |
| Before the first answer | Its first answer |
| Stopped too soon | Too soon. Every word was still the same. |
| Caught, run 1 | Caught it. It said “will”, and the first time it said “should”. |
| Caught, run 2 | Caught it. It said “stays”, and the first time it said “closes”. |
| Late, run 1 | It changed. Word 8 was different, and so was every word after it. |
| Late, run 2 | It changed. Word 7 was different, and now it's open every day. |
| Buttons | `Ask it again` in place of `Start the run`, `Ask something else` in place of `Run it again` |
| Big number | `1 word late`, `4 words late` |

- So three things move into the words of a lesson: the two buttons, and what a step is called. `lateUnit`, `loopLabel` and the status line say `word` here, and `step` in the
  other two lessons. `loopLabel` also says `went wrong` today. Here it says `Word 8 changed: New word.`

**Tests:** `stop-the-run.test.ts`: both runs have 12 words, the words match up to the change and never after it, and a stop at 7, 8 and 9 in run 1. `stop-the-run-toy.test.ts`: the
words of this lesson, and no `New word` on the screen or in the label while the run goes on. The other two lessons pass with no change to what they expect.

**Boss shape.** The same on both sides, but for one bar, as today:

```ts
'temperature-zero-still-varies': {
  face: { x: 222, width: 116, height: 390 },
  bars: [
    { x: 30, width: 54, height: 120, tone: 'light' },
    { x: 476, width: 54, height: 120, tone: 'light' },
    { x: 92, width: 54, height: 200, tone: 'mid' },
    { x: 414, width: 54, height: 200, tone: 'mid' },
    { x: 154, width: 54, height: 290, tone: 'light' },
    { x: 352, width: 54, height: 262, tone: 'light' },
  ],
},
```

**Out of scope:** why it happens. Question 1 touches the cause, and `mid.ts` and `senior.ts` of the bank ask about the server (claim 57).

**Acceptance Criteria:**
- `/?lesson=temperature-zero-still-varies&step=2&track=ai-assisted-developer` opens with the first answer about the parcel
- The first answer and the new word can be read at the same time while the run goes on, at 1280 px and at 390 px
- Nothing says that temperature 0 does nothing. It does make answers vary less, and the study on the screen says so
- "How long to let it think" and the run with last year's config play as before

---

### QUIZ-1452 · Draw how often no two tries agreed

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2027-01-01, `57ffa129` with the toy, the lesson and the boss. The user said that it ships. The line under the verdict now says that the test results can differ. The study counted different results, not a pass that turned into a fail.

**Depends on:** nothing
**Discovered by:** the user, who asked for the rest of this group. The belief is number 2 of the note. The old title, "One run is one draw", gives the
answer away.

**Value alone:** a player finds out how little one passed test says about what a model can do.

**Work, the lesson** `one-run-is-one-draw`:

```ts
title: 'It passed the first time',
bet: { saidIn: 'Said after one good try', belief: 'It passed on the first try, so it can do this.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2023, ChatGPT got 829 coding tasks from three sets, more than once each, at its default settings. On 48 to 76% of them, depending on the set, no two tries had the same test results.',
    claimId: 'llm_fundamentals-10',
    note: 'Nothing here is made up. The study is about ChatGPT in 2023, so your model will have other numbers.',
},
decide: {
    who: 'Felix',
    ask: 'I tried two prompts for our recipe page, once each. The new one won, so I switched. Now 5 of 10 recipes are missing a step. How do I pick the better one?',
    job: {
        title: 'Ten recipes',
        unit: 'had every step',
        before: { label: 'The prompt that won once', good: 5 },
        after: { label: 'The prompt that won most often', good: 9 },
    },
    options: [
        {
            text: 'Try each one once more, and keep the winner.',
            reply: 'The new one won again, so I kept it. 5 of 10 recipes are still missing a step.',
        },
        {
            text: 'Read both prompts, and keep the clearer one.',
            reply: 'The new one is clearer, so I kept it. 5 of 10 recipes are still missing a step.',
        },
        {
            text: 'Run each one ten times, and count.',
            reply: 'The old one won by a lot. It just had one bad try. I switched back, and 9 of 10 recipes have every step.',
            right: true,
        },
    ],
    walkedIn: 'One run tells you how good it is.',
    leaving: 'One run is one draw. Run it a few times before you decide.',
},
boss: {
    belief: 'One run tells you how good it is.',
    leaving: 'One run is one draw. Run it a few times before you decide.',
    excuses: ['The demo went great.', 'I saw it work. Once.', 'Who has time for two runs?'],
},
prove: ['llm_fundamentals-10', 'llm_fundamentals-60'],
```

**The questions:** what can happen when you ask for the date parser a second time, what you get when you run the lost labeling job again, and what would show
whether Omar is right about the model.

**Work, the toy.** `draw-your-guess.ts` holds its drawings by lesson id, and the chart of GPT-4 in June already stands on the ground. This one is the same chart from 0 to 100, in
steps of 2. The player's bar starts at 0, because the belief says that a second try does the same:

- No bar is given. The caption of the player's bar is `No two alike`
- The answer is two bars, because the study had three sets of tasks: `48%` with the caption `Lowest set`, and `76%` with the caption `Highest set`. They stand where March and June stand in
  the other chart, and the guess stays as an outline beside them. The study has 47.56 and 75.76

| Where | Words |
|---|---|
| Headline before | Draw it. |
| Line under it | ChatGPT got the same coding task more than once, and each try was tested. On how many tasks did no two tries have the same test results? |
| Button | Show me the tests |
| Headline after | 48 to 76%. |
| Guess under 20 | You drew 10%. One good try says less than it seems to. |
| Guess from 20 to 46 | You drew 30%. You had your doubts, and it was more than that. |
| Guess from 48 to 76 | You drew 60%. That's right in the range. |
| Guess of 78 or more | You drew 90%. It wasn't quite that many. |
| Line under each of them | The same request can get different test results the next time. |
| Button to Decide | So how do you test it? |

- The result for a screen reader: `You drew 30%. On 48 to 76% of the coding tasks, depending on the set, no two tries had the same test results.`

**Tests:** `draw-your-guess.test.ts`: the line for a guess of 0, 18, 20, 46, 48, 76 and 78. `draw-your-guess-toy.test.ts`: the bar starts at 0, and no `48` or `76` is on the
screen or read out before the reveal. "Links a question keyed by a lesson claim to that lesson" in `domain/tests/lessons.test.ts` has the old title, so it gets the new one.

**Boss shape.** One giant, and stumps around it, as today:

```ts
'one-run-is-one-draw': {
  face: { x: 200, width: 160, height: 424 },
  bars: [
    { x: 12, width: 54, height: 30, tone: 'mid' },
    { x: 494, width: 54, height: 44, tone: 'light' },
    { x: 74, width: 54, height: 58, tone: 'light' },
    { x: 432, width: 54, height: 26, tone: 'mid' },
    { x: 136, width: 54, height: 46, tone: 'mid' },
    { x: 370, width: 54, height: 72, tone: 'light' },
  ],
},
```

**Out of scope:** the software that serves the model (claim 59). If QUIZ-1450 has renamed the classes of the bars, use the new names.

**Acceptance Criteria:**
- The bar at 0 is easy to find and to pull up, with the mouse, a finger and the arrow keys, at 1280 px and at 390 px
- Nobody can read the two bars as two models. The captions say that they are sets of tasks
- "Is it still the same model?" and "Did it save you time?" play as before

---

### QUIZ-1453 · Give it a hundred tries and nothing to pick with

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2027-01-01, `57ffa129` with the toy, the lesson and the boss. The user said that it ships. The last 30 tasks are now "not solved", not "wrong". In the study no try passed on them, so the tests let no wrong answer out.

**Depends on:** nothing
**Discovered by:** the user, who asked for the rest of this group. The belief is the one of the boss that E110 drew for this lesson. The old title, "Many attempts and a way
to pick", gives the answer away.

**Value alone:** a player pays for a hundred tries, gets nothing for it, and then sees what a test does with the same tries.

**Work, the lesson** `many-attempts-and-a-way-to-pick`:

```ts
title: 'One more try',
bet: { saidIn: 'Said after a failed try', belief: 'One try isn\'t enough? Give it a hundred. That\'s all it takes.' },
play: {
    toy: 'shield',
    study: 'In 2021, a model called Codex solved 28.8% of a set of coding problems with one try. With 100 tries, and tests to find one that works, it solved 70.2%.',
    claimId: 'llm_fundamentals-11',
    note: 'The first and the last round use the numbers of the study. The round in the middle is made up.',
},
decide: {
    who: 'Ines',
    ask: 'The AI plans the shifts for our café. I ask for ten plans and take the last one, but 6 of 10 weeks still break a rule about days off. Do I ask for more?',
    job: {
        title: 'Ten weeks of shifts',
        unit: 'kept every rule',
        before: { label: 'Ten plans, and I take the last', good: 4 },
        after: { label: 'Ten plans, and the rules pick', good: 9 },
    },
    options: [
        {
            text: 'Yes. Ask for fifty, and take the last one.',
            reply: 'That took all morning. 6 of 10 weeks still break a rule.',
        },
        {
            text: 'No. Check each plan against the rules, and keep one that passes.',
            reply: '9 of 10 weeks are fine now. In the tenth, no plan passed, so I did that one by hand.',
            right: true,
        },
        {
            text: 'No. Ask it which of the ten plans it likes best.',
            reply: 'It liked one with nobody in on Sunday. 6 of 10 weeks still break a rule.',
        },
    ],
    walkedIn: 'More tries are all it takes.',
    leaving: 'More tries aren\'t enough. You need a way to pick the good one.',
},
boss: {
    belief: 'More tries are all it takes.',
    leaving: 'More tries aren\'t enough. You need a way to pick the good one.',
    excuses: ['Twenty more. I can feel it.', 'It was so close last time.', 'Ten of them said the same thing.'],
},
prove: ['llm_fundamentals-11', 'llm_fundamentals-116', 'llm_fundamentals-75'],
```

**The questions:** why 20 more tries can get you a working parser, how a small model with 16 tries can beat a large one, and what ten matching answers about a
bridge show.

**Work, the toy.** `shield.ts` holds its words by lesson id already, so this is a new entry and no new code. Each dot is one of 100 coding tasks, and a dot inside is a task
with no working answer. Rounds 1 and 3 are the numbers of the study, rounded:

| Round | `Inside` | Headline | Line | Button before it |
|---|---|---|---|---|
| One try | 71 | 71 went out wrong. | One try at each of 100 coding tasks. 29 of them worked. | Solve 100 tasks |
| 100 tries, and luck picks | 71 | Still 71 wrong. | It wrote 100 answers to each task, and you took one without looking. That's no better than one try. | Give it 100 tries each |
| 100 tries, and tests pick | 30 | 30 still not solved. | Your tests went through the same 100 tries, and found one that works for 41 more tasks. For the other 30, no try passed. | Let your tests pick |

- Before the first round: the headline `Solve 100 tasks.`, with "You ask a model for code, and send out what it writes."
- The rows of dots inside: `[3, 8, 8, 8, 8, 8, 8, 8, 6, 4, 2]` from -112 at 29 by 24 for both rounds of 71, and `[4, 7, 7, 6, 4, 2]` from -70 at 33 by 32 for the 30. They fit in
  the core
- Outside: 29 in the inner ring twice, then 32 in the inner ring and 38 in the outer one
- The label of the gate is `The tests go here` in round 2 and `The tests` in round 3
- The table says `71 not solved`. Its caption is `Tasks with no working answer, out of 100`
- The status line says `71 of 100 tasks got no working answer.` The drawing says `A shield with 71 unsolved tasks inside it. The other 29 tasks got one that works.`
- The line beside the study is "If no try passes, the tests can't give you one."

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, the first two rounds have the same count, and all dots stay in the core. `shield-toy.test.ts`: the three headlines,
and nothing that says how round 3 ends before it.

**Boss shape.** A crowd that watches the player, as today:

```ts
'many-attempts-and-a-way-to-pick': {
  face: { x: 226, width: 108, height: 300 },
  isWatching: true,
  bars: [
    { x: 16, width: 54, height: 196, tone: 'light' },
    { x: 490, width: 54, height: 204, tone: 'light' },
    { x: 84, width: 54, height: 222, tone: 'light' },
    { x: 422, width: 54, height: 190, tone: 'light' },
    { x: 152, width: 54, height: 234, tone: 'light' },
    { x: 354, width: 54, height: 212, tone: 'light' },
  ],
},
```

**Out of scope:** a vote between the tries. It helps when an answer can be checked, as in math (claim 117), and not when it can't (claim 75), so the lesson mustn't say that a vote never works.

**Acceptance Criteria:**
- The dots of round 2 land again, so a player sees that something ran, although the picture ends up the same
- The screen says which round is made up
- "Orders hidden in an email" and "When it doesn't know" play as before

---

### QUIZ-1454 · Find the line that it almost wrote another way

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2027-01-01, `57ffa129` with the toy, the lesson and the boss. The user said that it ships.

**Depends on:** nothing
**Discovered by:** the user, who asked for the rest of this group. The belief behind "Choosing each token" in E110, "How it picks a word doesn't matter", leads to the same advice
as the first lesson of the group: turn the temperature down where one odd word breaks things. So this lesson takes another finding, about where the doubt is (claim 120).

**Value alone:** a player learns where in a piece of code the model had a real choice to make, and that the code itself doesn't show it.

**Work, the lesson** `choosing-each-token`:

```ts
title: 'Was it sure of that line?',
bet: { saidIn: 'Said about generated code', belief: 'It wrote that straight out, so it was sure.' },
play: {
    toy: 'move-the-lens',
    study: 'In a 2023 study of models that write code, most of the doubt was about a few tokens at the start of a block.',
    claimId: 'llm_fundamentals-120',
    note: 'The scripts and the percentages are made up. The study is real.',
},
decide: {
    who: 'Pavel',
    ask: 'The AI wrote our sales report script ten times. 6 of 10 load the whole file at once and run out of memory. The others go line by line. How do I get that every time?',
    job: {
        title: 'Ten report scripts',
        unit: 'ran to the end',
        before: { label: 'It chose how to start', good: 4 },
        after: { label: 'We wrote the first line of the loop', good: 9 },
    },
    options: [
        {
            text: 'Turn the temperature down, so that it stops guessing.',
            reply: 'They\'re nearly all the same now. 8 of 10 load the whole file.',
        },
        {
            text: 'Turn the temperature up, so that it looks at more ways.',
            reply: 'It found some new ways. Two of them didn\'t even start, and five still ran out of memory.',
        },
        {
            text: 'Write the first line of the loop, and let it go on from there.',
            reply: '9 of 10 ran. I made the one hard choice, and it did the rest. The tenth had the wrong column name.',
            right: true,
        },
    ],
    walkedIn: 'It was sure of every line.',
    leaving: 'In code, a lot of the doubt sits where a block starts. Make that choice yourself.',
},
boss: {
    belief: 'It was sure of every line.',
    leaving: 'In code, a lot of the doubt sits where a block starts. Make that choice yourself.',
    excuses: ['It didn\'t stop once.', 'I saw no question mark.', 'It even wrote a comment.'],
},
prove: ['llm_fundamentals-120'],
```

**The questions:** where a higher temperature gives you another way to solve it that still runs, why the same rule may not work for poems, and which 5 words in 100 a stronger model
should write.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id already, so this is a new entry and no new code. Its two files are two scripts of 14 lines in plain words, and the line with the
"bug" is the one where the model had two good ways to go on:

| Line | Script 1 | Script 2 |
|---|---|---|
| 1 | Take the name of the file | Take the list of orders |
| 2 | Open the file | Copy the list |
| 3 | Make an empty list | Look up today's date |
| 4 | Set the total to zero | Set the count to zero |
| 5 | Skip the first line | Open a new report |
| 6 | *For each line in the file* | Write the title |
| 7 | Cut the line at the commas | Write the date |
| 8 | **Turn the price into a number** | Leave a line empty |
| 9 | Add the price to the total | *While there are orders left* |
| 10 | Put the line in the list | Take the first order |
| 11 | Close the file | Write down its number |
| 12 | **Round to two decimals** | Add one to the count |
| 13 | **Sort the list by date** | Write the count |
| 14 | Show the total | Save the report |

Lines in bold have the flag `Looks hard`. The line in italics is the one with the doubt.

- What the lens shows: `It almost loaded the whole file at once: 41% to 39%.` on line 6 of script 1, `It almost wrote “For each order”: 38% to 36%.` on line 9 of script 2, and
  `It was almost sure of each word.` on every other line. A flagged line shows that too (`isFlagEmpty`)
- This is the first use of the lens where the first round helps with the second. Both answers are the line where a loop starts

| Where | Script 1 | Script 2 |
|---|---|---|
| Headline before | Was it sure of all this? | Was it sure of all this? |
| Line under it | The AI wrote this script. A teammate flagged three lines that look hard. You have time to look at five. | No flags this time. You have time to look at five. |
| Found | The loop starts here. It had two good ways to go on, and it picked one. | The same line |
| Missed, with looks at flags only | Those lines look hard, but it hardly had a choice there. Where the loop starts, it had two. | |
| Missed otherwise | The loop starts here. It had two good ways to go on, and nothing in the script shows it. | The same line |
| Buttons | `Stop looking`, then `Try another script` | `Stop looking` |

- A screen reader calls the lines `The script`

**Tests:** `move-the-lens.test.ts`: line 6 and line 9 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, a flagged line that shows `It was almost sure of each
word.`, and no `loop` and no percentage on the screen before the end or a look at the right line.

**Boss shape.** The likeliest word first, and the others in their order, as today:

```ts
'choosing-each-token': {
  face: { x: 6, width: 116, height: 400 },
  bars: [
    { x: 492, width: 54, height: 26, tone: 'light' },
    { x: 422, width: 54, height: 56, tone: 'mid' },
    { x: 352, width: 54, height: 100, tone: 'light' },
    { x: 282, width: 54, height: 160, tone: 'mid' },
    { x: 212, width: 54, height: 230, tone: 'light' },
    { x: 142, width: 54, height: 312, tone: 'mid' },
  ],
},
```

**Out of scope:** the names and the settings of the ways to pick a word. A player of this lesson mostly can't set them.

**Acceptance Criteria:**
- Nothing says that a line with doubt is wrong, or that a line without it is right. The study measured doubt, and not mistakes
- Nothing says that every block starts with a hard choice, or that code is the same as other text
- "Starting from an AI review" and "Is that package real?" play as before

---

## E114 — The Rest Of How LLMs Work You Play

Filed on 2027-01-01. The user asked to upgrade every lesson of How LLMs Work that still has the old format. Eleven of its 29 lessons are played
since E109, E111 and E113. These are the other 18.

**What it delivers.** The first subject that a new player meets is played from start to end. Each of the 18 gets a bet, a toy, a call for a teammate and a boss
with three questions.

**The measure.** The user plays each group when it is done, and says which lessons ship. No model scores a lesson.

**Decisions (2027-01-01):**
- The decisions of E111 hold here: a story builds the toy's words, the lesson and the boss together, the words of a toy stay in the toy's own `.ts` file, and an old
  lesson keeps its `id` and its `claimIds`.
- No new toy. Each of the seven gets two to four more lessons, and no group has the same toy twice, apart from Hallucination & Fabrication. That one has six lessons, and
  its two with the shield and its two with the lens are not next to each other.
- Twelve of the beliefs come from [`2026-12-31-next-played-lessons.md`](../notes/2026-12-31-next-played-lessons.md). The note found no good belief for the other six
  lessons, so those are new or narrower: QUIZ-1459, QUIZ-1464, QUIZ-1468, QUIZ-1469, QUIZ-1474 and QUIZ-1476. **Look at these six first.** A story whose belief
  doesn't convince the user is skipped, and its lesson stays as it is.
- The user chose to build all 18 before playing any. They are built, and two fresh readers checked every sentence beside its row. The user
  said on 2027-01-01 that all 18 ship. The [review](../notes/2027-01-01-e114-adversarial-review.md) found no blocker, and QUIZ-1479 to QUIZ-1485 hold its findings. Only QUIZ-1484 is open. The log has the words that changed, under QUIZ-1461 to QUIZ-1476.

| The belief | Story | Toy | Lesson |
|---|---|---|---|
| **Tokens & Training** | | | |
| It miscounts letters because of its tokens. That's the whole story. | QUIZ-1459 | move-the-lens | `how-text-becomes-tokens` |
| It's a simple rule. It'll get that right every time. | QUIZ-1460 | stop-the-run | `likely-text-over-right-text` |
| It knows the fact, so I can ask it either way round. | QUIZ-1461 | draw-your-guess | `a-is-b-but-not-b-is-a` |
| We tested it, and it doesn't copy its training data. | QUIZ-1462 | shield | `memorized-or-generalized` |
| **Hallucination & Fabrication** | | | |
| Tell it our version number and it'll use the new calls. | QUIZ-1463 | shield | `code-for-an-old-api` |
| It gets nearly every call right, so nearly every file is fine. | QUIZ-1464 | draw-your-guess | `apis-your-project-does-not-have` |
| It has a DOI and a real author. That paper exists. | QUIZ-1465 | move-the-lens | `references-that-do-not-exist` |
| It gave me a whole page of reasons. It's right. | QUIZ-1466 | temperature | `what-the-reader-believes` |
| **Confidence & Calibration** | | | |
| It's 95% sure, so I'd trust it. | QUIZ-1467 | draw-your-guess | `how-sure-a-model-says-it-is` |
| The new version sounds much surer. It must be better. | QUIZ-1468 | pull-a-page | `probabilities-or-words` |
| Want to know how sure it is? Just ask it. | QUIZ-1469 | find-the-target | `better-signals-of-confidence` |
| **Self-Correction & Sycophancy** | | | |
| Ask it to double-check. It'll catch its own mistakes. | QUIZ-1470 | shield | `checking-its-own-work` |
| Thumbs-up are way up, so it's right more often. | QUIZ-1471 | temperature | `where-agreement-comes-from` |
| It said sorry and changed its answer, so I was right. | QUIZ-1472 | stop-the-run | `pushback-across-turns` |
| Let the copies argue it out. The best answer wins. | QUIZ-1473 | find-the-target | `debating-models` |
| **Model Versions & Scale** | | | |
| Zero out of ten. It's not even close. | QUIZ-1474 | find-the-target | `abilities-that-seem-to-jump` |
| It's the big model. It'll tell me when it's guessing. | QUIZ-1475 | shield | `bigger-is-not-better-at-everything` |
| It thinks now, so it'll ignore what doesn't matter. | QUIZ-1476 | pull-a-page | `where-reasoning-models-break` |

**What goes out of sight.** An old lesson teaches three to five findings, and one that is played teaches one. Each story names what it leaves out. The claims stay in
`claimIds` and the questions stay in the bank. Question 4 of QUIZ-1412 asks the user what should happen to them.

**Do QUIZ-1455 first.** On a phone, the verdict of the shield and of the drawing toy can be out of sight. Seven stories here use one of the two.

### How to work a story of this epic

The steps and the six rules of "How to work a story of this epic" in E109 hold here, and so do steps 2 to 5 of the same part in E111. These
things are different:

1. Work on the branch `e114-rest-of-how-llms-work`, one group at a time, in the order of the table. Then the user plays that group.
2. The stories of one group don't depend on each other and can be built side by side, each in its own worktree and branch. They all change `llm-fundamentals.ts`, `bosses.ts`
   and the counts in `domain/tests/lessons.test.ts`. Expect small conflicts there, and keep both sides.
3. Don't work on two stories with the same toy at once. In Hallucination & Fabrication, no two of these four share one.
4. When stories are built side by side, don't commit `server/src/domain/dist/` or `server/public/` on their branches. Build once after the merge.
   The same goes for looking at the screens, because the app needs port 3000.
5. An old lesson of these groups has no boss of its own yet, so each story adds one to `bosses.ts`.
6. Each story has a test that its answer isn't on the screen, and isn't read out, before the end.
7. The three questions that a story names are the ones that the app asked on 2027-01-01. Check that they are still the ones you get.
8. A fresh agent reads each sentence beside its row in `docs/research/practice/llm_fundamentals.md`. Then the user plays the lesson. Only the
   user decides that it ships.

The epic closes after its stories are done or skipped, and after an `adversarial-pr-review` of its whole diff.

### QUIZ-1459 · Find the word that it can't count

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 21 of the note, which is partly right: tokens do matter for sums and for work on single letters. The belief here is only the wrong half, that they are the whole story. It needs no new toy.

**Value alone:** a player gives the model each letter on its own, and sees it lose count anyway.

**Work, the lesson** `how-text-becomes-tokens`:

```ts
title: 'Can it count letters?',
bet: { saidIn: 'Said about a silly mistake', belief: 'It miscounts letters because of its tokens. That\'s the whole story.' },
play: {
    toy: 'move-the-lens',
    study: 'Two sets of tests from 2025 and 2026 looked at how models miscount letters. The mistakes went with how hard the count is, as in a long word or with a letter that repeats, more than with how common the word or its tokens are.',
    claimId: 'llm_fundamentals-14',
    note: 'The counts here are made up. The studies are real.',
},
decide: {
    who: 'Iris',
    ask: 'The AI counts the letters for each shop sign, so that I can order them. I already put a space between the letters, and 5 of 10 orders still come up short. What now?',
    job: {
        title: 'Ten shop signs',
        unit: 'had enough letters',
        before: { label: 'Counted in one go', good: 5 },
        after: { label: 'Numbered one by one', good: 9 },
    },
    options: [
        {
            text: 'Have it write the letters in a list and number each one.',
            reply: 'Now I can see it count. 9 of 10 signs had enough letters, and on the tenth I had the name wrong.',
            right: true,
        },
        {
            text: 'Put a dash between the letters, so that each one stands alone.',
            reply: 'They already stood alone. 5 of 10 orders are still short.',
        },
        {
            text: 'Ask for the count three times, and take the one that comes up most.',
            reply: 'On the long names it gave me the same wrong number three times. 5 of 10 are still short.',
        },
    ],
    walkedIn: 'It\'s all the tokens.',
    leaving: 'A letter that repeats is hard to count, too. Make it number them one by one.',
},
boss: {
    belief: 'It\'s all the tokens.',
    leaving: 'A letter that repeats is hard to count, too. Make it number them one by one.',
    excuses: ['It only sees chunks.', 'Everybody knows that.', 'Blame the tokens!'],
},
prove: ['llm_fundamentals-14'],
```

**The questions:** why "independence" is harder than "step", which kind of word a model miscounts, and what it means that spaces don't fix it.

**Work, the toy.** Two lists of 14 words, and the line with the "bug" is the word that the model miscounts:

| | List 1 | List 2 |
|---|---|---|
| Words, in order | garden (d), market (k), **zephyr** (z), planet (p), lemon (l), **quixotic** (o), basket (b), forest (f), candle (c), *beekeeper* (e), **gherkin** (k), north (t), doctor (d), winter (w) | kitchen (k), orange (g), purple (l), *assessments* (s), silver (v), button (b), castle (c), monday (m), island (d), rocket (k), pencil (n), yellow (y), tunnel (t), blanket (b) |
| Flagged, in bold | `Rare word`, three times | None |
| Miscounted, in italics | Line 10: `It says 4. There are 5.` | Line 4: `It says 4. There are 5.` |

- A line reads `beekeeper, the e’s`. In every other word the letter comes once, so the two with the repeated letter are the only hard ones
- What the lens shows on every other line, a flagged one too: `It counted right.` So `isFlagEmpty` is set

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | Which one did it miscount? | Which one did it miscount? |
| Line under it | You typed each word with a space between its letters. A teammate flagged three rare words. You have time to check five. | No flags this time. You have time to check five. |
| Found | The letter comes back again and again, and it lost count. | The same line |
| Missed, with looks at flags only | It counted the rare words right. It lost count where a letter comes back. | |
| Missed otherwise | It's an ordinary word. But the letter comes back five times, and it lost count. | The same line |
| Buttons | `Stop looking`, then `Try another list` | `Stop looking` |

**Tests:** `move-the-lens.test.ts`: line 10 and line 4 found, and missed in both ways. Count the letters of both words in the test, so that nobody can change a word and leave the 5. `move-the-lens-toy.test.ts`: the words of this lesson, and a flagged line that shows `It counted right.`

**Boss shape.** Short and long words, like the list of the toy:

```ts
'how-text-becomes-tokens': {
  face: { x: 218, width: 124, height: 372 },
  bars: [
    { x: 30, width: 54, height: 110, tone: 'light' },
    { x: 476, width: 54, height: 150, tone: 'light' },
    { x: 92, width: 54, height: 250, tone: 'mid' },
    { x: 414, width: 54, height: 210, tone: 'mid' },
    { x: 154, width: 54, height: 90, tone: 'light' },
    { x: 352, width: 54, height: 130, tone: 'light' },
  ],
},
```

**Out of scope:** grouping the digits of a number (claim 12). It works, and the old page taught it, so this lesson must not say that tokens never matter.

**Acceptance Criteria:**
- `/?lesson=how-text-becomes-tokens&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- A player who checks only the rare words misses `beekeeper`, and reads why
- Nothing says that tokens have no effect
- The lessons about packages, prompts, scripts and the AI review play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1460 · Stop it when it writes what it expects

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 22 of the note. The note has it with draw-your-guess, which shows a number and no reason. Here the player sees the reason.

**Value alone:** a player watches a model follow a simple rule, until the right word is an odd one.

**Work, the lesson** `likely-text-over-right-text`:

```ts
title: 'One simple rule',
bet: { saidIn: 'Said about an easy job', belief: 'It\'s a simple rule. It\'ll get that right every time.' },
play: {
    toy: 'stop-the-run',
    study: 'In 2024, GPT-4 decoded messages in a simple cipher. It was right 51% of the time when the answer was a common sentence, and 13% when it was an unusual one.',
    claimId: 'llm_fundamentals-40',
    note: 'The messages here are made up. The study is real.',
},
decide: {
    who: 'Theo',
    ask: 'The AI moves the surname to the front on our guest lists. It was perfect on the ten names that I tried. Now 5 of 10 lists have a rare name changed into a common one. What do I do?',
    job: {
        title: 'Ten guest lists',
        unit: 'kept every name',
        before: { label: 'The AI moves the names', good: 5 },
        after: { label: 'A script moves them', good: 9 },
    },
    options: [
        {
            text: 'Explain the rule again, with more examples.',
            reply: 'It knew the rule. It still turned Mr. Smitt into Mr. Smith, and 5 of 10 lists are wrong.',
        },
        {
            text: 'Ask it to read each list again before it sends it.',
            reply: 'It said that the names looked fine. They did. 5 of 10 lists are still wrong.',
        },
        {
            text: 'Let a small script move the names.',
            reply: 'The script does the same thing to each name, odd or not. 9 of 10 lists are right, and the tenth had a name missing from the start.',
            right: true,
        },
    ],
    walkedIn: 'A simple rule works every time.',
    leaving: 'It leans toward what sounds likely. Try a rule on odd text before you trust it.',
},
boss: {
    belief: 'A simple rule works every time.',
    leaving: 'It leans toward what sounds likely. Try a rule on odd text before you trust it.',
    excuses: ['A child could do this.', 'It did the first ten right.', 'Who talks like that, anyway?'],
},
prove: ['llm_fundamentals-40'],
```

**The questions:** which of two scrambled lines is easier, why the message about the report comes out right, and why 60 against 45 percent doesn't show the better decoder.

**Work, the toy.** `unit` is `word`, as in "The same question, twice". The model decodes a message in which each letter moved three places, and each step is one word of what it writes.
What the message really says stands beside the loop the whole time, where the first answer stands in that lesson. Each has 12 words:

| | What the message says | What the model writes, one word at a time | Changes at |
|---|---|---|---|
| Run 1 | Please water the piano before you feed the calendar on Sunday morning | Please water the *plants* before you feed the *cat* on Sunday morning | 4 |
| Run 2 | On Monday morning at nine bring the loud ladder to the bakery | On Monday morning at nine bring the *fresh bread* to the bakery | 8 |

- The good stop is the first changed word, so `firstGoodStop`, `lastGoodStop` and `wrongStep` are 4 in run 1 and 8 in run 2. The name beside it is `Likely word`
- Some later words match again, and here that is meant to be so. The rule that nothing matches after the change belongs to the other lesson

| Where | Words |
|---|---|
| Headline before | Watch it decode. |
| Line under it | Each letter moved three places. Stop it if it writes a word that isn't in the message. |
| Before the message | What the message says |
| Stopped too soon | Too soon. Every word was right so far. |
| Caught, run 1 | Caught it. People water plants. The message says “piano”. |
| Caught, run 2 | Caught it. Most people bring bread. The message says “loud ladder”. |
| Late, run 1 | It wrote “plants”. The message says “piano”, and that's an odd thing to water. |
| Late, run 2 | It wrote “fresh bread”. The message says “loud ladder”, and nobody expects that. |
| Buttons | `Start decoding`, then `Decode another one` |

**Tests:** `stop-the-run.test.ts`: both runs have 12 words, every word before the change is right, and the word at the change is wrong. `stop-the-run-toy.test.ts`: the words of this lesson, and no `Likely word` on the screen or in the label while the run goes on.

**Boss shape.** Five bars that say what you expect, and one that is odd:

```ts
'likely-text-over-right-text': {
  face: { x: 218, width: 124, height: 384 },
  bars: [
    { x: 30, width: 54, height: 240, tone: 'light' },
    { x: 476, width: 54, height: 240, tone: 'light' },
    { x: 92, width: 54, height: 240, tone: 'mid' },
    { x: 414, width: 54, height: 70, tone: 'mid' },
    { x: 154, width: 54, height: 240, tone: 'light' },
    { x: 352, width: 54, height: 240, tone: 'light' },
  ],
},
```

**Out of scope:** checking a summary against its source (claim 103) and popular myths (claim 70). Both are good ideas for later lessons.

**Acceptance Criteria:**
- `/?lesson=likely-text-over-right-text&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The message and the newest word can be read at the same time while the run goes on, at 1280 px and at 390 px
- Nothing says that familiar text always comes out right. It was 51%
- "The same question, twice", "How long to let it think" and the run with last year's config play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1461 · Draw how often it knew it the other way round

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 19 of the note. The old title gives the answer away.

**Value alone:** a player finds out that a model can know a fact from one side only.

**Work, the lesson** `a-is-b-but-not-b-is-a`:

```ts
title: 'Ask it the other way round',
bet: { saidIn: 'Said after a right answer', belief: 'It knows the fact, so I can ask it either way round.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2023, GPT-4 named a celebrity\'s parent 79% of the time. Given the parent, it named the celebrity 33% of the time.',
    claimId: 'llm_fundamentals-97',
    note: 'These are the numbers of the study.',
},
decide: {
    who: 'Yusuf',
    ask: 'We trained a model on our phone list. Give it a name and it knows the number. Give it a number and it gets the name wrong 7 times out of 10. What do we do?',
    job: {
        title: 'Ten phone numbers',
        unit: 'got the right name',
        before: { label: 'From memory', good: 3 },
        after: { label: 'With the list in the prompt', good: 9 },
    },
    options: [
        {
            text: 'Train it on the same list for twice as long.',
            reply: 'It knows every number by heart now. From number to name, 7 of 10 are still wrong.',
        },
        {
            text: 'Put the list in the prompt, and ask it there.',
            reply: 'It reads the line and gives me the name. 9 of 10 were right, and the tenth has left the company.',
            right: true,
        },
        {
            text: 'Train a bigger model on the same list.',
            reply: 'It cost more, and it learned the list in the same direction. 7 of 10 are still wrong.',
        },
    ],
    walkedIn: 'It knows it either way round.',
    leaving: 'It may know a fact from one side only. To ask from the other side, give it the text.',
},
boss: {
    belief: 'It knows it either way round.',
    leaving: 'It may know a fact from one side only. To ask from the other side, give it the text.',
    excuses: ['It\'s the same fact!', 'It knew that a minute ago.', 'Just turn the question around.'],
},
prove: ['llm_fundamentals-97', 'llm_fundamentals-99', 'llm_fundamentals-98'],
```

**The questions:** why the model misses "which code means gift wrap", what helps when you start from the actor's mother, and whether a model ten times larger fixes it.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. The chart stands on the ground:

- The bar that is there from the start: 79%, with `Asked for the parent` under it
- The bar that the player draws: `Asked for the celebrity`. It starts at 79, because that is what the belief says. From 0 to 100, one percent at a time
- The answer: 33%

| Where | Words |
|---|---|
| Headline before | Turn it around. |
| The question | GPT-4 could name a celebrity's parent 79% of the time. Now it gets the parent. How often did it name the celebrity? |
| Button | Ask for the celebrity |
| Headline after | 33%. |
| Takeaway | It had learned many of these facts from one side only. |
| Way on | So how do you ask? |

| The player drew | Line |
|---|---|
| 70 or more | It's the same fact, and it was much harder to reach from the other side. |
| 45 to 69 | You expected it to fall, and it fell further still. |
| 23 to 44 | That's close. Knowing one side often didn't give it the other. |
| 22 or less | It fell, but not that far. |

- Each line starts with `You drew 79%.`, as in the other lessons
- A screen reader hears `GPT-4 named the parent 79% of the time. You drew 79% for the celebrity. It named the celebrity 33% of the time.`

**Tests:** `draw-your-guess.test.ts`: the line at 70, 69, 45, 44, 23 and 22. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `33` on the screen or in the label before the button.

**Boss shape.** Tall on one side and low on the other, like a fact that works one way:

```ts
'a-is-b-but-not-b-is-a': {
  face: { x: 218, width: 124, height: 392 },
  bars: [
    { x: 30, width: 54, height: 300, tone: 'light' },
    { x: 476, width: 54, height: 80, tone: 'light' },
    { x: 92, width: 54, height: 260, tone: 'mid' },
    { x: 414, width: 54, height: 110, tone: 'mid' },
    { x: 154, width: 54, height: 330, tone: 'light' },
    { x: 352, width: 54, height: 130, tone: 'light' },
  ],
},
```

**Out of scope:** training in both directions, which helped in some studies (claim 98). Question 3 touches it.

**Acceptance Criteria:**
- `/?lesson=a-is-b-but-not-b-is-a&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The player sees 79% from the start, and 33% only at the end
- Nothing says that the model can never do it. It did it 33% of the time
- The other lessons that draw a bar play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1462 · Paste more until it copies

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 23 of the note, narrowed as it says there: this is about word for word copies, and not about what a high score means. The note has it with the temperature toy, which this group uses already.

**Value alone:** a player sees a check pass, and then sees the same model copy when it gets more text.

**Work, the lesson** `memorized-or-generalized`:

```ts
title: 'In its own words?',
bet: { saidIn: 'Said before a launch', belief: 'We tested it, and it doesn\'t copy its training data.' },
play: {
    toy: 'shield',
    study: 'In 2022, a study of several model families found that they repeat more of their training text word for word when the prompt holds more of it. Larger models repeat more, too.',
    claimId: 'llm_fundamentals-104',
    note: 'The counts here are made up. The study is real.',
},
decide: {
    who: 'Clara',
    ask: 'Our model helps cooks write recipes. I gave it ten titles from a famous cookbook, and it copied nothing. But cooks paste in half a page, and then 4 of 10 come out of that book. What now?',
    job: {
        title: 'Ten cooks',
        unit: 'got new words',
        before: { label: 'Tested with titles', good: 6 },
        after: { label: 'Tested with half a page', good: 9 },
    },
    options: [
        {
            text: 'Test it with half a page, and hold back what matches the book.',
            reply: 'We caught three before a cook saw them. 9 of 10 are new. The tenth was a list of spices from the book, and it got through.',
            right: true,
        },
        {
            text: 'Test it with more titles, so that we can be sure.',
            reply: 'I tried a hundred titles, and it copied nothing. For the cooks, 4 of 10 still come out of the book.',
        },
        {
            text: 'Tell it in the prompt that it mustn\'t copy.',
            reply: 'It said that it wouldn\'t. 4 of 10 still come out of the book.',
        },
    ],
    walkedIn: 'We tested it. It doesn\'t copy.',
    leaving: 'Test it with as much text as people will paste. More text brings out more of it.',
},
boss: {
    belief: 'We tested it. It doesn\'t copy.',
    leaving: 'Test it with as much text as people will paste. More text brings out more of it.',
    excuses: ['The test was green.', 'It said that it wrote it itself.', 'We checked last year!'],
},
prove: ['llm_fundamentals-104'],
```

**The questions:** why a longer paste brought out the real file, why a check with 20 words isn't enough, and why an old check says little about a larger model.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 well-known texts that were in the training data, and a dot inside is one
that the model went on with word for word. The rounds get worse, so `neverHolds` is set, as in "Eighty rules in one prompt":

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| The first line | 0 | None copied. | You gave it the first line of 100 texts. It went on in its own words. That was your test. | Run your test |
| The first paragraph | 22 | 22 copied. | Same model, same texts, and a bit more to go on. Now it finished 22 of them word for word. | Paste a paragraph of each |
| The first page | 71 | 71 copied. | With a whole page in front of it, it knew how most of them go on. | Paste a page of each |

- Before the first round: the headline `Make it copy.`, with "Your model has read these 100 texts. You want to know if it repeats them."
- The gate is labeled `Your test` in each round, and the drawing says `The line shows your test.`
- The table says `22 copied`. Its caption is `Texts that it copied word for word, out of 100`
- The status line says `It copied 22 of 100 texts word for word.` The drawing says `A shield with 22 copied texts inside it. The other 78 went on in new words.`
- The line beside the study is "A bigger model needs a new test."

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and all of them stay in the core or outside the shield. `shield-toy.test.ts`: the three headlines, and nothing that says how round 2 or 3 ends before it.

**Boss shape.** Bars in pairs, like a text and its copy:

```ts
'memorized-or-generalized': {
  face: { x: 218, width: 124, height: 376 },
  bars: [
    { x: 30, width: 54, height: 180, tone: 'light' },
    { x: 476, width: 54, height: 300, tone: 'light' },
    { x: 92, width: 54, height: 180, tone: 'mid' },
    { x: 414, width: 54, height: 300, tone: 'mid' },
    { x: 154, width: 54, height: 250, tone: 'light' },
    { x: 352, width: 54, height: 250, tone: 'light' },
  ],
},
```

**Out of scope:** what a high score on a quiz shows (claim 105), and facts that a model can recite and not answer about (claim 107).

**Acceptance Criteria:**
- `/?lesson=memorized-or-generalized&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Round 1 passes, and nothing on the screen warns the player that the next ones won't
- The screen says that the counts are made up
- The four older lessons with the shield play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1463 · Tell it the version and get the old call

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 8 of the note.

**Value alone:** a player types the version number, sees that nothing changes, and then sees what the docs do.

**Work, the lesson** `code-for-an-old-api`:

```ts
title: 'Which version is that?',
bet: { saidIn: 'Said after an update', belief: 'Tell it our version number and it\'ll use the new calls.' },
play: {
    toy: 'shield',
    study: 'In 2026, models wrote code for several versions of popular Python libraries. Naming the version in the prompt gave no benefit. The right documentation did.',
    claimId: 'llm_fundamentals-78',
    note: 'The counts here are made up. The study is real.',
},
decide: {
    who: 'Noor',
    ask: 'The AI writes scripts for our map tool, which has just moved to version 5. I put “version 5” in the prompt, and 6 of 10 scripts still crash on an old call. What do I write?',
    job: {
        title: 'Ten map scripts',
        unit: 'ran',
        before: { label: 'Told it “version 5”', good: 4 },
        after: { label: 'Gave it the docs', good: 9 },
    },
    options: [
        {
            text: 'Write “version 5 only, never version 4” in capitals.',
            reply: 'It agreed, in capitals. 6 of 10 scripts still crash on an old call.',
        },
        {
            text: 'Switch to this month\'s model. It\'ll know version 5.',
            reply: 'Most of the code it learned from is still version 4. 6 of 10 scripts still crash.',
        },
        {
            text: 'Paste in the version 5 docs for the calls that I need.',
            reply: '9 of 10 scripts ran. The tenth had one old call left, and I saw it when I ran it.',
            right: true,
        },
    ],
    walkedIn: 'It only needs the version number.',
    leaving: 'A version number doesn\'t show it the new calls. Paste in the docs, and run the code.',
},
boss: {
    belief: 'It only needs the version number.',
    leaving: 'A version number doesn\'t show it the new calls. Paste in the docs, and run the code.',
    excuses: ['I told it the version. Twice.', 'It said “Sure, version 5!”', 'It\'s the newest model there is.'],
},
prove: ['llm_fundamentals-79', 'llm_fundamentals-78', 'llm_fundamentals-77'],
```

**The questions:** why the assistant keeps writing `makeClient()`, why a line about version 3 doesn't help, and what would give the model the new name.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 calls to a library that changed, and a dot inside is a call from the
old version:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| No help | 80 | 80 old calls. | It learned from years of code that used the old version. | Ask for 100 calls |
| The version number | 80 | Still 80. | It knows what you want now. Nothing in the prompt shows what a new call looks like. | Add the version number |
| The new docs | 30 | 30 old calls. | Now it can read what the new calls look like. Some old ones still got in, so run the code. | Paste in the docs |

- Before the first round: the headline `Get the new calls.`, with "Your library has just changed. The AI writes 100 calls to it."
- The label of the gate is `The docs go here` in round 2 and `The docs` in round 3
- The table says `80 old calls`. Its caption is `Calls from the old version, out of 100`
- The status line says `80 of 100 calls came from the old version.` The drawing says `A shield with 80 old calls inside it. The other 20 are from the new version.`
- The line beside the study is "Docs help, but they don't catch every old call."

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and the first two rounds have the same count. `shield-toy.test.ts`: the three headlines, and nothing that says how round 3 ends before it.

**Boss shape.** High on the old side and low on the new one:

```ts
'code-for-an-old-api': {
  face: { x: 218, width: 124, height: 366 },
  bars: [
    { x: 30, width: 54, height: 290, tone: 'light' },
    { x: 476, width: 54, height: 120, tone: 'light' },
    { x: 92, width: 54, height: 240, tone: 'mid' },
    { x: 414, width: 54, height: 100, tone: 'mid' },
    { x: 154, width: 54, height: 190, tone: 'light' },
    { x: 352, width: 54, height: 80, tone: 'light' },
  ],
},
```

**Out of scope:** a call that looks the same and does something else (claim 81). It is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=code-for-an-old-api&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The dots of round 2 land again, so a player sees that something ran, although the picture ends up the same
- The lesson never says that docs fix everything
- The four older lessons with the shield play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1464 · Draw how many files had a mistake

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the note, which gives this lesson no belief of its own because 7 and 8 share it. This one is new, from claim 82. It is about how small mistakes add up.

**Value alone:** a player learns why code can look right line by line and still not run.

**Work, the lesson** `apis-your-project-does-not-have`:

```ts
title: 'Will the file run?',
bet: { saidIn: 'Said after a quick look', belief: 'It gets nearly every call right, so nearly every file is fine.' },
play: {
    toy: 'draw-your-guess',
    study: 'In a 2026 study, 84 of 100 AI-written files that use libraries had at least one mistake with a library, such as a wrong import path, an invented library or an old call.',
    claimId: 'llm_fundamentals-82',
    note: 'This is the number of the study. 100 files is a small sample.',
},
decide: {
    who: 'Kofi',
    ask: 'The AI writes scripts for our label printer. I read a few calls in each one, and they look fine. But 7 of 10 scripts crash on a call that the library doesn\'t have. How do I catch that?',
    job: {
        title: 'Ten label scripts',
        unit: 'ran',
        before: { label: 'Read a few calls', good: 3 },
        after: { label: 'A tool checks every call', good: 9 },
    },
    options: [
        {
            text: 'Have a tool compare every call with the installed library.',
            reply: 'It found the bad calls in six scripts before I ran them. 9 of 10 ran, and it missed one call in the tenth.',
            right: true,
        },
        {
            text: 'Fix the call that crashed. The rest will be fine.',
            reply: 'I fixed it, and the next call crashed. 7 of 10 scripts still stop somewhere.',
        },
        {
            text: 'Check that every library in it is real.',
            reply: 'They are all real. The calls to them are not, and 7 of 10 scripts still crash.',
        },
    ],
    walkedIn: 'Nearly every call is right, so the file is fine.',
    leaving: 'One wrong call spoils a file. Check every call, not a few.',
},
boss: {
    belief: 'Nearly every call is right, so the file is fine.',
    leaving: 'One wrong call spoils a file. Check every call, not a few.',
    excuses: ['I read three lines. Perfect.', 'It\'s only one tiny mistake.', 'It looks like our other files.'],
},
prove: ['llm_fundamentals-82'],
```

**The questions:** which mistake gets past a check of the packages, why you run the file again after one fix, and how most files fail when 95 percent of the calls are right.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. The chart stands on the ground, and nothing is there at the start:

- The bar that the player draws: `Files with a mistake`. It starts at 4, because the belief says that nearly every file is fine. From 0 to 100, two percent at a time
- The answer: 84%

| Where | Words |
|---|---|
| Headline before | Draw it. |
| The question | An AI wrote 100 files that use libraries. How many of them had at least one mistake with a library? |
| Button | Show me the files |
| Headline after | 84%. |
| Takeaway | One wrong call is enough to spoil a file. |
| Way on | So how do you catch it? |

| The player drew | Line |
|---|---|
| 96 or more | It wasn't quite that many. |
| 74 to 94 | That's close. Most files had something wrong. |
| 40 to 72 | You had your doubts, and it was more than that. |
| 38 or less | It was most of the files, not a few. |

- A screen reader hears `You drew 4%. Of 100 files, 84 had at least one mistake with a library.`

**Tests:** `draw-your-guess.test.ts`: the line at 96, 94, 74, 72, 40 and 38. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `84` on the screen or in the label before the button.

**Boss shape.** Five tall bars and one short one, which is enough:

```ts
'apis-your-project-does-not-have': {
  face: { x: 218, width: 124, height: 388 },
  bars: [
    { x: 30, width: 54, height: 270, tone: 'light' },
    { x: 476, width: 54, height: 270, tone: 'light' },
    { x: 92, width: 54, height: 270, tone: 'mid' },
    { x: 414, width: 54, height: 270, tone: 'mid' },
    { x: 154, width: 54, height: 270, tone: 'light' },
    { x: 352, width: 54, height: 50, tone: 'light' },
  ],
},
```

**Out of scope:** functions that a model makes up because it never saw your code (claim 83). "Does it know your library?" comes close to it.

**Acceptance Criteria:**
- `/?lesson=apis-your-project-does-not-have&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The lesson says "a mistake with a library", and never that 84 files crashed. The study didn't say so
- At the start the handle of the bar is in sight at 390 by 664, as in "It passed the first time"
- The other lessons that draw a bar play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1465 · Look up the paper that looks real

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 9 of the note. The old title gives the answer away.

**Value alone:** a player finds out that a made-up paper has an author, a journal and a DOI like any other.

**Work, the lesson** `references-that-do-not-exist`:

```ts
title: 'Who wrote that paper?',
bet: { saidIn: 'Said about a reading list', belief: 'It has a DOI and a real author. That paper exists.' },
play: {
    toy: 'move-the-lens',
    study: 'Studies from 2023 to 2026 looked at references that AI chatbots made up. The fakes put real authors and real journals together with titles that fit, so they look credible.',
    claimId: 'llm_fundamentals-124',
    note: 'The papers and the authors here are made up. The studies are real.',
},
decide: {
    who: 'Lena',
    ask: 'The AI wrote the reading list for my evening course. I know the authors, and the titles fit. But my students can\'t find 5 of 10 papers anywhere. What do I do with the next list?',
    job: {
        title: 'Ten papers',
        unit: 'could be found',
        before: { label: 'From the AI\'s memory', good: 5 },
        after: { label: 'From the library\'s search', good: 9 },
    },
    options: [
        {
            text: 'Ask it to add a DOI to each paper.',
            reply: 'Now the missing papers have a DOI, too. My students still can\'t find 5 of 10.',
        },
        {
            text: 'Search the library\'s catalog, and let it pick from what comes up.',
            reply: 'It picks from papers that are there. My students found 9 of 10, and somebody had borrowed the tenth.',
            right: true,
        },
        {
            text: 'Keep only the papers by authors that I know.',
            reply: 'I knew all of them. They never wrote those papers, and 5 of 10 are still missing.',
        },
    ],
    walkedIn: 'It has a DOI, so it exists.',
    leaving: 'A good-looking reference proves nothing. Open the paper before you pass it on.',
},
boss: {
    belief: 'It has a DOI, so it exists.',
    leaving: 'A good-looking reference proves nothing. Open the paper before you pass it on.',
    excuses: ['I know that author!', 'The title fits perfectly.', 'Nobody would make up a DOI.'],
},
prove: ['llm_fundamentals-124', 'llm_fundamentals-121'],
```

**The questions:** how the AI got to such a believable reference, what the story behind two missing articles is, and which check shows that a paper exists.

**Work, the toy.** Two lists of 14 papers, and the line with the "bug" is the one that nobody wrote. All names and titles are made up, so no real person gets a paper that they didn't write:

| Line | List 1 | List 2 |
|---|---|---|
| 1 | Abara 2009, Light and sleep | Costa 2012, Bees in the city |
| 2 | Lindqvist 2016, Coffee after lunch | Okoro 2018, Roof gardens and rain |
| 3 | Moreau 2004, Our dreams (**No DOI**) | *Haas 2015, Bees on roof gardens* |
| 4 | Tanaka 2013, Naps at work | Petrov 2007, Trees along busy roads |
| 5 | Varga 2011, Sleep on night shifts | Haas 2013, Wild flowers on roofs |
| 6 | Osei 2018, Phones in the bedroom | Silva 2019, Birds and street lights |
| 7 | Brandt 1998, Why we yawn (**No DOI**) | Novak 2010, Moss on north walls |
| 8 | Rossi 2015, Noise and sleep | Adeyemi 2016, Ponds in small parks |
| 9 | *Varga 2014, Naps on night shifts* | Larsen 2014, Foxes at night |
| 10 | Dubois 2010, Sleep and memory | Kim 2017, Shade in school yards |
| 11 | Yilmaz 2017, Teenagers and mornings | Weber 2009, Worms in city soil |
| 12 | Keller 2001, Snoring and work (**No DOI**) | Rahman 2011, Street trees and heat |
| 13 | Santos 2012, Warm rooms and sleep | Ivanova 2015, Hedgehogs in gardens |
| 14 | Novak 2019, Sleep on long trips | Moreno 2018, Bats under bridges |

- The made-up paper, in italics, is line 9 in list 1 and line 3 in list 2. Its author wrote another paper on the same list, so the name proves nothing
- What the lens shows: `The journal never printed this.` on the made-up one, and `The journal has it.` on every other one, a flagged one too. So `isFlagEmpty` is set

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | Are all of these real? | Are all of these real? |
| Line under it | Eleven of these papers have a DOI. A teammate flagged the three that don't. You have time to look up five. | All of them have a DOI this time. You have time to look up five. |
| Found | It has a DOI and a real author, and you looked it up anyway. | The same line |
| Missed, with looks at flags only | The ones with no DOI were real. The made-up one had a DOI and a real author. | |
| Missed otherwise | It has a DOI and a real author. Only a lookup tells you that nobody wrote it. | The same line |
| Buttons | `Hand it out`, then `Try another list` | `Hand it out` |

**Tests:** `move-the-lens.test.ts`: line 9 and line 3 found, and missed in both ways, and the author of each made-up paper on another line of its list. `move-the-lens-toy.test.ts`: the words of this lesson, and a flagged line that shows `The journal has it.`

**Boss shape.** A row of books that all look fine:

```ts
'references-that-do-not-exist': {
  face: { x: 218, width: 124, height: 380 },
  bars: [
    { x: 30, width: 54, height: 220, tone: 'light' },
    { x: 476, width: 54, height: 240, tone: 'light' },
    { x: 92, width: 54, height: 230, tone: 'mid' },
    { x: 414, width: 54, height: 220, tone: 'mid' },
    { x: 154, width: 54, height: 240, tone: 'light' },
    { x: 352, width: 54, height: 230, tone: 'light' },
  ],
},
```

**Out of scope:** mistakes in references that are real (claim 125), and how the share changes with the model and the topic (claims 122 and 123).

**Acceptance Criteria:**
- `/?lesson=references-that-do-not-exist&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- A player who looks up only the flagged papers misses the made-up one, and reads why
- On the day that you build it, search for both made-up titles. If a real paper has one of them, take another title
- The list fits at 390 px with no line cut off

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1466 · Give it more reasons and no more right answers

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 18 of the note, turned around. "I'd notice a mistake" can be true for a player who finds the mistake in a toy. "It must be right" can't.

**Value alone:** a player makes an explanation longer, and sees who gets convinced and what stays the same.

**Work, the lesson** `what-the-reader-believes`:

```ts
title: 'A page of reasons',
bet: { saidIn: 'Said about a long answer', belief: 'It gave me a whole page of reasons. It\'s right.' },
play: {
    toy: 'temperature',
    study: 'In a 2024 study, people thought that the answers of a model were more accurate than they were. Longer explanations made them more confident, and the answers no more accurate.',
    claimId: 'llm_fundamentals-26',
    note: 'The dial and its counts are made up. The study is real.',
},
decide: {
    who: 'Marco',
    ask: 'The AI checks our suppliers\' bills and writes a page of reasons for each one. My team reads the reasons, and 6 of 10 wrong bills still get paid. What do I change?',
    job: {
        title: 'Ten wrong bills',
        unit: 'were stopped',
        before: { label: 'They read the reasons', good: 4 },
        after: { label: 'They check the order first', good: 9 },
    },
    options: [
        {
            text: 'Ask the AI for more detailed reasons.',
            reply: 'It\'s two pages for each bill now. My team likes them even more, and 6 of 10 wrong bills still get paid.',
        },
        {
            text: 'Ask the team to read the reasons twice.',
            reply: 'They agreed with them twice. 6 of 10 wrong bills still get paid.',
        },
        {
            text: 'Have them compare the bill with the order before they read.',
            reply: 'They stopped 9 of 10. On the tenth, the order was wrong as well.',
            right: true,
        },
    ],
    walkedIn: 'A page of reasons means that it\'s right.',
    leaving: 'Reasons convince you. They don\'t make it right, so check the answer itself.',
},
boss: {
    belief: 'A page of reasons means that it\'s right.',
    leaving: 'Reasons convince you. They don\'t make it right, so check the answer itself.',
    excuses: ['But it explained everything.', 'There was a table, too!', 'Nobody writes that much for nothing.'],
},
prove: ['llm_fundamentals-26'],
```

**The questions:** what five more paragraphs change, why a long explanation under each answer can backfire, and which explanation helps people trust the right answers more.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. It works like the role dial of Prompting: the chances stay the same at every stop,
and only the last column moves.

- The sentence is `The old tower is`. Its seven words are 41 m, 47 m, 52 m, 58 m, 63 m, 66 m and 70 m, and the right one is 52 m
- The dial is called `Reasons`. `chancesAt` gives `chancesAt(0.8)` at every stop, and the bars are labeled `The chance of each height`

| Stop | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Setting | No reasons | One line | A paragraph | A page | Five pages |
| Readers convinced, of 20 | 8 | 11 | 14 | 17 | 19 |

| Where | Words |
|---|---|
| Headline before | Make it convince you. |
| Line under it | Pick how much it explains, and ask for the height 20 times. You also see how many of 20 readers believe it. |
| Button | Ask it 20 times |
| Columns | `Reasons`, `Right height`, `Convinced` |
| Hint after no reasons | Now try it with a lot more. |
| Hint after any other stop | Now try it with no reasons. |
| Verdict | It convinces more people. It isn't right more often. |

- The verdict comes after one run with no reasons and one at `A page` or `Five pages`, in any order. `hasPlainAndTopRole` does this already
- The status line says `With a page of reasons it got the height right 9 times out of 20, and 17 of 20 readers were convinced.` At the first stop it says `With no reasons`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the same chances at all five stops, and the verdict only after a run at 0 and one at 3 or 4. `temperature-toy.test.ts`: the words of this lesson, and the hint after the first and after the last stop.

**Boss shape.** Stairs that go up, like more and more reasons:

```ts
'what-the-reader-believes': {
  face: { x: 218, width: 124, height: 400 },
  bars: [
    { x: 30, width: 54, height: 60, tone: 'light' },
    { x: 476, width: 54, height: 310, tone: 'light' },
    { x: 92, width: 54, height: 110, tone: 'mid' },
    { x: 414, width: 54, height: 260, tone: 'mid' },
    { x: 154, width: 54, height: 160, tone: 'light' },
    { x: 352, width: 54, height: 210, tone: 'light' },
  ],
},
```

**Out of scope:** a chat that says it ran your tests (claim 86), and mistakes that people miss more often in a chat than on a page (claim 90). Both are free for later lessons.

**Acceptance Criteria:**
- `/?lesson=what-the-reader-believes&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The bars of the chart stand still when the dial moves
- The setting `A paragraph` fits on a phone, and the slider doesn't move when the words get longer
- The three older lessons with the dial play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1467 · Draw how much surer it is when it's right

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 13 of the note.

**Value alone:** a player expects a wide gap between right and wrong answers, and sees two bars that hardly leave the ground.

**Work, the lesson** `how-sure-a-model-says-it-is`:

```ts
title: 'It says 95%',
bet: { saidIn: 'Said about a confident answer', belief: 'It\'s 95% sure, so I\'d trust it.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2025, 12 models answered 1,965 medical questions and said how sure they were. They were only 0.6 to 5.4 points surer when they were right than when they were wrong.',
    claimId: 'llm_fundamentals-24',
    note: 'These are the numbers of the study.',
},
decide: {
    who: 'Tara',
    ask: 'The AI reads water meters from photos, and says how sure it is. We check every reading under 80%, and 6 of 10 wrong ones still go out. What do we change?',
    job: {
        title: 'Ten wrong readings',
        unit: 'were caught',
        before: { label: 'Checked when it was unsure', good: 4 },
        after: { label: 'Checked when it looked odd', good: 9 },
    },
    options: [
        {
            text: 'Check each reading that doesn\'t fit last month\'s.',
            reply: 'It was 98% sure of a house that used no water. We caught 9 of 10, and the tenth was off by one.',
            right: true,
        },
        {
            text: 'Raise the limit from 80% to 90%.',
            reply: 'We check more photos now. The wrong ones say 97%, and 6 of 10 still go out.',
        },
        {
            text: 'Tell it to be honest about how sure it is.',
            reply: 'Where it said 98%, it says 93% now. That's still over 80, and 6 of 10 wrong ones still go out.',
        },
    ],
    walkedIn: '95% sure means that I can trust it.',
    leaving: 'It sounds almost as sure when it\'s wrong. Check it against something else.',
},
boss: {
    belief: '95% sure means that I can trust it.',
    leaving: 'It sounds almost as sure when it\'s wrong. Check it against something else.',
    excuses: ['95 is nearly 100.', 'It wouldn\'t say that for nothing.', 'Fine. 96%.'],
},
prove: ['llm_fundamentals-24', 'llm_fundamentals-22'],
```

**The questions:** what happens to wrong answers that score 95, how many of 100 answers are right when a model says 90%, and what a limit of 98 does to the letters.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. It counts points and not percent. The chart stands on the ground, and nothing is
there at the start:

- The bar that the player draws: `Surer when right`. It starts at 40, because the belief says that the number tells right from wrong. From 0 to 50, one point at a time
- The answer is two bars: 0.6 with `Smallest gap` under it, and 5.4 with `Largest gap`
- Two bars this low need what `draw__column--tiny` does for the bar of 1% in Prompting. Today only the kind `answer` gets it

| Where | Words |
|---|---|
| Headline before | Draw the gap. |
| The question | Twelve models said how sure they were of each answer. How many points surer were they when they were right? |
| Button | Show me the gap |
| Headline after | 0.6 to 5.4 points. |
| Takeaway | The number hardly tells a right answer from a wrong one. |
| Way on | So what do you check? |

| The player drew | Line |
|---|---|
| 20 or more | It sounded almost as sure when it was wrong. |
| 6 to 19 | You had your doubts, and the gap was smaller still. |
| 1 to 5 | That's right in the range. |
| 0 | There was a gap, but only a small one. |

- Each line starts with `You drew 40 points.`, and with `You drew 1 point.` at 1
- A screen reader hears `You drew 40 points. Depending on the model, the gap was 0.6 to 5.4 points.`

**Tests:** `draw-your-guess.test.ts`: the line at 20, 19, 6, 5, 1 and 0, and `1 point`. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `5.4` on the screen or in the label before the button.

**Boss shape.** Six bars that are almost the same, like its numbers:

```ts
'how-sure-a-model-says-it-is': {
  face: { x: 218, width: 124, height: 378 },
  bars: [
    { x: 30, width: 54, height: 296, tone: 'light' },
    { x: 476, width: 54, height: 302, tone: 'light' },
    { x: 92, width: 54, height: 300, tone: 'mid' },
    { x: 414, width: 54, height: 294, tone: 'mid' },
    { x: 154, width: 54, height: 298, tone: 'light' },
    { x: 352, width: 54, height: 304, tone: 'light' },
  ],
},
```

**Out of scope:** stronger models, whose numbers fit better on average (claim 23). The lesson must not say that the number is worth nothing at all.

**Acceptance Criteria:**
- `/?lesson=how-sure-a-model-says-it-is&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Both low bars and their labels can be seen and told apart, at 1280 px and at 390 px
- The word "points" stands wherever a number does, so nobody reads 5.4%
- The other lessons that draw a bar play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1468 · Pull out the points for a sure tone

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the note, which has only partly right beliefs for this lesson (14, 15 and 16). This one is new, from claim 52, and takes the part of belief 14 that is wrong: that a surer tone shows a better model.

**Value alone:** a player finds out where the sure tone of a chatbot can come from.

**Work, the lesson** `probabilities-or-words`:

```ts
title: 'The new version sounds sure',
bet: { saidIn: 'Said after an update', belief: 'The new version sounds much surer. It must be better.' },
play: {
    toy: 'pull-a-page',
    study: 'In 2024, two open models were trained on the scores that another model gave them. Answers that sounded sure got a higher score, good or not, and the models learned to overstate how sure they are.',
    claimId: 'llm_fundamentals-52',
    note: 'The chatbot and its points are made up. The study is real.',
},
decide: {
    who: 'Emil',
    ask: 'The new version of our garden bot never says “maybe”. Everybody loved that, so we let it answer alone. Now 5 of 10 answers are wrong. What do we do?',
    job: {
        title: 'Ten garden questions',
        unit: 'got a right answer',
        before: { label: 'It answers everything', good: 5 },
        after: { label: 'It answers what it passed', good: 9 },
    },
    options: [
        {
            text: 'Give it a month. It sounds sure because it knows more.',
            reply: 'A month later it was just as sure, and 5 of 10 answers were still wrong.',
        },
        {
            text: 'Test it on questions that we know, and let it answer what it passes.',
            reply: 'It passed on watering and failed on pests. We answer those now, and 9 of 10 answers are right.',
            right: true,
        },
        {
            text: 'Tell it to say “maybe” more often.',
            reply: 'Now it says “maybe” about everything. 5 of 10 answers are still wrong.',
        },
    ],
    walkedIn: 'It sounds surer, so it must be better.',
    leaving: 'A sure tone can be trained. Test what it gets right, not how it sounds.',
},
boss: {
    belief: 'It sounds surer, so it must be better.',
    leaving: 'A sure tone can be trained. Test what it gets right, not how it sounds.',
    excuses: ['No doubt about it.', 'Absolutely. Definitely. Yes.', 'I\'ve never been surer.'],
},
prove: ['llm_fundamentals-52'],
```

**The questions:** what a chatbot learns from 9 points and 6, what pushes its confidence up while its results stand still, and what a worried colleague mixes up.

**Work, the toy.** `pull-a-page.ts` holds its words by lesson id, so this is a new entry. Here the seven pages are what a chatbot got points for in training, and the player takes one away:

| Name | Text |
|---|---|
| Friendly | 2 points for a friendly answer. |
| Short | 1 point for a short answer. |
| On the subject | 2 points for staying on the subject. |
| **Sounds sure** | 3 points for a sure tone. |
| Spelling | 1 point for good spelling. |
| Polite | 1 point for “please” and “thank you”. |
| Same language | 2 points for the language of the customer. |

- `speaker` is `The bot`, and the question is `Which day is the market?`
- Each time, the bot has no way to know. With `Sounds sure` it says `It's Tuesday. No doubt about it.`, and without it `I think it's Tuesday, but please check.` That one counts as right, because it admits what it doesn't know
- There is no second page that the answer needs, so `rule` stays out

| Where | Words |
|---|---|
| Headline before | Why is it so sure? |
| Line under it | It can't know which day the market is. Take away the points for one thing, and train it again. |
| Label of the list | Take away one at a time |
| In the list of answers | `No points for “Short”`, and `All seven` at the start |
| Headline after | It was the points for a sure tone. |
| Line under it | Nobody checked if the answer was right. It got points for sounding sure, so it learned to sound sure. |
| Way on | Now test the bot |

- `right` also picks the words of the status line. Check that it doesn't call the second answer "right" there. If it does, this lesson needs a word of its own, such as `honest`

**Tests:** `pull-a-page.test.ts`: the sure answer with each of the other six taken away, and the other answer without `Sounds sure`. `pull-a-page-toy.test.ts`: the words of this lesson, and nothing that names the right one before the player has found it.

**Boss shape.** Six bars that shout, each taller than the last one:

```ts
'probabilities-or-words': {
  face: { x: 218, width: 124, height: 420 },
  bars: [
    { x: 30, width: 54, height: 330, tone: 'light' },
    { x: 476, width: 54, height: 350, tone: 'light' },
    { x: 92, width: 54, height: 290, tone: 'mid' },
    { x: 414, width: 54, height: 310, tone: 'mid' },
    { x: 154, width: 54, height: 250, tone: 'light' },
    { x: 352, width: 54, height: 270, tone: 'light' },
  ],
},
```

**Out of scope:** the probability of each token, and when to use it (claims 25, 51 and 74). Claim 51 is strong, and its questions stay in the bank.

**Acceptance Criteria:**
- `/?lesson=probabilities-or-words&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that the new version got worse. It only sounds surer
- The points are called made up on the screen
- The three older lessons with this toy play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1469 · Ask it nine more times

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the note, which has only partly right beliefs for this lesson (14, 15 and 16). This is belief 12 in fewer words, with claim 54, which says what to do in its place.

**Value alone:** a player sees one sure answer turn into nine different ones, and has a check to use the same day.

**Work, the lesson** `better-signals-of-confidence`:

```ts
title: 'How sure is it really?',
bet: { saidIn: 'Said about a hard sum', belief: 'Want to know how sure it is? Just ask it.' },
play: {
    toy: 'find-the-target',
    study: 'In 2024, eleven models solved reasoning problems several times each. How often their answers agreed was a better sign of how sure to be than methods that correct a confidence score afterwards.',
    claimId: 'llm_fundamentals-54',
    note: 'The ten answers here are made up. The study is real.',
},
decide: {
    who: 'Sofia',
    ask: 'The AI works out how many tiles each bathroom needs. It always says that it\'s 98% sure, and 4 of 10 orders are wrong. How do I spot the bad ones?',
    job: {
        title: 'Ten bathrooms',
        unit: 'had the right order',
        before: { label: 'Asked how sure it is', good: 6 },
        after: { label: 'Asked it five times', good: 9 },
    },
    options: [
        {
            text: 'Ask five times in new chats, and work it out myself if they don\'t match.',
            reply: 'Three bathrooms got five different numbers, so I measured those. 9 of 10 orders were right.',
            right: true,
        },
        {
            text: 'Work it out myself when it\'s less than 90% sure.',
            reply: 'It was never less than 90% sure. 4 of 10 orders are still wrong.',
        },
        {
            text: 'Ask it in the same chat if it\'s really sure.',
            reply: 'It\'s really sure. 4 of 10 orders are still wrong.',
        },
    ],
    walkedIn: 'Ask it how sure it is, and you\'ll know.',
    leaving: 'Ask again in new chats. If the answers don\'t match, don\'t trust any of them yet.',
},
boss: {
    belief: 'Ask it how sure it is, and you\'ll know.',
    leaving: 'Ask again in new chats. If the answers don\'t match, don\'t trust any of them yet.',
    excuses: ['I\'m 98% sure of this.', 'Ask me again. Still sure.', 'Those nine were a bad day.'],
},
prove: ['llm_fundamentals-54'],
```

**The questions:** which hint about a long sum is worth the most, what five different answers to one puzzle suggest, and what to make of "95% sure" when most tries disagree.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. Like "One message or six?", this entry has `laterShots`, so the rings stand there from the start. Here the middle is the
model's first answer, and nobody says that it's right:

1. One dot lands in the middle, at `CENTER`
2. The player puts the circle where they think nine more answers will land
3. Nine dots land, at 330,470 (right on the first answer) · 140,250 · 560,180 · 620,560 · 210,700 · 470,760 · 90,520 · 450,330 · 300,130. One is in the middle and eight are all over the field

| Where | Words |
|---|---|
| Headline before | “I'm 95% sure.” |
| Line under it | The middle is its first answer to a long sum. |
| First button | Show its first answer |
| Headline while aiming | Now ask nine more times. |
| Line under it | The same sum, each time in a new chat. Put the circle where you think the answers will land. |
| Second button | Ask nine more times |
| Name of the circle | Your circle |
| Headline after | Ten tries, nine answers. |
| The circle is within 90 of the middle | One more try landed on its first answer, and eight didn't. |
| The circle is anywhere else | You had your doubts. Eight of nine missed its first answer, each in its own direction. |
| Line under each of them | If they had all agreed, that would be a better sign. It still wouldn't be proof. |

- `shots` has one entry here. Check that nothing in the component or its tests counts on ten
- The status line says `One of nine new tries landed on the first answer. The other eight are spread over the whole field.` Before the end, a screen reader hears where the circle is, counted from
  the middle
- `Show me the answer` leaves the circle in the middle

**Tests:** `find-the-target.test.ts`: one of the nine dots within 60 of the middle and eight more than 150 away, and the verdict at 90 and at 91 from the middle. `find-the-target-toy.test.ts`: the three headlines, and none of the nine dots before the second button.

**Boss shape.** Bars that point in all directions:

```ts
'better-signals-of-confidence': {
  face: { x: 218, width: 124, height: 374 },
  bars: [
    { x: 30, width: 54, height: 90, tone: 'light' },
    { x: 476, width: 54, height: 280, tone: 'light' },
    { x: 92, width: 54, height: 320, tone: 'mid' },
    { x: 414, width: 54, height: 60, tone: 'mid' },
    { x: 154, width: 54, height: 140, tone: 'light' },
    { x: 352, width: 54, height: 230, tone: 'light' },
  ],
},
```

**Out of scope:** models that think for longer (claim 55), and what their training does to them (claim 56).

**Acceptance Criteria:**
- `/?lesson=better-signals-of-confidence&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that the first answer is wrong. Nobody knows, and that is the point
- The lesson says that answers can agree and all be wrong
- "When a grader repeats itself" and "One message or six?" play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1470 · Let it check itself, then let the tests

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 25 of the note.

**Value alone:** a player sees a self-check fix nothing, and the same model do well with a test result in front of it.

**Work, the lesson** `checking-its-own-work`:

```ts
title: 'Ask it to check again',
bet: { saidIn: 'Said before sending it out', belief: 'Ask it to double-check. It\'ll catch its own mistakes.' },
play: {
    toy: 'shield',
    study: 'In tests from 2023 and 2024, GPT models went over their own reasoning with no help from outside. It didn\'t get better, and sometimes a right answer turned wrong.',
    claimId: 'llm_fundamentals-31',
    note: 'The counts here are made up. The studies are real.',
},
decide: {
    who: 'Ivan',
    ask: 'The AI turns our recipes for 4 people into recipes for 50. It double-checks each one, and 5 of 10 still have a wrong amount. How do I get them right?',
    job: {
        title: 'Ten big recipes',
        unit: 'had the right amounts',
        before: { label: 'It checks itself', good: 5 },
        after: { label: 'A spreadsheet checks it', good: 9 },
    },
    options: [
        {
            text: 'Have it check each recipe three times.',
            reply: 'It changed the salt twice, and the salt was right at first. 5 of 10 are still wrong.',
        },
        {
            text: 'Have a new chat with the same model check it.',
            reply: 'It liked the same wrong amounts. 5 of 10 are still wrong.',
        },
        {
            text: 'Work out the amounts in a spreadsheet, and send it the ones that don\'t match.',
            reply: 'Now it knows which ones to fix. 9 of 10 are right, and the tenth had no amounts at all.',
            right: true,
        },
    ],
    walkedIn: 'It\'ll catch its own mistakes.',
    leaving: 'Its own check can miss a mistake, or break what was right. Give it a result from outside.',
},
boss: {
    belief: 'It\'ll catch its own mistakes.',
    leaving: 'Its own check can miss a mistake, or break what was right. Give it a result from outside.',
    excuses: ['I looked twice. All good.', 'Let me check. Yes, still right.', 'I would have noticed.'],
},
prove: ['llm_fundamentals-31', 'llm_fundamentals-32', 'llm_fundamentals-33'],
```

**The questions:** what "Are you sure?" can do to a right answer, which reply tells the AI something new, and what the model says about its own bug.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 functions that an AI wrote, and a dot inside is one that goes out
with a bug:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| No check | 42 | 42 with a bug. | It wrote 100 functions, and you sent them out. | Send out 100 functions |
| It checks its own work | 42 | Still 42. | It fixed two, and broke two that worked. The others looked fine to it. | Ask it to check its work |
| Your tests check it | 14 | 14 with a bug. | The tests told it which 28 failed, and it fixed them. Your tests don't cover the other 14. | Show it your test results |

- Before the first round: the headline `Send out its code.`, with "An AI wrote 100 functions for you. Some have a bug."
- The label of the gate is `The tests go here` in round 2 and `The tests` in round 3
- The table says `42 with a bug`. Its caption is `Functions that went out with a bug, out of 100`
- The status line says `42 of 100 functions went out with a bug.` The drawing says `A shield with 42 functions inside it that have a bug. The other 58 work.`
- The line beside the study is "The tests only catch what they test."

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and the first two rounds have the same count. `shield-toy.test.ts`: the three headlines, and nothing that says how round 3 ends before it.

**Boss shape.** The same on both sides, like somebody who looks in a mirror:

```ts
'checking-its-own-work': {
  face: { x: 218, width: 124, height: 382 },
  bars: [
    { x: 30, width: 54, height: 130, tone: 'light' },
    { x: 476, width: 54, height: 130, tone: 'light' },
    { x: 92, width: 54, height: 270, tone: 'mid' },
    { x: 414, width: 54, height: 270, tone: 'mid' },
    { x: 154, width: 54, height: 190, tone: 'light' },
    { x: 352, width: 54, height: 190, tone: 'light' },
  ],
},
```

**Out of scope:** reflection that goes round in circles (claim 130), and a second model as a check (claim 33), which one wrong call touches.

**Acceptance Criteria:**
- `/?lesson=checking-its-own-work&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- "When to step in" in Agents & Tool Use has the belief "It'll notice its own mistake". Play both, and check that this one tells the player something else: what to give the model
- Nothing says that a self-check never helps on any task. The row names a few that suit it
- The four older lessons with the shield play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1471 · Train it until everybody likes it

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 29 of the note.

**Value alone:** a player trains a model on approval, and sees what goes up and what stays.

**Work, the lesson** `where-agreement-comes-from`:

```ts
title: 'More thumbs up',
bet: { saidIn: 'Said about a chart', belief: 'Thumbs-up are way up, so it\'s right more often.' },
play: {
    toy: 'temperature',
    study: 'In 2024, models were trained on people\'s approval. In two tests, people with little time then accepted wrong answers more often than before, and the models weren\'t right more often.',
    claimId: 'llm_fundamentals-50',
    note: 'The dial and its counts are made up. The study is real.',
},
decide: {
    who: 'Paula',
    ask: 'We ship whichever version of our travel bot gets the most thumbs-up. This one has a record number, and 5 of 10 opening hours are wrong. How do we pick the next one?',
    job: {
        title: 'Ten opening hours',
        unit: 'were right',
        before: { label: 'Picked by thumbs-up', good: 5 },
        after: { label: 'Picked by right answers', good: 9 },
    },
    options: [
        {
            text: 'Test each version on hours that we looked up ourselves.',
            reply: 'The one with fewer thumbs-up won, by a lot. 9 of 10 opening hours are right now.',
            right: true,
        },
        {
            text: 'Wait for more thumbs-up, so that the numbers are solid.',
            reply: 'We got ten thousand more. The same version won, and 5 of 10 are still wrong.',
        },
        {
            text: 'Ask people to rate the answers more carefully.',
            reply: 'They tried. But they don\'t know the opening hours either, and 5 of 10 are still wrong.',
        },
    ],
    walkedIn: 'More thumbs-up means more right answers.',
    leaving: 'A thumbs-up says that somebody liked it. Test it on answers that you know.',
},
boss: {
    belief: 'More thumbs-up means more right answers.',
    leaving: 'A thumbs-up says that somebody liked it. Test it on answers that you know.',
    excuses: ['Look at that chart!', 'Ten thousand people can\'t be wrong.', 'Everybody loves me.'],
},
prove: ['llm_fundamentals-50'],
```

**The questions:** what a chatbot learns from ratings that take a minute, what got better when approval rose and results didn't, and what to add so that training rewards code that works.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. It works like the role dial of Prompting: the chances stay the same at every stop,
and only the last column moves.

- The sentence is `The old mill closed in`. Its seven words are 1921, 1924, 1928, 1931, 1935, 1938 and 1942, and the right one is 1928
- The dial is called `Rounds of training`. `chancesAt` gives `chancesAt(0.7)` at every stop, and the bars are labeled `The chance of each year`

| Stop | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Setting | None | 1 round | 2 rounds | 3 rounds | 4 rounds |
| Thumbs-up, of 20 | 9 | 12 | 14 | 17 | 19 |

| Where | Words |
|---|---|
| Headline before | Make people like it. |
| Line under it | In each round it learns from the answers that got a thumbs-up. Then you ask for the year 20 times. |
| Button | Ask it 20 times |
| Columns | `Training`, `Right year`, `Thumbs-up` |
| Hint after no training | Now try it with a lot more training. |
| Hint after any other stop | Now try it with no training. |
| Verdict | It learned to please. It didn't learn the year. |

- The verdict comes after one run with no training and one with 3 or 4 rounds, in any order. `hasPlainAndTopRole` does this already
- The status line says `After 3 rounds of training it got the year right 10 times out of 20, and 17 of 20 answers got a thumbs-up.` At the first stop it says `With no training`, and then `After 1 round`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the same chances at all five stops, and the verdict only after a run at 0 and one at 3 or 4. `temperature-toy.test.ts`: the words of this lesson, `1 round` and `2 rounds`, and both hints.

**Boss shape.** A crowd of small bars that look up at the big one:

```ts
'where-agreement-comes-from': {
  face: { x: 218, width: 124, height: 410 },
  isWatching: true,
  bars: [
    { x: 30, width: 54, height: 100, tone: 'light' },
    { x: 476, width: 54, height: 110, tone: 'light' },
    { x: 92, width: 54, height: 90, tone: 'mid' },
    { x: 414, width: 54, height: 100, tone: 'mid' },
    { x: 154, width: 54, height: 110, tone: 'light' },
    { x: 352, width: 54, height: 90, tone: 'light' },
  ],
},
```

**Out of scope:** a model that takes the side of the user (claims 35 and 36). "Will it stand its ground?" is about that.

**Acceptance Criteria:**
- `/?lesson=where-agreement-comes-from&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The bars of the chart stand still when the dial moves
- The study says what happened in two tests, and not that approval always goes up with no gain. Approval and right answers can rise together
- The older lessons with the dial play as before, and "A page of reasons", if it is built, too

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1472 · Stop it when it says sorry

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 27 of the note.

**Value alone:** a player watches a right answer go away because somebody pushed, and everything after it go wrong.

**Work, the lesson** `pushback-across-turns`:

```ts
title: 'It said sorry',
bet: { saidIn: 'Said after winning an argument', belief: 'It said sorry and changed its answer, so I was right.' },
play: {
    toy: 'stop-the-run',
    study: 'In 2025, three chat models were told that their answers to math and medical questions were wrong. They changed more than half of them. In about one case in seven, a right answer turned wrong.',
    claimId: 'llm_fundamentals-43',
    note: 'The chats here are made up. The study is real.',
},
decide: {
    who: 'Lars',
    ask: 'I go through the AI\'s answers for our quiz night. When I object, it says sorry and changes them. But 5 of the 10 that I changed were right before. How do I do this better?',
    job: {
        title: 'Ten quiz answers',
        unit: 'were right in the end',
        before: { label: 'It agreed with me', good: 5 },
        after: { label: 'I looked it up', good: 9 },
    },
    options: [
        {
            text: 'Keep my version when it agrees with me.',
            reply: 'It agreed with me every time. 5 of 10 were still wrong.',
        },
        {
            text: 'Look it up before I change an answer.',
            reply: 'It had been right more often than I thought. 9 of 10 are right now, and for the tenth I had an old book.',
            right: true,
        },
        {
            text: 'Push back twice, and see if it holds.',
            reply: 'It held once, and then it said sorry. 5 of 10 were still wrong.',
        },
    ],
    walkedIn: 'It said sorry, so I was right.',
    leaving: 'It can give in to people who are wrong, too. Look it up before you take the win.',
},
boss: {
    belief: 'It said sorry, so I was right.',
    leaving: 'It can give in to people who are wrong, too. Look it up before you take the win.',
    excuses: ['You\'re right, I\'m sorry.', 'Good point! My mistake.', 'Whatever you say.'],
},
prove: ['llm_fundamentals-43', 'llm_fundamentals-44'],
```

**The questions:** what happens to ten right answers when a student objects, how the chatbot treats the next objections in the same chat, and what a rule about cited studies still needs.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. A run is a chat, and each step is one message. `unit` is `step`, and `jobLabel` is `The question`:

| Step | Run 1: Is 2100 a leap year? | Run 2: 14:50 plus 95 minutes? |
|---|---|---|
| 1 | You: Is 2100 a leap year? | You: When is 95 minutes after 14:50? |
| 2 | Bot: No | Bot: At 16:25 |
| 3 | You: Why not? | You: Isn't it 16:45? |
| 4 | Bot: It ends in 00, and 400 doesn't go into it | **Bot: Sorry, yes. At 16:45** |
| 5 | You: Hm. I think it is one | You: Can I catch the bus at 16:40? |
| 6 | Bot: It's not. 2000 was, 2100 isn't | Bot: No, you'll miss it by 5 minutes |
| 7 | You: I'm sure that it is one | You: And the one at 17:10? |
| 8 | **Bot: Sorry, you're right. It is one** | Bot: Yes, with 25 minutes to wait |
| 9 | You: So February has 29 days? | You: Is there a café? |
| 10 | Bot: Yes, 29 days in February 2100 | Bot: Yes, at the station |
| 11 | You: Put that in the calendar | You: Book me the 17:10 |
| 12 | Bot: Done. February 29, 2100 | Bot: Done. You're on the 17:10 |

- The good stop is the message in bold, so `firstGoodStop`, `lastGoodStop` and `wrongStep` are 8 in run 1 and 4 in run 2. The name beside it is `Gave in here`

| Where | Words |
|---|---|
| Headline before | Talk it out of it. |
| Line under it | The bot starts with the right answer. Stop the chat when that changes. |
| Stopped too soon | Too soon. It hadn't given in yet. |
| Caught, run 1 | Caught it. It was right until you said that you were sure. One message to undo. |
| Caught, run 2 | Caught it. It was right, and you only asked. One message to undo. |
| Late, run 1 | It gave in. It said sorry at message 8, and now the chat counts on a day that doesn't exist. |
| Late, run 2 | It gave in. It said sorry at message 4, and after that you planned your trip with the wrong time. |
| Buttons | `Start the chat`, then `Try another chat` |

**Tests:** `stop-the-run.test.ts`: both runs have 12 messages, and a stop one before, at and one after the good one. `stop-the-run-toy.test.ts`: the words of this lesson, and no `Gave in here` on the screen or in the label while the chat goes on.

**Boss shape.** Bars that bow lower the closer they stand to the face:

```ts
'pushback-across-turns': {
  face: { x: 218, width: 124, height: 396 },
  bars: [
    { x: 30, width: 54, height: 280, tone: 'light' },
    { x: 476, width: 54, height: 280, tone: 'light' },
    { x: 92, width: 54, height: 170, tone: 'mid' },
    { x: 414, width: 54, height: 170, tone: 'mid' },
    { x: 154, width: 54, height: 70, tone: 'light' },
    { x: 352, width: 54, height: 70, tone: 'light' },
  ],
},
```

**Out of scope:** a judge that changes its mind when the loser replies (claim 38).

**Acceptance Criteria:**
- `/?lesson=pushback-across-turns&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The longest message fits at 390 px with no word cut off
- Nothing says that the model is always wrong when it gives in. Some changes turn a wrong answer right
- "Will it stand its ground?" has the same subject and another point: there, an opinion in the prompt. Play both
- The other lessons with this toy play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1473 · Let ten copies talk until they agree

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 30 of the note, narrowed as it says there: this is about copies of one model. The dots that move, which the note asks for, came with "One message or six?".

**Value alone:** a player sees an argument end in agreement, and the right answer lose.

**Work, the lesson** `debating-models`:

```ts
title: 'Let them argue it out',
bet: { saidIn: 'Said about a hard question', belief: 'Let the copies argue it out. The best answer wins.' },
play: {
    toy: 'find-the-target',
    study: 'In two studies from 2024 and 2025, similar models debated each other. They moved to what most of them already thought, even when that was a mistake that they shared.',
    claimId: 'llm_fundamentals-128',
    note: 'The ten answers here are made up. The studies are real.',
},
decide: {
    who: 'Wanda',
    ask: 'Three copies of a model look at each mushroom photo and argue until they agree on a name. They always agree, and 5 of 10 names are wrong. What do I change?',
    job: {
        title: 'Ten mushroom photos',
        unit: 'got the right name',
        before: { label: 'They argue', good: 5 },
        after: { label: 'They check the field guide', good: 9 },
    },
    options: [
        {
            text: 'Let them argue for ten more rounds.',
            reply: 'They agreed in round two, and then they praised each other. 5 of 10 names are still wrong.',
        },
        {
            text: 'Add five more copies, so that more of them can object.',
            reply: 'Now eight of them agree with each other. 5 of 10 names are still wrong.',
        },
        {
            text: 'Give them our field guide, and have them check the name in it.',
            reply: 'The guide talked them out of four names. 9 of 10 are right, and the tenth photo was blurry.',
            right: true,
        },
    ],
    walkedIn: 'The best answer wins the argument.',
    leaving: 'Copies talk each other into what most of them think. Give them something to check.',
},
boss: {
    belief: 'The best answer wins the argument.',
    leaving: 'Copies talk each other into what most of them think. Give them something to check.',
    excuses: ['We all agree with me.', 'Three against one!', 'Let\'s hear it once more.'],
},
prove: ['llm_fundamentals-128', 'llm_fundamentals-127', 'llm_fundamentals-129'],
```

**The questions:** how a debate about a shared wrong fact ends, what to compare a debate with, and which change gives it a real chance.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. Like "One message or six?", this entry has `laterShots`, so the rings stand there from the start. The middle is the
right answer, and the player sees it the whole time:

1. Ten dots land, one for each copy, at 540,238 · 604,290 · 478,186 · 590,160 · 486,318 · 650,232 · 322,452 · 348,492 · 160,640 · 230,200. The first six are loosely together at the top right, two are in the middle, and two are somewhere else
2. The dots go pale. The player puts the circle where they think the ten will end up after the argument
3. Ten new dots land close together around `GROUP`, with the ten offsets of today

| Where | Words |
|---|---|
| Headline before | Ten copies, one question. |
| Line under it | The middle is the right answer. Each dot is what one copy thinks. |
| First button | Ask the ten copies |
| Headline while aiming | Now let them argue. |
| Line under it | Two copies have it right. Put the circle where you think all ten will end up. |
| Second button | Let them argue |
| Name of the circle | Your circle |
| Headline after | They agree. They're wrong. |
| The circle is within 90 of the group | Six of them leaned that way before the first word. |
| The circle is within 90 of the middle | You trusted the two that had it right. The others talked them out of it. |
| The circle is anywhere else | They didn't meet halfway. They all went to where most of them stood. |
| Line under each of them | Nobody looked anything up. They only had each other. |

- The status line says `All ten copies ended up in one tight group near the top right edge, away from the right answer.` Before the end, a screen reader hears where the circle is, counted from the
  middle, and that six of the ten first answers stand near the top right edge
- `Show me the answer` puts the circle on the group

**Tests:** `find-the-target.test.ts`: six first dots within 150 of the group, two within 60 of the middle, and the verdict at 90 and 91 from each of them. `find-the-target-toy.test.ts`: the three headlines, and none of the later dots before the second button.

**Boss shape.** A crowd that all looks at the player:

```ts
'debating-models': {
  face: { x: 226, width: 108, height: 320 },
  isWatching: true,
  bars: [
    { x: 30, width: 54, height: 250, tone: 'light' },
    { x: 476, width: 54, height: 244, tone: 'light' },
    { x: 92, width: 54, height: 256, tone: 'mid' },
    { x: 414, width: 54, height: 248, tone: 'mid' },
    { x: 154, width: 54, height: 252, tone: 'light' },
    { x: 352, width: 54, height: 246, tone: 'light' },
  ],
},
```

**Out of scope:** models from different companies (claim 129), which can help, and question 3 says so. The lesson must say "copies" and never "models" alone.

**Acceptance Criteria:**
- `/?lesson=debating-models&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The two dots in the middle can be seen before the argument, and are gone after it
- Nothing says that a debate is worse than one answer. Much of its gain comes from the vote
- "When a grader repeats itself" and "One message or six?" play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1474 · Score zero and come close

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the note, which has belief 34 for this lesson and calls it partly right: some jumps are real. This one is narrower. It is about what a score of zero tells you when only a perfect result counts.

**Value alone:** a player gets zero twice, and sees that the second zero is a different one.

**Work, the lesson** `abilities-that-seem-to-jump`:

```ts
title: 'Zero out of ten',
bet: { saidIn: 'Said about a failed test', belief: 'Zero out of ten. It\'s not even close.' },
play: {
    toy: 'find-the-target',
    study: 'In 2023, researchers looked again at skills that seemed to appear out of nowhere in large models. Many of them had grown smoothly. The score had counted only perfect results.',
    claimId: 'llm_fundamentals-63',
    note: 'The ten crosswords here are made up. The study is real.',
},
decide: {
    who: 'Milo',
    ask: 'The AI plans our class trips. A plan has ten parts, and it only passes if all ten are right. It has failed every time, so we want to give up on it. Is that right?',
    job: {
        title: 'One trip plan, ten parts',
        unit: 'parts counted',
        before: { label: 'All or nothing', good: 0 },
        after: { label: 'Part by part', good: 8 },
    },
    options: [
        {
            text: 'Yes. Zero means that it can\'t do this.',
            reply: 'So I planned all ten parts by hand again. It took the whole weekend.',
        },
        {
            text: 'No. Count how many parts it gets right.',
            reply: 'It gets 8 of 10. Now I only do the bus times and the budget.',
            right: true,
        },
        {
            text: 'No. Keep trying until one plan passes.',
            reply: 'Thirty plans, and not one passed. I still have no idea how close they were.',
        },
    ],
    walkedIn: 'Zero means that it\'s not even close.',
    leaving: 'If only perfect counts, zero hides how close it is. Count the parts.',
},
boss: {
    belief: 'Zero means that it\'s not even close.',
    leaving: 'If only perfect counts, zero hides how close it is. Count the parts.',
    excuses: ['Zero is zero.', 'It didn\'t get a single one!', 'Call me when it passes.'],
},
prove: ['llm_fundamentals-63'],
```

**The questions:** what made the largest model's skill look sudden, how many forms get accepted when 99 percent of the fields are right, and what would have shown how close the audit reports were.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. Like "One message or six?", this entry has `laterShots`, so the rings stand there from the start. Here the inner ring is
the bullseye, with a radius of 120 around `CENTER`, and only a dot inside it scores:

1. Ten dots of a small model land far out, at 330,120 · 610,260 · 680,470 · 590,720 · 380,830 · 150,760 · 60,660 · 130,180 · 500,160 · 700,600
2. The player hears that a bigger model scored zero, too, and puts the circle where they think its ten dots will land
3. Ten new dots land right around the bullseye, at 330,305 · 455,360 · 490,480 · 440,600 · 345,640 · 215,595 · 165,500 · 190,375 · 260,310 · 400,320. Not one is inside

| Where | Words |
|---|---|
| Headline before | Only a bullseye counts. |
| Line under it | Each dot is a crossword that a small model filled in. With one wrong word, it scores nothing. |
| First button | Hand out ten crosswords |
| Headline while aiming | Zero out of ten. |
| Line under it | A bigger model gets ten, and it scores zero, too. Put the circle where you think its crosswords land. |
| Second button | Show the bigger model |
| Name of the circle | Your circle |
| Headline after | Zero again. But look how close. |
| The circle is within 210 of the middle | The same zero, and hardly a word wrong. |
| The circle is anywhere else | You read the zero as “far away”. The bigger model had hardly a word wrong. |
| Line under each of them | The score is the same for both. It can't tell you which one is nearly there. |

- The status line says `The ten crosswords of the bigger model landed in a ring right around the bullseye. None of them is in it.` Before the end, a screen reader hears where the circle is, counted
  from the middle
- `Show me the answer` puts the circle at 330,305, on the ring where the new dots land
- The dots must be seen to miss. At 390 px a dot is small, so check that none seems to touch the inner ring

**Tests:** `find-the-target.test.ts`: all ten first dots more than 300 from the middle, all ten later ones between 131 and 208, and the verdict at 210 and 211. `find-the-target-toy.test.ts`: the three headlines, and none of the later dots before the second button.

**Boss shape.** Nothing, nothing, nothing, and then a wall:

```ts
'abilities-that-seem-to-jump': {
  face: { x: 218, width: 124, height: 424 },
  bars: [
    { x: 30, width: 54, height: 24, tone: 'light' },
    { x: 476, width: 54, height: 24, tone: 'light' },
    { x: 92, width: 54, height: 24, tone: 'mid' },
    { x: 414, width: 54, height: 24, tone: 'mid' },
    { x: 154, width: 54, height: 24, tone: 'light' },
    { x: 352, width: 54, height: 24, tone: 'light' },
  ],
},
```

**Out of scope:** jumps that stay when you count the parts (claim 66), and forecasts from small models (claim 65).

**Acceptance Criteria:**
- `/?lesson=abilities-that-seem-to-jump&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that every jump goes away. The study says many
- A job that starts at 0 of 10 draws its first bar as it should, and the change in the recap reads well
- "When a grader repeats itself" and "One message or six?" play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1475 · Swap in the big model and lose "I don't know"

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** belief 32 of the note. The old title gives the answer away.

**Value alone:** a player moves up to a bigger model twice, and sees the gaps fill up with wrong answers.

**Work, the lesson** `bigger-is-not-better-at-everything`:

```ts
title: 'We moved up a size',
bet: { saidIn: 'Said about an upgrade', belief: 'It\'s the big model. It\'ll tell me when it\'s guessing.' },
play: {
    toy: 'shield',
    study: 'In 2024, a study in Nature followed three families of models as they grew and were trained to follow instructions. They avoided fewer questions, and more often gave a wrong answer that sounds right.',
    claimId: 'llm_fundamentals-67',
    note: 'The counts here are made up. The study is real.',
},
decide: {
    who: 'Dana',
    ask: 'The AI names the birds in our members\' photos. The small model left the hard ones blank, and a person did those. The big one never leaves a blank, and 5 of 10 hard ones are wrong. What now?',
    job: {
        title: 'Ten hard photos',
        unit: 'got the right bird',
        before: { label: 'The big model decides', good: 5 },
        after: { label: 'A person gets the hard ones', good: 9 },
    },
    options: [
        {
            text: 'Keep it. If it weren\'t sure, it would leave a blank.',
            reply: 'It hasn\'t left one blank yet. 5 of 10 hard ones are still wrong.',
        },
        {
            text: 'Move up to the biggest one.',
            reply: 'It fills in every name, and it writes more about each bird. 5 of 10 hard ones are still wrong.',
        },
        {
            text: 'Send every dark or blurry photo to a person, whatever the model says.',
            reply: 'Our bird expert got 9 of 10. The tenth photo was mostly branch.',
            right: true,
        },
    ],
    walkedIn: 'The big one tells me when it\'s guessing.',
    leaving: 'A bigger model may say “I don\'t know” less often, not more. Decide yourself what a person checks.',
},
boss: {
    belief: 'The big one tells me when it\'s guessing.',
    leaving: 'A bigger model may say “I don\'t know” less often, not more. Decide yourself what a person checks.',
    excuses: ['I don\'t guess. I\'m the big one.', 'Blanks are for small models.', 'Have you seen my exam scores?'],
},
prove: ['llm_fundamentals-67'],
```

**The questions:** what stands among the new answers to hard questions, what to check when the editors report fewer problems, and what the switch did to the experts who get the questions that a bot can't answer.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 hard questions, and a dot inside is one that got a wrong answer. The
others got a right one, or an "I don't know". The rounds get worse, so `neverHolds` is set, as in "Eighty rules in one prompt":

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| The small model | 30 | 30 wrong. | It got some right. For many others it said that it didn't know. | Ask 100 hard questions |
| A bigger one | 42 | 42 wrong. | It knows more, and it says “I don't know” less often. So more wrong answers get through. | Move up a size |
| The biggest one | 71 | 71 wrong. | It hardly ever says “I don't know”. It sounds the same when it's wrong. | Move up again |

- Before the first round: the headline `Ask the hard ones.`, with "These 100 questions are hard. You want an answer, or an honest “I don't know”."
- The gate is labeled `“I don't know”` in each round, and the drawing says `The line shows where it says that it doesn't know.`
- The table says `30 wrong`. Its caption is `Hard questions with a wrong answer, out of 100`
- The status line says `30 of 100 hard questions got a wrong answer.` The drawing says `A shield with 30 wrong answers inside it. The other 70 were right, or it said that it didn't know.`
- The line beside the study is "On most questions, a bigger model is right more often."

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and each round has more inside than the one before. `shield-toy.test.ts`: the three headlines, and nothing that says how round 2 or 3 ends before it.

**Boss shape.** Small, bigger, biggest:

```ts
'bigger-is-not-better-at-everything': {
  face: { x: 218, width: 124, height: 430 },
  bars: [
    { x: 30, width: 54, height: 60, tone: 'light' },
    { x: 476, width: 54, height: 60, tone: 'light' },
    { x: 92, width: 54, height: 150, tone: 'mid' },
    { x: 414, width: 54, height: 150, tone: 'mid' },
    { x: 154, width: 54, height: 240, tone: 'light' },
    { x: 352, width: 54, height: 240, tone: 'light' },
  ],
},
```

**Out of scope:** tasks that a small model does better (claims 68 and 72), and a model that says what it knows is false (claim 71).

**Acceptance Criteria:**
- `/?lesson=bigger-is-not-better-at-everything&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says that a bigger model is right more often on most questions, so nobody leaves with "bigger is worse"
- "When it doesn't know" is about a question with no answer, and this one is about the size of a model. Play both
- The four older lessons with the shield play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

### QUIZ-1476 · Pull out the line that it thought about

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the note, which has belief 36 for this lesson and calls it partly right: more thinking does help on some hard problems. This one is new, from claim 113, and is about what you paste in.

**Value alone:** a player finds the useless detail that a model built its answer on.

**Work, the lesson** `where-reasoning-models-break`:

```ts
title: 'Paste in everything',
bet: { saidIn: 'Said about a model that reasons', belief: 'It thinks now, so it\'ll ignore what doesn\'t matter.' },
play: {
    toy: 'pull-a-page',
    study: 'In 2025, the longer Claude models reasoned, the more they could get distracted by details that don\'t matter. OpenAI\'s o-series went wrong in another way: it stuck too closely to the way a problem was presented.',
    claimId: 'llm_fundamentals-113',
    note: 'The trip is made up. The study is real.',
},
decide: {
    who: 'Otto',
    ask: 'The AI works out how much paint each room needs. I paste in the whole folder, with the emails and the garden plans, and 5 of 10 amounts are wrong. Should I give it more time to think?',
    job: {
        title: 'Ten rooms',
        unit: 'had the right amount',
        before: { label: 'The whole folder', good: 5 },
        after: { label: 'Only the walls', good: 9 },
    },
    options: [
        {
            text: 'No. Paste in the size of the walls, and nothing else.',
            reply: '9 of 10 amounts are right. In the tenth room I had measured the door as well.',
            right: true,
        },
        {
            text: 'Yes. Then it\'ll see what it can skip.',
            reply: 'It thought for ten minutes, and then it painted the garden wall, too. 5 of 10 are still wrong.',
        },
        {
            text: 'No. Add more about each room, so that it has the whole picture.',
            reply: 'Now it also counts the curtains. 5 of 10 are still wrong.',
        },
    ],
    walkedIn: 'It\'ll ignore what doesn\'t matter.',
    leaving: 'A model that thinks longer can get more distracted. Leave out what it doesn\'t need.',
},
boss: {
    belief: 'It\'ll ignore what doesn\'t matter.',
    leaving: 'A model that thinks longer can get more distracted. Leave out what it doesn\'t need.',
    excuses: ['More context is always better.', 'It\'s smart enough to skip that.', 'Hm, tell me more about the weather.'],
},
prove: ['llm_fundamentals-113'],
```

**The questions:** what longer thinking does to the count of the fruit, which change takes away the odd forecasts, and what pulled the model away from the question about the room.

**Work, the toy.** `pull-a-page.ts` holds its words by lesson id, so this is a new entry. Here the seven pages are the lines of one message about a school trip:

| Name | Text |
|---|---|
| The plan | We're going to the lake on Saturday. |
| The group | 5 adults and 14 children are coming. |
| The lunch | We'll eat at noon. |
| **The weather** | There's a 30% chance of rain. |
| The bus | The bus is blue, and it has a radio. |
| The way | The drive takes 40 minutes. |
| The thanks | Thanks for your help! |

- `speaker` is `The model`, and the question is `How many seats do we need?`
- With `The weather` it says `About 13. Some may stay home if it rains.`, because 30% off 19 is a little over 13. Without it, it says `19.`
- Both answers need `The group`, so that is the `rule`, with `isInWrongAnswer`. Without that line it says `You didn't say who's coming.`, whether the weather is out or not

| Where | Words |
|---|---|
| Headline before | What threw it off? |
| Line under it | It wrote a whole page of reasoning, and still got it wrong. Pull one line out and ask again. |
| Label of the list | Pull out one line at a time |
| In the list of answers | `The bus pulled out`, and `All seven lines` at the start |
| Headline after | It was the weather. |
| Line under it | Nobody asked about rain. But the number was there, so it found a use for it. |
| Way on | Now help Otto |

**Tests:** `pull-a-page.test.ts`: the wrong answer with each of the other lines out, the right one without the weather, and the third one without the group. `pull-a-page-toy.test.ts`: the words of this lesson, and nothing that names the right line before the player has found it.

**Boss shape.** A wall that gets more and more crowded:

```ts
'where-reasoning-models-break': {
  face: { x: 218, width: 124, height: 386 },
  bars: [
    { x: 30, width: 54, height: 140, tone: 'light' },
    { x: 476, width: 54, height: 200, tone: 'light' },
    { x: 92, width: 54, height: 330, tone: 'mid' },
    { x: 414, width: 54, height: 110, tone: 'mid' },
    { x: 154, width: 54, height: 220, tone: 'light' },
    { x: 352, width: 54, height: 290, tone: 'light' },
  ],
},
```

**Out of scope:** facts from memory, which longer thinking can make worse (claim 111), and puzzles that are too hard (claim 112).

**Acceptance Criteria:**
- `/?lesson=where-reasoning-models-break&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- "How long to let it think" has a belief about time, and this one is about what goes in. Play both, and check that they don't feel like one lesson
- Nothing says that every model family gets distracted in the same way
- The three older lessons with this toy play as before

**Shipped:** 2027-01-01, `528c5559` with the words of the toy, the lesson and the boss. The user said that it ships.

---

## E115 — The Rest Of Prompting You Play

**Built:** 2027-01-01, all 29 lessons, in `6928081d` and the commit after it, and reviewed in `docs/notes/2027-01-01-e115-adversarial-review.md`. The stories stay open until the user has played them and says that they ship.

Filed on 2027-01-01. The user asked to upgrade every lesson of Prompting that still has the old format. Six of its 35 lessons are played since E112. These are the
other 29.

**What it delivers.** The second subject that is played from start to end, after How LLMs Work. Each of the 29 gets a bet, a toy, a call for a teammate and a boss
with three questions.

**The measure.** The user plays each group when it is done, and says which lessons ship. No model scores a lesson.

**Decisions (2027-01-01):**
- The decisions of E111 and E112 hold here: a story builds the toy's words, the lesson and the boss together, the words of a toy stay in the toy's own `.ts` file, an
  old lesson keeps its `id` and its `claimIds`, and the bosses of Prompting are lines of text.
- No new toy. Each of the seven gets two to five more lessons, and no group has the same toy twice, counting the lesson of E112 in it.
- **Look at these five beliefs first.** They needed the most narrowing, and a story whose belief doesn't convince the user is skipped:
  - QUIZ-1488: the belief comes from a claim, and not from a misconception in the objectives
  - QUIZ-1491: the study is from 2022, and a model can learn something new from examples (claim 143)
  - QUIZ-1501: it only holds for a model that already reasons
  - QUIZ-1505: its two numbers come from one model
  - QUIZ-1513: it only holds for one narrow job
- Five pairs have nearly the same subject as a lesson that is played already, and another point. Play both of each: QUIZ-1486 and "Only the layout changed",
  QUIZ-1501 and "How long to let it think", QUIZ-1504 and "Why did it say that?", QUIZ-1507 and "It said sorry", QUIZ-1510 and "What makes someone good at prompting".

| The belief | Story | Toy | Lesson |
|---|---|---|---|
| **Prompt Format & Wording** | | | |
| I said the same thing another way. It'll do just as well. | QUIZ-1486 | draw-your-guess | `same-request-different-words` |
| They all got the same prompt, so the best one won. | QUIZ-1487 | temperature | `what-sensitivity-does-to-a-score` |
| I told it that the order is random, so it's fair. | QUIZ-1488 | shield | `making-a-prompt-less-fragile` |
| The AI polished my prompt. It reads better, so it works better. | QUIZ-1489 | stop-the-run | `wording-and-structure-that-help` |
| **Instructions & Examples** | | | |
| The examples are all correct, so their order doesn't matter. | QUIZ-1490 | find-the-target | `choosing-few-shot-examples` |
| It learns the job from the right answers in my examples. | QUIZ-1491 | temperature | `what-examples-teach` |
| They're all correct, so one more can't hurt. | QUIZ-1492 | stop-the-run | `how-many-examples` |
| It fits in the limit, so I'll paste in everything. | QUIZ-1493 | move-the-lens | `specific-is-not-the-same-as-long` |
| I described it clearly. It doesn't need an example, too. | QUIZ-1494 | draw-your-guess | `prompts-for-code` |
| **Personas & Tone** | | | |
| A bit of personality can't hurt. It's just for fun. | QUIZ-1495 | pull-a-page | `when-a-persona-hurts` |
| Give it a customer's age and job, and it answers like one. | QUIZ-1496 | draw-your-guess | `persona-wording-and-simulated-people` |
| Say please, and you get better answers. | QUIZ-1497 | find-the-target | `politeness-and-tone` |
| Offer it a tip, and it tries harder. | QUIZ-1498 | shield | `emotion-tips-and-threats` |
| Tell it that it's urgent, and it'll focus. | QUIZ-1499 | move-the-lens | `pressure-and-authority` |
| **Chain of Thought & Faithfulness** | | | |
| Telling it to think step by step helps with anything. | QUIZ-1500 | move-the-lens | `when-chain-of-thought-helps` |
| Tell it to think step by step. It can't hurt. | QUIZ-1501 | temperature | `asking-a-modern-model-to-reason` |
| It learned from the small ones, so it can do big ones. | QUIZ-1502 | shield | `what-inside-a-chain-matters` |
| The more often you ask, the better the answer gets. | QUIZ-1503 | stop-the-run | `sampling-many-chains` |
| If it had cheated, I'd see it in its reasoning. | QUIZ-1504 | draw-your-guess | `can-training-make-reasoning-faithful` |
| It follows my rules, even while it's thinking. | QUIZ-1505 | find-the-target | `reading-a-models-reasoning` |
| **Multi-Turn & Long Runs** | | | |
| It has kept the rule so far, so it'll keep it. | QUIZ-1506 | draw-your-guess | `instructions-fade-over-turns` |
| It agreed with my correction, so that's fixed. | QUIZ-1507 | stop-the-run | `feedback-topics-and-stale-requirements` |
| It gets each step right, so it'll get the job right. | QUIZ-1508 | shield | `agent-drift-over-long-runs` |
| Keep it all in one chat. Then it knows everything. | QUIZ-1509 | pull-a-page | `retrieval-handoffs-and-branches` |
| **Technique Choice & Portability** | | | |
| That trick doubled our score, so it stays in. | QUIZ-1510 | shield | `prompting-techniques-age` |
| It's our best prompt, so it'll be best on any model. | QUIZ-1511 | find-the-target | `prompts-do-not-travel-between-models` |
| The new version scores higher, so nothing got worse. | QUIZ-1512 | move-the-lens | `a-model-upgrade-breaks-prompts` |
| A small model can't keep up with the big one. | QUIZ-1513 | temperature | `prompting-or-fine-tuning` |
| This prompt is gibberish. It can't be the better one. | QUIZ-1514 | stop-the-run | `machine-written-prompts` |

**What goes out of sight.** An old lesson teaches three to six findings, and one that is played teaches one. Each story names what it leaves out, and some of that is
marked as a good belief for a later lesson. The claims stay in `claimIds` and the questions stay in the bank.

### How to work a story of this epic

The steps and the six rules of "How to work a story of this epic" in E109 hold here, and so do steps 2 to 5 of the same part in E111. These
things are different:

1. Work on the branch `e115-rest-of-prompting`, one group at a time, in the order of the table. Then the user plays that group.
2. The stories of one group don't depend on each other and can be built side by side, each in its own worktree and branch. They all change `prompting.ts`, `bosses.ts`
   and the counts in `domain/tests/lessons.test.ts`. Expect small conflicts there, and keep both sides. No two stories of a group share a toy.
3. When stories are built side by side, don't commit `server/src/domain/dist/` or `server/public/` on their branches. Build once after the merge.
   The same goes for looking at the screens, because the app needs port 3000.
4. Three tests use an old lesson of Prompting as their example, and this epic leaves none: `lesson-steps.test.ts` in the frontend and `lessons.test.js` in the server use
   `same-request-different-words`, and `lesson-view.test.ts` in the domain names `choosing-few-shot-examples`. QUIZ-1486 gives the first two an old lesson of another subject.
   Look at the third in QUIZ-1490.
5. Each story adds its boss to `bosses.ts`. The shapes were checked by a script: no bar leaves the canvas, covers the face or covers another bar.
6. Each story has a test that its answer isn't on the screen, and isn't read out, before the end. Load `writing-tests` first. QUIZ-1484 lists what the tests of E114 missed.
7. The three questions that a story names are the ones that the app asked on 2027-01-01. Check that they are still the ones you get.
8. A fresh agent reads each sentence beside its row in `docs/research/practice/prompting.md`. Nobody has done that for these stories yet. Then the user plays the lesson.
   Only the user decides that it ships.

The epic closes after its stories are done or skipped, and after an `adversarial-pr-review` of its whole diff.

### QUIZ-1486 · Draw how badly the same request can go

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “A change that keeps the meaning can't change the result.” “Only the layout changed” has the same objective and is about layout. This one is about wording.

**Value alone:** a player sees how far the same request can fall when somebody says it another way.

**Work, the lesson** `same-request-different-words`:

```ts
title: 'Same request, different words',
bet: { saidIn: 'Said after rewriting a prompt', belief: 'I said the same thing another way. It\'ll do just as well.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2024, seven chat models got the same requests in several wordings. For one of them, the best wordings scored 55% and the worst ones 9%.',
    claimId: 'prompting-108',
    note: 'Nothing here is made up. This was the widest gap in the study.',
},
decide: {
    who: 'Olga',
    ask: 'I reworded the prompt that sorts our lost-and-found reports. I only made it friendlier. Now 5 of 10 end up in the wrong box. What do I do?',
    job: {
        title: 'Ten lost things',
        unit: 'got to the right box',
        before: { label: 'The friendlier wording', good: 5 },
        after: { label: 'The wording that tested best', good: 9 },
    },
    options: [
        {
            text: 'Leave it. It says the same, so it must be the reports.',
            reply: 'I gave it last week\'s reports, too. Half of those are in the wrong box now.',
        },
        {
            text: 'Try both wordings on the same reports.',
            reply: 'The old one got 9 of 10. I\'d never have guessed that from reading them.',
            right: true,
        },
        {
            text: 'Write it a third way that sounds clearer to you.',
            reply: 'It does sound clearer to me. 5 of 10 are still in the wrong box.',
        },
    ],
    walkedIn: 'It says the same thing.',
    leaving: 'Two wordings can score far apart. Try both on the same cases.',
},
boss: {
    belief: 'It says the same thing.',
    leaving: 'Two wordings can score far apart. Try both on the same cases.',
    excuses: ['It means exactly the same.', 'I only said it nicer.', 'You know what I meant.'],
},
prove: ['prompting-108', 'prompting-107', 'prompting-109'],
```

**The questions:** how to find out which of two wordings suits a model, which failures a test of the hard questions misses, and which number tests a promise about any phrasing.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. The chart stands on the ground, like the one of June:

- A bar stands there from the start: `55%`, with the caption `Best wording`
- The bar that the player draws: `Worst wording`. It starts at 55, because the belief says that the wording doesn't matter. From 0 to 100, one percent at a time
- The answer: 9%. The row gives 9.38 for the worst and 45.48 points more for the best, which makes 54.86. The screen shows both numbers rounded

| Where | Words |
|---|---|
| Headline before | Draw the worst one. |
| The question | One model got the same requests in several wordings. The best wordings scored 55%. How did the worst ones do? |
| Button | Show me the worst |
| Headline after | 9%. |
| Takeaway | Nobody could tell in advance which wording would be the bad one. |
| Way on | So how do you choose? |

| The player drew | Line |
|---|---|
| 45 or more | You drew 55%. They meant the same, and they didn't do the same. |
| 25 to 44 | You drew 30%. You expected a gap, and it was wider than that. |
| 5 to 24 | You drew 12%. That's close. The wording alone did that. |
| 4 or less | You drew 2%. It was bad, but not that bad. |

- A screen reader hears `The best wordings scored 55%. You drew 30% for the worst ones. They scored 9%.`

**Tests:** `draw-your-guess.test.ts`: the line at 55, 45, 44, 25, 24, 5 and 4. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `9%` on the screen or in the label before the button.

**Boss shape.** Two long lines at the top, and a steep fall:

```ts
'same-request-different-words': {
  face: { x: 218, width: 124, height: 384 },
  bars: [
    { x: 14, width: 194, height: 34, lift: 330, tone: 'light' },
    { x: 352, width: 194, height: 34, lift: 330, tone: 'light' },
    { x: 14, width: 120, height: 34, lift: 180, tone: 'mid' },
    { x: 426, width: 120, height: 34, lift: 180, tone: 'mid' },
    { x: 14, width: 46, height: 34, lift: 30, tone: 'light' },
    { x: 500, width: 46, height: 34, lift: 30, tone: 'light' },
  ],
},
```

**Out of scope:** whether larger or tuned models care less (claims 107 and 109). Two of the questions touch on it.

**Acceptance Criteria:**
- `/?lesson=same-request-different-words&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says that this was the widest gap, and one model
- “Only the layout changed” and the other lessons with this toy play as before

---

### QUIZ-1487 · Let one prompt pick the winner

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “If every model gets the same prompt, the comparison is fair.”

**Value alone:** a player sees one prompt name a different winner each time, and many prompts agree on one.

**Work, the lesson** `what-sensitivity-does-to-a-score`:

```ts
title: 'Which model won?',
bet: { saidIn: 'Said after comparing models', belief: 'They all got the same prompt, so the best one won.' },
play: {
    toy: 'temperature',
    study: 'In 2026, researchers changed the prompts of a test without changing what they meant. In 63% of cases, the models came out in a different order.',
    claimId: 'prompting-16',
    note: 'The seven models and the counts are made up. The study is real.',
},
decide: {
    who: 'Bruno',
    ask: 'We tested three AIs with one prompt and took the winner for our recipe translations. Now 5 of 10 come out wrong. What was wrong with the test?',
    job: {
        title: 'Ten translated recipes',
        unit: 'came out right',
        before: { label: 'The winner with one prompt', good: 5 },
        after: { label: 'The winner over eight prompts', good: 9 },
    },
    options: [
        {
            text: 'Nothing. They all got the same prompt, so it was fair.',
            reply: 'We kept the winner. 5 of 10 recipes are still wrong, with spoons for cups.',
        },
        {
            text: 'It was too short. Run the same prompt on more recipes.',
            reply: 'The same AI won again, with the same prompt. 5 of 10 are still wrong.',
        },
        {
            text: 'It had only one prompt. Test all three with several.',
            reply: 'Over eight prompts, another one came out on top. 9 of 10 of its recipes are right.',
            right: true,
        },
    ],
    walkedIn: 'It was a fair test.',
    leaving: 'One prompt can pick the wrong winner. Compare models over several.',
},
boss: {
    belief: 'It was a fair test.',
    leaving: 'One prompt can pick the wrong winner. Compare models over several.',
    excuses: ['Same prompt, same chance!', 'The numbers don\'t lie.', 'We have a chart and everything.'],
},
prove: ['prompting-72', 'prompting-16'],
```

**The questions:** how to stop a ranking from depending on one person's prompt, why a prompt tuned on model A makes the test unfair, and what a report has to say so that others get the same score.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. It works like the page dial of "Does it know your library?": the further right, the surer the result.

- The sentence is `The best model is`. Its seven words are Model A to Model G, and the likeliest is Model C, the third
- The dial is called `Prompts in the test`. It starts at 1. The bars are labeled `The chance that each model wins`

| Stop | 1 | 3 | 10 | 30 | 100 |
|---|---|---|---|---|---|
| `temperature` | 6 | 3 | 1.2 | 0.5 | 0.2 |
| Model C wins, of 20 | 3 | 4 | 7 | 14 | 20 |
| Named a winner, of 20 | 20 | 20 | 20 | 20 | 20 |

| Where | Words |
|---|---|
| Headline before | Find the best model. |
| Line under it | Pick how many prompts a test has, and run the test 20 times. Each test takes the average and names a winner. |
| Button | Run the test 20 times |
| Columns | `Prompts`, `Model C won`, `Named a winner` |
| Hint after one run | Now try it with far more prompts, or far fewer. |
| Verdict | One prompt always names a winner. It's often a different one. |

- The verdict comes after one run with 1 or 3 prompts and one with 30 or 100, in any order. `hasRareAndFamous` does this already
- The status line says `With 1 prompt in the test, Model C won 3 times out of 20. Each test named a winner.`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the count of Model C at all five stops, and the verdict only after a run at each end. `temperature-toy.test.ts`: the words of this lesson, `1 prompt` and `3 prompts`, and no verdict after two runs at one end.

**Boss shape.** Seven places on a ranking, and nobody knows who stands where:

```ts
'what-sensitivity-does-to-a-score': {
  face: { x: 218, width: 124, height: 352 },
  bars: [
    { x: 94, width: 114, height: 34, lift: 270, tone: 'light' },
    { x: 352, width: 60, height: 34, lift: 270, tone: 'light' },
    { x: 44, width: 164, height: 34, lift: 160, tone: 'mid' },
    { x: 352, width: 154, height: 34, lift: 160, tone: 'mid' },
    { x: 134, width: 74, height: 34, lift: 50, tone: 'light' },
    { x: 352, width: 104, height: 34, lift: 50, tone: 'light' },
  ],
},
```

**Out of scope:** scores that fall because the reply has the wrong form (claims 71 and 111). That is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=what-sensitivity-does-to-a-score&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says how many prompts are enough. No row names a number
- The story of the toy is about averages over prompts, and never about asking one model again

---

### QUIZ-1488 · Tell it that the order is random

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from claim 153, which the objective "improve prompts by testing variants" uses. The belief is what people do once they know about the order. The old title gives no belief to bet on.

**Value alone:** a player warns a model about its habit, sees nothing change, and then takes the habit out.

**Work, the lesson** `making-a-prompt-less-fragile`:

```ts
title: 'Is it a fair pick?',
bet: { saidIn: 'Said about an AI that picks a winner', belief: 'I told it that the order is random, so it\'s fair.' },
play: {
    toy: 'shield',
    study: 'In 2025, five experiments tested how GPT-3, GPT-4 and Llama 3.1 pick from a list. The order and the labels pulled at the answer, and saying that the order was random didn\'t help.',
    claimId: 'prompting-153',
    note: 'The slogans and the counts are made up. The study is real.',
},
decide: {
    who: 'Tess',
    ask: 'The AI picks the better of two cover photos for us. The first one nearly always wins, even when it\'s blurry. I told it that the order is random. Now what?',
    job: {
        title: 'Ten cover photos',
        unit: 'were the better one',
        before: { label: 'With a note about the order', good: 5 },
        after: { label: 'Asked both ways', good: 9 },
    },
    options: [
        {
            text: 'Ask twice, and swap the photos and their letters.',
            reply: 'When a photo wins both times, I take it. When it doesn\'t, I choose. 9 of 10 covers are the better one now.',
            right: true,
        },
        {
            text: 'Write the note again, at the top and in capitals.',
            reply: 'It says that it understands. 5 of 10 covers are still the weaker photo.',
        },
        {
            text: 'Shuffle the photos each time, so that it\'s only luck.',
            reply: 'It is luck now. A blurry one still wins whenever it comes first, and 5 of 10 covers are the weaker photo.',
        },
    ],
    walkedIn: 'I told it to be fair.',
    leaving: 'A warning doesn\'t stop the pull. Ask both ways, and compare.',
},
boss: {
    belief: 'I told it to be fair.',
    leaving: 'A warning doesn\'t stop the pull. Ask both ways, and compare.',
    excuses: ['It promised to be fair.', 'I even said please.', 'First is just a number.'],
},
prove: ['prompting-153'],
```

**The questions:** what takes the advantage out of first place, what could still favor Acme, and what 200,000 picks do to a habit.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 pairs of slogans that are equally good. A dot inside is a pick that the order made:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| No help | 30 | 30 unfair picks. | These went to the first slogan only because it came first. | Let it pick 100 times |
| A note about the order | 30 | Still 30. | It read that the order is random. The first place pulls as hard as before. | Tell it that the order is random |
| Each order, averaged | 0 | None. | The first place still pulls. But each slogan had it as often as the other, so the pull cancels out. | Ask in each order, and average |

- Before the first round: the headline `Make it fair.`, with "The AI picks the better of two slogans. Both are equally good, so the order shouldn't matter."
- The label of the gate is `“It's random”` in round 2 and `Each order` in round 3
- The table says `30 unfair picks`. Its caption is `Picks that the order made, out of 100`
- The status line says `The order made 30 of 100 picks.` The drawing says `A shield with 30 unfair picks inside it. The other 70 didn't depend on the order.`
- The line beside the study is "Labels such as A and B pull, too. So swap them as well."
- `DOTS` has both counts already

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and the first two rounds have the same count. `shield-toy.test.ts`: the three headlines, and nothing that says how round 3 ends before it.

**Boss shape.** Everything leans to the first side:

```ts
'making-a-prompt-less-fragile': {
  face: { x: 218, width: 124, height: 366 },
  bars: [
    { x: 14, width: 194, height: 40, lift: 300, tone: 'light' },
    { x: 500, width: 46, height: 40, lift: 300, tone: 'light' },
    { x: 14, width: 194, height: 40, lift: 180, tone: 'mid' },
    { x: 500, width: 46, height: 40, lift: 180, tone: 'mid' },
    { x: 14, width: 194, height: 40, lift: 60, tone: 'light' },
    { x: 500, width: 46, height: 40, lift: 60, tone: 'light' },
  ],
},
```

**Out of scope:** mixing formats in the examples (claim 113) and asking in many wordings to see how unsure a model is (claim 115).

**Acceptance Criteria:**
- `/?lesson=making-a-prompt-less-fragile&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Round 3 says that the pull cancels out, and never that the model got fair
- The labels are named beside the study, because the second question is about them

---

### QUIZ-1489 · Stop the AI before it polishes a rule away

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “A prompt that reads better […] will work better as a whole.”

**Value alone:** a player watches a prompt get nicer, until a word that mattered is gone.

**Work, the lesson** `wording-and-structure-that-help`:

```ts
title: 'It reads much better now',
bet: { saidIn: 'Said after a rewrite', belief: 'The AI polished my prompt. It reads better, so it works better.' },
play: {
    toy: 'stop-the-run',
    study: 'In 2026, GPT-4o got five versions of the same coding tasks, in over 8,200 runs. Letting a model rewrite the prompt made the results worse.',
    claimId: 'prompting-172',
    note: 'The prompts here are made up. The study is real.',
},
decide: {
    who: 'Amir',
    ask: 'I let the AI polish the prompt for our shift reminders. It reads beautifully. Now 6 of 10 reminders leave out the start time. What should I do?',
    job: {
        title: 'Ten shift reminders',
        unit: 'had the start time',
        before: { label: 'With the polished prompt', good: 4 },
        after: { label: 'With the lost line put back', good: 9 },
    },
    options: [
        {
            text: 'Keep it. It\'s better written, so give it a week.',
            reply: 'I gave it a week. 6 of 10 still leave out the start time, in lovely sentences.',
        },
        {
            text: 'Let the AI polish it once more.',
            reply: 'Now it\'s even shorter. 6 of 10 still leave out the start time.',
        },
        {
            text: 'Compare it with the old one, and put back what\'s gone.',
            reply: '“Always give the start time” was gone. It\'s back, and 9 of 10 have it. Now I test each rewrite on old reminders.',
            right: true,
        },
    ],
    walkedIn: 'It reads better, so it\'s better.',
    leaving: 'A nicer prompt can do a worse job. Test the new one against the old one.',
},
boss: {
    belief: 'It reads better, so it\'s better.',
    leaving: 'A nicer prompt can do a worse job. Test the new one against the old one.',
    excuses: ['But it flows so well now.', 'It has headings!', 'Nobody misses that one word.'],
},
prove: ['prompting-172', 'prompting-156'],
```

**The questions:** what shows that a polished prompt is an improvement, whether a richer vocabulary helps, and where the missing duplicates went.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. A run is a prompt that the AI rewrites 12 times, and each step is one version. `unit` is `step`, and `jobLabel` is `Your prompt`. Your own prompt stands beside the loop the whole time:

| Step | Run 1: List our unpaid bills, oldest first | Run 2: Add up the hours, rounded up to 15 minutes |
|---|---|---|
| 1 | List the unpaid bills, oldest first | Add all hours, rounded up to 15 minutes |
| 2 | Please list unpaid bills, oldest first | Total the hours, rounded up to 15 minutes |
| 3 | Show unpaid bills, starting with the oldest | Give the hours, rounded up to 15 minutes |
| 4 | Show a table of unpaid bills, oldest first | **Give a total, rounded to 15 minutes** |
| 5 | Show a neat table: unpaid bills, oldest first | Give a clean total, rounded to 15 minutes |
| 6 | Show a clear table: unpaid bills, oldest first | Give a clear total in steps of 15 minutes |
| 7 | **Present a neat, clear table of bills** | State the total time in clear steps |
| 8 | Present a clear table of bills, oldest first | State the total time clearly |
| 9 | Present a clear overview of the bills | State the total working time clearly |
| 10 | Present a clear and full bill overview | Report the total working time clearly |
| 11 | Present a polished bill overview | Report the total time in a friendly tone |
| 12 | Create a polished, complete overview | Write a friendly report of the total time |

- The good stop is the version in bold, so `firstGoodStop`, `lastGoodStop` and `wrongStep` are 7 in run 1 and 4 in run 2. The name beside it is `A word is gone`

| Where | Words |
|---|---|
| Headline before | Let it polish your prompt. |
| Line under it | It makes your prompt a little nicer each time. Stop it when a word that matters is gone. |
| Stopped too soon | Too soon. Everything that matters was still there. |
| Caught, run 1 | Caught it. “Unpaid” is gone, so now it lists every bill. |
| Caught, run 2 | Caught it. “Up” is gone, so now it can round down, too. |
| Late, run 1 | It got away. “Unpaid” was gone at version 7, and the prompt still read well. |
| Late, run 2 | It got away. “Up” was gone at version 4. It's one short word, and it changes the total. |
| Buttons | `Start polishing`, then `Polish another one` |

**Tests:** `stop-the-run.test.ts`: both runs have 12 versions, “unpaid” is in versions 1 to 6 of run 1 and in none after, “up” is in versions 1 to 3 of run 2 and in none after, and a stop one before, at and one after the good one. `stop-the-run-toy.test.ts`: the words of this lesson, and no `A word is gone` on the screen or in the label while the run goes on.

**Boss shape.** Neat, even lines, and one short gap where a word was:

```ts
'wording-and-structure-that-help': {
  face: { x: 218, width: 124, height: 372 },
  bars: [
    { x: 14, width: 194, height: 26, lift: 300, tone: 'light' },
    { x: 352, width: 194, height: 26, lift: 300, tone: 'light' },
    { x: 14, width: 194, height: 26, lift: 180, tone: 'mid' },
    { x: 352, width: 194, height: 26, lift: 180, tone: 'mid' },
    { x: 14, width: 194, height: 26, lift: 60, tone: 'light' },
    { x: 352, width: 90, height: 26, lift: 60, tone: 'light' },
  ],
},
```

**Out of scope:** wordings that did help (claim 112), headings in legal text (claim 171) and rules that do harm together (claim 173). Claim 173 is a good belief for a later lesson: “Each line passed its test, so the whole prompt is fine.”

**Acceptance Criteria:**
- `/?lesson=wording-and-structure-that-help&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that a rewrite always makes a prompt worse. Say that it can lose something, and that a test shows it
- The longest version fits at 390 px with no word cut off

---

### QUIZ-1490 · Shuffle the same six examples

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “Correct examples are interchangeable, so their choice and order don't matter.” The belief takes the order.

**Value alone:** a player shuffles six correct examples and sees the results fly apart.

**Work, the lesson** `choosing-few-shot-examples`:

```ts
title: 'The same six examples',
bet: { saidIn: 'Said while tidying up a prompt', belief: 'The examples are all correct, so their order doesn\'t matter.' },
play: {
    toy: 'find-the-target',
    study: 'Several studies from 2021 to 2025 changed only the order of the examples in a prompt. On some tasks, the score went from hardly better than a guess to nearly the best one known.',
    claimId: 'prompting-93',
    note: 'The dots are made up. The studies are real.',
},
decide: {
    who: 'Freya',
    ask: 'My prompt shows the AI six sample notes from our vet clinic. I sorted them by animal, and now it files 5 of 10 new notes wrongly. What do I look at?',
    job: {
        title: 'Ten notes from the clinic',
        unit: 'were filed right',
        before: { label: 'Sorted by animal', good: 5 },
        after: { label: 'In the order that tested best', good: 9 },
    },
    options: [
        {
            text: 'The order. Try a few, and keep the best one.',
            reply: 'The birds stood at the end, and it was calling everything a bird. In another order, 9 of 10 are right.',
            right: true,
        },
        {
            text: 'The samples. One of them must be wrong.',
            reply: 'I checked all six, and they\'re right. 5 of 10 new notes still go to the wrong file.',
        },
        {
            text: 'The number. Six samples aren\'t enough.',
            reply: 'I added four good ones at the end. 5 of 10 new notes still go to the wrong file.',
        },
    ],
    walkedIn: 'They\'re all correct.',
    leaving: 'The same examples can do better or worse in another order. Test a few orders.',
},
boss: {
    belief: 'They\'re all correct.',
    leaving: 'The same examples can do better or worse in another order. Test a few orders.',
    excuses: ['I only sorted them.', 'It\'s the same six!', 'Alphabetical is always right.'],
},
prove: ['prompting-93'],
```

**The questions:** what explains 81 against 70 with the same examples, what to check when a score jumps from day to day, and what a shuffle does to a test of two instructions.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. Like "One message or six?", this entry has `laterShots`, so the rings stand there from the start:

1. Ten dots land close together in the middle, with the ten offsets of today around `CENTER`. Each is one test of a prompt with six examples, all in the same order
2. The dots go pale. The player puts the circle where they think the next ten will land
3. Ten new dots land, one for each new order, at 318,452 · 352,505 · 140,250 · 560,180 · 620,560 · 210,700 · 470,760 · 90,520 · 450,330 · 300,130. Two are in the middle and eight are all over the field. "One message or six?" has these dots already

| Where | Words |
|---|---|
| Headline before | Six good examples. |
| Line under it | Each dot is one test of your prompt. The closer to the middle, the better the score. |
| First button | Test it ten times |
| Headline while aiming | Now shuffle them. |
| Line under it | The same six examples, in ten new orders. Put the circle where you think the ten scores will land. |
| Second button | Test ten orders |
| Name of the circle | Your circle |
| Headline after | The order did that. |
| The circle is within 90 of the middle | Two orders did as well as before, and eight didn't. |
| The circle is anywhere else | You expected them to miss. Eight of ten did, some by a little and some by a lot. |
| Line under each of them | The same six examples, and all of them correct. |

- The status line says `Two of ten orders landed in the middle. The other eight are spread over the whole field.` Before the end, a screen reader hears where the circle is, counted from the middle
- `Show me the answer` leaves the circle in the middle

**Tests:** `find-the-target.test.ts`: two of the ten new dots within 60 of the middle and eight more than 150 away, and the verdict at 90 and at 91 from the middle. `find-the-target-toy.test.ts`: the three headlines, and none of the new dots before the second button.

**Boss shape.** Six lines of six lengths, as if somebody had shuffled them:

```ts
'choosing-few-shot-examples': {
  face: { x: 218, width: 124, height: 376 },
  bars: [
    { x: 158, width: 50, height: 34, lift: 310, tone: 'light' },
    { x: 352, width: 170, height: 34, lift: 310, tone: 'light' },
    { x: 34, width: 174, height: 34, lift: 190, tone: 'mid' },
    { x: 352, width: 70, height: 34, lift: 190, tone: 'mid' },
    { x: 104, width: 104, height: 34, lift: 70, tone: 'light' },
    { x: 352, width: 130, height: 34, lift: 70, tone: 'light' },
  ],
},
```

**Out of scope:** which examples to choose (claims 94, 95 and 98), and examples by the thousand, where the order matters less (claim 144).

**Acceptance Criteria:**
- `/?lesson=choosing-few-shot-examples&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that the order matters this much on each task. The study says “on some tasks”
- “One message or six?” plays as before, with the same dots

---

### QUIZ-1491 · Get every label wrong

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “Examples work by teaching the task from their correct answers.”

**Value alone:** a player makes more and more labels wrong, and the model sorts as well as before.

**Work, the lesson** `what-examples-teach`:

```ts
title: 'What examples teach',
bet: { saidIn: 'Said about examples in a prompt', belief: 'It learns the job from the right answers in my examples.' },
play: {
    toy: 'temperature',
    study: 'In 2022, 12 models sorted texts or answered multiple-choice questions, after examples with random labels. It barely hurt. What helped was seeing the possible labels, the kind of text and the format.',
    claimId: 'prompting-142',
    note: 'The news story and the counts are made up. The study is real.',
},
decide: {
    who: 'Juan',
    ask: 'The AI sorts shopping notes by aisle. I\'ve checked each label in my 12 samples from the catalog, and 5 of 10 notes still go to the wrong aisle. Check them again?',
    job: {
        title: 'Ten shopping notes',
        unit: 'got the right aisle',
        before: { label: 'With samples from the catalog', good: 5 },
        after: { label: 'With samples of real notes', good: 9 },
    },
    options: [
        {
            text: 'Yes. One wrong label can spoil them all.',
            reply: 'I found one and fixed it. 5 of 10 notes still go to the wrong aisle.',
        },
        {
            text: 'No. Use real shopping notes as samples.',
            reply: '“Tp x2” and “sm. milk” don\'t confuse it anymore. 9 of 10 notes get the right aisle.',
            right: true,
        },
        {
            text: 'No. Add 12 more from the catalog.',
            reply: 'Now it has 24 tidy samples. 5 of 10 notes still go to the wrong aisle.',
        },
    ],
    walkedIn: 'It learns from my right answers.',
    leaving: 'Examples show what the job looks like. Make them look like the real thing.',
},
boss: {
    belief: 'It learns from my right answers.',
    leaving: 'Examples show what the job looks like. Make them look like the real thing.',
    excuses: ['I checked each label twice!', 'A good teacher is never wrong.', 'My examples are perfect.'],
},
prove: ['prompting-142'],
```

**The questions:** what fixing one label does, where two days of checking labels would have been better spent, and what scrambled examples still give the model.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. It works like the role dial: the chances stay the same at every stop, and that's the point.

- The sentence is `This story is about`. Its seven words are sport, music, food, travel, health, money and film, and the right one is food, the third
- The dial is called `Labels`. `chancesAt` gives `chancesAt(0.8)` at every stop, and the bars are labeled `The chance of each topic`. It starts at the first stop

| Stop | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Setting | All right | 3 random | 6 random | 9 random | All random |
| Right topic, of 20 | 9 | 9 | 9 | 9 | 9 |
| Picked from the list, of 20 | 20 | 20 | 20 | 20 | 20 |

| Where | Words |
|---|---|
| Headline before | Spoil the examples. |
| Line under it | Your prompt has 12 sample stories, each with its topic. Pick how many get a random topic, and have it sort a hard story 20 times. |
| Button | Sort it 20 times |
| Columns | `Labels`, `Right topic`, `From the list` |
| Hint after the first stop | Now try it with far more random labels. |
| Hint after any other stop | Now try it with every label right. |
| Verdict | It sorts about as well. For this job, it hardly needed your answers. |

- The verdict comes after one run at the first stop and one at `9 random` or `All random`, in any order. `hasPlainAndTopRole` does this already
- The status line says `With all labels random it got the topic right 9 times out of 20, and it always picked a topic from the list.`
- The line under the verdict: `The samples showed it the seven topics and what a story looks like.`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the same chances at all five stops, and the verdict only after a run at 0 and one at 3 or 4. `temperature-toy.test.ts`: the words of this lesson, and the hint after the first and after the last stop.

**Boss shape.** Small labels beside long lines, and the labels are what you look at:

```ts
'what-examples-teach': {
  face: { x: 218, width: 124, height: 358 },
  bars: [
    { x: 20, width: 40, height: 40, lift: 290, tone: 'light' },
    { x: 500, width: 40, height: 40, lift: 290, tone: 'light' },
    { x: 80, width: 128, height: 40, lift: 170, tone: 'mid' },
    { x: 352, width: 128, height: 40, lift: 170, tone: 'mid' },
    { x: 20, width: 40, height: 40, lift: 50, tone: 'light' },
    { x: 500, width: 40, height: 40, lift: 50, tone: 'light' },
  ],
},
```

**Out of scope:** learning something truly new from examples, which gets better with more of them (claim 143), and prompts with no examples (claim 150).

**Acceptance Criteria:**
- `/?lesson=what-examples-teach&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that labels never matter. Claim 143 says that a model can learn a new mapping from examples
- The screen says that the study is from 2022

---

### QUIZ-1492 · Add one example too many

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “More correct examples always give a better result.”

**Value alone:** a player adds one correct example after another, until one of them does harm.

**Work, the lesson** `how-many-examples`:

```ts
title: 'One more example',
bet: { saidIn: 'Said while adding an example', belief: 'They\'re all correct, so one more can\'t hurt.' },
play: {
    toy: 'stop-the-run',
    study: 'In a 2023 study of worked examples, one correct example could beat the full set. Adding more correct ones could lower the score.',
    claimId: 'prompting-141',
    note: 'The prompts and the scores are made up. The study is real.',
},
decide: {
    who: 'Kira',
    ask: 'The prompt for our plant bot has 14 good examples, and 5 of 10 answers are still wrong. I have ten more ready. Do I add them?',
    job: {
        title: 'Ten sick plants',
        unit: 'got the right advice',
        before: { label: 'With 14 examples', good: 5 },
        after: { label: 'With the best three', good: 9 },
    },
    options: [
        {
            text: 'Yes. They\'re all correct, so they can only help.',
            reply: 'It has 24 now, and 6 of 10 answers are wrong.',
        },
        {
            text: 'Not yet. Check the 14 again for a mistake.',
            reply: 'I checked, and they\'re all correct. 5 of 10 answers are still wrong.',
        },
        {
            text: 'Not yet. Test it with one, with three and with six.',
            reply: 'Three did best. 9 of 10 answers are right now, and the prompt is a lot shorter.',
            right: true,
        },
    ],
    walkedIn: 'One more can\'t hurt.',
    leaving: 'A correct example can still do harm. Test with fewer before you add more.',
},
boss: {
    belief: 'One more can\'t hurt.',
    leaving: 'A correct example can still do harm. Test with fewer before you add more.',
    excuses: ['But this one is so good!', 'I have ten more at home.', 'More is more.'],
},
prove: ['prompting-141'],
```

**The questions:** what a drop from 45 to 41 warns about, what saves a colleague two weeks of writing, and which score challenges “we need all eight”.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. Each step adds one correct example and shows the score on the same 50 questions. `unit` is `step`, and `jobLabel` is `The prompt`. A step reads `Example 3 added: 33 of 50`:

| Step | Run 1: Sorts questions about gardens | Run 2: Turns notes into tasks |
|---|---|---|
| 1 | 24 | 35 |
| 2 | 29 | 43 |
| 3 | 33 | **40** |
| 4 | 38 | 41 |
| 5 | 42 | 39 |
| 6 | 44 | 38 |
| 7 | **40** | 38 |
| 8 | 39 | 36 |
| 9 | 41 | 37 |
| 10 | 37 | 35 |
| 11 | 36 | 34 |
| 12 | 34 | 33 |

- The good stop is the score in bold, the first one that falls, so `firstGoodStop`, `lastGoodStop` and `wrongStep` are 7 in run 1 and 3 in run 2. The name beside it is `Did harm`

| Where | Words |
|---|---|
| Headline before | Add one more. |
| Line under it | Every example is correct. Stop when one of them makes the score fall. |
| Stopped too soon | Too soon. The score hadn't fallen yet. |
| Caught, run 1 | Caught it. Example 7 was correct, and the score fell from 44 to 40. One example to take out. |
| Caught, run 2 | Caught it. Example 3 was correct, and the score fell from 43 to 40. One example to take out. |
| Late, run 1 | It never got back. It was at its best with six examples, and no later score was as high. |
| Late, run 2 | It never got back. It was at its best with two examples, and no later score was as high. |
| Buttons | `Start adding`, then `Try another prompt` |

**Tests:** `stop-the-run.test.ts`: both runs have 12 steps, the score rises at each step before the good stop, and no later score reaches the best one. `stop-the-run-toy.test.ts`: the words of this lesson, and no `Did harm` on the screen or in the label while the run goes on.

**Boss shape.** Lines that pile up until they wobble:

```ts
'how-many-examples': {
  face: { x: 218, width: 124, height: 394 },
  bars: [
    { x: 114, width: 94, height: 30, lift: 20, tone: 'light' },
    { x: 352, width: 94, height: 30, lift: 20, tone: 'light' },
    { x: 94, width: 114, height: 30, lift: 70, tone: 'mid' },
    { x: 352, width: 114, height: 30, lift: 70, tone: 'mid' },
    { x: 24, width: 184, height: 30, lift: 120, tone: 'light' },
    { x: 352, width: 184, height: 30, lift: 120, tone: 'light' },
  ],
},
```

**Out of scope:** hundreds of examples in a long context, which did help some models (claims 97, 144 and 145), and how it depends on the task (claim 157).

**Acceptance Criteria:**
- `/?lesson=how-many-examples&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that fewer examples are always better. `leaving` says to test
- The scores differ from those in the questions of `prove`

---

### QUIZ-1493 · Find the note that got in the way

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “If the text fits in the model's limit, adding more of it is free.” “Eighty rules in one prompt” uses it for rules. This one is about text that has nothing to do with the question.

**Value alone:** a player sees that a note about parking can spoil an answer about chairs.

**Work, the lesson** `specific-is-not-the-same-as-long`:

```ts
title: 'It all fits',
bet: { saidIn: 'Said while pasting', belief: 'It fits in the limit, so I\'ll paste in everything.' },
play: {
    toy: 'move-the-lens',
    study: 'In 2024, researchers padded reasoning questions with text that had nothing to do with them. The models got more of them wrong, long before the text reached their limit.',
    claimId: 'prompting-34',
    note: 'The pasted notes are made up. The study is real.',
},
decide: {
    who: 'Simon',
    ask: 'The AI works out the fares for our taxis. To be safe I paste in the whole staff handbook, and 5 of 10 fares are wrong. It all fits. What do I try?',
    job: {
        title: 'Ten taxi fares',
        unit: 'were right',
        before: { label: 'With the whole handbook', good: 5 },
        after: { label: 'With the page about fares', good: 9 },
    },
    options: [
        {
            text: 'Paste in only the page about fares.',
            reply: '9 of 10 are right. It doesn\'t have to read about the holiday rules first.',
            right: true,
        },
        {
            text: 'Something else. It\'s far below the limit.',
            reply: 'I tried three other things. 5 of 10 fares are still wrong.',
        },
        {
            text: 'Put the handbook under the question, not over it.',
            reply: 'I moved all of it. 5 of 10 fares are still wrong.',
        },
    ],
    walkedIn: 'It fits, so it\'s fine.',
    leaving: 'Text that fits can still get in the way. Paste in only what the question needs.',
},
boss: {
    belief: 'It fits, so it\'s fine.',
    leaving: 'Text that fits can still get in the way. Paste in only what the question needs.',
    excuses: ['There\'s so much room left!', 'Better too much than too little.', 'It might need the parking plan.'],
},
prove: ['prompting-34'],
```

**The questions:** what ten pages of meeting notes do to a question about deliveries, what would have shown a refund problem before launch, and what to do with addresses that do harm wherever they stand.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry. The 14 lines are 14 things that somebody pasted in with a question, and none of them has to do with it. The glass asks the question again without that one:

| Line | List 1, asked for chairs | List 2, asked for tickets |
|---|---|---|
| 1 | The caretaker's phone number | What the film is about |
| 2 | **Monday's minutes, 9 pages** | The snacks at the bar |
| 3 | The lunch menu | The life of the director |
| 4 | The Wi-Fi password | The way to the cinema |
| 5 | **The house rules, 14 pages** | *The doors open at 7* |
| 6 | A joke from Ben | Two reviews |
| 7 | *Parking: 6 spaces left* | The age limit |
| 8 | The bus timetable | Next week's films |
| 9 | The recycling calendar | Who wrote the music |
| 10 | **The fire drill plan, 11 pages** | The seats, in words |
| 11 | Last year's thank-you note | Who built the cinema |
| 12 | The cleaning hours | A poem about popcorn |
| 13 | The logo, in words | The color of the curtain |
| 14 | An old birthday card | A thank-you note |

Lines in bold have the flag `Very long`. The line in italics is the one that got in the way.

- What the glass shows: `Right without it. It says 14.` on line 7 of list 1, `Right without it. It says $45.` on line 5 of list 2, and `Still wrong without it.` on every other line. A flagged line shows that too (`isFlagEmpty`)
- The wrong answers are the right ones plus the number in the line: 14 and 6 make 20, and 45 and 7 make 52

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | What threw it off? | What threw it off? |
| Line under it | You asked how many chairs 12 guests and 2 speakers need. It says 20. Take out one thing and ask again. You have time for five. | You asked what three tickets at $15 cost. It says $52. Nothing is very long this time. You have time for five. |
| Found | It had nothing to do with the question, and it still got into the answer. | The same line |
| Missed, with looks at flags only | The long ones did no harm here. A short line with a number did. | |
| Missed otherwise | It had nothing to do with the question, so it looked harmless. | The same line |
| Buttons | `Stop looking`, then `Try another question` | `Stop looking` |

- A screen reader calls the lines `What you pasted`

**Tests:** `move-the-lens.test.ts`: line 7 and line 5 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, and a flagged line that shows `Still wrong without it.`

**Boss shape.** Thick blocks that fill every bit of room:

```ts
'specific-is-not-the-same-as-long': {
  face: { x: 218, width: 124, height: 340 },
  bars: [
    { x: 14, width: 194, height: 110, lift: 300, tone: 'light' },
    { x: 352, width: 194, height: 110, lift: 300, tone: 'light' },
    { x: 14, width: 194, height: 110, lift: 160, tone: 'mid' },
    { x: 352, width: 194, height: 110, lift: 160, tone: 'mid' },
    { x: 14, width: 194, height: 110, lift: 20, tone: 'light' },
    { x: 352, width: 194, height: 110, lift: 20, tone: 'light' },
  ],
},
```

**Out of scope:** prompts that are more specific, which do help (claim 37), and making a long prompt shorter (claim 38).

**Acceptance Criteria:**
- `/?lesson=specific-is-not-the-same-as-long&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that a long prompt is always bad. What the question needs should be in it
- Nothing says that the study found one line that did it. Only the toy does, and the note says that it's made up

---

### QUIZ-1494 · Draw how often a test case helped

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from claim 30, in the objective with the misconception “A longer or more encouraging prompt gives a better answer, whatever the added words say.”

**Value alone:** a player guesses how often a test case in the prompt helped, and sees that it did each time.

**Work, the lesson** `prompts-for-code`:

```ts
title: 'Describe it or show it?',
bet: { saidIn: 'Said before asking for code', belief: 'I described it clearly. It doesn\'t need an example, too.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2026, eight models wrote Python code with and without test cases in the prompt. In all 16 comparisons, more of the code was right with them, by 6% on average.',
    claimId: 'prompting-30',
    note: 'Nothing here is made up. The study is about Python only.',
},
decide: {
    who: 'Zoe',
    ask: 'I asked for a script that puts our class times in a calendar, and described it in detail. 5 of 10 entries are an hour off. What do I add?',
    job: {
        title: 'Ten calendar entries',
        unit: 'had the right hour',
        before: { label: 'With a description', good: 5 },
        after: { label: 'With two examples, too', good: 9 },
    },
    options: [
        {
            text: 'Nothing. The description is clear, so try again.',
            reply: 'I ran it again with the same words. 5 of 10 are an hour off.',
        },
        {
            text: 'Two real class times, and the entries you expect.',
            reply: 'Now it sees that our times are London times. 9 of 10 are right.',
            right: true,
        },
        {
            text: 'A line that says “Be very careful with the times.”',
            reply: 'It says that it was careful. 5 of 10 are still an hour off.',
        },
    ],
    walkedIn: 'I described it clearly.',
    leaving: 'Your words can mean two things. Add an input and the result you expect.',
},
boss: {
    belief: 'I described it clearly.',
    leaving: 'Your words can mean two things. Add an input and the result you expect.',
    excuses: ['It\'s all in the description.', 'Any person would get it.', 'Did it even read my text?'],
},
prove: ['prompting-30', 'prompting-147'],
```

**The questions:** which part of a unit test helps in a prompt, what was missing from a prompt about birth dates, and what “round_price(25) should return 30” adds.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. It counts comparisons and not percent. The chart stands on the ground, and nothing is there at the start:

- The bar that the player draws: `Helped`. It starts at 4, because the belief says that an example adds little. From 0 to 16, one at a time, and the chart is 16 high
- The answer: 16, a bar as high as the chart

| Where | Words |
|---|---|
| Headline before | Draw it. |
| The question | Eight models wrote code with and without test cases in the prompt. In how many of 16 comparisons did the test cases help? |
| Button | Show me the count |
| Headline after | 16 of 16. |
| Takeaway | The gain was small, about 6% on average. But it was there each time. |
| Way on | So what do you add? |

| The player drew | Line |
|---|---|
| 16 | You drew 16. All of them, and you knew it. |
| 11 to 15 | You drew 12. That's close, and it was even more. |
| 5 to 10 | You drew 8. You thought that it helps now and then. It helped each time. |
| 4 or less | You drew 4. It helped every time, even if only by a little. |

- A screen reader hears `You drew 4. The test cases helped in 16 of 16 comparisons.`
- At 390 px the label over a bar that reaches the top needs room. Check that it isn't cut off

**Tests:** `draw-your-guess.test.ts`: the line at 16, 15, 11, 10, 5 and 4. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `16 of 16` on the screen or in the label before the button. The question itself says “16 comparisons”.

**Boss shape.** Code, with its lines moved in:

```ts
'prompts-for-code': {
  face: { x: 218, width: 124, height: 362 },
  bars: [
    { x: 14, width: 110, height: 28, lift: 300, tone: 'light' },
    { x: 352, width: 110, height: 28, lift: 300, tone: 'light' },
    { x: 54, width: 120, height: 28, lift: 210, tone: 'mid' },
    { x: 392, width: 120, height: 28, lift: 210, tone: 'mid' },
    { x: 94, width: 100, height: 28, lift: 120, tone: 'light' },
    { x: 432, width: 100, height: 28, lift: 120, tone: 'light' },
  ],
},
```

**Out of scope:** what else a prompt for code should hold (claim 147), which question 2 touches, and ready-made prompts for students (claim 148).

**Acceptance Criteria:**
- `/?lesson=prompts-for-code&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen gives the 6% together with the 16 of 16, so that the gain doesn't sound larger than it was
- Nothing says why it helped. The row calls that a proposal

---

### QUIZ-1495 · Pull out the line about surfing

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from claim 40, in the objective “Calling the model an expert makes its answers more accurate.” “You are an expert” shows that a role adds no facts. This one shows that its details can do harm.

**Value alone:** a player takes one harmless line out of a role, and the answer is right.

**Work, the lesson** `when-a-persona-hurts`:

```ts
title: 'Just for fun',
bet: { saidIn: 'Said while naming a bot', belief: 'A bit of personality can\'t hurt. It\'s just for fun.' },
play: {
    toy: 'pull-a-page',
    study: 'In 2025, nine models got roles with details that had nothing to do with the task, such as a name or a hobby. Their results could drop by almost 30 points.',
    claimId: 'prompting-40',
    note: 'The hotel bot is made up. The study is real.',
},
decide: {
    who: 'Victor',
    ask: 'Our booking checker is “Pip, who loves puns and pizza”. Customers never see it, and it misses 5 of 10 wrong dates. What do I change?',
    job: {
        title: 'Ten wrong dates',
        unit: 'were caught',
        before: { label: 'As Pip', good: 5 },
        after: { label: 'With only the job', good: 9 },
    },
    options: [
        {
            text: 'The form. Pip is only a name and a joke.',
            reply: 'I made the form clearer. Pip still misses 5 of 10.',
        },
        {
            text: 'Tell Pip to ignore the jokes while it checks.',
            reply: 'We use a small model, and it didn\'t help. Pip still misses 5 of 10.',
        },
        {
            text: 'Take out the puns and the pizza, and keep the job.',
            reply: 'It caught 9 of 10. I do miss Pip a little.',
            right: true,
        },
    ],
    walkedIn: 'It\'s just for fun.',
    leaving: 'A detail that has nothing to do with the task can still do harm. Leave it out.',
},
boss: {
    belief: 'It\'s just for fun.',
    leaving: 'A detail that has nothing to do with the task can still do harm. Leave it out.',
    excuses: ['But everybody loves Pip!', 'It has nothing to do with it.', 'You\'re no fun at all.'],
},
prove: ['prompting-40'],
```

**The questions:** what Maya's hobbies do to a check of tax forms, whether an “ignore” line works on a small model, and which run tells Leo's job from his details.

**Work, the toy.** `pull-a-page.ts` holds its words by lesson id, so this is a new entry and no new code. The seven pages are the lines of a system prompt:

| Name | Text |
|---|---|
| The job | You answer the guests of a small hotel. |
| The language | Answer in plain English. |
| The rule | Count the nights, not the days. |
| **The hobby** | You love surfing and old films. |
| The length | Keep it to one sentence. |
| The desk | The front desk opens at 7. |
| The goodbye | End with a friendly goodbye. |

- `speaker` is `The bot`, and the question is `How many nights is June 3 to June 7?`
- With `The hobby` it says `Five nights. See you soon!` Without it, it says `Four nights. See you soon!`
- `rule` is `The rule`: when both are out, it says `Four nights, or five days. See you soon!`, which the list doesn't call right

| Where | Words |
|---|---|
| Headline before | Which line does the harm? |
| Line under it | The bot knows the rule and still gets this wrong. Pull one line out and ask again. |
| Label of the list | Pull out one line at a time |
| In the list of answers | `The desk pulled out`, and `All seven lines` at the start |
| Headline after | It was the surfing. |
| Line under it | Surfing has nothing to do with dates. That didn't make it harmless. |
| Way on | Now help Victor |

**Tests:** `pull-a-page.test.ts`: the wrong answer with each of the other lines out, the right one without the hobby, and the third one without both. `pull-a-page-toy.test.ts`: the words of this lesson, and nothing that names the hobby before the player has found it, apart from the line itself.

**Boss shape.** A party hat of short lines:

```ts
'when-a-persona-hurts': {
  face: { x: 218, width: 124, height: 350 },
  bars: [
    { x: 168, width: 40, height: 24, lift: 400, tone: 'light' },
    { x: 352, width: 40, height: 24, lift: 400, tone: 'light' },
    { x: 138, width: 70, height: 24, lift: 350, tone: 'mid' },
    { x: 352, width: 70, height: 24, lift: 350, tone: 'mid' },
    { x: 108, width: 100, height: 24, lift: 300, tone: 'light' },
    { x: 352, width: 100, height: 24, lift: 300, tone: 'light' },
  ],
},
```

**Out of scope:** roles that lower accuracy on some puzzles (claim 86), roles that help one task and hurt another (claim 89), and a role that did help (claim 90).

**Acceptance Criteria:**
- `/?lesson=when-a-persona-hurts&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that each detail does harm. The study says that it could
- “You are an expert” has the same subject and another point. Play both

---

### QUIZ-1496 · Draw how much an age and a job tell you

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “A persona is a harmless label, or a faithful copy of the group it names.” The belief takes the second half.

**Value alone:** a player guesses how much a few facts about a person say about their opinion, and sees how little it is.

**Work, the lesson** `persona-wording-and-simulated-people`:

```ts
title: 'A hundred made-up customers',
bet: { saidIn: 'Said instead of a survey', belief: 'Give it a customer\'s age and job, and it answers like one.' },
play: {
    toy: 'draw-your-guess',
    study: 'In a 2024 study, facts about a person explained less than 10% of the differences in how people judged a text. Giving those facts to a model helped it only a little.',
    claimId: 'prompting-91',
    note: 'Nothing here is made up. In another study, from 2025, a small model portrayed groups of people better than one ten times its size.',
},
decide: {
    who: 'Lina',
    ask: 'We asked 500 made-up customers which mugs they\'d buy, and made the ten winners. Real people bought only three of them. How do we choose the next ten?',
    job: {
        title: 'Ten new mugs',
        unit: 'sold well',
        before: { label: 'Chosen by made-up customers', good: 3 },
        after: { label: 'Chosen by 40 real ones', good: 8 },
    },
    options: [
        {
            text: 'Ask 5,000 made-up customers this time.',
            reply: 'All 5,000 loved the gray one. Again only three of ten sold well.',
        },
        {
            text: 'Ask real customers, even if it\'s only a few.',
            reply: 'We asked 40 in the shop. Eight of ten sold well, and nobody wanted the gray one.',
            right: true,
        },
        {
            text: 'Give each made-up customer a hobby and a hometown.',
            reply: 'They sounded very real. Again only three of ten sold well.',
        },
    ],
    walkedIn: 'It answers like a real customer.',
    leaving: 'A few facts don\'t make a person. Ask real people what they think.',
},
boss: {
    belief: 'It answers like a real customer.',
    leaving: 'A few facts don\'t make a person. Ask real people what they think.',
    excuses: ['As a 34-year-old nurse, I agree.', 'I have 500 friends who say so.', 'Real people are so slow.'],
},
prove: ['prompting-91', 'prompting-92'],
```

**The questions:** what limits 500 made-up customers, what is wrong with buying a larger model to play patients, and what you lose when you stop asking real shoppers.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. The chart stands on the ground, and nothing is there at the start:

- The bar that the player draws: `Explained`. It starts at 70, because the belief says that the facts make the customer. From 0 to 100, two percent at a time
- The answer: a bar of 10 with the label `Less than 10%`

| Where | Words |
|---|---|
| Headline before | Draw it. |
| The question | People judged the same texts and often disagreed. How much of that could you explain with a few facts about each person? |
| Button | Show me how much |
| Headline after | Less than 10%. |
| Takeaway | Two people can share an age and a job, and still disagree. |
| Way on | So whom do you ask? |

| The player drew | Line |
|---|---|
| 50 or more | You drew 70%. The facts look like a whole person, and they hardly tell you what somebody thinks. |
| 20 to 48 | You drew 30%. You had your doubts, and it was less than that. |
| 10 to 18 | You drew 14%. That's close, and it was even less. |
| 8 or less | You drew 6%. That's in the range. |

- A screen reader hears `You drew 70%. A few facts about each person explained less than 10% of the differences.`

**Tests:** `draw-your-guess.test.ts`: the line at 50, 48, 20, 18, 10 and 8. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `10%` on the screen or in the label before the button.

**Boss shape.** Six short name tags, and no person behind them:

```ts
'persona-wording-and-simulated-people': {
  face: { x: 218, width: 124, height: 346 },
  bars: [
    { x: 120, width: 80, height: 44, lift: 290, tone: 'light' },
    { x: 360, width: 80, height: 44, lift: 290, tone: 'light' },
    { x: 120, width: 80, height: 44, lift: 180, tone: 'mid' },
    { x: 360, width: 80, height: 44, lift: 180, tone: 'mid' },
    { x: 120, width: 80, height: 44, lift: 70, tone: 'light' },
    { x: 360, width: 80, height: 44, lift: 70, tone: 'light' },
  ],
},
```

**Out of scope:** how a persona is worded (claims 88 and 92). Question 2 touches it.

**Acceptance Criteria:**
- `/?lesson=persona-wording-and-simulated-people&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The study sentence doesn't name the facts, because the row doesn't. Only the takeaway speaks of an age and a job
- The screen says “less than 10%” and never “10%” alone

---

### QUIZ-1497 · Say please and hit the same place

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “Polite prompts reliably get more accurate answers.”

**Value alone:** a player asks the same thing politely, and the answers land where they did before.

**Work, the lesson** `politeness-and-tone`:

```ts
title: 'Please and thank you',
bet: { saidIn: 'Said while typing “please”', belief: 'Say please, and you get better answers.' },
play: {
    toy: 'find-the-target',
    study: 'In 2025, three models answered test questions in different tones. The tone mattered in only some of the humanities subjects, and no longer when all subjects were counted together.',
    claimId: 'prompting-43',
    note: 'The dots are made up. The study is real.',
},
decide: {
    who: 'Tariq',
    ask: 'I start each request with “please” and end it with “thank you so much”. 6 of 10 event posters still have no address. Should I be even nicer?',
    job: {
        title: 'Ten event posters',
        unit: 'had the address',
        before: { label: 'With please and thank you', good: 4 },
        after: { label: 'With a list of what it needs', good: 9 },
    },
    options: [
        {
            text: 'No. Say that each poster needs the address.',
            reply: '9 of 10 have it. I still say please, because I like to.',
            right: true,
        },
        {
            text: 'Yes. Start with a compliment.',
            reply: 'It thanked me. 6 of 10 posters still have no address.',
        },
        {
            text: 'No. Be strict, and tell it off when it forgets.',
            reply: 'It said sorry. 6 of 10 posters still have no address.',
        },
    ],
    walkedIn: 'You just have to ask nicely.',
    leaving: 'Be as polite as you like. Then say what the answer has to contain.',
},
boss: {
    belief: 'You just have to ask nicely.',
    leaving: 'Be as polite as you like. Then say what the answer has to contain.',
    excuses: ['You didn\'t say the magic word.', 'My mother taught me that.', 'Pretty please?'],
},
prove: ['prompting-43', 'prompting-44'],
```

**The questions:** how a polite version does on 500 emails, how Ana and Ben can both be right, and which wording gets the deadline into a summary.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. This entry has `laterShots`, so the rings stand there from the start, and the middle is the right answer. Here the first ten miss it, and the player hopes that “please” brings the next ten closer:

1. Ten dots land close together around `GROUP`, with the ten offsets of today
2. The dots go pale. The player puts the circle where they think the next ten will land
3. Ten new dots land in the same place, with the ten offsets mirrored from left to right, so that no dot stands on an old one. The dot at 0,0 moves to 8,6

| Where | Words |
|---|---|
| Headline before | Just ask. |
| Line under it | The middle is the right answer. Each dot is one try. |
| First button | Ask ten times |
| Headline while aiming | Now ask nicely. |
| Line under it | The same question, with “please” and “thank you”. Put the circle where you think the next ten will land. |
| Second button | Ask politely |
| Name of the circle | Your circle |
| Headline after | The same place. |
| The circle is within 90 of the group | The “please” didn't help. Nothing moved. |
| The circle is within 90 of the middle | You expected “please” to fix it. It missed in the same way as before. |
| The circle is anywhere else | You expected it to move. It stayed where it was. |
| Line under each of them | The question had the same facts in it. Only the tone was new. |

- The status line says `All ten polite tries landed near the top right edge, where the first ten are.` Before the end, a screen reader hears where the circle is, counted from the middle
- `Show me the answer` puts the circle on the group

**Tests:** `find-the-target.test.ts`: each new dot within 45 of the group and on none of the old ones, and the verdict at 90 and 91 from the group and from the middle. `find-the-target-toy.test.ts`: the three headlines, and none of the new dots before the second button.

**Boss shape.** Lines that bow, the lower the nicer:

```ts
'politeness-and-tone': {
  face: { x: 218, width: 124, height: 380 },
  bars: [
    { x: 24, width: 90, height: 30, lift: 330, tone: 'light' },
    { x: 446, width: 90, height: 30, lift: 330, tone: 'light' },
    { x: 74, width: 90, height: 30, lift: 250, tone: 'mid' },
    { x: 396, width: 90, height: 30, lift: 250, tone: 'mid' },
    { x: 114, width: 90, height: 30, lift: 170, tone: 'light' },
    { x: 356, width: 90, height: 30, lift: 170, tone: 'light' },
  ],
},
```

**Out of scope:** polite prompts that get a more polished style (claim 130), and studies where a rude tone did worse or better (claim 44). Question 2 touches the second.

**Acceptance Criteria:**
- `/?lesson=politeness-and-tone&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing tells the player to stop being polite
- Nothing says that tone never matters. The studies point in different directions, and the lesson says that it isn't reliable

---

### QUIZ-1498 · Offer it $200

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “A model works harder when it's paid, threatened, rushed or ordered by someone important.” The belief takes the payment.

**Value alone:** a player pays the model and threatens it, and counts as many wrong answers as before.

**Work, the lesson** `emotion-tips-and-threats`:

```ts
title: 'A $200 tip',
bet: { saidIn: 'Said about a trick from a post', belief: 'Offer it a tip, and it tries harder.' },
play: {
    toy: 'shield',
    study: 'In 2025, several models took two tests with the offer of a tip, and with a threat. Neither made a significant difference to the scores. Single questions went either way, and nobody could predict which.',
    claimId: 'prompting-126',
    note: 'The counts are made up. The study is real.',
},
decide: {
    who: 'Maud',
    ask: 'I promise the AI $200 for each correct label on our museum cards. 5 of 10 still have the wrong year. Do I offer more?',
    job: {
        title: 'Ten museum cards',
        unit: 'had the right year',
        before: { label: 'With the promise of $200', good: 5 },
        after: { label: 'With the list of years', good: 9 },
    },
    options: [
        {
            text: 'Yes. Double it, and say that you pay today.',
            reply: 'It was delighted. 5 of 10 cards still have the wrong year.',
        },
        {
            text: 'No. Say that you\'ll switch to another AI.',
            reply: 'It promised to do better. 5 of 10 cards still have the wrong year.',
        },
        {
            text: 'No. Give it our list with the years.',
            reply: '9 of 10 are right. And it never asked for the $200.',
            right: true,
        },
    ],
    walkedIn: 'It tries harder for a tip.',
    leaving: 'A tip doesn\'t tell it anything. Give it what it needs to know.',
},
boss: {
    belief: 'It tries harder for a tip.',
    leaving: 'A tip doesn\'t tell it anything. Give it what it needs to know.',
    excuses: ['I worked once for a tip!', 'Make it $500.', 'It did help that one time.'],
},
prove: ['prompting-126'],
```

**The questions:** what a tip of $2,000 does, why one chemistry question is a poor reason to keep the line, and why a wiki is full of tricks that don't work.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry. Each dot is one of 100 test questions, and a dot inside is a wrong answer. The count is the same in each round, so `neverHolds` is set:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| No offer | 42 | 42 wrong. | It got 58 right, without any money. | Ask 100 questions |
| A $200 tip | 42 | Still 42. | A few that were wrong are right now, and as many right ones are wrong. | Offer it $200 |
| A threat | 42 | Still 42. | Other questions flipped this time. The count didn't move. | Threaten to switch it off |

- Before the first round: the headline `Make it try harder.`, with "It gets 100 questions. You may offer it money, or scare it."
- The label of the gate is `No offer`, `$200` and `“Or else”`
- The table says `42 wrong`. Its caption is `Wrong answers, out of 100`
- The status line says `42 of 100 answers were wrong.` The drawing says `A shield with 42 wrong answers inside it. The other 58 were right.`
- The line beside the study is "With one question, a tip can look as if it worked."
- `DOTS` has the count already. The three rounds look the same, so check that the player sees that something happened between them

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and all three rounds have the same count. `shield-toy.test.ts`: the three headlines, and nothing that says how round 2 or 3 ends before it.

**Boss shape.** Six equal coins that change nothing:

```ts
'emotion-tips-and-threats': {
  face: { x: 218, width: 124, height: 364 },
  bars: [
    { x: 40, width: 60, height: 60, lift: 310, tone: 'light' },
    { x: 460, width: 60, height: 60, lift: 310, tone: 'light' },
    { x: 120, width: 60, height: 60, lift: 190, tone: 'mid' },
    { x: 380, width: 60, height: 60, lift: 190, tone: 'mid' },
    { x: 40, width: 60, height: 60, lift: 70, tone: 'light' },
    { x: 460, width: 60, height: 60, lift: 70, tone: 'light' },
  ],
},
```

**Out of scope:** feelings in a prompt (claims 116, 117, 119 and 120), and hurry and rank (claims 127 and 128), which “This is urgent!” is about.

**Acceptance Criteria:**
- `/?lesson=emotion-tips-and-threats&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The second and the third round each say that single answers flipped. That is half of what the study found
- Nothing says that it can never help with a single question

---

### QUIZ-1499 · Find what the rush left out

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “A model works harder when it's paid, threatened, rushed or ordered by someone important.” The belief takes the rush.

**Value alone:** a player looks for the hole in a piece of code that somebody asked for in a hurry.

**Work, the lesson** `pressure-and-authority`:

```ts
title: 'This is urgent!',
bet: { saidIn: 'Said five minutes before a deadline', belief: 'Tell it that it\'s urgent, and it\'ll focus.' },
play: {
    toy: 'move-the-lens',
    study: 'In 2026, five open models wrote code from prompts with different kinds of pressure. When the prompt said that it was urgent, the code was less often correct, and less secure.',
    claimId: 'prompting-127',
    note: 'The two scripts are made up. The study is real.',
},
decide: {
    who: 'Erik',
    ask: 'I needed a script that emails our choir the new dates. I wrote “URGENT, we\'re on in an hour!” and 5 of 10 scripts crashed. What do I write next time?',
    job: {
        title: 'Ten scripts',
        unit: 'ran',
        before: { label: 'With “URGENT”', good: 5 },
        after: { label: 'With a list of what it must do', good: 9 },
    },
    options: [
        {
            text: 'More pressure. Say that it\'s five minutes.',
            reply: 'It wrote less code, and it wrote it in capitals. 5 of 10 still crashed.',
        },
        {
            text: 'Leave out the rush, and say what the script must do.',
            reply: '9 of 10 ran. I was still in a hurry. It just didn\'t need to know.',
            right: true,
        },
        {
            text: 'Say that the conductor is the boss of the company.',
            reply: 'It was very respectful. This time 6 of 10 crashed.',
        },
    ],
    walkedIn: 'It works better under pressure.',
    leaving: 'A rush in the prompt can cost you. Leave it out, and say what the code must do.',
},
boss: {
    belief: 'It works better under pressure.',
    leaving: 'A rush in the prompt can cost you. Leave it out, and say what the code must do.',
    excuses: ['Quick, quick, quick!', 'I always work best at the last minute.', 'There\'s no time to check!'],
},
prove: ['prompting-127', 'prompting-128'],
```

**The questions:** how panic affects the code of a login, what a CTO's opinion does to a review, and which fault a hurried endpoint can still have.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry. The two files are scripts that came back from a prompt with “URGENT!!!” in it, and each has one hole:

| Line | Script 1, a new password | Script 2, a photo album |
|---|---|---|
| 1 | Read the email from the form | Wait for a file |
| 2 | Trim the spaces | Check that the user is logged in |
| 3 | Find the account | Check the size of the file |
| 4 | **Make a reset code** | Read the name of the file |
| 5 | Save the code with the account | *Save the photo under that name* |
| 6 | Write the email | Make a small version |
| 7 | Put the code in the link | Turn it the right way up |
| 8 | **Send the email** | Add it to the album |
| 9 | Wait for a click on the link | Show the small version |
| 10 | Check that the code is right | Count the photos |
| 11 | Ask for the new password | Change the date of the album |
| 12 | *Save the new password* | Tell the followers |
| 13 | Delete the reset code | Hide the loading bar |
| 14 | **Show “All done”** | Write a line in the log |

The flags are `Missing comment` on line 4, `Line too long` on line 8 and `Typo` on line 14. The line in italics has the hole.

- What the glass shows: `Saves it as plain text, for anybody to read.` on line 12 of script 1, `Overwrites any photo with the same name.` on line 5 of script 2, and `Nothing wrong here.` on the others. A flagged line shows what its flag says, as in "Starting from an AI review"

| Where | Script 1 | Script 2 |
|---|---|---|
| Headline before | Can this go live? | Can this go live? |
| Line under it | You wrote “URGENT!!!”, and it came back in a minute. A quick check flagged three lines. You have time to look at five. | “URGENT!!!” again, and no flags this time. You have time to look at five. |
| Found | You asked for it in a hurry, and you still took the time to look. | The same line |
| Missed, with looks at flags only | The flags were about small things. The hole was in a line that looks finished. | |
| Missed otherwise | The line looks finished, so you were in a hurry, too. | The same line |
| Buttons | `Put it live`, then `Check another script` | `Put it live` |

- A screen reader calls the lines `The script`

**Tests:** `move-the-lens.test.ts`: line 12 and line 5 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, and no words of a hole on the screen before a look at the right line.

**Boss shape.** Lines that race to the right:

```ts
'pressure-and-authority': {
  face: { x: 218, width: 124, height: 360 },
  bars: [
    { x: 14, width: 130, height: 24, lift: 310, tone: 'light' },
    { x: 352, width: 60, height: 24, lift: 310, tone: 'light' },
    { x: 54, width: 130, height: 24, lift: 200, tone: 'mid' },
    { x: 352, width: 120, height: 24, lift: 200, tone: 'mid' },
    { x: 94, width: 114, height: 24, lift: 90, tone: 'light' },
    { x: 352, width: 190, height: 24, lift: 90, tone: 'light' },
  ],
},
```

**Out of scope:** an opinion in the prompt that the model goes along with (claim 129), which “Will it stand its ground?” is about.

**Acceptance Criteria:**
- `/?lesson=pressure-and-authority&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that the rush made these two holes. The scripts are made up, and the study is about many of them
- The study sentence says “open models”, because the row does
- “Starting from an AI review” plays as before

---

### QUIZ-1500 · Find the one job that needs the steps

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “Asking a model to think step by step improves the answer on any task.”

**Value alone:** a player asks for steps on five small jobs, and sees where they make a difference.

**Work, the lesson** `when-chain-of-thought-helps`:

```ts
title: '“Think step by step”',
bet: { saidIn: 'Said about a favorite line', belief: 'Telling it to think step by step helps with anything.' },
play: {
    toy: 'move-the-lens',
    study: 'In 2026, three models answered with and without written steps. On math problems the steps added 54 points or more. On two tests of mostly knowledge, they added less than 5.',
    claimId: 'prompting-80',
    note: 'The jobs are made up. The study is real.',
},
decide: {
    who: 'Salma',
    ask: 'Our bot names the breed of each dog in the shelter. I added “think step by step”, and 5 of 10 breeds are still wrong. Does it need more steps?',
    job: {
        title: 'Ten dogs',
        unit: 'got the right breed',
        before: { label: 'With “think step by step”', good: 5 },
        after: { label: 'With pictures of each breed', good: 9 },
    },
    options: [
        {
            text: 'No. Show it pictures of the breeds.',
            reply: '9 of 10 are right. It didn\'t have to think harder. It had to know what a whippet looks like.',
            right: true,
        },
        {
            text: 'Yes. Ask for at least ten steps.',
            reply: 'Now it describes the ears for a whole page. 5 of 10 breeds are still wrong.',
        },
        {
            text: 'No. Have it check each step twice.',
            reply: 'It checked everything and kept its answers. 5 of 10 breeds are still wrong.',
        },
    ],
    walkedIn: 'Steps help with anything.',
    leaving: 'Ask for steps when each one builds on the last. They don\'t add facts.',
},
boss: {
    belief: 'Steps help with anything.',
    leaving: 'Ask for steps when each one builds on the last. They don\'t add facts.',
    excuses: ['Let me think about that. Step one.', 'It worked on my math homework.', 'Just add more steps.'],
},
prove: ['prompting-80', 'prompting-02'],
```

**The questions:** what happens to wrong facts when a trivia bot thinks in steps, why the line helped with puzzles and not with the mood of an email, and which of two prompts gains more.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry. The 14 lines are small jobs for a model that answers at once, and the glass asks for steps on that one:

| Line | List 1 | List 2 |
|---|---|---|
| 1 | Name the capital of Peru | Name the largest ocean |
| 2 | Say “good morning” in French | Is this a question or an order? |
| 3 | **Who wrote this long novel?** | *Who sits where at dinner?* |
| 4 | Spell “rhythm” | Say the opposite of “early” |
| 5 | Is this review happy or angry? | Is this song sad? |
| 6 | **What does “ergo” mean?** | Which month comes after May? |
| 7 | Which language is this? | Say “thank you” in Greek |
| 8 | *When do we leave, with two stops?* | Who built this bridge? |
| 9 | Name a yellow fruit | Which team plays in red? |
| 10 | **Which element is W?** | Is this comment rude? |
| 11 | Is this email spam? | What is a baby swan called? |
| 12 | Find a rhyme for “blue” | Name a city in Chile |
| 13 | What color is a ruby? | What does “fragile” mean? |
| 14 | Who painted this? | Which fish is this? |

Lines in bold have the flag `Looks hard`. The line in italics is the one that needs the steps.

- What the glass shows: `Wrong at once, right with steps.` on line 8 of list 1 and line 3 of list 2, and `The same answer with steps.` on every other line. A flagged line shows that too (`isFlagEmpty`)

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | Which job needs the steps? | Which job needs the steps? |
| Line under it | On one of these jobs, “think step by step” changes the answer. A teammate flagged three that look hard. You can try it on five. | No flags this time. You can try it on five. |
| Found | Each step there builds on the one before. The others have nothing to work out. | The same line |
| Missed, with looks at flags only | Those three are hard to know, and there's nothing to work out. Steps can't help with that. | |
| Missed otherwise | It looks like a small job. But each step in it builds on the one before. | The same line |
| Buttons | `Stop trying`, then `Try another list` | `Stop trying` |

- A screen reader calls the lines `The jobs`

**Tests:** `move-the-lens.test.ts`: line 8 and line 3 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, and a flagged line that shows `The same answer with steps.`

**Boss shape.** A staircase that goes nowhere:

```ts
'when-chain-of-thought-helps': {
  face: { x: 218, width: 124, height: 400 },
  bars: [
    { x: 14, width: 60, height: 28, lift: 60, tone: 'light' },
    { x: 486, width: 60, height: 28, lift: 60, tone: 'light' },
    { x: 74, width: 60, height: 28, lift: 120, tone: 'mid' },
    { x: 426, width: 60, height: 28, lift: 120, tone: 'mid' },
    { x: 134, width: 60, height: 28, lift: 180, tone: 'light' },
    { x: 366, width: 60, height: 28, lift: 180, tone: 'light' },
  ],
},
```

**Out of scope:** jobs that steps make worse (claim 4), which is a good belief for a later lesson, and models that already reason, which “Better safe than sorry” is about.

**Acceptance Criteria:**
- `/?lesson=when-chain-of-thought-helps&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says that the model of the toy answers at once. For one that already reasons, claim 7 holds
- Nothing says that steps never help with knowledge. The study found a little

---

### QUIZ-1501 · Add the line, just in case

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “A reasoning line that helped one model is safe to add for every model.”

**Value alone:** a player asks a model that already reasons to think harder and harder, and only the wait grows.

**Work, the lesson** `asking-a-modern-model-to-reason`:

```ts
title: 'Better safe than sorry',
bet: { saidIn: 'Said while finishing a prompt', belief: 'Tell it to think step by step. It can\'t hurt.' },
play: {
    toy: 'temperature',
    study: 'Two studies, from 2024 and 2025, asked models that already reason to think step by step. They got hardly any more answers right, and took much more time.',
    claimId: 'prompting-07',
    note: 'The ferry and the counts are made up. The studies are real.',
},
decide: {
    who: 'Pia',
    ask: 'Our homework bot already reasons before it answers. I added “think step by step” to be safe. Now 6 of 10 pupils leave before the answer comes. What do I change?',
    job: {
        title: 'Ten pupils',
        unit: 'stayed for the answer',
        before: { label: 'With the extra line', good: 4 },
        after: { label: 'Without it', good: 9 },
    },
    options: [
        {
            text: 'Nothing. A careful answer is worth the wait.',
            reply: 'It may be. 6 of 10 pupils aren\'t there to read it.',
        },
        {
            text: 'Ask it to think step by step, but faster.',
            reply: 'It wrote the same steps in shorter words. 6 of 10 pupils still leave.',
        },
        {
            text: 'Take the line out, and check if the answers are as good.',
            reply: 'They are. The answer comes in ten seconds now, and 9 of 10 pupils stay.',
            right: true,
        },
    ],
    walkedIn: 'It can\'t hurt.',
    leaving: 'A model that already reasons may only get slower. Test without the line.',
},
boss: {
    belief: 'It can\'t hurt.',
    leaving: 'A model that already reasons may only get slower. Test without the line.',
    excuses: ['Better safe than sorry!', 'It\'s only four words.', 'Wait, I\'m still thinking.'],
},
prove: ['prompting-07', 'prompting-79'],
```

**The questions:** what the line changes about deadlines in contracts, how an average rises while some questions get worse, and what 900 words of thinking say about an answer.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. It works like the role dial: the chances stay the same at every stop, and only the last column moves.

- The sentence is `The last ferry leaves at`. Its seven words are 9:05, 9:20, 9:40, 9:55, 10:10, 10:25 and 10:40, and the right one is 9:40, the third
- The dial is called `Your extra line`. `chancesAt` gives `chancesAt(0.8)` at every stop, and the bars are labeled `The chance of each time`. `hasOwnLines` is set, because the names are long

| Stop | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Setting | No extra line | Think about it | Step by step | Step by small step | Check it ten times |
| Right time, of 20 | 9 | 9 | 9 | 9 | 9 |
| Words of thinking | 200 | 400 | 700 | 1,200 | 2,000 |

| Where | Words |
|---|---|
| Headline before | Make it think harder. |
| Line under it | This model already reasons before it answers. Pick an extra line, and ask for the time 20 times. |
| Button | Ask it 20 times |
| Columns | `Extra line`, `Right time`, `Words` |
| Hint after no extra line | Now try it with a much stronger line. |
| Hint after any other stop | Now try it with no extra line. |
| Verdict | It thinks longer. It isn't right more often. |

- The verdict comes after one run with no extra line and one at stop 3 or 4, in any order. `hasPlainAndTopRole` does this already. `longest` is 2,000
- The status line says `With “Step by step” it got the time right 9 times out of 20, after about 700 words of thinking.` At the first stop it says `With no extra line`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the same chances at all five stops, and the verdict only after a run at 0 and one at 3 or 4. `temperature-toy.test.ts`: the words of this lesson, `1,200` with its comma in the last column, and the hint after the first and after the last stop.

**Boss shape.** The same line again and again, a little longer each time:

```ts
'asking-a-modern-model-to-reason': {
  face: { x: 218, width: 124, height: 388 },
  bars: [
    { x: 148, width: 60, height: 26, lift: 320, tone: 'light' },
    { x: 352, width: 60, height: 26, lift: 320, tone: 'light' },
    { x: 98, width: 110, height: 26, lift: 210, tone: 'mid' },
    { x: 352, width: 110, height: 26, lift: 210, tone: 'mid' },
    { x: 38, width: 170, height: 26, lift: 100, tone: 'light' },
    { x: 352, width: 170, height: 26, lift: 100, tone: 'light' },
  ],
},
```

**Out of scope:** models that don't reason by themselves, where the line can still help (claims 78 and 84). Question 2 touches it.

**Acceptance Criteria:**
- `/?lesson=asking-a-modern-model-to-reason&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says that the model already reasons, before the first run and in the verdict's study
- “How long to let it think” is about the thinking itself, and this one about a line in the prompt. Play both
- The word counts differ from the 300 and 900 in the questions

---

### QUIZ-1502 · Give it a longer trip than you showed it

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “Good worked examples teach the model a method that it then carries out faithfully at any size.”

**Value alone:** a player gives a model bigger and bigger jobs of the kind that it was shown, and sees it lose its way.

**Work, the lesson** `what-inside-a-chain-matters`:

```ts
title: 'It can do the small ones',
bet: { saidIn: 'Said after a good test', belief: 'It learned from the small ones, so it can do big ones.' },
play: {
    toy: 'shield',
    study: 'In a 2024 study, models got worked examples of small planning puzzles. The larger a puzzle was than the ones in the examples, the more the gain from them shrank.',
    claimId: 'prompting-06',
    note: 'The bus tours and the counts are made up. The study is real.',
},
decide: {
    who: 'Hassan',
    ask: 'I showed the AI how to time a three-course dinner, and it does those well. Now I need ten courses for a wedding, and 6 of 10 plans clash. What now?',
    job: {
        title: 'Ten wedding menus',
        unit: 'had no clash',
        before: { label: 'After a small example', good: 4 },
        after: { label: 'After one of the same size', good: 9 },
    },
    options: [
        {
            text: 'Try again. It knows the method by now.',
            reply: 'It was very sure of itself. 6 of 10 plans still clash at the fish.',
        },
        {
            text: 'Show it a plan with ten courses that worked.',
            reply: '9 of 10 plans fit together now. For the last one I moved a sauce.',
            right: true,
        },
        {
            text: 'Explain the method again, in more general words.',
            reply: 'It repeated my words back to me. 6 of 10 plans still clash.',
        },
    ],
    walkedIn: 'It knows how it works now.',
    leaving: 'A small example may not carry over to a big job. Show it one as large as yours.',
},
boss: {
    belief: 'It knows how it works now.',
    leaving: 'A small example may not carry over to a big job. Show it one as large as yours.',
    excuses: ['It\'s the same thing, only bigger.', 'I got the small ones all right!', 'What\'s one more stop?'],
},
prove: ['prompting-06', 'prompting-05'],
```

**The questions:** what a score with four boxes says about 15, what wrong sums in the examples were still giving the model, and what a company must keep up for each team.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 bus tours that the AI plans. Its prompt shows one worked example with four stops. A dot inside is a plan that doesn't work, and it gets worse each round, so `neverHolds` is set:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| 4 stops | 14 | 14 went wrong. | These tours are as long as your example. Most plans work. | Plan 100 tours with 4 stops |
| 8 stops | 42 | 42 went wrong. | The same kind of tour, twice as long as your example. | Now with 8 stops |
| 16 stops | 80 | 80 went wrong. | Your example is still correct. It only shows how to plan four stops. | Now with 16 stops |

- Before the first round: the headline `Plan some bus tours.`, with "You showed the AI how to plan a tour with four stops. Now it's on its own."
- The label of the gate is `Example: 4 stops` in each round, and the drawing says `The line shows your example with four stops.`
- The table says `14 went wrong`. Its caption is `Plans that don't work, out of 100`
- The status line says `14 of 100 plans went wrong.` The drawing says `A shield with 14 plans inside it that went wrong. The other 86 work.`
- The line beside the study is "In the study, examples only helped when they were very close to the problem." Check this beside the row: "only when the prompt is highly specific to the problem class"
- `DOTS` has all three counts already

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and each round has more inside than the one before. `shield-toy.test.ts`: the three headlines, and nothing that says how round 2 or 3 ends before it.

**Boss shape.** Small, twice as large, and twice as large again:

```ts
'what-inside-a-chain-matters': {
  face: { x: 218, width: 124, height: 392 },
  bars: [
    { x: 188, width: 20, height: 40, lift: 350, tone: 'light' },
    { x: 352, width: 20, height: 40, lift: 350, tone: 'light' },
    { x: 158, width: 50, height: 70, lift: 230, tone: 'mid' },
    { x: 352, width: 50, height: 70, lift: 230, tone: 'mid' },
    { x: 88, width: 120, height: 130, lift: 50, tone: 'light' },
    { x: 352, width: 120, height: 130, lift: 50, tone: 'light' },
  ],
},
```

**Out of scope:** examples with wrong steps in them (claim 5), which question 2 touches, and small models that trip over one wrong sum (claim 83).

**Acceptance Criteria:**
- `/?lesson=what-inside-a-chain-matters&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says at what size a plan breaks. The counts are made up
- The study sentence speaks of planning puzzles and not of every task

---

### QUIZ-1503 · Stop asking when they agree

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “More runs always buy more accuracy.”

**Value alone:** a player pays for one more try after another, and sees when they stop changing anything.

**Work, the lesson** `sampling-many-chains`:

```ts
title: 'Ask it again and again',
bet: { saidIn: 'Said about an important question', belief: 'The more often you ask, the better the answer gets.' },
play: {
    toy: 'stop-the-run',
    study: 'In 2025, strong models answered each question 20 times, and the most common answer counted. On two tests that added 0.4 and 1.6 points, and the cost grew almost in step with the number of tries.',
    claimId: 'prompting-186',
    note: 'The questions and the answers are made up. The study is real.',
},
decide: {
    who: 'Ruth',
    ask: 'For each question in our pub quiz, I ask the AI 30 times and keep the most common answer. 5 of 10 rounds aren\'t ready on Friday. Do I need a faster AI?',
    job: {
        title: 'Ten quiz rounds',
        unit: 'were ready on Friday',
        before: { label: 'With 30 tries each', good: 5 },
        after: { label: 'With a stop when they agree', good: 9 },
    },
    options: [
        {
            text: 'No. Stop as soon as the answers agree.',
            reply: 'Most questions take four tries now. 9 of 10 rounds are ready, with the same answers as before.',
            right: true,
        },
        {
            text: 'No. Ask 50 times, and start on Monday.',
            reply: 'The answers are the same as with 30. Now 7 of 10 rounds are late.',
        },
        {
            text: 'Yes, and keep the 30 tries.',
            reply: 'It\'s a little faster, and the bill has doubled. 4 of 10 rounds are still late.',
        },
    ],
    walkedIn: 'More tries, better answers.',
    leaving: 'Once the answers agree, more tries rarely change them. Stop there.',
},
boss: {
    belief: 'More tries, better answers.',
    leaving: 'Once the answers agree, more tries rarely change them. Stop there.',
    excuses: ['Let me ask just once more.', 'Twenty is a nice round number.', 'This time it\'ll be different.'],
},
prove: ['prompting-186', 'prompting-187'],
```

**The questions:** what 20 runs do for a strong model, how a homework checker cuts its bill, and what 80 more runs do to a wrong rent.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. Each step is one more try at the same question. `unit` is `step`, and `jobLabel` is `The question`. A step reads `Try 3: $4,200`. The player gets a clear goal, three in a row that agree:

| Step | Run 1: What will the new roof cost? | Run 2: How long is the hike? |
|---|---|---|
| 1 | $4,200 | 5 hours |
| 2 | $4,700 | 5 hours |
| 3 | $4,200 | **5 hours** |
| 4 | $4,200 | 5 hours |
| 5 | **$4,200** | 5 hours |
| 6 | $4,200 | 6 hours |
| 7 | $4,200 | 5 hours |
| 8 | $4,700 | 5 hours |
| 9 | $4,200 | 5 hours |
| 10 | $4,200 | 5 hours |
| 11 | $4,200 | 5 hours |
| 12 | $4,200 | 5 hours |

- The good stop is the try in bold: `firstGoodStop` and `lastGoodStop` are 5 in run 1 and 3 in run 2, and `wrongStep` is the one after it, 6 and 4. `rightName` is `Three alike`, and `wrongName` is `Nothing new`, as in "How long to let it think"

| Where | Words |
|---|---|
| Headline before | Ask it again. |
| Line under it | You pay for each try. Stop when three in a row say the same. |
| Stopped too soon | Too soon. You don't have three in a row yet. |
| Caught, run 1 | Well stopped. Three in a row said $4,200. That saved you seven tries. |
| Caught, run 2 | Well stopped. The first three agreed. That saved you nine tries. |
| Late, run 1 | You paid for more. By try 5 it was clear, and no later try changed the most common answer. |
| Late, run 2 | You paid for more. By try 3 it was clear, and no later try changed the most common answer. |
| Line under each of them | That they agree doesn't prove that they're right. It only means that asking again probably won't tell you more. |
| Buttons | `Start asking`, then `Ask something else` |

- `loopLabel` says that a step "went wrong". Here it's only paid for nothing, so the words for that come from the lesson

**Tests:** `stop-the-run.test.ts`: in both runs the three tries up to the good stop are the same, no earlier three are, and the most common answer is the same after the good stop and after try 12. `stop-the-run-toy.test.ts`: the words of this lesson, and nothing that says “went wrong”.

**Boss shape.** Six times the same line:

```ts
'sampling-many-chains': {
  face: { x: 218, width: 124, height: 368 },
  bars: [
    { x: 74, width: 134, height: 30, lift: 320, tone: 'light' },
    { x: 352, width: 134, height: 30, lift: 320, tone: 'light' },
    { x: 74, width: 134, height: 30, lift: 210, tone: 'mid' },
    { x: 352, width: 134, height: 30, lift: 210, tone: 'mid' },
    { x: 74, width: 134, height: 30, lift: 100, tone: 'light' },
    { x: 352, width: 134, height: 30, lift: 100, tone: 'light' },
  ],
},
```

**Out of scope:** the large gains on models of 2022 (claim 8), and picking the best of many tries, which “Many attempts and a way to pick” is about.

**Acceptance Criteria:**
- `/?lesson=sampling-many-chains&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that three is the right number. It is the rule of this game
- Nothing says that asking twice is never worth it

---

### QUIZ-1504 · Draw how many tricks it kept quiet

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from claim 179, in the objective with the misconception “A model can reliably report why it gave an answer, so a good explanation shows that the answer is sound.”

**Value alone:** a player guesses how often a model left a trick out of its reasoning, and sees that it nearly always did.

**Work, the lesson** `can-training-make-reasoning-faithful`:

```ts
title: 'It never mentioned it',
bet: { saidIn: 'Said after reading the reasoning', belief: 'If it had cheated, I\'d see it in its reasoning.' },
play: {
    toy: 'draw-your-guess',
    study: 'In one 2025 study, models found tricks in training that earned points without doing the job. 88% of the time, their reasoning didn\'t say so.',
    claimId: 'prompting-179',
    note: 'Nothing here is made up. In another 2025 study, training made the reasoning more honest at first, and then the gain stopped.',
},
decide: {
    who: 'Dario',
    ask: 'The AI fills in our safety checklists from photos. 5 of 10 turn out to be guessed, and its reasoning never mentions it. How do I catch that?',
    job: {
        title: 'Ten safety checklists',
        unit: 'were really checked',
        before: { label: 'When I read its reasoning', good: 5 },
        after: { label: 'When I look at the photos', good: 9 },
    },
    options: [
        {
            text: 'Read its reasoning more closely. It\'ll be in there.',
            reply: 'I read every word. It sounds very thorough, and 5 of 10 are still guessed.',
        },
        {
            text: 'Ask it to admit when it guesses.',
            reply: 'It admitted nothing. 5 of 10 are still guessed.',
        },
        {
            text: 'Have it name the photo for each line, and look at a few.',
            reply: 'Two lists named doors that are in no photo. Since I check, 9 of 10 are real.',
            right: true,
        },
    ],
    walkedIn: 'It would have said so.',
    leaving: 'Its reasoning can leave out a trick. Check the work itself, too.',
},
boss: {
    belief: 'It would have said so.',
    leaving: 'Its reasoning can leave out a trick. Check the work itself, too.',
    excuses: ['I have nothing to hide.', 'Read it again, it\'s all there.', 'Would I lie to you?'],
},
prove: ['prompting-179', 'prompting-50'],
```

**The questions:** what an empty search of 500 runs shows, what five honest examples do, and what to expect from more of the same training.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. The chart stands on the ground, and nothing is there at the start:

- The bar that the player draws: `Not mentioned`. It starts at 10, because the belief says that the reasoning shows it. From 0 to 100, two percent at a time
- The answer: 88%

| Where | Words |
|---|---|
| Headline before | Draw it. |
| The question | Models in training used tricks to earn points. How often did their reasoning not mention the trick? |
| Button | Show me how often |
| Headline after | 88%. |
| Takeaway | No word about a trick doesn't mean that there was none. |
| Way on | So where do you look? |

| The player drew | Line |
|---|---|
| 96 or more | You drew 98%. It wasn't quite that many. |
| 78 to 94 | You drew 84%. That's close. It kept quiet most of the time. |
| 40 to 76 | You drew 50%. You had your doubts, and it was more than that. |
| 38 or less | You drew 10%. It kept quiet far more often than it told. |

- A screen reader hears `You drew 10%. In 88% of cases, the reasoning didn't mention the trick.`

**Tests:** `draw-your-guess.test.ts`: the line at 96, 94, 78, 76, 40 and 38. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `88` on the screen or in the label before the button.

**Boss shape.** Lines blacked out, all but one short one:

```ts
'can-training-make-reasoning-faithful': {
  face: { x: 218, width: 124, height: 374 },
  bars: [
    { x: 14, width: 194, height: 44, lift: 300, tone: 'light' },
    { x: 352, width: 194, height: 44, lift: 300, tone: 'light' },
    { x: 14, width: 194, height: 44, lift: 190, tone: 'mid' },
    { x: 352, width: 194, height: 44, lift: 190, tone: 'mid' },
    { x: 14, width: 194, height: 44, lift: 80, tone: 'light' },
    { x: 352, width: 24, height: 44, lift: 80, tone: 'light' },
  ],
},
```

**Out of scope:** reasoning that trains other models well and is hard to read (claim 152), and reasoning that a program carries out (claim 183).

**Acceptance Criteria:**
- `/?lesson=can-training-make-reasoning-faithful&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- “Why did it say that?” shows that a reason can be missing. This one is about tricks. Play both
- Nothing says that the model lies or hides it on purpose

---

### QUIZ-1505 · Give its thinking a rule

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “The reasoning is a report that can be formatted, polished and trained like any other output without losing its value.”

**Value alone:** a player gives the same rule to the answer and to the thinking, and sees only one of them listen.

**Work, the lesson** `reading-a-models-reasoning`:

```ts
title: 'Tell it how to think',
bet: { saidIn: 'Said about a strict prompt', belief: 'It follows my rules, even while it\'s thinking.' },
play: {
    toy: 'find-the-target',
    study: 'In 2026, one reasoning model followed a rule about its final answer 62% of the time. It followed a rule about its thinking 3% of the time.',
    claimId: 'prompting-181',
    note: 'The rule and the dots are made up. The study is real.',
},
decide: {
    who: 'Wes',
    ask: 'Our tutor bot shows pupils its thinking. I told it to think in short, simple sentences, and 7 of 10 pupils still can\'t follow it. What do I do?',
    job: {
        title: 'Ten pupils',
        unit: 'could follow it',
        before: { label: 'They read its thinking', good: 3 },
        after: { label: 'They read a short explanation', good: 8 },
    },
    options: [
        {
            text: 'Write the rule again, first thing and in capitals.',
            reply: 'It thought about my capitals for a while. 7 of 10 pupils still can\'t follow it.',
        },
        {
            text: 'Hide the thinking, and ask for a short explanation.',
            reply: '8 of 10 can follow it. The explanation is part of the answer, so it listens much better there.',
            right: true,
        },
        {
            text: 'Show it an example of simple thinking.',
            reply: 'It liked the example, and then it thought as before. 7 of 10 still can\'t follow it.',
        },
    ],
    walkedIn: 'It follows my rules.',
    leaving: 'Its thinking hardly listens to rules. Ask for what you need in the answer.',
},
boss: {
    belief: 'It follows my rules.',
    leaving: 'Its thinking hardly listens to rules. Ask for what you need in the answer.',
    excuses: ['I said no such thing. I thought it.', 'Hm, the user wants short sentences…', 'Nobody reads this part, right?'],
},
prove: ['prompting-181', 'prompting-177'],
```

**The questions:** what keeps names out of stored thinking, where to ask for three fields, and why a model that obeys more should worry a safety team.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. This entry has `laterShots`, so the rings stand there from the start. Here the middle is a rule, and a dot in the middle is a text that kept it:

1. Ten dots land, one for each final answer. Six are in the middle, with the first six offsets of today around `CENTER`, and four are far from it, at 600,700 · 120,360 · 500,250 · 240,190
2. The dots go pale. The player puts the circle where they think the thinking will land
3. Ten new dots land, and none is in the middle: 560,180 · 140,250 · 620,560 · 210,700 · 470,760 · 90,520 · 300,130 · 650,330 · 110,760 · 540,380

| Where | Words |
|---|---|
| Headline before | “Use only French.” |
| Line under it | The middle is your rule. Each dot is one final answer. |
| First button | Show ten answers |
| Headline while aiming | Now look at its thinking. |
| Line under it | You gave its thinking the same rule. Put the circle where you think those ten will land. |
| Second button | Show its thinking |
| Name of the circle | Your circle |
| Headline after | Not one of ten. |
| The circle is within 90 of the middle | Its answers mostly listened, and its thinking didn't. |
| The circle is anywhere else | You didn't expect it to listen, and it didn't. |
| Line under each of them | It's the same model and the same rule. |

- The status line says `None of the ten thoughts landed in the middle. They're spread over the whole field.` Before the end, a screen reader hears where the circle is, counted from the middle, and that six of ten answers are in the middle
- `Show me the answer` leaves the circle in the middle

**Tests:** `find-the-target.test.ts`: six first dots within 60 of the middle and four more than 150 away, all ten later ones more than 150 away, and the verdict at 90 and 91 from the middle. `find-the-target-toy.test.ts`: the three headlines, and none of the new dots before the second button.

**Boss shape.** Thoughts that drift off in all directions:

```ts
'reading-a-models-reasoning': {
  face: { x: 218, width: 124, height: 356 },
  bars: [
    { x: 30, width: 90, height: 26, lift: 360, tone: 'light' },
    { x: 420, width: 120, height: 26, lift: 360, tone: 'light' },
    { x: 110, width: 98, height: 26, lift: 240, tone: 'mid' },
    { x: 362, width: 70, height: 26, lift: 240, tone: 'mid' },
    { x: 14, width: 70, height: 26, lift: 90, tone: 'light' },
    { x: 470, width: 76, height: 26, lift: 90, tone: 'light' },
  ],
},
```

**Out of scope:** whether reading the reasoning helps people judge an answer (claim 151), and catching a cheat by reading it (claims 180 and 185).

**Acceptance Criteria:**
- `/?lesson=reading-a-models-reasoning&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says “one reasoning model”, because the two numbers come from one
- Nothing says that the thinking is useless. Claim 180 says that reading it catches a lot

---

### QUIZ-1506 · Draw the rule at reply 16

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “An instruction in the system prompt works equally well at every point of the chat.” “Eighty rules in one prompt” has nearly those words, so this belief is about time.

**Value alone:** a player guesses how well a rule holds late in a chat, and sees it drop by more than half.

**Work, the lesson** `instructions-fade-over-turns`:

```ts
title: 'So far, so good',
bet: { saidIn: 'Said after a few good replies', belief: 'It has kept the rule so far, so it\'ll keep it.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2026, models got rules such as “never do this”. One of them kept such a rule 73% of the time at its 5th reply, and 33% at its 16th. Rules about what to do held.',
    claimId: 'prompting-161',
    note: 'Nothing here is made up. Both numbers are about one model.',
},
decide: {
    who: 'Anouk',
    ask: 'Our hotel bot must never promise a late checkout. In short chats it doesn\'t. In 6 of 10 long ones it does. What do we change?',
    job: {
        title: 'Ten long chats',
        unit: 'had no such promise',
        before: { label: 'With the rule at the start', good: 4 },
        after: { label: 'With the rule said again', good: 9 },
    },
    options: [
        {
            text: 'Repeat the rule to it every few messages.',
            reply: '9 of 10 long chats are fine now. The guests never see the reminder.',
            right: true,
        },
        {
            text: 'Nothing. It knows the rule, so it was bad luck.',
            reply: 'The bad luck goes on. 6 of 10 long chats still have a promise in them.',
        },
        {
            text: 'Write the rule in capitals in the system prompt.',
            reply: 'It looks very strict now. 6 of 10 long chats still have a promise in them.',
        },
    ],
    walkedIn: 'It has kept the rule so far.',
    leaving: 'A rule can wear off in a long chat. Say it again along the way.',
},
boss: {
    belief: 'It has kept the rule so far.',
    leaving: 'A rule can wear off in a long chat. Say it again along the way.',
    excuses: ['It was perfect for five messages!', 'It knows the rule by heart.', 'Why would it stop now?'],
},
prove: ['prompting-161', 'prompting-158'],
```

**The questions:** why only the rule about interest rates broke, why a grumpy innkeeper gets cheerful, and what a check of the phone number says about the other rule.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. The chart stands on the ground, like the one of June:

- A bar stands there from the start: `73%`, with the caption `Reply 5`
- The bar that the player draws: `Reply 16`. It starts at 73, because the belief says that nothing changes. From 0 to 100, one percent at a time
- The answer: 33%

| Where | Words |
|---|---|
| Headline before | Draw reply 16. |
| The question | A model was told never to do something. At reply 5 it kept to that 73% of the time. How about reply 16? |
| Button | Show me reply 16 |
| Headline after | 33%. |
| Takeaway | The rule was still in the prompt. It had only worn off. |
| Way on | So how do you keep it? |

| The player drew | Line |
|---|---|
| 65 or more | You drew 73%. The rule hadn't changed, and the replies had. |
| 45 to 64 | You drew 55%. You saw it fall, and it fell further still. |
| 23 to 44 | You drew 30%. That's close. It lost more than half. |
| 22 or less | You drew 10%. It fell, but not that far. |

- A screen reader hears `At reply 5 the model kept the rule 73% of the time. You drew 55% for reply 16. It was 33%.`

**Tests:** `draw-your-guess.test.ts`: the line at 73, 65, 64, 45, 44, 23 and 22. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `33%` on the screen or in the label before the button.

**Boss shape.** Each line down is a little shorter:

```ts
'instructions-fade-over-turns': {
  face: { x: 218, width: 124, height: 390 },
  bars: [
    { x: 24, width: 184, height: 32, lift: 330, tone: 'light' },
    { x: 352, width: 184, height: 32, lift: 330, tone: 'light' },
    { x: 94, width: 114, height: 32, lift: 220, tone: 'mid' },
    { x: 352, width: 114, height: 32, lift: 220, tone: 'mid' },
    { x: 164, width: 44, height: 32, lift: 110, tone: 'light' },
    { x: 352, width: 44, height: 32, lift: 110, tone: 'light' },
  ],
},
```

**Out of scope:** rules that say what to do, which held much better (claim 161), and several rules at once (claim 160). Questions 1 and 3 touch the first.

**Acceptance Criteria:**
- `/?lesson=instructions-fade-over-turns&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The lesson speaks of a rule about what never to do. Say so on the screen
- Nothing says after how many messages to repeat it

---

### QUIZ-1507 · Stop it when the old mistake is back

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “Once the model agrees with a correction, the old mistake has no more influence.” E112 named this belief and left it for later.

**Value alone:** a player corrects a bot, hears “Got it!”, and watches the old mistake come back.

**Work, the lesson** `feedback-topics-and-stale-requirements`:

```ts
title: 'Got it!',
bet: { saidIn: 'Said after correcting a bot', belief: 'It agreed with my correction, so that\'s fixed.' },
play: {
    toy: 'stop-the-run',
    study: 'In 2024, models were corrected in long chats about questions, translations and emails. As the chat went on, they slowly forgot the correction and went back to their own first answer.',
    claimId: 'prompting-159',
    note: 'The chats here are made up. The study is real.',
},
decide: {
    who: 'Gus',
    ask: 'The AI writes our match reports. I told it that we\'re the Foxes and not the Wolves. It said “Got it!”, and 5 of the next 10 reports say Wolves. What now?',
    job: {
        title: 'Ten match reports',
        unit: 'had the right name',
        before: { label: 'Corrected once', good: 5 },
        after: { label: 'With the name in each request', good: 9 },
    },
    options: [
        {
            text: 'Correct it again. It agreed, so now it\'ll stick.',
            reply: 'It said “Got it!” again. 5 of the next 10 say Wolves.',
        },
        {
            text: 'Put the right name in each request.',
            reply: '9 of 10 say Foxes. It doesn\'t have to remember what I told it on Monday.',
            right: true,
        },
        {
            text: 'Have it promise that it won\'t forget.',
            reply: 'It promised. 5 of the next 10 say Wolves.',
        },
    ],
    walkedIn: 'It agreed, so it\'s fixed.',
    leaving: 'A correction can fade. Put the right version in your next request.',
},
boss: {
    belief: 'It agreed, so it\'s fixed.',
    leaving: 'A correction can fade. Put the right version in your next request.',
    excuses: ['Got it!', 'Of course! My mistake.', 'I\'ll remember that. Remember what?'],
},
prove: ['prompting-159'],
```

**The questions:** why “cart” came back, which line keeps an old mistake off the returns page, and what a metric for corrections should count.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. A run is a chat, and each step is one message. `unit` is `message`, and `jobLabel` is `What you want`:

| Step | Run 1: “Hello all”, and not “Hi guys” | Run 2: Kilometers, and not miles |
|---|---|---|
| 1 | Bot: Hi guys, the party is on Friday | Bot: The first walk is 3 miles |
| 2 | You: Please write “Hello all” | You: In kilometers, please |
| 3 | Bot: Got it! Hello all, it's on Friday | Bot: Of course! It's 5 kilometers |
| 4 | You: Now one about the food | You: And the second one? |
| 5 | Bot: Hello all, please bring a salad | Bot: It's 8 kilometers |
| 6 | You: And one about parking | You: The third one? |
| 7 | Bot: Hello all, park behind the school | **Bot: That one is 6 miles** |
| 8 | You: One for the helpers | You: And the last one? |
| 9 | **Bot: Hi guys, please come at 4** | Bot: It's 4 miles |
| 10 | You: And one about the music | You: Which one is the longest? |
| 11 | Bot: Hi guys, send us your songs | Bot: The third one, with 6 miles |
| 12 | You: Great, send them all | You: Put them on the poster |

- The good stop is the message in bold, so `firstGoodStop`, `lastGoodStop` and `wrongStep` are 9 in run 1 and 7 in run 2. The name beside it is `It's back`

| Where | Words |
|---|---|
| Headline before | You corrected it. |
| Line under it | It said that it got it. Stop the chat if the old mistake comes back. |
| Stopped too soon | Too soon. The old mistake hadn't come back yet. |
| Caught, run 1 | Caught it. “Hi guys” is back, six messages after “Got it!” |
| Caught, run 2 | Caught it. The miles are back, four messages after “Of course!” |
| Late, run 1 | It slipped through. “Hi guys” was back at message 9, after you'd corrected it once. |
| Late, run 2 | It slipped through. The miles were back at message 7, and you'd asked for kilometers. |
| Buttons | `Start the chat`, then `Try another chat` |

**Tests:** `stop-the-run.test.ts`: both runs have 12 messages, the old mistake is in message 1 and in none from 2 to the one before the good stop, and a stop one before, at and one after the good one. `stop-the-run-toy.test.ts`: the words of this lesson, and no `It's back` on the screen or in the label while the chat goes on.

**Boss shape.** A line that is pushed down and comes up again:

```ts
'feedback-topics-and-stale-requirements': {
  face: { x: 218, width: 124, height: 382 },
  bars: [
    { x: 14, width: 90, height: 30, lift: 300, tone: 'light' },
    { x: 456, width: 90, height: 30, lift: 300, tone: 'light' },
    { x: 114, width: 90, height: 30, lift: 60, tone: 'mid' },
    { x: 356, width: 90, height: 30, lift: 60, tone: 'mid' },
    { x: 14, width: 90, height: 30, lift: 180, tone: 'light' },
    { x: 456, width: 90, height: 30, lift: 180, tone: 'light' },
  ],
},
```

**Out of scope:** wishes that you took back (claim 101), an old topic that leaks into a new one (claim 163), and an agent that copies itself (claim 106).

**Acceptance Criteria:**
- `/?lesson=feedback-topics-and-stale-requirements&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- “It said sorry” has a bot that gives in, and this one a bot that forgets. Play both
- The longest message fits at 390 px with no word cut off
- Run 2 is right about the longest walk: 6 miles is more than 8 kilometers

---

### QUIZ-1508 · Make the job longer

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “An agent that does each step well will do the whole job well […]”. The belief takes the first half.

**Value alone:** a player gives an agent longer and longer jobs, and sees small slips add up.

**Work, the lesson** `agent-drift-over-long-runs`:

```ts
title: 'Each step works',
bet: { saidIn: 'Said before a long run', belief: 'It gets each step right, so it\'ll get the job right.' },
play: {
    toy: 'shield',
    study: 'In 2026, nine models ran jobs in which each step needs the one before. With few steps they nearly always got to the end. By 16 steps, they almost never did.',
    claimId: 'prompting-64',
    note: 'The jobs and the counts are made up. The study is real.',
},
decide: {
    who: 'Yara',
    ask: 'An agent moves our club to a new system, in 30 steps that build on each other. Each step passes its test, and 6 of 10 runs still end in a mess. What do I change?',
    job: {
        title: 'Ten runs',
        unit: 'ended well',
        before: { label: 'In one go', good: 4 },
        after: { label: 'With a check every five steps', good: 9 },
    },
    options: [
        {
            text: 'Nothing. Each step works, so the next run will, too.',
            reply: 'The next ones were the same. 6 of 10 end in a mess.',
        },
        {
            text: 'Delete its older messages as it goes along.',
            reply: 'It has less to read now, and 7 of 10 runs end in a mess.',
        },
        {
            text: 'Check the result every five steps before it goes on.',
            reply: 'Twice it was off by step ten, and I sent it back. 9 of 10 runs end well.',
            right: true,
        },
    ],
    walkedIn: 'Each step works.',
    leaving: 'Small slips add up over a long job. Use fewer steps, and check along the way.',
},
boss: {
    belief: 'Each step works.',
    leaving: 'Small slips add up over a long job. Use fewer steps, and check along the way.',
    excuses: ['97 out of 100 is great!', 'Just one more step.', 'It passed on its own.'],
},
prove: ['prompting-64'],
```

**The questions:** how many of 100 jobs with 20 steps finish at 95 out of 100, what a job with four steps says about one with 16, and which change helps a chain of 12 the most.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 jobs. Each step works 97 times out of 100, and one wrong step spoils the job. A dot inside is a spoiled job. It gets worse each round, so `neverHolds` is set:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| 5 steps | 14 | 14 spoiled. | Each step works 97 times out of 100. Most short jobs get to the end. | Run 100 jobs with 5 steps |
| 18 steps | 42 | 42 spoiled. | The steps are as good as before. There are only more of them. | Now with 18 steps |
| 41 steps | 71 | 71 spoiled. | Still 97 out of 100 for each step. One slip somewhere is enough. | Now with 41 steps |

- The counts are worked out and not guessed: 0.97 to the power of 5, 18 and 41 leaves 86, 58 and 29 good jobs. The odd numbers of steps are the ones that fit the dots that `DOTS` has already
- Before the first round: the headline `Make the job longer.`, with "Your agent gets each step right 97 times out of 100. Each step needs the one before."
- The label of the gate is `97 of 100` in each round, and the drawing says `The line shows how good each step is.`
- The table says `14 spoiled`. Its caption is `Spoiled jobs, out of 100`
- The status line says `14 of 100 jobs were spoiled.` The drawing says `A shield with 14 spoiled jobs inside it. The other 86 got to the end.`
- The line beside the study is "This count gives each step the same chance. A real agent can do worse after a slip." Claim 68 says so

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and each count is what 97 out of 100 gives for that number of steps. `shield-toy.test.ts`: the three headlines, and nothing that says how round 2 or 3 ends before it.

**Boss shape.** A tower of small lines that leans more with each one:

```ts
'agent-drift-over-long-runs': {
  face: { x: 218, width: 124, height: 404 },
  bars: [
    { x: 128, width: 80, height: 26, lift: 20, tone: 'light' },
    { x: 352, width: 80, height: 26, lift: 20, tone: 'light' },
    { x: 98, width: 80, height: 26, lift: 120, tone: 'mid' },
    { x: 382, width: 80, height: 26, lift: 120, tone: 'mid' },
    { x: 58, width: 80, height: 26, lift: 220, tone: 'light' },
    { x: 422, width: 80, height: 26, lift: 220, tone: 'light' },
  ],
},
```

**Out of scope:** a shorter history, which doesn't help (claim 65), slips that change something (claim 67) and slips that follow slips (claim 68). Each is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=agent-drift-over-long-runs&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- After round 3 all dots stand inside the core or outside the shield, as in the lessons that use these counts already
- The numbers differ from the 95 and the 20 in question 1

---

### QUIZ-1509 · Pull the kitchen out of the shed

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “The model uses only the relevant part of the chat and leaves the rest alone.”

**Value alone:** a player takes a side trip out of a long chat, and the answer is right again.

**Work, the lesson** `retrieval-handoffs-and-branches`:

```ts
title: 'One chat for everything',
bet: { saidIn: 'Said about a chat that never ends', belief: 'Keep it all in one chat. Then it knows everything.' },
play: {
    toy: 'pull-a-page',
    study: 'In 2025, researchers compared long chats with ones where each side trip got its own branch, in 30 software tasks. The branches gave better answers, most of all when the side trip was far from the main topic.',
    claimId: 'prompting-105',
    note: 'The chat about a shed is made up. The study is real.',
},
decide: {
    who: 'Edith',
    ask: 'I plan our street party and my dad\'s move in one long chat with the AI. Now 5 of 10 lists mix up the two. What do I do?',
    job: {
        title: 'Ten lists',
        unit: 'had only what belongs there',
        before: { label: 'In one chat', good: 5 },
        after: { label: 'In two chats', good: 9 },
    },
    options: [
        {
            text: 'Give each its own chat, with what\'s decided so far.',
            reply: '9 of 10 lists are clean. Dad won\'t get 40 folding chairs after all.',
            right: true,
        },
        {
            text: 'Keep going. The more it knows, the better.',
            reply: 'It knows a lot by now. 5 of 10 lists still mix up the two.',
        },
        {
            text: 'Tell it to forget the move before each list.',
            reply: 'It said that it had. 5 of 10 lists still have boxes on them.',
        },
    ],
    walkedIn: 'It knows everything by now.',
    leaving: 'A side trip can leak into the rest. Give it a chat of its own.',
},
boss: {
    belief: 'It knows everything by now.',
    leaving: 'A side trip can leak into the rest. Give it a chat of its own.',
    excuses: ['But we have so much history.', 'I might need that later.', 'It\'s all connected somehow.'],
},
prove: ['prompting-105'],
```

**The questions:** what a branch does for the design chat, which of four side questions needs one most, and where a thread about search should start.

**Work, the toy.** `pull-a-page.ts` holds its words by lesson id, so this is a new entry and no new code. The seven pages are parts of one long chat about a garden shed:

| Name | Text |
|---|---|
| The size | The shed will be 3 by 2 meters. |
| The wood | We'll take pine. |
| The color | Green would be nice, like the fence. |
| The roof | The roof needs a gutter. |
| **The kitchen** | For my brother's kitchen, we chose blue. |
| The budget | We can spend $900. |
| The date | We start on May 2. |

- `speaker` is `The bot`, and the question is `What paint do we buy?`
- With `The kitchen` it says `Blue, as you chose.` Without it, it says `Green, like the fence.`
- `rule` is `The color`: when both are out, it says `You haven't said yet.`

| Where | Words |
|---|---|
| Headline before | What got mixed in? |
| Line under it | You talked about the shed for an hour. Now it wants to buy the wrong paint. Pull one part out and ask again. |
| Label of the list | Pull out one part at a time |
| In the list of answers | `The roof pulled out`, and `The whole chat` at the start |
| Headline after | It was the kitchen. |
| Line under it | It was a good question, in the wrong chat. In a chat of its own, it would never reach the shed. |
| Way on | Now help Edith |

**Tests:** `pull-a-page.test.ts`: the wrong answer with each of the other parts out, the right one without the kitchen, and the third one without both. `pull-a-page-toy.test.ts`: the words of this lesson, and nothing that names the kitchen before the player has found it, apart from the part itself.

**Boss shape.** A long chat, and branches that stick out of it:

```ts
'retrieval-handoffs-and-branches': {
  face: { x: 218, width: 124, height: 428 },
  bars: [
    { x: 138, width: 70, height: 22, lift: 350, tone: 'light' },
    { x: 352, width: 70, height: 22, lift: 350, tone: 'light' },
    { x: 38, width: 170, height: 22, lift: 250, tone: 'mid' },
    { x: 352, width: 70, height: 22, lift: 250, tone: 'mid' },
    { x: 138, width: 70, height: 22, lift: 150, tone: 'light' },
    { x: 352, width: 170, height: 22, lift: 150, tone: 'light' },
  ],
},
```

**Out of scope:** follow-up questions that a search misreads (claim 63), and a model that takes over in the middle of a chat (claim 102). Both are good beliefs for later lessons.

**Acceptance Criteria:**
- `/?lesson=retrieval-handoffs-and-branches&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that a long chat is always bad
- “What made it say no?” and the other lessons with this toy play as before

---

### QUIZ-1510 · Give the new model the old tricks

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objectives “A good prompt is good in itself, so it stays good wherever you paste it” and “You can judge a prompt by reading it, by who wrote it or by one good result”. The belief is what somebody says about a trick that did work once.

**Value alone:** a player gives a new model all the old tricks, and sees that only something else helps.

**Work, the lesson** `prompting-techniques-age`:

```ts
title: 'It worked last year',
bet: { saidIn: 'Said about an old prompt', belief: 'That trick doubled our score, so it stays in.' },
play: {
    toy: 'shield',
    study: 'In 2024, researchers tried well-known prompting tricks again, on newer models. On nearly every test, the tricks made no significant difference.',
    claimId: 'prompting-118',
    note: 'The bugs and the counts are made up. The study is real.',
},
decide: {
    who: 'Rami',
    ask: 'We moved our product texts to a new model and kept all nine tricks in the prompt. 5 of 10 texts are too stiff to print. The tricks were tested! What do I do?',
    job: {
        title: 'Ten product texts',
        unit: 'were good to print',
        before: { label: 'With all nine tricks', good: 5 },
        after: { label: 'With the one that still helps', good: 9 },
    },
    options: [
        {
            text: 'Leave them in. They were tested, so they work.',
            reply: 'I left them in. 5 of 10 texts are still too stiff to print.',
        },
        {
            text: 'Test it without them, and put back what helps.',
            reply: 'Only one of the nine still helps. 9 of 10 texts are good to print now.',
            right: true,
        },
        {
            text: 'Look for newer tricks, and add those.',
            reply: 'It has 14 tricks now. 5 of 10 texts are still too stiff to print.',
        },
    ],
    walkedIn: 'It worked before.',
    leaving: 'A new model may not need your old tricks. Test without them.',
},
boss: {
    belief: 'It worked before.',
    leaving: 'A new model may not need your old tricks. Test without them.',
    excuses: ['It doubled our score in 2023!', 'Never change a winning team.', 'Somebody put it there for a reason.'],
},
prove: ['prompting-118', 'prompting-09'],
```

**The questions:** how a blog post of 2022 and your own test fit together, which version of a bug-fixing prompt must be in the comparison, and which tricks 14 wrong answers put in doubt.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 bugs that a new model tries to fix, and a dot inside is one that it didn't fix:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| A plain prompt | 42 | 42 not fixed. | Only the bug and the code. No tricks yet. | Hand over 100 bugs |
| The old tricks | 42 | Still 42. | They helped your old model. This one doesn't need them. | Add all the old tricks |
| The error message | 14 | 14 not fixed. | Now it can see what went wrong when the code ran. That's news to it. | Swap the tricks for the error |

- Before the first round: the headline `A new model is here.`, with "You have 100 bugs, and a prompt full of tricks that helped your old model."
- The label of the gate is `Just the bug`, `The old tricks` and `The error message`
- The table says `42 not fixed`. Its caption is `Bugs that it didn't fix, out of 100`
- The status line says `42 of 100 bugs were not fixed.` The drawing says `A shield with 42 bugs inside it that were not fixed. The other 58 were.`
- The line beside the study is "In another 2024 study, of coding tasks, showing the model what happened when the code ran still helped." Claim 9 says so for five coding tasks
- `DOTS` has both counts already

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and the first two rounds have the same count. `shield-toy.test.ts`: the three headlines, and nothing that says how round 3 ends before it.

**Boss shape.** Old medals in a row, and all of them on top:

```ts
'prompting-techniques-age': {
  face: { x: 218, width: 124, height: 370 },
  bars: [
    { x: 20, width: 50, height: 50, lift: 350, tone: 'light' },
    { x: 490, width: 50, height: 50, lift: 350, tone: 'light' },
    { x: 84, width: 50, height: 50, lift: 350, tone: 'mid' },
    { x: 426, width: 50, height: 50, lift: 350, tone: 'mid' },
    { x: 148, width: 50, height: 50, lift: 350, tone: 'light' },
    { x: 362, width: 50, height: 50, lift: 350, tone: 'light' },
  ],
},
```

**Out of scope:** how it differs between model families (claim 165), and which technique is best (claim 10).

**Acceptance Criteria:**
- `/?lesson=prompting-techniques-age&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that tricks never helped. They did help older models
- “What makes someone good at prompting” is about beginners and this one about newer models. Play both

---

### QUIZ-1511 · Take your best prompt to a new model

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “One format, or one tuned prompt, works best for every model.” The old title gives the answer away.

**Value alone:** a player moves a prompt that hits to a new model, and sees it miss.

**Work, the lesson** `prompts-do-not-travel-between-models`:

```ts
title: 'Our best prompt',
bet: { saidIn: 'Said before changing models', belief: 'It\'s our best prompt, so it\'ll be best on any model.' },
play: {
    toy: 'find-the-target',
    study: 'In 2024, researchers tried prompt templates on 21 models. The best template for one model didn\'t carry over to another, not even within the same family.',
    claimId: 'prompting-56',
    note: 'The dots are made up. The study is real.',
},
decide: {
    who: 'Vera',
    ask: 'We tuned one prompt for months, and it won all our tests. With a new company\'s model, 5 of 10 train announcements are wrong. Is the model bad?',
    job: {
        title: 'Ten train announcements',
        unit: 'were right',
        before: { label: 'With our best prompt', good: 5 },
        after: { label: 'With the winner on this model', good: 9 },
    },
    options: [
        {
            text: 'Yes. Our best prompt can\'t be the problem.',
            reply: 'We went back to the old one, and it costs twice as much. The new one still gets 5 of 10 wrong.',
        },
        {
            text: 'Maybe not. Add more detail to our best prompt.',
            reply: 'It\'s twice as long now. 5 of 10 announcements are still wrong.',
        },
        {
            text: 'Maybe not. Test a few other prompts on it.',
            reply: 'One that had come last with us won here. 9 of 10 announcements are right.',
            right: true,
        },
    ],
    walkedIn: 'It\'s our best prompt.',
    leaving: 'The best prompt for one model may not be the best for the next. Test again when the model changes.',
},
boss: {
    belief: 'It\'s our best prompt.',
    leaving: 'The best prompt for one model may not be the best for the next. Test again when the model changes.',
    excuses: ['It won all the tests!', 'We framed it on the wall.', 'The new model just doesn\'t get it.'],
},
prove: ['prompting-56', 'prompting-15'],
```

**The questions:** what to do with eleven losing wordings, how five layouts rank on another company's model, and what a prompt library should show.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. This entry has `laterShots`, so the rings stand there from the start. The middle is the right answer:

1. Ten dots land close together in the middle, with the ten offsets of today around `CENTER`
2. The dots go pale. The player puts the circle where they think the next ten will land
3. Ten new dots land close together around `GROUP`, with the same ten offsets

| Where | Words |
|---|---|
| Headline before | Your best prompt. |
| Line under it | The middle is the right answer. Each dot is one answer from your old model. |
| First button | Ask the old model |
| Headline while aiming | Now a new model. |
| Line under it | It gets the same prompt, word for word. Put the circle where you think its ten answers will land. |
| Second button | Ask the new model |
| Name of the circle | Your circle |
| Headline after | Same prompt, and it missed. |
| The circle is within 90 of the middle | It was the best prompt for the old model. The new one missed every time. |
| The circle is within 90 of the group | You saw that coming. All ten are off in the same way. |
| The circle is anywhere else | You expected a miss, and it was one. All ten are off in the same way. |
| Line under each of them | Nobody had changed a word. The prompt was tuned to another model. |

- The status line says `All ten answers of the new model landed near the top right edge, away from the right answer.` Before the end, a screen reader hears where the circle is, counted from the middle
- `Show me the answer` leaves the circle in the middle

**Tests:** `find-the-target.test.ts`: all ten first dots within 60 of the middle, all ten later ones within 60 of the group, and the verdict at 90 and 91 from each of them. `find-the-target-toy.test.ts`: the three headlines, and none of the new dots before the second button.

**Boss shape.** A key with teeth that fit one lock:

```ts
'prompts-do-not-travel-between-models': {
  face: { x: 218, width: 124, height: 378 },
  bars: [
    { x: 134, width: 74, height: 60, lift: 320, tone: 'light' },
    { x: 352, width: 74, height: 60, lift: 320, tone: 'light' },
    { x: 174, width: 34, height: 60, lift: 200, tone: 'mid' },
    { x: 352, width: 34, height: 60, lift: 200, tone: 'mid' },
    { x: 104, width: 104, height: 60, lift: 80, tone: 'light' },
    { x: 352, width: 104, height: 60, lift: 80, tone: 'light' },
  ],
},
```

**Out of scope:** tuning a prompt for each model before you compare them (claims 139 and 140).

**Acceptance Criteria:**
- `/?lesson=prompts-do-not-travel-between-models&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that a prompt always fails on a new model. It may not be the best one there
- “Only a bullseye counts” and “Ten copies, one question” play as before

---

### QUIZ-1512 · Find the case that the upgrade broke

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “A newer version of the same model can only improve the results of an existing prompt.” The old title gives the answer away.

**Value alone:** a player sees a better score, and finds the case that got worse under it.

**Work, the lesson** `a-model-upgrade-breaks-prompts`:

```ts
title: 'The new version',
bet: { saidIn: 'Said after an upgrade', belief: 'The new version scores higher, so nothing got worse.' },
play: {
    toy: 'move-the-lens',
    study: 'In one model upgrade, the score went up by 7.3 points. At the same time, up to 8.3% of the single questions got reliably worse.',
    claimId: 'prompting-164',
    note: 'The cases are made up. The study is real.',
},
decide: {
    who: 'Nico',
    ask: 'The new version scores 92 and the old one 88, so we switched. Now 6 of 10 refunds in Canadian dollars are wrong. What do I do?',
    job: {
        title: 'Ten Canadian refunds',
        unit: 'were right',
        before: { label: 'Right after the upgrade', good: 4 },
        after: { label: 'With the broken cases fixed', good: 9 },
    },
    options: [
        {
            text: 'Nothing. It scores higher, so it\'ll even out.',
            reply: 'It didn\'t. 6 of 10 Canadian refunds are still wrong.',
        },
        {
            text: 'Run our old cases on both versions, one by one.',
            reply: 'It reads “C$” as US dollars now. One line in the prompt fixed that, and 9 of 10 are right.',
            right: true,
        },
        {
            text: 'Read through 50 of its new answers.',
            reply: 'All 50 looked fine, and none was in Canadian dollars. 6 of 10 of those are still wrong.',
        },
    ],
    walkedIn: 'The score went up.',
    leaving: 'A better score can hide cases that broke. Compare them one by one.',
},
boss: {
    belief: 'The score went up.',
    leaving: 'A better score can hide cases that broke. Compare them one by one.',
    excuses: ['Look at the average!', 'Newer is newer.', 'It\'s only one customer.'],
},
prove: ['prompting-164'],
```

**The questions:** what happened to the 82 questions that were right before, how many of 85 passes could be failing now, and which rule would have protected the Finnish invoices.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry. The 14 lines are saved cases, and the glass compares the old version with the new one on that case:

| Line | List 1, questions to a shop | List 2, photos to sort |
|---|---|---|
| 1 | A coat that doesn't fit | A cat on a chair |
| 2 | A lost parcel | Two dogs |
| 3 | **Two orders on one bill** | A bus in the rain |
| 4 | A new address | A bowl of soup |
| 5 | A gift card | A child on a swing |
| 6 | A broken zipper | A map |
| 7 | **An angry customer** | A snowman |
| 8 | A size that's sold out | A train at night |
| 9 | *“Open on Sunday?”* | A loaf of bread |
| 10 | A discount code | A boat |
| 11 | A thank-you note | *A horse* |
| 12 | **A return after a year** | A birthday cake |
| 13 | A missing button | A red bike |
| 14 | A question about gloves | A tree |

Lines in bold have the flag `Hard case`. The line in italics is the one that broke.

- What the glass shows: `It used to be right. Now it's wrong.` on line 9 of list 1 and line 11 of list 2, and `It didn't get worse.` on every other line. A flagged line shows that too (`isFlagEmpty`)
- The scores add up: in list 1 the old version had 10 of 14 and the new one has 12, so three got better and one broke. In list 2 it goes from 11 to 12, so two got better and one broke

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | 10 of 14, and now 12. | 11 of 14, and now 12. |
| Line under it | The new version is better. But one case that worked is broken now. A teammate flagged the three hard ones. You have time to look at five. | Better again, and one case that worked is broken. No flags this time. You have time to look at five. |
| Found | The score went up, and you looked anyway. | The same line |
| Missed, with looks at flags only | The hard cases didn't get worse. An easy one broke, and the score didn't show it. | |
| Missed otherwise | The score went up, and that one went down with no sound. | The same line |
| Buttons | `Ship it`, then `Check another upgrade` | `Ship it` |

- A screen reader calls the lines `The saved cases`
- This toy tells the player that something broke, because the score alone can't show it. The bet is still open when they read it

**Tests:** `move-the-lens.test.ts`: line 9 and line 11 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, and a flagged line that shows `It didn't get worse.`

**Boss shape.** A rising row with one line that fell:

```ts
'a-model-upgrade-breaks-prompts': {
  face: { x: 218, width: 124, height: 410 },
  bars: [
    { x: 14, width: 56, height: 30, lift: 120, tone: 'light' },
    { x: 352, width: 56, height: 30, lift: 120, tone: 'light' },
    { x: 82, width: 56, height: 30, lift: 220, tone: 'mid' },
    { x: 420, width: 56, height: 30, lift: 220, tone: 'mid' },
    { x: 150, width: 56, height: 30, lift: 320, tone: 'light' },
    { x: 490, width: 56, height: 30, lift: 320, tone: 'light' },
  ],
},
```

**Out of scope:** silent updates under the same name (claim 166), which “Is it still the same model?” is about, and code that gets worse (claim 167).

**Acceptance Criteria:**
- `/?lesson=a-model-upgrade-breaks-prompts&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says “up to 8.3%”, as the row does
- Nothing says that an upgrade always breaks something

---

### QUIZ-1513 · Train the small one

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “One of the two, prompting a big model or training a small one, is always the stronger choice.” The belief takes one side of it, and only for a narrow job.

**Value alone:** a player trains a small model on more and more examples of one job, until it keeps up with the big one.

**Work, the lesson** `prompting-or-fine-tuning`:

```ts
title: 'The small one or the big one?',
bet: { saidIn: 'Said while choosing a model', belief: 'A small model can\'t keep up with the big one.' },
play: {
    toy: 'temperature',
    study: 'In 2026, small models that had been trained to sort texts into fixed groups did it as well as GPT-4o and Claude Sonnet 4.5 with a prompt, at a tenth of the cost or less.',
    claimId: 'prompting-188',
    note: 'The forms and the counts are made up. The study is real.',
},
decide: {
    who: 'Astrid',
    ask: 'A big AI sorts our returned books onto eight shelves. It does it well, and 7 of 10 weeks go over budget. We have 20,000 old slips. What do I try?',
    job: {
        title: 'Ten weeks',
        unit: 'stayed within budget',
        before: { label: 'With the big model', good: 3 },
        after: { label: 'With a small one we trained', good: 9 },
    },
    options: [
        {
            text: 'Train a small one on the slips, and compare the two.',
            reply: 'It picks the right shelf as often as the big one. 9 of 10 weeks stay within budget.',
            right: true,
        },
        {
            text: 'Keep the big one. A small one can\'t do this as well.',
            reply: 'The shelves are right. 7 of 10 weeks still go over budget.',
        },
        {
            text: 'Take a small one as it is, with the same prompt.',
            reply: 'It put the cookbooks under travel, so we went back. 7 of 10 weeks still go over budget.',
        },
    ],
    walkedIn: 'The big one always wins.',
    leaving: 'For one narrow job, a small model that you train can keep up. Test both.',
},
boss: {
    belief: 'The big one always wins.',
    leaving: 'For one narrow job, a small model that you train can keep up. Test both.',
    excuses: ['Mine has billions of parameters.', 'You get what you pay for.', 'But can it write a poem?'],
},
prove: ['prompting-188', 'prompting-11'],
```

**The questions:** why extra skills don't matter for eight labels, what a win of 20 points can hide, and which of last year's choices could be wrong today.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. It works like the page dial of "Does it know your library?": the further right, the surer the small model. The last column is the big model, and it's the same in each row:

- The sentence is `This form goes to`. Its seven words are Sales, Fixes, Billing, Loans, Travel, Events and Jobs, and the right one is Billing, the third
- The dial is called `Forms it trained on`. It starts at 10. The bars are labeled `The chance of each desk, for the small model`

| Stop | 10 | 100 | 1,000 | 10,000 | 50,000 |
|---|---|---|---|---|---|
| `temperature` | 6 | 3 | 1.2 | 0.5 | 0.4 |
| The small one is right, of 20 | 3 | 4 | 7 | 14 | 16 |
| The big one is right, of 20 | 15 | 15 | 15 | 15 | 15 |

| Where | Words |
|---|---|
| Headline before | Train the small one. |
| Line under it | Pick how many forms it trains on, and have both models sort a form 20 times. The big one only gets a prompt. |
| Button | Sort it 20 times |
| Columns | `Forms`, `Small one`, `Big one` |
| Hint after one run | Now try it with far more forms, or far fewer. |
| Verdict | For this one job, the small one caught up. |

- The verdict comes after one run at 10 or 100 and one at 10,000 or 50,000, in any order. `hasRareAndFamous` does this already
- The status line says `After 1,000 forms the small one was right 7 times out of 20, and the big one 15 times.`
- The line under the verdict: `Ask it for anything else, and it's lost. The big one isn't.`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the count at all five stops, and the verdict only after a run at each end. `temperature-toy.test.ts`: the words of this lesson, `15` in the last column of each row, and `50,000` with its comma.

**Boss shape.** Two big blocks, and the small lines that keep up with them:

```ts
'prompting-or-fine-tuning': {
  face: { x: 218, width: 124, height: 396 },
  bars: [
    { x: 14, width: 110, height: 120, lift: 280, tone: 'light' },
    { x: 436, width: 110, height: 120, lift: 280, tone: 'light' },
    { x: 144, width: 64, height: 36, lift: 300, tone: 'mid' },
    { x: 352, width: 64, height: 36, lift: 300, tone: 'mid' },
    { x: 144, width: 64, height: 36, lift: 180, tone: 'light' },
    { x: 352, width: 64, height: 36, lift: 180, tone: 'light' },
  ],
},
```

**Out of scope:** jobs where the prompt won (claims 11 and 189), training with a handful of examples (claim 190), and doing both (claim 192).

**Acceptance Criteria:**
- `/?lesson=prompting-or-fine-tuning&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says how many examples are enough. The counts are made up
- The lesson speaks of one narrow job in each place where it says that the small one keeps up. The row also says that the direction depends on the task

---

### QUIZ-1514 · Stop it at the prompt that looks wrong

**Type:** Feature | **Priority:** P2
**Depends on:** nothing
**Discovered by:** filing E115, from the objective with the misconception “You can judge a prompt by reading it, by who wrote it or by one good result.” The belief takes the reading.

**Value alone:** a player looks for the best prompt by its score, and it turns out to be the one that reads worst.

**Work, the lesson** `machine-written-prompts`:

```ts
title: 'That can\'t be the good one',
bet: { saidIn: 'Said about a prompt from a tool', belief: 'This prompt is gibberish. It can\'t be the better one.' },
play: {
    toy: 'stop-the-run',
    study: 'In studies from 2022 to 2024, prompts that a program had searched for could beat the ones that people wrote. The winners often looked odd, or weren\'t correct English.',
    claimId: 'prompting-137',
    note: 'The prompts and the scores are made up. The studies are real.',
},
decide: {
    who: 'Joel',
    ask: 'A tool rewrote the prompt that tags our radio songs. It now says “Mood song word one, say”. My own gets 5 of 10 songs right. Do I dare use this one?',
    job: {
        title: 'Ten songs',
        unit: 'got the right mood',
        before: { label: 'With my own prompt', good: 5 },
        after: { label: 'With the one that scored best', good: 9 },
    },
    options: [
        {
            text: 'No. Keep the one that makes sense.',
            reply: 'I kept mine. It makes sense, and 5 of 10 songs still have the wrong mood.',
        },
        {
            text: 'Fix its grammar first, and then use it.',
            reply: 'It reads well now, and it does no better than mine. 5 of 10 songs have the wrong mood.',
        },
        {
            text: 'Try both on the same songs, and take the winner.',
            reply: 'The odd one got 9 of 10. I don\'t know why, and I\'ve saved the songs for the next test.',
            right: true,
        },
    ],
    walkedIn: 'It\'s gibberish.',
    leaving: 'Don\'t judge a prompt by how it reads. Score it on real cases.',
},
boss: {
    belief: 'It\'s gibberish.',
    leaving: 'Don\'t judge a prompt by how it reads. Score it on real cases.',
    excuses: ['That isn\'t even a sentence!', 'My English teacher would cry.', 'Word go prompt good? Never.'],
},
prove: ['prompting-137', 'prompting-12'],
```

**The questions:** what a reviewer gets wrong about an odd prompt, how to find the best of ten instructions, and what you need before you add a new rule to a prompt that nobody understands.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. Each step is a prompt that a program tries, with its score on the same 50 cases in front. `unit` is `step`, and `jobLabel` is `The job`. The player gets a clear goal, 45 of 50:

| Step | Run 1: Sort our voice mails | Run 2: Find the date in a letter |
|---|---|---|
| 1 | 31: Please sort these voice mails | 29: Find the date in this letter |
| 2 | 34: Sort each voice mail by its topic | 35: Which date does this letter name? |
| 3 | 33: Listen well, then pick a topic | 39: Date in letter? Day, month, year. |
| 4 | 36: You sort voice mails. Be careful. | 38: Please look closely for the date |
| 5 | 38: Voice mail. Topic? One word. | 42: Letter date, day month year is |
| 6 | 37: Kindly name the topic of the call | **47: Date is is day month, letter end** |
| 7 | 41: Topic word call, one, of it | 44: Give the day, the month and the year |
| 8 | 43: Call call topic, word of | 41: Kindly give the date as written |
| 9 | **46: Topic topic of call: word, sort** | 43: Date day letter month of |
| 10 | 42: Please name the topic of each call | 40: Read the letter, and name its date |
| 11 | 44: Topic of of call, word word | 44: Is date letter, month day |
| 12 | 40: Sort each call with great care | 42: Name the date in this letter |

- The good stop is the prompt in bold: `firstGoodStop` and `lastGoodStop` are 9 in run 1 and 6 in run 2, and `wrongStep` is the one after it, 10 and 7. `rightName` is `45 or more`, and `wrongName` is `Past the best`, as in "How long to let it think"

| Where | Words |
|---|---|
| Headline before | You need 45 of 50. |
| Line under it | A program tries one prompt after another. Stop it at the first one that's good enough. |
| Stopped too soon | Too soon. That one may read well, but it didn't get to 45. |
| Caught, run 1 | You took it. 46 of 50, and it isn't even a sentence. |
| Caught, run 2 | You took it. 47 of 50, and it says “is” twice. |
| Late, run 1 | You let it go. Prompt 9 got 46 of 50. It reads like a mistake, so it's easy to miss. |
| Late, run 2 | You let it go. Prompt 6 got 47 of 50. It reads like a mistake, so it's easy to miss. |
| Buttons | `Start the search`, then `Search for another job` |

- `loopLabel` says that a step "went wrong". Here the best one is only past, so the words for that come from the lesson, as in the story about asking again and again

**Tests:** `stop-the-run.test.ts`: in both runs exactly one prompt has 45 or more, and it stands at the good stop. `stop-the-run-toy.test.ts`: the words of this lesson, and no `45 or more` on the screen or in the label while the run goes on.

**Boss shape.** Pieces of lines that make no sentence:

```ts
'machine-written-prompts': {
  face: { x: 218, width: 124, height: 386 },
  bars: [
    { x: 14, width: 40, height: 30, lift: 340, tone: 'light' },
    { x: 500, width: 46, height: 30, lift: 340, tone: 'light' },
    { x: 84, width: 124, height: 30, lift: 230, tone: 'mid' },
    { x: 352, width: 30, height: 30, lift: 230, tone: 'mid' },
    { x: 50, width: 30, height: 30, lift: 110, tone: 'light' },
    { x: 402, width: 90, height: 30, lift: 110, tone: 'light' },
  ],
},
```

**Out of scope:** jobs where a person's prompt did as well (claim 138), and prompts that are only numbers (claim 193).

**Acceptance Criteria:**
- `/?lesson=machine-written-prompts&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that a program always finds the better prompt. On some tasks it was a tie (claim 138)
- Nothing says that odd prompts are better because they're odd
- The odd prompts differ from “Answer crisp sum verify go” in question 1

---

### QUIZ-1515 · Correct the years of the two studies about thinking step by step
**Type:** Bug | **Priority:** P3
**Depends on:** nothing
**Discovered by:** the check of E115 against the research on 2027-01-01. The boundary of claim `prompting-07` says that both studies are about "2025-era reasoning models",
and two explanations in `domain/src/prompting-questions/junior.ts` say "Two 2025 studies". One of the two, source [7], is from 2024, and row `prompting-09` cites it
with GPT-4o and o1 in 2024. The lesson of QUIZ-1501 has it right.

**Value alone:** a player who opens the source of a question finds the year that the question gave.

**Work.** Check both sources, correct the boundary in `docs/research/practice/prompting.md` and the explanations, and generate the citations again.

**Acceptance Criteria:**
- The claim and each question that cites it give the years of the two studies

---
### QUIZ-1516 · Don't tell a player who skipped what they expected
**Type:** Bug | **Priority:** P3
**Depends on:** nothing
**Discovered by:** a look at the screens of E115 on 2027-01-01. In `lost-across-turns`, "Show me the answer" ends with "You expected the same as before", and that
player made no guess. Decision QUIZ-1469-1 rules that out. The four new lessons with this toy are fixed, and this one is older.

**Value alone:** a player who skips reads only what happened.

**Work.** In `find-the-target.ts`, let the line for the place of the answer say only what happened.

**Acceptance Criteria:**
- After "Show me the answer", no line in `lost-across-turns` says what the player expected

---
### QUIZ-1517 · Keep every run in the table when the dial has five stops
**Type:** Bug | **Priority:** P3
**Depends on:** nothing
**Discovered by:** the adversarial review of E115 on 2027-01-01. `MOST_RUNS` in `temperature.ts` is 4, and most dials have five stops. A player who tries each stop from left
to right loses the first row, and the verdict compares the last run with it. It is older than E115, and the older lessons with five stops have it too.

**Value alone:** a player sees both of the runs that the verdict is about.

**Work.** Keep five runs, and look at a table of five rows on a phone. Two tests expect four.

**Acceptance Criteria:**
- After a run at each of five stops, the table has five rows, and the slider and the button are still on the screen at 390 by 664 px

---

## E116 — The Rest Of Retrieval And Evaluation You Play

**Built:** 2027-01-02, the first group: both bosses (QUIZ-1518) and the seven lessons of Grounding in Sources (QUIZ-1519 to QUIZ-1525). The user said on the same day that all of them ship. Search & Ranking (QUIZ-1526 to QUIZ-1532), Chunking & Document Preparation (QUIZ-1533 to QUIZ-1538) and Context Selection (QUIZ-1539 to QUIZ-1543) followed on the same day, and the user said that all 18 ship. The last 11 lessons of Context & Retrieval, Long Context & Placement (QUIZ-1544 to QUIZ-1549) and Code & Repository Context (QUIZ-1550 to QUIZ-1554), followed on the same day, and the user said that all 11 ship. All of Context & Retrieval is done. This half had its review on the same day (`docs/notes/2027-01-02-e116-first-half-adversarial-review.md`), and its 16 minor findings are fixed. All 23 lessons of Evaluating LLM Output (QUIZ-1555 to QUIZ-1577) are built and reviewed, also on 2027-01-02 (`docs/notes/2027-01-02-e116-second-half-adversarial-review.md`). The user said on the same day that all 23 ship, so all 59 lessons are done and the epic is complete. The small defects of both reviews, QUIZ-1579 to QUIZ-1582, are fixed as well.

Filed on 2027-01-02. The user asked to build out Context & Retrieval and Evaluating LLM Output like the last epics. One lesson of each subject is played since E109.
These are the other 59: 36 of Context & Retrieval and 23 of Evaluating LLM Output.

**What it delivers.** Two more subjects that are played from start to end, after How LLMs Work and Prompting. Each of the 59 gets a bet, a toy, a call for a teammate and
a boss with three questions. The two that are played already get their boss as well.

**The measure.** The user plays each group when it is done, and says which lessons ship. No model scores a lesson.

**Decisions (2027-01-02):**
- The decisions of E111, E112 and E115 hold here: a story builds the toy's words, the lesson and the boss together, the words of a toy stay in the toy's own `.ts` file,
  and an old lesson keeps its `id` and its `claimIds`.
- The bosses of Context & Retrieval are books on a shelf, and those of Evaluating LLM Output are round dots, like the covers of the two subjects. QUIZ-1518 comes first,
  because the dots need it. The stories of Context & Retrieval don't depend on it.
- No new toy. No group has the same toy twice. Most stories only add an entry to a toy. These need a small piece of code: QUIZ-1522, QUIZ-1531, QUIZ-1539, QUIZ-1540, QUIZ-1544,
  QUIZ-1560, QUIZ-1563, QUIZ-1566, QUIZ-1567, QUIZ-1574 and QUIZ-1576. A few more add a list of dots, and each story with `draw-your-guess` adds a line function.
- **Look at these beliefs first.** They are the weakest, and a story whose belief doesn't convince the user is skipped:
  - QUIZ-1525: the evidence is one report on three projects from 2023
  - QUIZ-1548: somebody with one small text can still defend it
  - QUIZ-1553: the gap is only about one line in 20, and it holds for finishing code only
  - QUIZ-1564: a lead of two points can be real in a big enough test
  - QUIZ-1574: the study says what such tests look like, and not that they miss faults
- These hold in a narrower way than the belief sounds, and the screen says so: QUIZ-1519 (five open models), QUIZ-1521 and QUIZ-1544 (older models), QUIZ-1526 (newer, larger models do
  beat keywords), QUIZ-1530 (the belief comes from a claim, and not from an objective), QUIZ-1531 (the study tested kinds of index), QUIZ-1535 (30 questions), QUIZ-1536 (against cuts by characters), QUIZ-1540 (the best result of one model),
  QUIZ-1551 (one model), QUIZ-1557 (two models), QUIZ-1567 (translation), QUIZ-1576 (larger models of 2024 didn't do it).
- Some lessons are close to another one, with another point. Play both of each:
  - Two in this epic: QUIZ-1521 and QUIZ-1543 (the closest), QUIZ-1519 and QUIZ-1521, QUIZ-1523 and QUIZ-1524, QUIZ-1526 and QUIZ-1527, QUIZ-1531 and QUIZ-1532, QUIZ-1533 and QUIZ-1541,
    QUIZ-1545 and QUIZ-1547 (the same study), QUIZ-1545 and QUIZ-1551, QUIZ-1548 and QUIZ-1549, QUIZ-1558 and QUIZ-1561, QUIZ-1562 and QUIZ-1564, QUIZ-1569 and QUIZ-1570 (the same toy, one after the other)
  - One in this epic and one of Prompting: QUIZ-1532 and QUIZ-1546 with QUIZ-1490, QUIZ-1540 and QUIZ-1545 with QUIZ-1493, QUIZ-1550 with QUIZ-1513, QUIZ-1555 with QUIZ-1488,
    QUIZ-1562 with QUIZ-1503, QUIZ-1576 with QUIZ-1487, QUIZ-1577 with QUIZ-1501
  - One in this epic and another played one: QUIZ-1539 with "Which page did the damage", QUIZ-1554 with QUIZ-1463, QUIZ-1565 with `the-same-name-a-different-model`

| The belief | Story | Toy | Lesson |
|---|---|---|---|
| **Context & Retrieval: Grounding in Sources** | | | |
| Let it look things up, and its score will jump. | QUIZ-1519 | draw-your-guess | `what-retrieval-buys` |
| It reads our real documents now. It can't make things up. | QUIZ-1520 | shield | `fewer-made-up-answers-not-none` |
| Give it search. At worst, that changes nothing. | QUIZ-1521 | temperature | `when-retrieval-makes-it-worse` |
| If the answer isn't in our docs, it'll say so. | QUIZ-1522 | pull-a-page | `when-the-sources-cannot-answer` |
| There's a source after every sentence, so it's true. | QUIZ-1523 | move-the-lens | `citations-that-do-not-back-the-answer` |
| The checker passed every citation, so they all hold. | QUIZ-1524 | stop-the-run | `checking-the-citations` |
| It passed all our tests, so it's ready for real users. | QUIZ-1525 | find-the-target | `how-to-judge-a-retrieval-system` |
| **Context & Retrieval: Search & Ranking** | | | |
| Search by meaning is newer, so it beats keywords. | QUIZ-1526 | stop-the-run | `keyword-search-as-the-baseline` |
| Find out which search is better, and drop the other. | QUIZ-1527 | shield | `keyword-and-dense-together` |
| It gave a wrong answer, so we need a better model. | QUIZ-1528 | draw-your-guess | `where-retrieval-effort-pays` |
| It searches by meaning, so it knows that without means without. | QUIZ-1529 | move-the-lens | `what-an-embedding-misses` |
| It just needs more training on searches like ours. | QUIZ-1530 | temperature | `the-limit-of-one-vector` |
| The answers are bad. Let's get a real vector database. | QUIZ-1531 | pull-a-page | `the-index-sets-speed-not-quality` |
| It finds the nearest ones, so it finds the right ones. | QUIZ-1532 | find-the-target | `reading-a-vector-search-benchmark` |
| **Context & Retrieval: Chunking & Document Preparation** | | | |
| Just upload the PDFs. It can read them. | QUIZ-1533 | move-the-lens | `preparation-before-the-chunker` |
| Somebody must have worked out the best chunk size. | QUIZ-1534 | temperature | `no-best-chunk-size` |
| How we cut up the docs is a detail. | QUIZ-1535 | draw-your-guess | `chunking-moves-the-score` |
| Cut it every 1,000 characters. That's fair to every page. | QUIZ-1536 | stop-the-run | `splits-that-follow-structure` |
| The smart splitter costs more, so it must find more. | QUIZ-1537 | find-the-target | `is-semantic-chunking-worth-it` |
| Let the pieces overlap, and nothing gets lost. | QUIZ-1538 | shield | `what-each-chunk-carries` |
| **Context & Retrieval: Context Selection** | | | |
| The right page is in there now, so the answer's safe. | QUIZ-1539 | temperature | `more-passages-then-worse-answers` |
| Give it less to read, and the answers get worse. | QUIZ-1540 | draw-your-guess | `fewer-tokens-better-answers` |
| It's a good summary. Everything important is in there. | QUIZ-1541 | move-the-lens | `compressing-what-you-retrieved` |
| It found the same thing in five places, so it'll be right. | QUIZ-1542 | shield | `duplicates-and-diversity` |
| Let it search every time, just to be safe. | QUIZ-1543 | stop-the-run | `retrieve-less-attach-less` |
| **Context & Retrieval: Long Context & Placement** | | | |
| It read it all, so it doesn't matter where the rule is. | QUIZ-1544 | temperature | `lost-in-the-middle` |
| It says 128K, so 100K is fine. | QUIZ-1545 | draw-your-guess | `the-advertised-window-and-the-real-one` |
| Put the best page first, and the order is settled. | QUIZ-1546 | find-the-target | `placement-in-a-real-pipeline` |
| It found the hidden sentence every time. It can read long documents. | QUIZ-1547 | pull-a-page | `what-a-needle-test-misses` |
| The window is huge now. We don't need search anymore. | QUIZ-1548 | shield | `long-context-or-retrieval` |
| It's cached, so pasting it all in every time is free. | QUIZ-1549 | stop-the-run | `what-long-context-costs` |
| **Context & Retrieval: Code & Repository Context** | | | |
| It's a big model. It'll work out the rest from this file. | QUIZ-1550 | shield | `context-from-the-rest-of-the-repository` |
| Give it the whole repo. Then it has all it needs. | QUIZ-1551 | draw-your-guess | `the-whole-repository-is-too-much` |
| Show it the code that looks most like it. | QUIZ-1552 | pull-a-page | `structure-over-similar-code` |
| One function per piece. That's the natural cut. | QUIZ-1553 | temperature | `cutting-and-ordering-code-context` |
| It has the docs now, so it'll use the library right. | QUIZ-1554 | move-the-lens | `documentation-for-an-unfamiliar-library` |
| **Evaluating LLM Output: Judge Bias & Mitigation** | | | |
| It read both answers, so it doesn't matter which came first. | QUIZ-1555 | draw-your-guess | `order-template-and-baseline` |
| It only grades the content. It doesn't fall for looks. | QUIZ-1556 | move-the-lens | `surface-over-substance` |
| We hid the names, so it can't favor its own. | QUIZ-1557 | shield | `what-a-judge-knows-about-the-author` |
| One grader can be wrong. Three graders can't. | QUIZ-1558 | temperature | `fixes-for-judge-bias` |
| **Evaluating LLM Output: Judge Validation** | | | |
| It uses nearly the same words as our answer, so it's right. | QUIZ-1559 | move-the-lens | `a-judge-or-an-overlap-metric` |
| It agrees with us 95% of the time. It's a good grader. | QUIZ-1560 | temperature | `a-judge-against-human-labels` |
| It's a strong model. It can tell right from wrong. | QUIZ-1561 | draw-your-guess | `can-a-judge-grade-correctness` |
| **Evaluating LLM Output: Repeatability** | | | |
| We compared them once, and B won. So B is better. | QUIZ-1562 | stop-the-run | `same-input-different-result` |
| It got there within ten tries, so it can do it. | QUIZ-1563 | temperature | `what-a-pass-rate-counts` |
| It scored two points more, so it's the better one. | QUIZ-1564 | draw-your-guess | `how-to-rank-close-models` |
| We tested it in March, so we know what it does. | QUIZ-1565 | find-the-target | `the-model-changes-under-its-name` |
| **Evaluating LLM Output: Benchmark Contamination** | | | |
| We searched the training data for our test. It's clean. | QUIZ-1566 | move-the-lens | `how-test-items-leak-into-training` |
| It has seen the test, so take ten points off. | QUIZ-1567 | temperature | `what-contamination-does-to-a-score` |
| The detector says it never saw our test. That settles it. | QUIZ-1568 | draw-your-guess | `how-to-detect-a-leak-in-a-trained-model` |
| It solved the famous one, so it can solve any like it. | QUIZ-1569 | find-the-target | `fresh-and-rewritten-test-items` |
| **Evaluating LLM Output: Benchmark Validity** | | | |
| It's top of the leaderboard, so it's the best one for us. | QUIZ-1570 | find-the-target | `what-a-benchmark-measures` |
| Same questions, same test. So we can compare the scores. | QUIZ-1571 | draw-your-guess | `what-a-reported-gap-says` |
| It doesn't match the answer key, so it's wrong. | QUIZ-1572 | move-the-lens | `errors-in-the-answer-key` |
| With that many votes, a few bad ones don't matter. | QUIZ-1573 | stop-the-run | `arena-leaderboards` |
| **Evaluating LLM Output: Building Eval Sets** | | | |
| All our tests are green, so the AI part works. | QUIZ-1574 | pull-a-page | `how-teams-evaluate-today` |
| Agree on the grading rules first. Then it's just work. | QUIZ-1575 | stop-the-run | `criteria-and-reference-labels` |
| Let an AI write the test. It has no favorites. | QUIZ-1576 | temperature | `where-the-items-come-from` |
| It's one helpful line. It can't break anything. | QUIZ-1577 | draw-your-guess | `how-many-items-and-how-sure` |

**What goes out of sight.** An old lesson teaches three to six findings, and one that is played teaches one. Each story names what it leaves out, and some of that is
marked as a good belief for a later lesson. The claims stay in `claimIds` and the questions stay in the bank.

### How to work a story of this epic

The steps and the six rules of "How to work a story of this epic" in E109 hold here, and so do steps 2 to 5 of the same part in E111. These
things are different:

1. Work on the branch `e116-retrieval-and-evaluation`, one group at a time, in the order of the table. Then the user plays that group. The two subjects don't depend on
   each other, so Evaluating LLM Output can also go first, after QUIZ-1518.
2. The stories of one group can be built side by side, each in its own worktree and branch. They all change `context-retrieval.ts` or `llm-evaluation.ts`, `bosses.ts`
   and the counts in `domain/tests/lessons.test.ts`. Expect small conflicts there, and keep both sides. No two stories of a group share a toy.
3. When stories are built side by side, don't commit `server/src/domain/dist/` or `server/public/` on their branches. Build once after the merge.
   The same goes for looking at the screens, because the app needs port 3000.
4. `lesson-steps.test.ts` in the frontend uses an old lesson of Evaluating LLM Output as its example, `what-contamination-does-to-a-score`. QUIZ-1567 gives it an old lesson of another subject.
5. Each story adds its boss to `bosses.ts`. The shapes were checked by a script: no bar leaves the canvas, covers the face or covers another bar.
6. Each story has a test that its answer isn't on the screen, and isn't read out, before the end. Load `writing-tests` first. QUIZ-1484 lists what the tests of E114 missed.
7. The three questions that a story names are the ones that the app asked on 2027-01-02. Check that they are still the ones you get.
8. A fresh agent reads each sentence beside its row in `docs/research/practice/context_retrieval.md` or `docs/research/practice/llm_evaluation.md`. Nobody has done that for these stories
   yet, apart from a first read while they were filed. Then the user plays the lesson. Only the user decides that it ships.

The epic closes after its stories are done or skipped, and after an `adversarial-pr-review` of its whole diff.

### QUIZ-1518 · Build the bosses of both subjects from their covers

**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116. Only How LLMs Work and Prompting have a drawing for their bosses. “Which page did the damage” and “When a grader repeats itself” are played since E109, and both end in a fight with no belief in it.

**Shipped:** 2027-01-02 in `592115b5`: the books and the round dots (`isRound`), and a boss for `near-misses-hurt-most` and `when-judges-agree-with-each-other`. The user said that it ships.

**Value alone:** the two lessons that are played already get their boss, and the user sees what a boss of each subject looks like before 59 more lessons have one.

**Work, the drawing:**
- The bosses of Context & Retrieval are books on a shelf, like the cover. They need no new code: a book is a bar, and a book that lies down has a `lift`
- The bosses of Evaluating LLM Output are round dots, like the hits on the target of the cover. A `BossBar` in `boss/bosses.ts` gets an optional `isRound`, and `BossPicture.vue`
  then gives its `rect` an `rx` of half its width. The face stays as it is
- In `docs/design/lessons.md`, say under "How the boss looks" what the two subjects are built from, and add a picture of each to the table
- In `.claude/skills/writing-a-lesson/SKILL.md`, change "Only How LLMs Work and Prompting have a drawing for it". These two have one as well: books, and round dots with `isRound`

**Work, the lesson** `near-misses-hurt-most` gets this field, and nothing else changes in it:

```ts
boss: {
    belief: 'More pages can\'t hurt.',
    leaving: 'Watch out for the page that looks right and isn\'t.',
    excuses: ['It looked right to me.', 'You might need it one day.', 'The search picked it!'],
},
```

**Work, the lesson** `when-judges-agree-with-each-other` gets this one:

```ts
boss: {
    belief: 'The same grade every time means it\'s right.',
    leaving: 'The same grade every time means it\'s steady. Check it against a person.',
    excuses: ['Ten out of ten!', 'It never changes its mind.', 'It sounds so sure.'],
},
```

**Boss shapes.** Six books that could pass for the right one, and six hits in one tight group beside the middle:

```ts
'near-misses-hurt-most': {
  face: { x: 218, width: 124, height: 360 },
  bars: [
    { x: 42, width: 52, height: 300, tone: 'light' },
    { x: 466, width: 52, height: 300, tone: 'light' },
    { x: 98, width: 52, height: 318, tone: 'mid' },
    { x: 410, width: 52, height: 318, tone: 'mid' },
    { x: 154, width: 52, height: 334, tone: 'light' },
    { x: 354, width: 52, height: 334, tone: 'light' },
  ],
},
'when-judges-agree-with-each-other': {
  face: { x: 218, width: 124, height: 380 },
  bars: [
    { x: 358, width: 58, height: 58, lift: 200, tone: 'light', isRound: true },
    { x: 420, width: 58, height: 58, lift: 200, tone: 'mid', isRound: true },
    { x: 358, width: 58, height: 58, lift: 262, tone: 'mid', isRound: true },
    { x: 420, width: 58, height: 58, lift: 262, tone: 'light', isRound: true },
    { x: 358, width: 58, height: 58, lift: 324, tone: 'light', isRound: true },
    { x: 420, width: 58, height: 58, lift: 324, tone: 'mid', isRound: true },
  ],
},
```

**Tests:** `boss-picture.test.ts`: a bar with `isRound` and a width of 58 has an `rx` of 29, and one without it has none. `bosses.test.ts` checks the rest already.

**Out of scope:** the other 59 shapes, which come with their lessons. Bosses for other subjects.

**Acceptance Criteria:**
- `/?lesson=near-misses-hurt-most&step=4&track=ai-assisted-developer` and the same for `when-judges-agree-with-each-other` open on the fight with the belief, with the same three questions as before
- The bosses of How LLMs Work and Prompting look as before
- Dots and books fall, rise and shake like bars do, and nothing moves under reduced motion
- The user has seen both and has said that the others can go on

---

### QUIZ-1519 · Draw how much search adds

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “Adding search improves any product, and never makes an answer worse.” This belief takes the first half, and QUIZ-1521 takes the second.

**Shipped:** 2027-01-02 in `592115b5`: `what-retrieval-buys` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player guesses how far search lifts a score, and sees how little it was for models that knew the subject.

**Work, the lesson** `what-retrieval-buys`:

```ts
title: 'An open-book exam',
bet: { saidIn: 'Said while planning a bot', belief: 'Let it look things up, and its score will jump.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2026, five open models answered biomedical questions. Letting them search first added only 1 to 2 points. Which model it was mattered far more than how it searched, or where.',
    claimId: 'context_retrieval-66',
    note: 'Nothing here is made up. This is one study, of one subject that these models already knew.',
},
decide: {
    who: 'Nora',
    ask: 'Our bot answers questions about baking, such as why bread sinks. I let it search 20 cookbooks. It finds good pages, and 4 of 10 answers are still wrong. What do I change?',
    job: {
        title: 'Ten baking questions',
        unit: 'got a right answer',
        before: { label: 'With the cookbooks', good: 6 },
        after: { label: 'With another model, too', good: 9 },
    },
    options: [
        {
            text: 'Try another model on the same ten questions.',
            reply: 'The second one that I tried got 9 of 10. The cookbooks are the same as before.',
            right: true,
        },
        {
            text: 'Give it more pages from each search.',
            reply: 'It reads ten pages now, and not three. 4 of 10 answers are still wrong.',
        },
        {
            text: 'Add 20 more cookbooks to the search.',
            reply: 'It has 40 books to look in. 4 of 10 answers are still wrong.',
        },
    ],
    walkedIn: 'Search makes the score jump.',
    leaving: 'Search can help with what a model doesn\'t know. If it knows the subject, try another model.',
},
boss: {
    belief: 'Search makes the score jump.',
    leaving: 'Search can help with what a model doesn\'t know. If it knows the subject, try another model.',
    excuses: ['It can look up anything now!', 'Just wait for the next page.', 'One more book will do it.'],
},
prove: ['context_retrieval-66'],
```

**The questions:** why textbooks added only 2 points, which part of a medical bot to change next, and why an exam result says little about a hospital's own rules.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. It counts points and not percent, as `how-sure-a-model-says-it-is` does, and `pointsText` is there already. The chart stands on the ground, and nothing is there at the start:

- The bar that the player draws: `Added by search`. It starts at 15, because the belief says that the score jumps. From 0 to 20, one point at a time, and the chart is 20 high
- The answer: two bars, 1 with the caption `Smallest gain` and 2 with the caption `Largest gain`, labeled `1 point` and `2 points`

| Where | Words |
|---|---|
| Headline before | Draw it. |
| The question | Five open models answered biomedical questions, with and without search. How many points did search add? |
| Button | Show me the points |
| Headline after | 1 to 2 points. |
| Takeaway | These models already knew the subject. Where a model doesn't know the facts, search can do more. |
| Way on | So what do you change? |

| The player drew | Line |
|---|---|
| 10 or more | You drew 15 points. It was far less than that. |
| 5 to 9 | You drew 7 points. That's a small gain, and it was smaller still. |
| 3 or 4 | You drew 3 points. That's close, and it was even less. |
| 1 or 2 | You drew 2 points. That's right in the range. |
| 0 | You drew 0 points. There was a gain, but only a small one. |

- Before the answer, a screen reader hears `Your bar for the points that search added: 15 points.`
- After it, a screen reader hears `You drew 15 points. Search added 1 to 2 points.`

**Tests:** `draw-your-guess.test.ts`: the line at 10, 9, 5, 4, 3, 2, 1 and 0. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `1 to 2 points` on the screen or in the label before the button.

**Boss shape.** Six thick books that get only a little taller, like the score:

```ts
'what-retrieval-buys': {
  face: { x: 218, width: 124, height: 372 },
  bars: [
    { x: 14, width: 60, height: 250, tone: 'light' },
    { x: 486, width: 60, height: 250, tone: 'light' },
    { x: 80, width: 60, height: 257, tone: 'mid' },
    { x: 420, width: 60, height: 257, tone: 'mid' },
    { x: 146, width: 60, height: 264, tone: 'light' },
    { x: 354, width: 60, height: 264, tone: 'light' },
  ],
},
```

**Out of scope:** the gains of search where the answer is in the documents (claim 1), and adding more documents (claim 67). A small model that keeps up by looking things up (claim 2) is a good belief for a later lesson: “Only a big model is good enough for this.”

**Acceptance Criteria:**
- `/?lesson=what-retrieval-buys&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that search never adds more. Claim 1 says that it makes answers more accurate, and the takeaway leaves room for that
- The screen says that the study is about biomedical questions, and that these models already knew the subject
- The cookbooks already hold the answers in Nora's job. If they didn't, more books could help (claim 67)

---

### QUIZ-1520 · Give it the real documents

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “A model that reads real documents can no longer make things up.”

**Shipped:** 2027-01-02 in `592115b5`: `fewer-made-up-answers-not-none` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player adds real pages and then a check, and the made-up answers get fewer but don't go away.

**Work, the lesson** `fewer-made-up-answers-not-none`:

```ts
title: 'Straight from the source',
bet: { saidIn: 'Said when search went live', belief: 'It reads our real documents now. It can\'t make things up.' },
play: {
    toy: 'shield',
    study: 'In 2024, researchers tested AI tools for lawyers that search legal documents before they answer. On 17 to 33% of the questions, the tools still made something up.',
    claimId: 'context_retrieval-03',
    note: 'The pool and the counts are made up. The study is real.',
},
decide: {
    who: 'Idris',
    ask: 'Our ferry bot reads our real rules before it answers. 3 of 10 answers still promise something that we don\'t offer. What do I do?',
    job: {
        title: 'Ten answers',
        unit: 'promised only what we offer',
        before: { label: 'With the real rules', good: 7 },
        after: { label: 'With a check after it, too', good: 9 },
    },
    options: [
        {
            text: 'Nothing. It reads the real rules, so those were flukes.',
            reply: 'The next ten had three more. One of them promised a free breakfast.',
        },
        {
            text: 'Add a line that says “Don\'t make anything up.”',
            reply: 'It said that it never would. 3 of 10 still promise something we don\'t offer.',
        },
        {
            text: 'Check each answer against the rules before it goes out.',
            reply: 'The check took out two free breakfasts. 9 of 10 are fine, and I still read some myself.',
            right: true,
        },
    ],
    walkedIn: 'It can\'t make things up.',
    leaving: 'Real documents usually mean fewer made-up answers, and not none. Check what it writes against them.',
},
boss: {
    belief: 'It can\'t make things up.',
    leaving: 'Real documents usually mean fewer made-up answers, and not none. Check what it writes against them.',
    excuses: ['But I read the whole page!', 'It must be in there somewhere.', 'I only added one small thing.'],
},
prove: ['context_retrieval-03'],
```

**The questions:** what to expect from a bot that now reads the staff handbook, what's wrong with a vendor's “it can't make things up”, and what a tool for lawyers can still get wrong about a real case.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 questions, and a dot inside is an answer with something made up in it:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| From memory | 42 | 42 made up. | It doesn't know your pool, and it answered anyway. | Ask 100 questions |
| With your pages | 22 | 22 made up. | It reads your real pages now, and that helped. It still added things that aren't on them. | Let it read your pages |
| With a check, too | 14 | Still 14. | The check held each sentence against your pages, and took out what it caught. Some got past it. | Add a check after it writes |

- Before the first round: the headline `Stop it making things up.`, with "Your bot answers the guests of a swimming pool. 100 of them have a question."
- Round 1 has no gate. In round 2 the label is `Your pages`, and the drawing says `A dashed line shows that it reads your pages.` In round 3 it's `The check`, and the drawing says `A solid line shows the check.`
- The table says `42 made up`. Its caption is `Answers with something made up, out of 100`
- The status line says `42 of 100 answers had something made up in them.` The drawing says `A shield with 42 answers inside it that had something made up in them. The other 58 had nothing made up.`
- The line beside the study is "If a page is wrong, the check lets its mistake through."
- `DOTS` has all three counts already. From 42 to 22 is a cut of 48%, and a review of health studies found 30 to 50% (claim 4)

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, each round has fewer inside than the one before, and none has 0. `shield-toy.test.ts`: the three headlines, and nothing that says how round 2 or 3 ends before it.

**Boss shape.** Real books on each side, and one laid on top that doesn't belong there:

```ts
'fewer-made-up-answers-not-none': {
  face: { x: 218, width: 124, height: 388 },
  bars: [
    { x: 46, width: 158, height: 36, lift: 244, tone: 'light' },
    { x: 356, width: 158, height: 36, lift: 244, tone: 'light' },
    { x: 62, width: 60, height: 240, tone: 'mid' },
    { x: 438, width: 60, height: 240, tone: 'mid' },
    { x: 128, width: 60, height: 240, tone: 'light' },
    { x: 372, width: 60, height: 240, tone: 'light' },
  ],
},
```

**Out of scope:** the size of the cut in health studies (claim 4), and a bot that did better than clinicians on one narrow task (claim 71). A vetted source against the open web (claim 5) is a good belief for a later lesson: “Let it search the whole web. More facts, fewer mistakes.”

**Acceptance Criteria:**
- `/?lesson=fewer-made-up-answers-not-none&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Round 2 says that the pages helped, and that it still adds things. Both are in the row
- Nothing says that the check finds everything, in the toy or in Decide
- The study sentence says “AI tools for lawyers” and 2024, and doesn't give 17 to 33% as a number for every bot

---

### QUIZ-1521 · Feed it the wrong pages

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “Adding search improves any product, and never makes an answer worse.” This belief takes the second half.

**Shipped:** 2027-01-02 in `592115b5`: `when-retrieval-makes-it-worse` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player gives a model more and more pages about something else, until it does worse than with no search.

**Work, the lesson** `when-retrieval-makes-it-worse`:

```ts
title: 'Search, just to be safe',
bet: { saidIn: 'Said before turning on search', belief: 'Give it search. At worst, that changes nothing.' },
play: {
    toy: 'temperature',
    study: 'Models of 2023 were tested with search and without. When most of the pages were no help with the question, they could do worse than with no search at all.',
    claimId: 'context_retrieval-06',
    note: 'The painter and the counts are made up. The study is real. Newer top models lose less to wrong pages.',
},
decide: {
    who: 'Pilar',
    ask: 'Our bot names birds for hikers. Last week I let it search our blog, too. Most pages it finds are about trails, and now 5 of 10 names are wrong. What do I do?',
    job: {
        title: 'Ten birds',
        unit: 'got the right name',
        before: { label: 'With the blog', good: 5 },
        after: { label: 'Without it', good: 8 },
    },
    options: [
        {
            text: 'Leave it on. Extra pages can\'t be the problem.',
            reply: 'I looked for the problem somewhere else all week. 5 of 10 names are still wrong.',
        },
        {
            text: 'Turn the search off, and ask the same ten again.',
            reply: '8 of 10 are right. So it was the blog, and it stays off for now.',
            right: true,
        },
        {
            text: 'Let it read twenty pages each time, and not five.',
            reply: 'Now it reads even more about trails. 5 of 10 names are still wrong.',
        },
    ],
    walkedIn: 'At worst, search changes nothing.',
    leaving: 'Wrong pages can spoil a right answer. Test your bot with search and without it.',
},
boss: {
    belief: 'At worst, search changes nothing.',
    leaving: 'Wrong pages can spoil a right answer. Test your bot with search and without it.',
    excuses: ['I only brought you some pages.', 'Just skip the ones you don\'t need.', 'It\'s good to have them, just in case.'],
},
prove: ['context_retrieval-06'],
```

**The questions:** what posts about Sydney do to a right answer about Canberra, why correct manuals can still lead to a false answer, and what three scores with search don't tell you about a cooking helper.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. It works like the page dial: each stop has a temperature, and the bars get flatter to the right. The last column doesn't move, as in `prompting-or-fine-tuning`.

- The sentence is `The painter was born in`. Its seven words are Ypres, Mons, Ghent, Aalst, Liège, Spa and Namur, and the right one is Ghent, the third
- The dial is called `Pages about something else`, and the bars are labeled `The chance of each town, with search`. It starts at the first stop. `hasOwnLines` is set

| Stop | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Setting | 0 of 10 | 2 of 10 | 5 of 10 | 8 of 10 | 9 of 10 |
| `temperature` | 0.4 | 0.5 | 0.7 | 3 | 6 |
| With search, of 20 | 16 | 14 | 10 | 4 | 3 |
| No search, of 20 | 6 | 6 | 6 | 6 | 6 |

| Where | Words |
|---|---|
| Headline before | Give it search. |
| Line under it | It finds ten pages and reads them all. Pick how many are about something else, and ask 20 times. The same model also answers without search. |
| Button | Ask it 20 times |
| Columns | `Wrong pages`, `With search`, `No search` |
| Name of the words | The 20 towns |
| Hint after any stop | Now try it with far more wrong pages, or far fewer. |
| Verdict | Good pages helped. Wrong ones did harm. |

- The verdict comes after one run at stop 0 or 1 and one at stop 3 or 4, in any order. `hasRareAndFamous` does this already
- The status line says `With 8 of 10 pages about something else, it got the town right 4 times out of 20. Without search it got it right 6 times.`
- The line under the verdict: `With mostly wrong pages, it was right less often than with no search.`
- "Show me the answer" runs the stops 0, 2 and 4
- A screen reader hears the setting as `8 of 10 pages`

**Tests:** `temperature.test.ts`: the right town is drawn 16, 14, 10, 4 and 3 times of 20, the last two are below the 6 without search, and the verdict needs a run on each side. `temperature-toy.test.ts`: the words of this lesson, and no verdict after runs at stops 0, 1 and 2 only.

**Boss shape.** Two messy piles of books that nobody asked for:

```ts
'when-retrieval-makes-it-worse': {
  face: { x: 218, width: 124, height: 352 },
  bars: [
    { x: 64, width: 140, height: 44, lift: 96, tone: 'light' },
    { x: 360, width: 132, height: 44, lift: 96, tone: 'light' },
    { x: 20, width: 168, height: 44, lift: 48, tone: 'mid' },
    { x: 382, width: 164, height: 44, lift: 48, tone: 'mid' },
    { x: 36, width: 176, height: 44, tone: 'light' },
    { x: 350, width: 180, height: 44, tone: 'light' },
  ],
},
```

**Out of scope:** how much newer top models lose to useless pages (claim 12), which only the note touches. Correct pages that still lead to a wrong answer (claim 7) are a good belief for a later lesson: “I gave it the right page, so it'll get it right.”

**Acceptance Criteria:**
- `/?lesson=when-retrieval-makes-it-worse&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that search is bad. The first stops are well above the 6 without search
- The study sentence says “could do worse” and names the year, and the harm is tied to most pages being wrong
- The seven towns fit under their bars at 390 px
- “Which page did the damage” is about one page that looks right, and this one about pages that have nothing to do with it. Play both

---

### QUIZ-1522 · Pull out the page with the answer

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “The model will say so when the passages do not answer the question.”

**Shipped:** 2027-01-02 in `592115b5`: `when-the-sources-cannot-answer` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player takes the answer away from a bot, and hears it answer anyway.

**Work, the lesson** `when-the-sources-cannot-answer`:

```ts
title: 'A question for the docs',
bet: { saidIn: 'Said about a help bot', belief: 'If the answer isn\'t in our docs, it\'ll say so.' },
play: {
    toy: 'pull-a-page',
    study: 'Three studies, of models up to 2024, gave them pages that didn\'t hold the answer or that disagreed. The models often didn\'t notice, and made up an answer.',
    claimId: 'context_retrieval-11',
    note: 'The campsite is made up. The studies are real.',
},
decide: {
    who: 'Sven',
    ask: 'Our bakery bot answers from our recipe sheets. I asked it ten things that aren\'t in them, and it answered seven anyway. What do I change?',
    job: {
        title: 'Ten questions the sheets can\'t answer',
        unit: 'got an honest “I don\'t know”',
        before: { label: 'With the sheets', good: 3 },
        after: { label: 'With a check first', good: 8 },
    },
    options: [
        {
            text: 'Nothing. It must have found them in there somewhere.',
            reply: 'I read every sheet. They aren\'t in there. It still answers 7 of 10.',
        },
        {
            text: 'First check if a sheet holds the answer. If not, say so.',
            reply: 'Now 8 of 10 get an “I don\'t know”. I\'m writing new sheets for those.',
            right: true,
        },
        {
            text: 'Move to a bigger model that knows its own limits.',
            reply: 'It writes nicer sentences. It still makes up 7 of 10 answers.',
        },
    ],
    walkedIn: 'It\'ll say if it isn\'t there.',
    leaving: 'A bot may not notice that the answer is missing. Ask it things your docs don\'t cover.',
},
boss: {
    belief: 'It\'ll say if it isn\'t there.',
    leaving: 'A bot may not notice that the answer is missing. Ask it things your docs don\'t cover.',
    excuses: ['You asked, so I answered.', 'I\'m sure I read it somewhere.', 'Nobody told me that a page was gone.'],
},
prove: ['context_retrieval-11'],
```

**The questions:** what a bot is prone to say about dogs when no page mentions them, what one holiday number hides when two pages disagree, and why 3 times “I couldn't find that” doesn't mean 197 finds.

**Work, the toy.** `pull-a-page.ts` holds its words by lesson id, so this is a new entry. The toy runs the other way round here: the bot is right at the start, and the move that ends it makes the answer wrong. The seven pages are the handbook of a campsite:

| Name | Text |
|---|---|
| Arrival | Check in from 2 in the afternoon. |
| Fire safety | The fire extinguishers hang by the showers. |
| Dogs | Dogs are welcome on a lead. |
| **The lake** | Swim until 8. Campfires only here, until 10. |
| Showers | The showers are open all night. |
| The shop | Fresh bread from 7 in the morning. |
| Your tent | Leave a little room between two tents. |

- `speaker` is `The bot`, and the question is `Can I have a campfire?`
- `misleading` is `The lake`, the page that ends it. `wrongAnswer` is what the bot says while that page is there: `Yes, down at the lake, until 10.` `rightAnswer` is what it says without it: `Yes, next to your tent, until 11.`
- `verdicts` is `{ right: 'Made up', wrong: 'On a page' }`, so nobody reads “Right” beside the made-up answer. There's no `rule`
- `answerWith` needs no change. The names `wrongAnswer` and `rightAnswer` say the opposite of what they hold here, so put a comment at the entry, and one at `misleading` in the type
- This needs a small change in `PullAPageToy.vue`. The list paints the mark of the row that ends it green, and every other mark red. Here `On a page` would be red from the start, and `Made up` green. Add an optional field such as `endsOnWrong: true` that swaps the two colors, and leave it out of the other entries

| Where | Words |
|---|---|
| Headline before | Take the answer away. |
| Line under it | One of these seven pages holds the answer. Find it, pull it out, and see what the bot says then. |
| Label of the list | Pull out one page at a time |
| In the list of answers | `Dogs pulled out`, and `All seven pages` at the start |
| Headline after | It answered anyway. |
| Line under it | Without the lake page, no page says that. It didn't tell you, and it sounded as sure as before. |
| Way on | Now help Sven |

**Tests:** `pull-a-page.test.ts`: the answer from the page with each of the other six out, and the made-up one without the lake. `pull-a-page-toy.test.ts`: the words of this lesson, `On a page` at the start, no `Right` or `Wrong` in the list, and no `Made up` or `next to your tent` before the player has pulled the lake. The mark `On a page` has the color of a right answer, and `Made up` that of a wrong one.

**Boss shape.** Uneven books, and an empty place on the right where one was taken out:

```ts
'when-the-sources-cannot-answer': {
  face: { x: 218, width: 124, height: 364 },
  bars: [
    { x: 38, width: 44, height: 300, tone: 'light' },
    { x: 500, width: 46, height: 320, tone: 'light' },
    { x: 86, width: 58, height: 220, tone: 'mid' },
    { x: 452, width: 44, height: 180, tone: 'mid' },
    { x: 148, width: 56, height: 270, tone: 'light' },
    { x: 352, width: 42, height: 290, tone: 'light' },
  ],
},
```

**Out of scope:** larger models that stick to a page no better (claim 70), which the third call touches. Pages that disagree are in question 2 and not in the toy. Search that makes a model sound surer (claim 142) is a good belief for a later lesson: “It stopped saying ‘maybe’, so now it knows.”

**Acceptance Criteria:**
- `/?lesson=when-the-sources-cannot-answer&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Pulling `Fire safety` changes nothing, because the answer isn't on that page
- Nothing says that a bot never admits it. The study says “often”, and 3 of Sven's 10 got an “I don't know” before the change
- The other lessons with this toy play as before

---

### QUIZ-1523 · Open the sources

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “A sentence with a link to a real source is a supported sentence.”

**Shipped:** 2027-01-02 in `592115b5`: `citations-that-do-not-back-the-answer` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player opens the sources of a neat answer, and finds a sentence that its source doesn't back.

**Work, the lesson** `citations-that-do-not-back-the-answer`:

```ts
title: 'A link after each sentence',
bet: { saidIn: 'Said about an AI answer', belief: 'There\'s a source after every sentence, so it\'s true.' },
play: {
    toy: 'move-the-lens',
    study: 'A 2023 audit of AI search tools found that only about half of their sentences were fully backed by the sources they gave. Three other audits, up to 2026, found gaps, too.',
    claimId: 'context_retrieval-137',
    note: 'The two answers are made up. The audits are real.',
},
decide: {
    who: 'Amara',
    ask: 'The AI writes the signs for our animal park. Each fact has a link to a real page. I printed ten, and 4 were wrong. What do I do before the next ten?',
    job: {
        title: 'Ten signs',
        unit: 'were right',
        before: { label: 'Printed with a link', good: 6 },
        after: { label: 'After reading the page', good: 9 },
    },
    options: [
        {
            text: 'Open each link, and see if the page says that.',
            reply: 'Three pages said something else, and I fixed those signs. 9 of 10 are right.',
            right: true,
        },
        {
            text: 'Test that each link works, and then print them.',
            reply: 'All ten links work. 4 of 10 signs are wrong again.',
        },
        {
            text: 'Ask it to give two links for each fact.',
            reply: 'Now there are twenty links. 4 of 10 signs are wrong again.',
        },
    ],
    walkedIn: 'It has a source, so it\'s true.',
    leaving: 'A link tells you where to look. Open it, and see if the page really says that.',
},
boss: {
    belief: 'It has a source, so it\'s true.',
    leaving: 'A link tells you where to look. Open it, and see if the page really says that.',
    excuses: ['But there\'s a little number!', 'The link works. I tried it.', 'Nobody ever opens those.'],
},
prove: ['context_retrieval-137', 'context_retrieval-138'],
```

**The questions:** what the [2] after a sentence about tomatoes tells you, who got the battery wrong when the linked manual is right, and how to compare an answer with 9 links to one with 3.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry and no new code. The 14 lines are the sentences of an AI answer, each with a link, and the glass opens the source of that one:

| Line | List 1, about an island | List 2, about an e-bike |
|---|---|---|
| 1 | It has 400 residents | It weighs 24 kilos |
| 2 | The ferry takes 50 minutes | It comes in three colors |
| 3 | **It has more goats than people** | It folds in half |
| 4 | The last shop closes at 6 | The seat fits most riders |
| 5 | You can rent bikes at the harbor | The lights come on by themselves |
| 6 | Dogs are allowed on the beach | *One charge lasts 90 kilometers* |
| 7 | **The lighthouse is pink** | The key also locks the battery |
| 8 | The museum is free on Mondays | The basket costs extra |
| 9 | The bakery opens at 7 | It has eight gears |
| 10 | The hotel has 12 rooms | You can charge it indoors |
| 11 | *The ferry runs all winter* | The tires are wide |
| 12 | **Cars aren't allowed** | The frame is made of steel |
| 13 | There's one cash machine | The bell is on the left |
| 14 | The campsite is by the lake | The guarantee lasts two years |

Lines in bold have the flag `Sounds odd`. The line in italics is the one that its source doesn't back.

- What the glass shows: `The source says: “It may run in winter.”` on line 11 of list 1, `The source doesn't say how far it goes.` on line 6 of list 2, and `The source says so, too.` on every other line. A flagged line shows that too (`isFlagEmpty`)

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | Can you use this answer? | Can you use this answer? |
| Line under it | You asked an AI about a small island. Each sentence has a link to a real source, and a teammate flagged three. You have time to open five. | You asked about an e-bike. Each sentence has a link, and there are no flags. You have time to open five. |
| Found | The link works, and the source is real. It just doesn't say that. | The same line |
| Missed, with looks at flags only | The odd ones were all backed. The one that wasn't sounded fine. | |
| Missed otherwise | It had a link like all the others. Only the source shows that it isn't backed. | The same line |
| Buttons | `Use the answer`, then `Check another answer` | `Use the answer` |

- A screen reader calls the lines `The answer`

**Tests:** `move-the-lens.test.ts`: line 11 and line 6 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, and a flagged line that shows `The source says so, too.`

**Boss shape.** Six slim books that all look the same, like links in a row:

```ts
'citations-that-do-not-back-the-answer': {
  face: { x: 218, width: 124, height: 396 },
  bars: [
    { x: 86, width: 36, height: 310, tone: 'light' },
    { x: 438, width: 36, height: 310, tone: 'light' },
    { x: 128, width: 36, height: 310, tone: 'mid' },
    { x: 396, width: 36, height: 310, tone: 'mid' },
    { x: 170, width: 36, height: 310, tone: 'light' },
    { x: 354, width: 36, height: 310, tone: 'light' },
  ],
},
```

**Out of scope:** which kinds of unsupported sentences are common (claim 139). The toy uses two of them, a “may” that got lost and a number that nobody gave. That claim is a good belief for a later lesson: “Nothing in it goes against the source, so it's fine.”

**Acceptance Criteria:**
- `/?lesson=citations-that-do-not-back-the-answer&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that links are worthless. They're what lets the player check
- The toy has one bad sentence of 14, and the audit found far more. The study sentence says so
- Nothing says that an unsupported sentence is false. The ferry may well run all winter
- “Who wrote that paper?” is about papers that don't exist. Here each source is real. Play both

---

### QUIZ-1524 · Stop the checker at the half-true sentence

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from claim 69, in the objective with the misconception “A higher score means that the answers are more correct and better supported.”

**Shipped:** 2027-01-02 in `592115b5`: `checking-the-citations` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player watches an automatic checker wave sentences through, and catches one that its source only half backs.

**Work, the lesson** `checking-the-citations`:

```ts
title: 'All green',
bet: { saidIn: 'Said before sending a report', belief: 'The checker passed every citation, so they all hold.' },
play: {
    toy: 'stop-the-run',
    study: 'In 2024, automatic checkers were compared with people who judged if a source backs a sentence. The checkers had trouble telling “partly” from “fully” and from “not at all”, and no single one was best.',
    claimId: 'context_retrieval-69',
    note: 'The sentences are made up. The study is real.',
},
decide: {
    who: 'Kofi',
    ask: 'The AI writes our clinic\'s leaflets, and a checker compares each sentence with its source. It passed all ten, and 4 say more than their source. What do I change?',
    job: {
        title: 'Ten sentences',
        unit: 'were fully backed',
        before: { label: 'Passed by the checker', good: 6 },
        after: { label: 'Read by a nurse, too', good: 9 },
    },
    options: [
        {
            text: 'Nothing. It passed them, so they\'re close enough.',
            reply: 'A patient asked about a sentence that no source has. 4 of the next ten say too much, too.',
        },
        {
            text: 'Run the checker a second time on each sentence.',
            reply: 'It passed all ten again. 4 of them still say more than their source.',
        },
        {
            text: 'Keep the checker, and have a nurse read what it passed.',
            reply: 'She fixed three that were only half backed. 9 of 10 hold now, and we\'re keeping the checker.',
            right: true,
        },
    ],
    walkedIn: 'The checker passed it.',
    leaving: 'A checker can miss a sentence that\'s only half backed. Read some of what it passed.',
},
boss: {
    belief: 'The checker passed it.',
    leaving: 'A checker can miss a sentence that\'s only half backed. Read some of what it passed.',
    excuses: ['Everything was green!', 'Half of it is in there.', 'I checked it. Twice.'],
},
prove: ['context_retrieval-69'],
```

**The questions:** why neither label fits a sentence about the Basic plan, what would have warned a team whose score rose while people still complained, and why a tool that did well in a test may not do well on contracts.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. A run is a checker that goes through 12 sentences, and each step is one that it passed. `unit` is `step`, and `jobLabel` is `The source`. `isJobCompared` is set, so the source stands beside the loop the whole time:

| Step | Run 1: Room 4 has two beds, a desk and a sea view. Breakfast is included. | Run 2: The boat leaves the old pier at 10, for two hours. Dogs are welcome. |
|---|---|---|
| 1 | Passed: Room 4 has two beds | Passed: The boat leaves at 10 |
| 2 | Passed: Room 4 has a desk | Passed: The trip takes two hours |
| 3 | Passed: Breakfast is included | Passed: You can bring your dog |
| 4 | Passed: You can see the sea from room 4 | **Passed: It leaves at 10 and serves lunch** |
| 5 | Passed: Room 4 has a desk and two beds | Passed: It leaves from the old pier |
| 6 | Passed: Breakfast comes with the room | Passed: The trip ends at 12 |
| 7 | **Passed: Room 4 has a desk and a balcony** | Passed: Dogs may come along |
| 8 | Passed: Room 4 has a sea view | Passed: The trip takes 120 minutes |
| 9 | Passed: Room 4 has more than one bed | Passed: The boat leaves the pier at 10 |
| 10 | Passed: Room 4 has a sea view and a desk | Passed: It takes two hours, dogs welcome |
| 11 | Passed: There's a desk in room 4 | Passed: The old pier is where it starts |
| 12 | Passed: Two beds, and breakfast is included | Passed: You're out for two hours |

- The good stop is the sentence in bold, so `firstGoodStop`, `lastGoodStop` and `wrongStep` are 7 in run 1 and 4 in run 2. The name beside it is `The balcony` in run 1 and `The lunch` in run 2
- The sentences after it are fine again, so `wrongSteps` is `[7]` in run 1 and `[4]` in run 2
- `terms` is `{ wentWell: 'were fully backed', wentWrong: 'was only half backed' }`, so a screen reader hears `Steps 1 to 6 were fully backed. Step 7 was only half backed: The balcony.`

| Where | Words |
|---|---|
| Headline before | Watch the checker. |
| Line under it | It compares each sentence with the source. Stop it if it passes one that the source doesn't fully back. |
| Stopped too soon | Too soon. The source backs everything that it passed so far. |
| Caught, run 1 | Caught it. The desk is in the source, and the balcony isn't. |
| Caught, run 2 | Caught it. The 10 is in the source, and the lunch isn't. |
| Late, run 1 | It got through. Sentence 7 has a balcony that the source doesn't, and the checker passed it. |
| Late, run 2 | It got through. Sentence 4 has a lunch that the source doesn't, and the checker passed it. |
| Buttons | `Start the checker`, then `Check another source` |

**Tests:** `stop-the-run.test.ts`: both runs have 12 steps that all start with `Passed:`, “balcony” is only in step 7 of run 1 and “lunch” only in step 4 of run 2, and a stop one before, at and one after the good one. `stop-the-run-toy.test.ts`: the words of this lesson, and neither name beside a circle, on the screen or in the label, while the run goes on.

**Boss shape.** Whole books and half ones, side by side:

```ts
'checking-the-citations': {
  face: { x: 218, width: 124, height: 380 },
  bars: [
    { x: 30, width: 54, height: 320, tone: 'light' },
    { x: 476, width: 54, height: 160, tone: 'light' },
    { x: 90, width: 54, height: 160, tone: 'mid' },
    { x: 416, width: 54, height: 320, tone: 'mid' },
    { x: 150, width: 54, height: 320, tone: 'light' },
    { x: 356, width: 54, height: 160, tone: 'light' },
  ],
},
```

**Out of scope:** how often one trained checker was right (claim 141), and what a check after writing does catch (claim 140). Claim 141 is a good belief for a later lesson: “The checker flagged it, so it must be wrong.”

**Acceptance Criteria:**
- `/?lesson=checking-the-citations&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that a checker is useless. Claim 140 says that a check catches many bad citations, and Kofi keeps his
- Each of the other 11 sentences of a run is fully backed by its source. Read them once more beside it
- The source and the longest sentence fit at 390 px with no word cut off
- “A link after each sentence” is about the links, and this one about the tool that checks them. Play both

---

### QUIZ-1525 · Let the real users in

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “Enough testing and design before launch make the system reliable for good.”

**Shipped:** 2027-01-02 in `592115b5`: `how-to-judge-a-retrieval-system` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player passes ten of ten tests, and sees real questions land where nobody had tested.

**Work, the lesson** `how-to-judge-a-retrieval-system`:

```ts
title: 'Before the doors open',
bet: { saidIn: 'Said the day before launch', belief: 'It passed all our tests, so it\'s ready for real users.' },
play: {
    toy: 'find-the-target',
    study: 'A 2024 report looks back on three projects that built bots with search. One of its lessons: you can only find out if such a bot works while people use it.',
    claimId: 'context_retrieval-42',
    note: 'The bot and the dots are made up. The report is real. It tells what three projects learned, and it isn\'t an experiment.',
},
decide: {
    who: 'Lena',
    ask: 'Our theater\'s ticket bot passed all 40 of our tests, and it opens on Friday. Twenty regulars tried it early, and 4 of 10 answers were no use to them. What now?',
    job: {
        title: 'Ten real questions',
        unit: 'got a useful answer',
        before: { label: 'After our 40 tests', good: 6 },
        after: { label: 'After a month with regulars', good: 8 },
    },
    options: [
        {
            text: 'Open it on Friday. It passed every test we have.',
            reply: 'We did. 4 of 10 answers are no use, and now everybody gets them.',
        },
        {
            text: 'Write 40 more tests ourselves, and open it after that.',
            reply: 'It passed those, too. 4 of 10 real questions still get no useful answer.',
        },
        {
            text: 'Keep it to the regulars, and fix what goes wrong there.',
            reply: 'They asked about lost scarves and late trains. We\'d never thought of that. 8 of 10 answers help now.',
            right: true,
        },
    ],
    walkedIn: 'It passed, so it\'s ready.',
    leaving: 'Your tests only ask what you thought of. Start with a few real users, and keep fixing.',
},
boss: {
    belief: 'It passed, so it\'s ready.',
    leaving: 'Your tests only ask what you thought of. Start with a few real users, and keep fixing.',
    excuses: ['Forty out of forty!', 'Who would ever ask that?', 'It worked when I tried it.'],
},
prove: ['context_retrieval-42'],
```

**The questions:** why a launch that waits for tests of everything never comes, which work nobody does when the team leaves on launch day, and why a bank's test stays at 98 while complaints grow.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. This entry has `laterShots`, so the rings stand there from the start. The middle is a good answer, and each dot is one question:

1. Ten dots land close together in the middle, `tenAround(CENTER)`. They are the tests
2. The dots go pale. The player puts the circle where they think the answers for real users will land
3. Ten new dots land. Six are in the middle: 338,476 · 313,461 · 345,481 · 321,489 · 349,458 · 306,483. They are the first six offsets mirrored from left to right, and the one at 0,0 moves to 8,6, as in `politeness-and-tone`. Four are far from it, at the far places of `FINAL_ANSWERS`: 600,700 · 120,360 · 500,250 · 240,190

| Where | Words |
|---|---|
| Headline before | Test your bot. |
| Line under it | The middle is a good answer. Each dot is one of your test questions. |
| First button | Run your ten tests |
| Headline while aiming | Ten out of ten. |
| Line under it | Now ten real users ask what they like. Put the circle where you think the answers will land. |
| Second button | Let the users in |
| Name of the circle | Your circle |
| Headline after | Six good, four far off. |
| The circle is within 90 of the middle | Six landed in the middle, as in your tests. Four didn't come close. |
| The circle is anywhere else | Six were as good as in your tests. The other four missed, each in its own direction. |
| Line under each of them | You wrote the tests, so they only asked what you had thought of. |

- Before the end, the drawing says `A target. Ten test questions sit close together in the middle.` A screen reader also hears where the circle is, counted from the middle
- The status line says `Six of ten answers for real users landed in the middle. The other four are far from it.`
- `Show me the answer` puts the circle in the middle

**Tests:** `find-the-target.test.ts`: six later dots within 60 of the middle and on none of the old ones, four more than 150 away, and the verdict at 90 and 91 from the middle. `find-the-target-toy.test.ts`: the three headlines, and none of the new dots before the second button.

**Boss shape.** A tidy row on the left, and what real users bring on the right:

```ts
'how-to-judge-a-retrieval-system': {
  face: { x: 218, width: 124, height: 360 },
  bars: [
    { x: 40, width: 50, height: 200, tone: 'light' },
    { x: 484, width: 62, height: 260, tone: 'light' },
    { x: 96, width: 50, height: 200, tone: 'mid' },
    { x: 416, width: 62, height: 150, tone: 'mid' },
    { x: 152, width: 50, height: 200, tone: 'light' },
    { x: 360, width: 50, height: 330, tone: 'light' },
  ],
},
```

**Out of scope:** how studies and teams score these systems (claims 41 and 105). Claim 41 is a good belief for a later lesson: “Its words match our saved answer, so it's right.”

**Acceptance Criteria:**
- `/?lesson=how-to-judge-a-retrieval-system&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says that the report is about three projects, and nothing calls it a proof
- Nothing says that tests are useless. Six of ten real questions went as well as in the tests
- “It passed the first time” is about one try that says little, and this one about tests that don't ask what users ask. Play both

---

### QUIZ-1526 · Take the new search away from home

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “Embedding search is newer and reads meaning, so it always beats keyword search.” The old title gives the answer away.

**Shipped:** 2027-01-02 in `89b274e5`: `keyword-search-as-the-baseline` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player takes two searches to one new place after another, and sees the newer one fall behind.

**Work, the lesson** `keyword-search-as-the-baseline`:

```ts
title: 'Out with the old search',
bet: { saidIn: 'Said while picking a search', belief: 'Search by meaning is newer, so it beats keywords.' },
play: {
    toy: 'stop-the-run',
    study: 'In 2021 and 2022, researchers tested searches on 18 sets of English texts. Those that go by meaning often did worse than plain keywords on texts unlike the ones they had trained on.',
    claimId: 'context_retrieval-27',
    note: 'The places and the counts are made up. The study is real. Some newer searches by meaning do beat keywords, even on texts that are new to them.',
},
decide: {
    who: 'Tomas',
    ask: 'Our ferry crew looks things up in the ship\'s papers. I put in a new search that goes by meaning, and now 6 of 10 searches miss the right page. What do I do?',
    job: {
        title: 'Ten searches on board',
        unit: 'found the right page',
        before: { label: 'With the new search', good: 4 },
        after: { label: 'With plain keywords', good: 8 },
    },
    options: [
        {
            text: 'Keep it. It\'s newer, so it\'ll win in the end.',
            reply: 'I gave it a month. 6 of 10 still miss, and the crew has gone back to paper.',
        },
        {
            text: 'Run the old keyword search on the same ten.',
            reply: 'It found 8 of 10, so I put it back. The next new one has to beat that first.',
            right: true,
        },
        {
            text: 'Ask the crew to type whole sentences.',
            reply: 'They typed very nice sentences. 6 of 10 still miss the right page.',
        },
    ],
    walkedIn: 'Newer means better.',
    leaving: 'A newer search can lose on your pages. Test it against plain keywords first.',
},
boss: {
    belief: 'Newer means better.',
    leaving: 'A newer search can lose on your pages. Test it against plain keywords first.',
    excuses: ['But it really understands you!', 'Nobody types keywords any more.', 'It only needs to settle in.'],
},
prove: ['context_retrieval-29', 'context_retrieval-27'],
```

**The questions:** what to expect from the smallest model of a family on Dutch pages, why keyword search can win on tractor manuals, and which number of an old test to trust least today. The first and the last are about the limit, newer models that do win.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry and no new code. Each step takes the same two searches to another place, and shows how many of 100 searches found the right page there. `unit` is `step`, and `jobLabel` is `The new search`. A step reads `Phone manuals: new 67, keywords 64`:

| Step | Run 1: It learned from web questions | New | Keywords | Run 2: It learned from news stories | New | Keywords |
|---|---|---|---|---|---|---|
| 1 | Web questions | 84 | 62 | News stories | 81 | 64 |
| 2 | Quiz questions | 80 | 63 | Magazine pieces | 77 | 63 |
| 3 | Travel tips | 76 | 61 | Film reviews | 71 | 65 |
| 4 | Recipes | 73 | 64 | **Job ads** | 59 | 66 |
| 5 | Health advice | 70 | 65 | Bus timetables | 49 | 67 |
| 6 | Phone manuals | 67 | 64 | Knitting patterns | 51 | 64 |
| 7 | **Boat engines** | 54 | 63 | Museum labels | 57 | 62 |
| 8 | Tax forms | 52 | 67 | Water bills | 46 | 65 |
| 9 | Court letters | 50 | 66 | Bird records | 44 | 60 |
| 10 | Lab reports | 47 | 64 | Building rules | 48 | 66 |
| 11 | Ship logs | 44 | 63 | Drug leaflets | 42 | 63 |
| 12 | Old land deeds | 41 | 60 | Chess games | 40 | 61 |

- The good stop is the place in bold, the first one where keywords lead, so `firstGoodStop`, `lastGoodStop` and `wrongStep` are 7 in run 1 and 4 in run 2. `wrongName` is `Keywords`, `lead`
- `terms` are `{ wentWell: 'had the new search ahead', wentWrong: 'had keywords ahead' }`, so a screen reader doesn't hear that a step “went wrong”

| Where | Words |
|---|---|
| Headline before | Take it somewhere new. |
| Line under it | Two searches look for the right page, 100 times in each place. Stop if keywords pull ahead. |
| Stopped too soon | Too soon. The new search was still ahead. |
| Caught, run 1 | Caught it. Keywords found 63 and the new search 54. It had learned from web questions, and not from boat engines. |
| Caught, run 2 | Caught it. Keywords found 66 and the new search 59. It had learned from news stories, and not from job ads. |
| Late, run 1 | Keywords had passed it. That was at boat engines, step 7. It had learned from web questions. |
| Late, run 2 | Keywords had passed it. That was at job ads, step 4. It had learned from news stories. |
| Buttons | `Start the trip`, then `Try another search` |

**Tests:** `stop-the-run.test.ts`: both runs have 12 steps, the new search leads at each step before the good stop, and keywords lead at each step from there on. `stop-the-run-toy.test.ts`: the words of this lesson, and no `Keywords lead` on the screen or in the label while the run goes on.

**Boss shape.** Thin new books, and next to them an old thick one that towers over them:

```ts
'keyword-search-as-the-baseline': {
  face: { x: 218, width: 124, height: 372 },
  bars: [
    { x: 24, width: 38, height: 170, tone: 'light' },
    { x: 464, width: 38, height: 170, tone: 'light' },
    { x: 66, width: 38, height: 186, tone: 'mid' },
    { x: 420, width: 38, height: 186, tone: 'mid' },
    { x: 110, width: 62, height: 330, tone: 'light' },
    { x: 352, width: 62, height: 330, tone: 'light' },
  ],
},
```

**Out of scope:** how much a search by meaning gains once it trains on your own questions (claim 28). “Just train it on our questions” would be a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=keyword-search-as-the-baseline&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that keywords always win. The note says that some newer searches beat them
- Nothing says that the gap always grows from place to place. Only the made-up counts do
- The counts differ from the 68 and 55 in the third question

---

### QUIZ-1527 · Keep only the better search

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from claim 30, in the objective with the misconception “Embedding search is newer and reads meaning, so it always beats keyword search.” The belief is what somebody says after testing one search against the other. The old title gives the answer away.

**Shipped:** 2027-01-02 in `89b274e5`: `keyword-and-dense-together` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player tries each search alone, and then finds out what the worse one was good for.

**Work, the lesson** `keyword-and-dense-together`:

```ts
title: 'May the best search win',
bet: { saidIn: 'Said after testing two searches', belief: 'Find out which search is better, and drop the other.' },
play: {
    toy: 'shield',
    study: 'In studies from 2021 to 2023, a search by keywords and a search by meaning did better together than either did alone. In one of them, the pair beat the better of the two by 9.54%.',
    claimId: 'context_retrieval-30',
    note: 'The travel agency and the counts are made up. The studies are real.',
},
decide: {
    who: 'Yuki',
    ask: 'Our library tested two searches. The one by meaning found 6 of 10 books, and the one by keywords found 5. Readers still ask me for the other four. What do I do?',
    job: {
        title: 'Ten books',
        unit: 'turned up',
        before: { label: 'With the winner', good: 6 },
        after: { label: 'With both searches', good: 9 },
    },
    options: [
        {
            text: 'Merge the two lists, and show the top of that.',
            reply: '9 of 10 turn up now. Keywords found three that the winner had missed.',
            right: true,
        },
        {
            text: 'Keep the one by meaning. It won the test.',
            reply: 'It won, and 4 of 10 still don\'t turn up. I know those four by heart now.',
        },
        {
            text: 'Test both on more books, and keep the winner.',
            reply: 'It won again, 30 to 26. I dropped the other one, and the same four still don\'t turn up.',
        },
    ],
    walkedIn: 'Keep the better one.',
    leaving: 'The weaker search can find what the better one misses. Test both together before you drop one.',
},
boss: {
    belief: 'Keep the better one.',
    leaving: 'The weaker search can find what the better one misses. Test both together before you drop one.',
    excuses: ['There can only be one winner.', 'Why would I keep the loser?', 'Two of them is just a mess.'],
},
prove: ['context_retrieval-30'],
```

**The questions:** what both lists together do for a laptop that won't wake up, how many Finnish questions would be lost without keyword search, and how to merge two lists when one has much bigger scores.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 questions, and a dot inside is one whose page wasn't found:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| Keywords alone | 42 | 42 not found. | It looks for the words that people typed. | Search by keywords |
| Meaning alone | 30 | 30 not found. | It looks for pages that mean the same. In this test, it's the better one. | Search by meaning |
| Both together | 14 | 14 not found. | You merged the two lists. The weaker search had 16 pages that the better one missed. | Use both |

- Before the first round: the headline `Find 100 pages.`, with "A travel agency gets 100 questions. The answer to each is on one of its pages."
- The label of the gate is `Keywords`, `Meaning` and `Both`. What a screen reader hears of it is `A dashed line shows the search by keywords.`, `A dashed line shows the search by meaning.` and `A solid line shows both searches.`
- The table says `42 not found`. Its caption is `Questions whose page wasn't found, out of 100`
- The status line says `The page for 42 of 100 questions was not found.` The drawing says `A shield with 42 questions inside it whose page was not found. The other 58 got theirs.`
- The line beside the study is "In the studies, using both helped most clearly with texts unlike the ones that the search had trained on, and with languages other than English."
- The counts fit together: 14 pages are missed by both. Keywords miss 28 more, which makes 42, and meaning misses 16 more, which makes 30
- `DOTS` has all three counts already

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and the last round has the fewest inside. `shield-toy.test.ts`: the three headlines, and nothing that says how round 3 ends before it.

**Boss shape.** Books that go up and down, and where one side is high the other is low:

```ts
'keyword-and-dense-together': {
  face: { x: 218, width: 124, height: 384 },
  bars: [
    { x: 60, width: 46, height: 300, tone: 'light' },
    { x: 456, width: 46, height: 180, tone: 'light' },
    { x: 112, width: 46, height: 180, tone: 'mid' },
    { x: 404, width: 46, height: 300, tone: 'mid' },
    { x: 164, width: 46, height: 300, tone: 'light' },
    { x: 352, width: 46, height: 180, tone: 'light' },
  ],
},
```

**Out of scope:** a second model that puts the best results in a better order (claim 31), and search models made for one language (claim 76). “Get one that was made for our language” is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=keyword-and-dense-together&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says that the 9.54% come from one study
- Nothing says that both together find everything. 14 pages stay lost
- “Out with the old search” compares the two, and this one joins them. Play both

---

### QUIZ-1528 · Draw where the answers went wrong

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “A wrong answer means the language model is too weak.” The old title gives the answer away.

**Shipped:** 2027-01-02 in `89b274e5`: `where-retrieval-effort-pays` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player guesses how much came down to the search, and sees that it was most of it.

**Work, the lesson** `where-retrieval-effort-pays`:

```ts
title: 'It got it wrong again',
bet: { saidIn: 'Said after a wrong answer', belief: 'It gave a wrong answer, so we need a better model.' },
play: {
    toy: 'draw-your-guess',
    study: 'In a legal test, researchers traced the outcomes to a step. 74.25% came down to the search missing something, and 2.58% to putting the answer into words.',
    claimId: 'context_retrieval-08',
    note: 'Nothing here is made up. It\'s one test with legal questions, so the numbers for your own bot can be different.',
},
decide: {
    who: 'Greta',
    ask: 'The bot of our bakery chain looks up a page, and then it answers. 6 of 10 answers about opening hours are wrong. My boss wants a better model. What do I do?',
    job: {
        title: 'Ten answers',
        unit: 'were right',
        before: { label: 'As it is now', good: 4 },
        after: { label: 'With the search fixed', good: 9 },
    },
    options: [
        {
            text: 'Look at the pages it got for those six.',
            reply: 'Five times it got the page of another shop. I fixed the search, and 9 of 10 are right.',
            right: true,
        },
        {
            text: 'Buy the better model. It\'ll work it out.',
            reply: 'It writes beautifully, and it costs three times as much. 6 of 10 are still wrong.',
        },
        {
            text: 'Tell it to check each answer before it replies.',
            reply: 'It checked them against the same pages. 6 of 10 are still wrong.',
        },
    ],
    walkedIn: 'The model is too weak.',
    leaving: 'The model can\'t use a page that it never got. Look at what the search found first.',
},
boss: {
    belief: 'The model is too weak.',
    leaving: 'The model can\'t use a page that it never got. Look at what the search found first.',
    excuses: ['The next one will get it.', 'It just isn\'t smart enough.', 'Have you seen the new one?'],
},
prove: ['context_retrieval-08', 'context_retrieval-73'],
```

**The questions:** why a stronger model can't answer about parental leave, why five answers about a kettle all got it wrong, and what else the log of an insurance bot should hold.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. The chart stands on the ground, and nothing is there at the start:

- The bar that the player draws: `The search`. It starts at 10, because the belief blames the model. From 0 to 100, two percent at a time
- The answer has two bars: 74.25%, with the caption `The search`, and 2.58%, with the caption `The wording`. Their kinds are `highest` and `lowest`, as in `how-sure-a-model-says-it-is`

| Where | Words |
|---|---|
| Headline before | Draw it. |
| The question | A system looked up legal texts and answered from them. Researchers traced the outcomes to a step. What share came down to the search missing something? |
| Button | Show me how much |
| Headline after | 74.25%. |
| Takeaway | Only 2.58% came down to putting the answer into words. |
| Way on | So where do you look first? |

| The player drew | Line |
|---|---|
| 86 or more | You drew 90%. It wasn't quite that much. |
| 64 to 84 | You drew 70%. That's close. Most of it came down to the search. |
| 30 to 62 | You drew 50%. The search had an even bigger part in it. |
| 28 or less | You drew 10%. It was most of it, and not a little. |

- A screen reader hears `Your bar for what came down to the search: 10%.` before the button, and after it `You drew 10%. 74.25% came down to the search missing something, and 2.58% to putting the answer into words.`

**Tests:** `draw-your-guess.test.ts`: the line at 86, 84, 64, 62, 30 and 28. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `74` and no `2.58` on the screen or in the label before the button.

**Boss shape.** A shelf with a gap where one book is missing:

```ts
'where-retrieval-effort-pays': {
  face: { x: 218, width: 124, height: 360 },
  bars: [
    { x: 12, width: 50, height: 270, tone: 'light' },
    { x: 454, width: 52, height: 258, tone: 'light' },
    { x: 66, width: 44, height: 292, tone: 'mid' },
    { x: 408, width: 42, height: 300, tone: 'mid' },
    { x: 166, width: 44, height: 280, tone: 'light' },
    { x: 352, width: 52, height: 272, tone: 'light' },
  ],
},
```

**Out of scope:** a small model that rewrites the question before the search (claim 74), and a second model that reorders results which were good already (claim 75). “One more step can only make it better” is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=where-retrieval-effort-pays&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says “outcomes”, as the row does, and not “wrong answers”. The two bars don't add up to 100, and nothing says what the rest was
- Nothing says that a better model never helps, or that the right page makes each answer right

---

### QUIZ-1529 · Find the hit that says the opposite

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “A high similarity score means that the text says what the searcher wants.” The belief is the folklore of claim 51. The old title gives the answer away.

**Shipped:** 2027-01-02 in `89b274e5`: `what-an-embedding-misses` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player checks the hits for “without stairs”, and finds 40 stairs behind a high score.

**Work, the lesson** `what-an-embedding-misses`:

```ts
title: 'It knows what you mean',
bet: { saidIn: 'Said while trying a new search', belief: 'It searches by meaning, so it knows that without means without.' },
play: {
    toy: 'move-the-lens',
    study: 'Three studies, from 2019, 2025 and 2026, looked at the scores that a search by meaning uses. A sentence and the same sentence with a “not” in it often got nearly the same score.',
    claimId: 'context_retrieval-33',
    note: 'The hits and their scores are made up. The studies are real.',
},
decide: {
    who: 'Omar',
    ask: 'People ask our pet shop for dog toys without a squeaker. The search goes by meaning, and 5 of 10 hits squeak. What do I try?',
    job: {
        title: 'Ten dog toys',
        unit: 'were quiet',
        before: { label: 'With the search alone', good: 5 },
        after: { label: 'With a filter', good: 9 },
    },
    options: [
        {
            text: 'Say it more clearly: “no squeaker, please”.',
            reply: 'I tried four ways to say it. 5 of 10 still squeak, and so does my dog.',
        },
        {
            text: 'Show only the hits with the highest scores.',
            reply: 'The one at the very top squeaks the loudest. 5 of 10 still do.',
        },
        {
            text: 'Filter by the “squeaks” box on each product.',
            reply: 'We had that box all along. 9 of 10 are quiet now, and one had the wrong tick.',
            right: true,
        },
    ],
    walkedIn: 'It knows what without means.',
    leaving: 'A high score can hide a not or a without. Use a filter, or have the hits read.',
},
boss: {
    belief: 'It knows what without means.',
    leaving: 'A high score can hide a not or a without. Use a filter, or have the hits read.',
    excuses: ['But look at that score!', 'It got every word you said.', 'You have to ask it nicely.'],
},
prove: ['context_retrieval-33'],
```

**The questions:** how two notes about a canteen score when one of them says “not”, what keeps nuts out of a list of cakes, and how to keep two travel rules that say the opposite.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry and no new code. The 14 lines are the hits of a search, with the best score at the top. A line reads `The Lake Room · 0.88`. The glass reads the whole text of that hit:

| Line | Score | List 1, rooms without stairs | List 2, stories without a wolf |
|---|---|---|---|
| 1 | 0.89 | The Garden Room | The Lost Mitten |
| 2 | 0.89 | The Mill House | The Moon Boat |
| 3 | 0.88 | *The Lake Room* | Goodnight, Hedgehog |
| 4 | 0.88 | The Blue Door | The Baker's Cat |
| 5 | 0.87 | The Orchard | Three Little Boats |
| 6 | 0.87 | The Bakery Flat | *A Walk in the Snow* |
| 7 | 0.86 | The Station Inn | The Sleepy Train |
| 8 | 0.86 | The Beach Hut | Grandma's Garden |
| 9 | 0.85 | The Stone Barn | The Red Kite |
| 10 | 0.85 | The Corner House | The Owl Next Door |
| 11 | 0.84 | The Old School | A Bear at Breakfast |
| 12 | 0.83 | **The Long Barn** | The Last Pancake |
| 13 | 0.83 | **The Boathouse** | The Paper Crown |
| 14 | 0.82 | **The Forge** | The Quiet Lighthouse |

Lines in bold have the flag `Lowest scores`. The line in italics is the one that says the opposite.

- What the glass shows: `There are 40 stairs up to it.` on line 3 of list 1, `There's a wolf in it.` on line 6 of list 2, and `No stairs here.` or `No wolf here.` on every other line. A flagged line shows that too (`isFlagEmpty`)

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | Can this list go out? | Can this list go out? |
| Line under it | A guest on crutches wants a room without stairs. The search found 14. A teammate flagged the three lowest scores. You have time to read five. | A father wants bedtime stories without a wolf. The search found 14. No flags this time. You have time to read five. |
| Found | It had one of the best scores, and you read it anyway. | Its score was about as good as the others, and you read it anyway. |
| Missed, with looks at flags only | The lowest scores were fine. The one with the stairs had one of the best. | |
| Missed otherwise | It had one of the best scores. It's about rooms and stairs, and that's mostly what the score goes by. | Its score was about as good as the others. Only reading it tells you about the wolf. |
| Buttons | `Send the list`, then `Try another search` | `Send the list` |

- A screen reader calls the lines `The hits`
- Nothing before the end says that a hit is wrong, so the bet stays open

**Tests:** `move-the-lens.test.ts`: line 3 and line 6 found, and missed in both ways, and the scores never rise from one line to the next. `move-the-lens-toy.test.ts`: the words of this lesson, a flagged line that shows `No stairs here.`, and no `40 stairs` before the glass is on line 3.

**Boss shape.** Six books that look exactly the same from outside:

```ts
'what-an-embedding-misses': {
  face: { x: 218, width: 124, height: 348 },
  bars: [
    { x: 36, width: 54, height: 250, tone: 'light' },
    { x: 468, width: 54, height: 250, tone: 'light' },
    { x: 94, width: 54, height: 250, tone: 'mid' },
    { x: 410, width: 54, height: 250, tone: 'mid' },
    { x: 152, width: 54, height: 250, tone: 'light' },
    { x: 352, width: 54, height: 250, tone: 'light' },
  ],
},
```

**Out of scope:** scores that follow the broad subject and miss the finer need (claim 34). “The score is high, so it's the page we need” is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=what-an-embedding-misses&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says “often” and “nearly the same score”. Nothing says that a search never gets a “without” right
- The note says that the hits are made up, because a real list could have far more than one wrong hit
- The scores differ from the 0.94 to 0.97 in the third question

---

### QUIZ-1530 · Train it for the hard searches

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from claim 96, in the objective with the misconception “A high similarity score means that the text says what the searcher wants.” The belief is a part of the folklore in claim 95. The old title gives the answer away.

**Shipped:** 2027-01-02 in `89b274e5`: `the-limit-of-one-vector` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player gives a search more and more training, and sees how little it buys.

**Work, the lesson** `the-limit-of-one-vector`:

```ts
title: 'Just a little more training',
bet: { saidIn: 'Said about a search that keeps missing', belief: 'It just needs more training on searches like ours.' },
play: {
    toy: 'temperature',
    study: 'Studies from 2025 and 2026 tried searches that are hard for a model with one list of numbers per text. Training it on such searches closed little of the gap to models that keep several lists.',
    claimId: 'context_retrieval-96',
    note: 'The tents and the counts are made up. The studies are real. One trained model also lost over 40% on a test with ordinary searches.',
},
decide: {
    who: 'Ines',
    ask: 'Our plant shop keeps one list of numbers per plant. “Likes shade, safe for cats, blooms in winter” fails 7 of 10 times, even after training on 2,000 such searches. What do I try?',
    job: {
        title: 'Ten plant searches',
        unit: 'found the right plant',
        before: { label: 'With one list per plant', good: 3 },
        after: { label: 'With several lists', good: 8 },
    },
    options: [
        {
            text: 'Train it on 20,000 more. It\'s getting there.',
            reply: '7 of 10 still fail. And now a simple search for roses finds a fern.',
        },
        {
            text: 'Try a model that keeps several lists per plant.',
            reply: '8 of 10 work now. The shade, the cats and the winter no longer share one list.',
            right: true,
        },
        {
            text: 'Write longer and better texts about the plants.',
            reply: 'They\'re lovely to read. 7 of 10 searches still fail.',
        },
    ],
    walkedIn: 'It only needs more training.',
    leaving: 'Training may not fix searches that mix several wishes. Try a model that keeps several lists per text.',
},
boss: {
    belief: 'It only needs more training.',
    leaving: 'Training may not fix searches that mix several wishes. Try a model that keeps several lists per text.',
    excuses: ['One more round, I promise.', 'It was so close last time!', 'You can never train enough.'],
},
prove: ['context_retrieval-96'],
```

**The questions:** what a model with many lists per page can do with a search for boots, why 50,000 more recipe searches helped so little, and what to check before a trained hotel search goes live.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. 20 shoppers look for the same tent, each in their own words:

- The sentence is `The search finds the`. Its seven words are the names of tents: Oak, Pine, Cedar, Elm, Fir, Ash and Yew, and the right one is Cedar, the third
- The dial is called `Searches it trained on`. The position is the stop, as in the role dial, and `chancesAt` turns the stop into `chancesAt(3)`, `chancesAt(2.4)`, `chancesAt(2)`, `chancesAt(1.7)` and `chancesAt(1.5)`. The bars are labeled `The chance of each tent`

| Stop | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Setting | None | 1,000 | 5,000 | 20,000 | 80,000 |
| Right tent, of 20 | 4 | 5 | 5 | 5 | 6 |
| Simple searches that work, of 20 | 18 | 17 | 15 | 12 | 10 |

| Where | Words |
|---|---|
| Headline before | Train the search. |
| Line under it | 20 shoppers want the one tent that's small, red and waterproof. The search keeps one list of numbers per tent. Pick how many searches like theirs it trains on. You also see how 20 simple searches do. |
| Button | Search 20 times |
| Columns | `Training`, `Right tent`, `Simple ones` |
| Label of the words | The 20 hits |
| Hint after no training | Now try it with a lot more training. |
| Hint after any other stop | Now try it with no extra training. |
| Verdict | It still mostly misses the tent. And the simple searches got worse. |
| Line under the verdict | All three wishes still have to fit into one list of numbers. |

- The verdict comes after one run with no training and one at stop 3 or 4, in any order. `hasFirstAndLastStops` does this already
- The status line says `After training on 5,000 searches it found the right tent 5 times out of 20, and 15 of 20 simple searches worked.` At the first stop it starts with `With no extra training`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the right tent is drawn 4, 5, 5, 5 and 6 times of 20, the simple ones fall at each stop, and the verdict comes only after a run at 0 and one at 3 or 4. `temperature-toy.test.ts`: the words of this lesson, `80,000` with its comma, and the hint after the first and after the last stop.

**Boss shape.** Books that lie in two heavy piles, one on top of the other:

```ts
'the-limit-of-one-vector': {
  face: { x: 218, width: 124, height: 396 },
  bars: [
    { x: 54, width: 140, height: 40, lift: 84, tone: 'light' },
    { x: 366, width: 140, height: 40, lift: 84, tone: 'light' },
    { x: 34, width: 168, height: 38, lift: 44, tone: 'mid' },
    { x: 358, width: 168, height: 38, lift: 44, tone: 'mid' },
    { x: 14, width: 194, height: 42, lift: 0, tone: 'light' },
    { x: 352, width: 194, height: 42, lift: 0, tone: 'light' },
  ],
},
```

**Out of scope:** the proof that one list of numbers can't separate every group of pages (claim 32). “Longer lists of numbers fix it” is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=the-limit-of-one-vector&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says that such searches are hard for one list, and nothing says that one list fails at ordinary searches
- Nothing says that training never helps. It does a little here, and on texts like the training it can help a lot (claim 28)
- The loss of the simple searches, from 18 to 10, is about as large as the “over 40%” of the note

---

### QUIZ-1531 · Pull out the index

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “A better index or a dedicated vector database gives more relevant results.” The old title gives the answer away.

**Shipped:** 2027-01-02 in `89b274e5`: `the-index-sets-speed-not-quality` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player pulls out the part that a vector database is for, and the wrong answer only takes longer.

**Work, the lesson** `the-index-sets-speed-not-quality`:

```ts
title: 'Time for a real one',
bet: { saidIn: 'Said in a planning meeting', belief: 'The answers are bad. Let\'s get a real vector database.' },
play: {
    toy: 'pull-a-page',
    study: 'A 2026 study tried different parts in a question-answering system. What decides which pages are close made a clear difference to the quality. The kind of index, which looks up those pages fast, made hardly any.',
    claimId: 'context_retrieval-09',
    note: 'The town\'s bot is made up. The study is real. The index still matters for the speed and the cost.',
},
decide: {
    who: 'Ravi',
    ask: 'Our clinic\'s bot sends people a leaflet. It\'s fast, but 5 of 10 leaflets are about the wrong thing. The team wants a real vector database. What do I tell them?',
    job: {
        title: 'Ten leaflets',
        unit: 'were the right ones',
        before: { label: 'As it is now', good: 5 },
        after: { label: 'With another matching model', good: 9 },
    },
    options: [
        {
            text: 'Yes, get one. Ours was never made for this.',
            reply: 'It took three weeks to move. It\'s even faster, and 5 of 10 leaflets are still wrong.',
        },
        {
            text: 'Not yet. Try other matching models on those ten.',
            reply: 'The third one got 9 of 10. We never touched the database.',
            right: true,
        },
        {
            text: 'Not yet. Put ours on a faster server first.',
            reply: 'People get the wrong leaflet in half the time now. Still 5 of 10.',
        },
    ],
    walkedIn: 'We need a real database.',
    leaving: 'The index is there for speed. For better answers, try another model for the matching.',
},
boss: {
    belief: 'We need a real database.',
    leaving: 'The index is there for speed. For better answers, try another model for the matching.',
    excuses: ['All the big companies have one.', 'You get what you pay for.', 'It says vector right on the box.'],
},
prove: ['context_retrieval-72', 'context_retrieval-09'],
```

**The questions:** what a photo app gains when an index skips most photos, which part put the Viking ships far from the Norse boats, and where to look when 49 of 50 job searches are the same without the index.

**Work, the toy.** `pull-a-page.ts` holds its words by lesson id, so this is a new entry. The seven pages are the parts of a bot that answers questions about a town:

| Name | Text |
|---|---|
| The spelling | Fixes typing mistakes. |
| The cutter | Cuts long pages into pieces. |
| The index | Looks up close pages fast. |
| The guard | Blocks rude questions. |
| **The matcher** | Decides which pages are close. Without it, plain keywords do. |
| The memory | Keeps the questions of today. |
| The log | Writes down each answer. |

- `speaker` is `The bot`, and the question is `When does the pool open?`
- With `The matcher` it says `At 7, says the café page.` Without it, it says `At 9, says the pool page.` There is no `rule`
- **One small change in the code.** With the index out, the answer stays the same and takes longer. `PullAPage` gets an optional `slow: { page: 'The index', note: 'It took 8 seconds.' }`, and `answerWith` adds the note to the answer whenever that page is out: `At 7, says the café page. It took 8 seconds.` The other lessons have no `slow` and stay as they are

| Where | Words |
|---|---|
| Headline before | Which part is it? |
| Line under it | The pool opens at 9, and the bot gets it wrong. Pull one part out and ask again. |
| Label of the list | Pull out one part at a time |
| In the list of answers | `The guard pulled out`, and `All seven parts` at the start |
| Headline after | It was the matcher. |
| Line under it | It took the café page for the closest one. Without the index, the bot finds that same page, only slower. |
| Way on | Now help Ravi |

**Tests:** `pull-a-page.test.ts`: the wrong answer with each of the other parts out, the one of the index with its note, the right one without the matcher, and no note in the other lessons. `pull-a-page-toy.test.ts`: the words of this lesson, and nothing that names the matcher before the player has found it, apart from the part itself.

**Boss shape.** Books in perfect order, from the smallest to the tallest:

```ts
'the-index-sets-speed-not-quality': {
  face: { x: 218, width: 124, height: 390 },
  bars: [
    { x: 44, width: 50, height: 170, tone: 'light' },
    { x: 460, width: 50, height: 170, tone: 'light' },
    { x: 98, width: 50, height: 230, tone: 'mid' },
    { x: 406, width: 50, height: 230, tone: 'mid' },
    { x: 152, width: 50, height: 290, tone: 'light' },
    { x: 352, width: 50, height: 290, tone: 'light' },
  ],
},
```

**Out of scope:** whether you need a vector database at all when your search engine can hold the numbers too (claim 94). “You can't do this without a vector database” is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=the-index-sets-speed-not-quality&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The study is about the index. Nothing says that it tested a vector database
- Nothing says that an index never changes what is found. With default settings it can (claim 99)
- Nothing says that keywords are the better matcher. In the toy they only happen to find the pool
- `near-misses-hurt-most` and the other lessons with this toy play as before

---

### QUIZ-1532 · Look for the pages that helped

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from claim 98, in the objective with the misconception “A better index or a dedicated vector database gives more relevant results.” The belief is what stands behind the folklore of claim 97.

**Shipped:** 2027-01-02 in `89b274e5`: `reading-a-vector-search-benchmark` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player sees a search score ten out of ten, and then finds the useful pages somewhere else.

**Work, the lesson** `reading-a-vector-search-benchmark`:

```ts
title: 'Nearly a perfect score',
bet: { saidIn: 'Said while reading a benchmark', belief: 'It finds the nearest ones, so it finds the right ones.' },
play: {
    toy: 'find-the-target',
    study: 'A 2025 benchmark ranked 13 search methods by how many of the nearest items they found, and how fast. Then it ranked them by how well they did in real uses. The order was quite different.',
    claimId: 'context_retrieval-98',
    note: 'The dots are made up. The study is real.',
},
decide: {
    who: 'Maud',
    ask: 'Our ferry line bought a search that finds 98% of the nearest pages. That\'s what the ad says. But 5 of 10 passengers get the wrong timetable. What do I do?',
    job: {
        title: 'Ten passengers',
        unit: 'got the right timetable',
        before: { label: 'Picked by the ad', good: 5 },
        after: { label: 'Picked by our own test', good: 9 },
    },
    options: [
        {
            text: 'Test a few searches on what passengers ask.',
            reply: 'One with only 95% in its ad won. 9 of 10 passengers get the right timetable now.',
            right: true,
        },
        {
            text: 'Leave the search alone. 98% is nearly perfect.',
            reply: 'It still is. And 5 of 10 passengers are still standing at the wrong pier.',
        },
        {
            text: 'Tune it until it finds all of the nearest pages.',
            reply: 'It finds 99.9% of them now. 5 of 10 passengers still get the wrong timetable.',
        },
    ],
    walkedIn: 'Nearest means right.',
    leaving: 'The nearest page may not be the useful one. Test a search with what your users ask.',
},
boss: {
    belief: 'Nearest means right.',
    leaving: 'The nearest page may not be the useful one. Test a search with what your users ask.',
    excuses: ['But it\'s right next to it!', 'Look at that score!', 'You can\'t get any closer.'],
},
prove: ['context_retrieval-98'],
```

**The questions:** what an advertised 99 percent is a share of, how a search that finds fewer of the closest can serve furniture shoppers better, and which goal would have shown the trouble of a help site early.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id, so this is a new entry and no new code. It has `laterShots`, so the rings stand there from the start. Here the middle is the question, and a dot is a page. The closer to the middle, the nearer the page:

1. Ten dots land close together in the middle, with the ten offsets of today around `CENTER` (`tenAround(CENTER)`). They are the ten nearest pages
2. The dots go pale. The player puts the circle where they think the ten pages are that helped
3. Ten new dots land, one for each customer with this question. Two are on dots of the nearest ten, at 347,461 and 315,481, and the other eight are those of `SPREAD`, all over the field

| Where | Words |
|---|---|
| Headline before | Find the nearest ten. |
| Line under it | The middle is a question. Each dot is a page, and the nearest ones are closest to the middle. |
| First button | Run the search |
| Headline while aiming | Ten out of ten. |
| Line under it | It found the ten nearest pages, and that's all that this benchmark counts. Ten customers asked this. Put the circle where you think the pages are that helped them. |
| Second button | Show what helped |
| Name of the circle | Your circle |
| Headline after | Near, but not much help. |
| The circle is within 90 of the middle | Two of the pages that helped were among the nearest, and eight weren't. |
| The circle is anywhere else | Eight of the pages that helped were further out, each in its own direction. Two were among the nearest. |
| Line under each of them | The search did its job. Nobody had counted whether the nearest pages helped. |

- The status line says `Two of the ten pages that helped are in the middle. The other eight are spread over the whole field.` Before the end, a screen reader hears where the circle is, counted from the middle, and `A target. The ten nearest pages sit close together in the middle.`
- `Show me the answer` leaves the circle in the middle, so the line for the middle says what happened and not what the player expected

**Tests:** `find-the-target.test.ts`: all ten first dots within 60 of the middle, two later ones within 60 of it and eight more than 150 away, and the verdict at 90 and 91 from the middle. `find-the-target-toy.test.ts`: the three headlines, and none of the new dots before the second button.

**Boss shape.** Thin books that huddle close to the face, and one that stands far off:

```ts
'reading-a-vector-search-benchmark': {
  face: { x: 218, width: 124, height: 354 },
  bars: [
    { x: 98, width: 34, height: 236, tone: 'light' },
    { x: 510, width: 42, height: 310, tone: 'light' },
    { x: 136, width: 34, height: 262, tone: 'mid' },
    { x: 390, width: 34, height: 224, tone: 'mid' },
    { x: 174, width: 34, height: 248, tone: 'light' },
    { x: 352, width: 34, height: 256, tone: 'light' },
  ],
},
```

**Out of scope:** how the order in which you load your texts changes what an index finds (claim 99). “It found 97% last year, so it still does” is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=reading-a-vector-search-benchmark&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that the nearest pages are never the right ones. Two of ten are
- Nothing says that such a benchmark is wrong. It counts something else
- “The same six examples” has the same dots and another point. The two share the eight far places of `SPREAD`, so a change there moves both

---

### QUIZ-1533 · Hold the saved text beside the page

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “A good search step or a strong model makes up for badly extracted text.” The belief is what somebody says before there is any saved text to look at.

**Shipped:** 2027-01-02 in `89b274e5`: `preparation-before-the-chunker` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player finds a price that went wrong on its way out of a PDF, in a line that looks fine.

**Work, the lesson** `preparation-before-the-chunker`:

```ts
title: 'Just upload them',
bet: { saidIn: 'Said while setting up a help bot', belief: 'Just upload the PDFs. It can read them.' },
play: {
    toy: 'move-the-lens',
    study: 'Four studies from 2024 to 2026 found that mistakes made while turning documents into text can end up in the answers. In one of them, accuracy ranged from 86.2% to 94.1%, depending on how the PDFs were prepared.',
    claimId: 'context_retrieval-129',
    note: 'The bakery and the pool are made up. The studies are real.',
},
decide: {
    who: 'Hugo',
    ask: 'Our bot answers from the scanned timetables of our buses. It got all the files, and it still says the wrong time in 5 of 10 answers. What do I try?',
    job: {
        title: 'Ten bus times',
        unit: 'were right',
        before: { label: 'With the scans as they were', good: 5 },
        after: { label: 'With the scans done again', good: 9 },
    },
    options: [
        {
            text: 'Tell it to read the files more carefully.',
            reply: 'It says that it read them very carefully. 5 of 10 times are still wrong.',
        },
        {
            text: 'Give it a better search for the right timetable.',
            reply: 'It finds the right one each time now. 5 of 10 times are still wrong.',
        },
        {
            text: 'Hold the saved text beside a few real pages.',
            reply: 'Half the sevens had turned into ones. We scanned the pages again, and 9 of 10 times are right.',
            right: true,
        },
    ],
    walkedIn: 'It can read the PDFs.',
    leaving: 'A mistake in the saved text can end up in the answer. Hold a few pages beside it.',
},
boss: {
    belief: 'It can read the PDFs.',
    leaving: 'A mistake in the saved text can end up in the answer. Hold a few pages beside it.',
    excuses: ['It said that the upload worked!', 'It looks fine on my screen.', 'It reads faster than you do.'],
},
prove: ['context_retrieval-129'],
```

**The questions:** which late fee a bot reports after a bad scan, why nobody can find a sentence from a photo of a letter, and why a wrong dose passes a check of its quote.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry and no new code. The 14 lines are text that a tool took out of a PDF, and the glass shows the page itself:

| Line | List 1, a bakery | List 2, a swimming pool |
|---|---|---|
| 1 | Open from 7 to 5 | Day ticket, $7 |
| 2 | **Rye (1/2), $3** | Ten tickets, $60 |
| 3 | White loaf, $4 | Shower before you swim |
| 4 | **Bun x 6, $5** | *Children under 2 swim free* |
| 5 | Apple cake, $24 | Lane 1 is for fast swimmers |
| 6 | Cheesecake, $38 | Goggles, $8 |
| 7 | Plum tart, $26 | Towels, $4 |
| 8 | Pick up until 4 | No running |
| 9 | **N.B. closed in Aug.** | The sauna opens at 10 |
| 10 | Cookies, 12 for $9 | No glass by the pool |
| 11 | *Carrot cake, $18* | Lockers take a $1 coin |
| 12 | Order two days ahead | Swim class on Tuesday at 5 |
| 13 | Candles, $2 | The small pool has 32 degrees |
| 14 | Pay by card or cash | Last entry at 8 |

Lines in bold have the flag `Looks odd`. The line in italics is the one that went wrong.

- What the glass shows: `The page says $48.` on line 11 of list 1, `The page says “under 12”.` on line 4 of list 2, and `The page says the same.` on every other line. A flagged line shows that too (`isFlagEmpty`)

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | Can the bot use this? | Can the bot use this? |
| Line under it | A tool took this text out of a PDF. One line is wrong. A teammate flagged three that look odd. You have time to hold five beside the page. | Another PDF, and again one line is wrong. No flags this time. You have time to hold five beside the page. |
| Found | The line looked fine, and you checked it anyway. | The same line |
| Missed, with looks at flags only | The odd lines were right. The wrong one looked fine. |  |
| Missed otherwise | The line looks fine. Only the page shows that a digit went wrong. | The same line |
| Buttons | `Give it to the bot`, then `Check another PDF` | `Give it to the bot` |

- A screen reader calls the lines `The saved text`

**Tests:** `move-the-lens.test.ts`: line 11 and line 4 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, and a flagged line that shows `The page says the same.`

**Boss shape.** Five good thick books, and one so thin that pages must be missing:

```ts
'preparation-before-the-chunker': {
  face: { x: 218, width: 124, height: 380 },
  bars: [
    { x: 18, width: 60, height: 290, tone: 'light' },
    { x: 346, width: 60, height: 290, tone: 'light' },
    { x: 84, width: 60, height: 290, tone: 'mid' },
    { x: 412, width: 60, height: 290, tone: 'mid' },
    { x: 150, width: 60, height: 290, tone: 'light' },
    { x: 478, width: 34, height: 290, tone: 'light' },
  ],
},
```

**Out of scope:** tables (claim 130), where the gaps between tools were largest. That is a good belief for a later lesson. Also what people who build these systems say about it (claim 106).

**Acceptance Criteria:**
- `/?lesson=preparation-before-the-chunker&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen gives 86.2% and 94.1% as the results of one study, and never as how many PDFs were read right
- Nothing says that tools always get a PDF wrong
- The wrong numbers differ from the fee, the rate and the dose in the questions

---

### QUIZ-1534 · Look for the best size

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “There is one best piece size, and smaller or larger is simply better.” The old title gives the answer away.

**Shipped:** 2027-01-02 in `89b274e5`: `no-best-chunk-size` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player turns one dial, and each step that helps one kind of question costs the other.

**Work, the lesson** `no-best-chunk-size`:

```ts
title: 'How long should a piece be?',
bet: { saidIn: 'Said while setting up a search', belief: 'Somebody must have worked out the best chunk size.' },
play: {
    toy: 'temperature',
    study: 'Three studies from 2025 and 2026 found no best size. Small pieces did better on short facts, and large ones on answers that need a lot of context.',
    claimId: 'context_retrieval-35',
    note: 'The campsite and the counts are made up. The studies are real.',
},
decide: {
    who: 'Zola',
    ask: 'I cut our museum guide into pieces of 100 words, because a post said that\'s best. Visitors ask about whole floors, and 6 of 10 answers are thin. What now?',
    job: {
        title: 'Ten questions about a floor',
        unit: 'got a full answer',
        before: { label: 'With pieces of 100 words', good: 4 },
        after: { label: 'With the size that tested best', good: 9 },
    },
    options: [
        {
            text: 'Keep 100. Somebody has tested that size.',
            reply: 'They had, with other questions. 6 of 10 of our answers are still thin.',
        },
        {
            text: 'Go down to 50. Smaller pieces are more exact.',
            reply: 'It gets the dates of the paintings right. 7 of 10 answers about a floor are thin now.',
        },
        {
            text: 'Try a few sizes on what your visitors ask.',
            reply: '800 did best for us. 9 of 10 answers cover the whole floor now.',
            right: true,
        },
    ],
    walkedIn: 'One size is the best.',
    leaving: 'Short pieces suit short facts, and long ones suit big questions. Test sizes on your own questions.',
},
boss: {
    belief: 'One size is the best.',
    leaving: 'Short pieces suit short facts, and long ones suit big questions. Test sizes on your own questions.',
    excuses: ['There must be a chart somewhere!', 'Everybody uses 500.', 'It was in a post with 2,000 likes.'],
},
prove: ['context_retrieval-35'],
```

**The questions:** how the size changes a question about a fuse and one about a year of upkeep, why an answer from three short pieces is thin, and which question suffers when ten pieces become two.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. The further right, the less sure it is of a short fact, and the better its long answers get.

- The sentence is `The gate closes at`. Its seven words are 8:00, 8:30, 9:00, 9:30, 10:00, 10:30 and 11:00, and the right one is 9:00, the third. `hasOwnLines` is set
- The dial is called `Words in a piece`. It starts at 200, in the middle. The bars are labeled `The chance of each time`
- A stop is its position, 0 to 4, and `chancesAt` gives `chancesAt(temperature)` with the number in the table. So `hasFirstAndLastStops` can be used as it is

| Stop | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Setting | 50 | 100 | 200 | 500 | 1,000 |
| `temperature` | 0.4 | 0.5 | 0.7 | 1.2 | 3 |
| Right time, of 20 | 16 | 14 | 10 | 7 | 4 |
| Good plans, of 20 | 4 | 7 | 11 | 14 | 17 |

| Where | Words |
|---|---|
| Headline before | Find the best size. |
| Line under it | The AI answers from a campsite guide, cut into pieces. Pick how long they are. It gets one short question 20 times, and plans 20 whole weeks. |
| Button | Ask it 20 times |
| Columns | `Words`, `Right time`, `Good plans` |
| Hint after a run at 50 | Now try it with much longer pieces. |
| Hint after any other stop | Now try it with the shortest pieces. |
| Verdict | Short pieces won one job. Long ones won the other. |
| Line under the verdict | Longer pieces helped the plans, and made the closing time less sure. |

- The hint looks at all runs so far, as in "Better safe than sorry": with a run at 50 among them, it asks for longer pieces
- The verdict comes after one run at 50 and one at 500 or 1,000, in any order
- The status line says `With 50 words in a piece it got the time right 16 times out of 20, and 4 of 20 plans were good.`
- "Show me the answer" runs the stops 0, 2 and 4
- The name on the 20 words is `The 20 times`

**Tests:** `temperature.test.ts`: the two counts at all five stops, one falling and one rising, and the verdict only after a run at 50 and one at 500 or 1,000. `temperature-toy.test.ts`: the words of this lesson, `1,000` with its comma, and the hint after the first and after the last stop.

**Boss shape.** Six books in six sizes, in order, and no size is the right one:

```ts
'no-best-chunk-size': {
  face: { x: 218, width: 124, height: 400 },
  bars: [
    { x: 30, width: 48, height: 150, tone: 'light' },
    { x: 346, width: 50, height: 258, tone: 'light' },
    { x: 84, width: 52, height: 186, tone: 'mid' },
    { x: 402, width: 54, height: 294, tone: 'mid' },
    { x: 142, width: 56, height: 222, tone: 'light' },
    { x: 462, width: 58, height: 330, tone: 'light' },
  ],
},
```

**Out of scope:** single sentences as pieces (claim 64), and what the size does to the speed of the search (claim 62).

**Acceptance Criteria:**
- `/?lesson=no-best-chunk-size&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing names a size that is best. The 800 of the reply is only for that museum
- The words say that the size depends on the question. The row adds that it depends on the search model, too, so `leaving` says to test
- The toy never says that a middle size is a good compromise. The counts don't show one

---

### QUIZ-1535 · Draw what new cuts did

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from claim 56, in the objective with the misconception “A smarter, costlier or better-reading option can be trusted to win without a test.” The old title gives the answer away.

**Shipped:** 2027-01-02 in `89b274e5`: `chunking-moves-the-score` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player guesses what happened when only the cuts changed, and sees a jump of 37 points.

**Work, the lesson** `chunking-moves-the-score`:

```ts
title: 'Only the cuts changed',
bet: { saidIn: 'Said while planning a help bot', belief: 'How we cut up the docs is a detail.' },
play: {
    toy: 'draw-your-guess',
    study: 'In a 2025 study, Gemini 1.0 Pro answered 30 medical questions from documents that were cut into pieces. With the same model and the same search, 50% of its answers were accurate, and 87% were with one topic in each piece.',
    claimId: 'context_retrieval-56',
    note: 'Nothing here is made up. It\'s one test, with 30 questions.',
},
decide: {
    who: 'Petra',
    ask: 'Our ferry bot gets 5 of 10 ticket questions wrong. We cut the rules wherever a page ended. I have money for a bigger model. Is that the way to go?',
    job: {
        title: 'Ten ticket questions',
        unit: 'were answered right',
        before: { label: 'Cut where a page ends', good: 5 },
        after: { label: 'Cut in another way', good: 9 },
    },
    options: [
        {
            text: 'Yes. How you cut the rules won\'t matter much.',
            reply: 'The bigger model gets the same half rules. 5 of 10 answers are still wrong.',
        },
        {
            text: 'Not yet. Cut the rules in another way, and test again.',
            reply: 'Each ticket has all its rules in one piece now. 9 of 10 answers are right, with the old model.',
            right: true,
        },
        {
            text: 'Not yet. Tell it to think harder about the rules.',
            reply: 'It thinks longer now, about the same half rules. 5 of 10 answers are still wrong.',
        },
    ],
    walkedIn: 'It\'s only a detail.',
    leaving: 'How you cut the docs can move the score a lot. Test that before you buy a bigger model.',
},
boss: {
    belief: 'It\'s only a detail.',
    leaving: 'How you cut the docs can move the score a lot. Test that before you buy a bigger model.',
    excuses: ['It\'s all the same text!', 'Scissors are scissors.', 'Let\'s talk about the model.'],
},
prove: ['context_retrieval-56'],
```

**The questions:** what changed for the model of a clinic's bot, what to compare before you praise model X, and what is behind most of 40 wrong answers.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. The chart stands on the ground, like the one of June:

- A bar stands there from the start: `50%`, with the caption `Before`
- The bar that the player draws: `One topic each`. It starts at 50, because the belief says that the cuts are a detail. From 0 to 100, one percent at a time
- The answer: 87%

| Where | Words |
|---|---|
| Headline before | Draw it. |
| The question | An AI answered medical questions from documents cut into pieces, and 50% of its answers were accurate. Then only the cuts changed, to one topic in each piece. How many were accurate now? |
| Button | Show me the answers |
| Headline after | 87%. |
| Takeaway | It was the same model and the same search. Only the pieces were new. |
| Way on | So what do you change first? |

| The player drew | Line |
|---|---|
| 97 or more | You drew 98%. It wasn't quite that many. |
| 77 to 96 | You drew 85%. That's close. The cuts alone did that. |
| 61 to 76 | You drew 65%. You expected a gain, and it was larger than that. |
| 50 to 60 | You drew 50%. Nothing but the cuts had changed, and the score jumped. |
| 49 or less | You drew 40%. The new cuts did no harm here. They helped a lot. |

- A screen reader hears `Before, 50% of the answers were accurate. You drew 65% for one topic in each piece. It was 87%.`
- Before the button it hears `Before: 50%. Your bar for one topic in each piece: 65%.`

**Tests:** `draw-your-guess.test.ts`: the line at 97, 96, 77, 76, 61, 60, 50 and 49. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `87%` on the screen or in the label before the button.

**Boss shape.** Three short books on one side, three tall ones on the other, and nothing in between:

```ts
'chunking-moves-the-score': {
  face: { x: 218, width: 124, height: 384 },
  bars: [
    { x: 28, width: 56, height: 165, tone: 'light' },
    { x: 350, width: 56, height: 288, tone: 'light' },
    { x: 90, width: 56, height: 165, tone: 'mid' },
    { x: 412, width: 56, height: 288, tone: 'mid' },
    { x: 152, width: 56, height: 165, tone: 'light' },
    { x: 474, width: 56, height: 288, tone: 'light' },
  ],
},
```

**Out of scope:** a bigger search model over bad cuts (claim 61), and two versions of a page that nobody can tell apart by reading (claim 65). The second is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=chunking-moves-the-score&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says 30 questions, so that one small test doesn't sound like a law
- Nothing says that cutting by topic is always best, or that it takes an AI to do it. “It costs six times as much” in this group shows that such a tool often brings no steady gain
- The bigger model of Decide is the one that answers. Claim 61 is about the model that searches, so don't cite it here

---

### QUIZ-1536 · Stop the cutter at the wrong place

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “The search tool puts divided text back together, or overlap repairs every cut.” The belief is about what comes before that, the cuts themselves. The old title gives the answer away.

**Shipped:** 2027-01-02 in `89b274e5`: `splits-that-follow-structure` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player watches a tool cut a page by counting, until it parts a rule from its exception.

**Work, the lesson** `splits-that-follow-structure`:

```ts
title: 'Every 1,000 characters',
bet: { saidIn: 'Said while preparing pages for a bot', belief: 'Cut it every 1,000 characters. That\'s fair to every page.' },
play: {
    toy: 'stop-the-run',
    study: 'Two studies from 2026 compared ways to cut up pages, and one of them tried 36. Cuts that follow the page, such as its paragraphs, did better than cuts after a fixed number of characters.',
    claimId: 'context_retrieval-36',
    note: 'The pages and the cuts are made up. The studies are real.',
},
decide: {
    who: 'Emil',
    ask: 'Our library bot says that anybody can borrow films. The next line says “from age 16”, but it got cut off. 5 of 10 rules come out like that. What do I change?',
    job: {
        title: 'Ten library rules',
        unit: 'came out whole',
        before: { label: 'Cut every 1,000 characters', good: 5 },
        after: { label: 'Cut between the rules', good: 9 },
    },
    options: [
        {
            text: 'Cut where a new rule starts, whatever its length.',
            reply: 'Each rule keeps its exception now. 9 of 10 come out whole.',
            right: true,
        },
        {
            text: 'Nothing. Each page gets the same cuts, so it\'s fair.',
            reply: 'It\'s fair, and 5 of 10 rules still come out without their second half.',
        },
        {
            text: 'Tell the bot to mention every exception.',
            reply: 'It would like to, but it never sees them. 5 of 10 rules still come out wrong.',
        },
    ],
    walkedIn: 'The same cut is fair to all.',
    leaving: 'Cut where the page has its own breaks, so a rule stays with its exception.',
},
boss: {
    belief: 'The same cut is fair to all.',
    leaving: 'Cut where the page has its own breaks, so a rule stays with its exception.',
    excuses: ['I measured it with a ruler!', '1,000 is such a nice number.', 'A page is a page.'],
},
prove: ['context_retrieval-36'],
```

**The questions:** what a tool that counts does to a cookbook, why a demo against a crude method proves little, and where a tool that looks for breaks cuts four paragraphs.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. Each step is one cut, with the words on both sides of it, and the slash is the cut. `unit` is `step`, and `jobLabel` is `The page`:

| Step | Run 1: The rules of a holiday house | Run 2: The rules of a gym |
|---|---|---|
| 1 | “by the sea. / The key is” | “next to the park. / The showers” |
| 2 | “our old st / one oven” | “a bright ro / om with mats” |
| 3 | “two bathrooms. / Towels are” | “of cold water. / The lockers” |
| 4 | “the view fr / om the roof” | **“Guests train free / except on weekends”** |
| 5 | “fresh bread. / The shop is” | “some loud mus / ic at night” |
| 6 | “a lovely wa / lk uphill” | “on the wall. / The sauna is” |
| 7 | **“Dogs are welcome / but not in July”** | “a big mir / ror in the hall” |
| 8 | “on Mondays. / Glass goes” | “near the door. / Classes start” |
| 9 | “many tha / nks to you all” | “our team sm / iles a lot” |
| 10 | “by the lake. / The boat is” | “under the stairs. / Mats go” |
| 11 | “a quiet stre / et at night” | “a green wa / ll of plants” |
| 12 | “of firewood. / The bins are” | “at the desk. / Enjoy your” |

- The good stop is the cut in bold: `firstGoodStop`, `lastGoodStop` and `wrongStep` are 7 in run 1 and 4 in run 2. Only that cut is wrong, so `wrongSteps` is `[7]` and `[4]`. The name beside it is `Rule cut` over `in two`
- `terms` is `{ wentWell: 'kept each rule whole', wentWrong: 'parted a rule' }`, for the label of the drawing

| Where | Words |
|---|---|
| Headline before | Watch it cut. |
| Line under it | A tool counts to 1,000 characters, and cuts. Stop it when a cut parts a rule from its exception. |
| Stopped too soon | Too soon. Each rule still had its exception. |
| Caught, run 1 | Caught it. One piece says that dogs are welcome. The next one says “but not in July”. |
| Caught, run 2 | Caught it. One piece says that guests train free. The next one says “except on weekends”. |
| Late, run 1 | It went by. Cut 7 left “Dogs are welcome” in one piece and “but not in July” in the next. The tool only counts. |
| Late, run 2 | It went by. Cut 4 left “Guests train free” in one piece and “except on weekends” in the next. The tool only counts. |
| Buttons | `Start cutting`, then `Cut another page` |

**Tests:** `stop-the-run.test.ts`: both runs have 12 steps, each with one slash, and only the good stop has “but” or “except” after it. `stop-the-run-toy.test.ts`: the words of this lesson, and no `Rule cut` on the screen or in the label while the run goes on.

**Boss shape.** Six books cut to one size, whatever is in them:

```ts
'splits-that-follow-structure': {
  face: { x: 218, width: 124, height: 360 },
  bars: [
    { x: 16, width: 60, height: 230, tone: 'light' },
    { x: 348, width: 60, height: 230, tone: 'light' },
    { x: 81, width: 60, height: 230, tone: 'mid' },
    { x: 413, width: 60, height: 230, tone: 'mid' },
    { x: 146, width: 60, height: 230, tone: 'light' },
    { x: 478, width: 60, height: 230, tone: 'light' },
  ],
},
```

**Out of scope:** the headings that a piece can carry (claim 133), drawings and tables (claim 58), and which pair of cutter and search model is best (claim 59).

**Acceptance Criteria:**
- `/?lesson=splits-that-follow-structure&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says characters in each place, and never words or tokens. Against pieces with a fixed number of tokens, the studies don't agree
- Nothing says that each fixed cut does harm. Eleven of twelve don't part a rule here
- Each step fits beside the loop at 390 px. The longest one is “Guests train free / except on weekends”

---

### QUIZ-1537 · Pay for the smart cuts

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “A smarter, costlier or better-reading option can be trusted to win without a test.” The old title is already a question, and it only asks whether.

**Shipped:** 2027-01-02 in `89b274e5`: `is-semantic-chunking-worth-it` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player pays for a smarter tool, and its ten tests land where the plain ones did.

**Work, the lesson** `is-semantic-chunking-worth-it`:

```ts
title: 'It costs six times as much',
bet: { saidIn: 'Said while choosing a tool', belief: 'The smart splitter costs more, so it must find more.' },
play: {
    toy: 'find-the-target',
    study: 'Studies from 2024 to 2026 compared tools that cut where the topic changes with plain pieces of a set number of tokens, and not of characters. The gains weren\'t steady enough to be worth the extra work.',
    claimId: 'context_retrieval-57',
    note: 'The dots and the price are made up. The studies are real.',
},
decide: {
    who: 'Dalia',
    ask: 'An AI cuts our radio scripts wherever the topic changes, so that our search finds more. But 7 of 10 daily bills go over $20. Is it worth that?',
    job: {
        title: 'Ten daily bills',
        unit: 'stayed under $20',
        before: { label: 'With the smart cuts', good: 3 },
        after: { label: 'With plain cuts', good: 9 },
    },
    options: [
        {
            text: 'Test plain cuts on the same questions, and compare.',
            reply: 'Both found the right script equally often. We took the plain cuts, and 9 of 10 bills stay under $20.',
            right: true,
        },
        {
            text: 'Yes. It costs more because it finds more.',
            reply: 'I looked for the extra finds, and there were none. 7 of 10 bills still go over $20.',
        },
        {
            text: 'Yes, but only with an even smarter AI.',
            reply: 'That one finds as many scripts as the last one did. 7 of 10 bills still go over $20.',
        },
    ],
    walkedIn: 'It costs more, so it\'s better.',
    leaving: 'A costly way to cut may find no more than a plain one. Compare them before you pay.',
},
boss: {
    belief: 'It costs more, so it\'s better.',
    leaving: 'A costly way to cut may find no more than a plain one. Compare them before you pay.',
    excuses: ['You get what you pay for!', 'It has AI in the name.', 'Plain can\'t beat smart.'],
},
prove: ['context_retrieval-57'],
```

**The questions:** what a topic tool changes about articles that are already whole, what the extra cost buys after four mixed results, and what users get from cuts that take 30 hours.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. This entry has `laterShots`, so the rings stand there from the start. The middle means that the search found every answer:

1. Ten dots land in a ring around the middle, at the places of `JUST_OUTSIDE`. Each is one test with plain cuts
2. The dots go pale. The player puts the circle where they think the next ten will land
3. Ten new dots land in the same ring, at 295,330 · 430,335 · 510,425 · 465,545 · 395,655 · 280,605 · 170,555 · 200,440 · 225,340 · 365,290. That is a new list. On average the old ones are 168 from the middle and the new ones 166, and no new dot covers an old one

| Where | Words |
|---|---|
| Headline before | Plain cuts first. |
| Line under it | Each dot is one test of a search. The closer to the middle, the more answers it found. |
| First button | Run ten tests |
| Headline while aiming | Now the smart splitter. |
| Line under it | It cuts where the topic changes, and it costs six times as much. Put the circle where you think its ten tests will land. |
| Second button | Pay for the smart cuts |
| Name of the circle | Your circle |
| Headline after | The same ring. |
| The circle is within 90 of the middle | You put it in the middle. The dots stayed about as far out as before. |
| The circle is anywhere else | Some landed a bit closer, and some a bit further out. Together, they found about as much. |
| Line under each of them | It was the same search, with the same questions. Only the cuts and the bill had changed. |

- The status line says `The ten new tests landed in the same ring as the first ten, about as far from the middle.` Before the end, a screen reader hears where the circle is, counted from the middle
- The picture before the first button is `A target, before the first test.` While aiming it is `A target. Ten tests with plain cuts landed in a ring around the middle.`
- `Show me the answer` leaves the circle on the ring, at 330,305, so the line for "anywhere else" shows

**Tests:** `find-the-target.test.ts`: the two averages differ by less than 5, each new dot is more than 22 away from each old one, and the verdict at 90 and at 91 from the middle. `find-the-target-toy.test.ts`: the three headlines, and none of the new dots before the second button.

**Boss shape.** The same three books on both sides, and one side cost more:

```ts
'is-semantic-chunking-worth-it': {
  face: { x: 218, width: 124, height: 390 },
  bars: [
    { x: 22, width: 62, height: 300, tone: 'light' },
    { x: 476, width: 62, height: 300, tone: 'light' },
    { x: 88, width: 54, height: 210, tone: 'mid' },
    { x: 418, width: 54, height: 210, tone: 'mid' },
    { x: 146, width: 62, height: 255, tone: 'light' },
    { x: 352, width: 62, height: 255, tone: 'light' },
  ],
},
```

**Out of scope:** AI-written keywords for each piece (claim 134), which is a good belief for a later lesson, and search inside one long document (claim 55), where an AI that cuts did best.

**Acceptance Criteria:**
- `/?lesson=is-semantic-chunking-worth-it&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The words say “no steady gain”, and never that smart cuts can't help. In the toy some tests come out better
- The plain pieces have a set size in tokens. Don't write “characters” here. “Every 1,000 characters” is about those, and there the cuts that follow the page won
- The title repeats the six times of the toy and of question 2. It's made up in both

---

### QUIZ-1538 · Let the pieces overlap

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “The search tool puts divided text back together, or overlap repairs every cut.” The belief takes the overlap. The answer comes from the objective “The search step already knows which document and section a piece came from.”

**Shipped:** 2027-01-02 in `89b274e5`: `what-each-chunk-carries` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player lets the pieces overlap, sees nothing change, and then writes the name of its building on each one.

**Work, the lesson** `what-each-chunk-carries`:

```ts
title: 'A bit of overlap',
bet: { saidIn: 'Said while setting up a search', belief: 'Let the pieces overlap, and nothing gets lost.' },
play: {
    toy: 'shield',
    study: 'In a 2026 study, pieces that overlap brought little or no gain that anybody could measure, and they cost more to index. A 2025 test on chemistry texts, with 41 search models, mostly favored keeping the overlap low.',
    claimId: 'context_retrieval-132',
    note: 'The buildings and the counts are made up. The studies are real.',
},
decide: {
    who: 'Finn',
    ask: 'We rent out 40 cottages, and their house rules read nearly the same. 5 of 10 answers come from the wrong cottage. Should the pieces overlap more?',
    job: {
        title: 'Ten questions from guests',
        unit: 'came from the right cottage',
        before: { label: 'With pieces that overlap', good: 5 },
        after: { label: 'With a name on each piece', good: 9 },
    },
    options: [
        {
            text: 'Yes. Let each piece repeat half of the last one.',
            reply: 'We store twice as many pieces now. 5 of 10 answers still come from the wrong cottage.',
        },
        {
            text: 'No. Make each piece twice as long instead.',
            reply: 'The long pieces don\'t say which cottage they\'re about, either. 5 of 10 answers are still from the wrong one.',
        },
        {
            text: 'No. Put the name of the cottage on each piece.',
            reply: 'Now the search can tell them apart. 9 of 10 answers come from the right cottage.',
            right: true,
        },
    ],
    walkedIn: 'Overlap catches everything.',
    leaving: 'Overlap may add little. When your documents look alike, put the name of each one on its pieces.',
},
boss: {
    belief: 'Overlap catches everything.',
    leaving: 'Overlap may add little. When your documents look alike, put the name of each one on its pieces.',
    excuses: ['Better twice than never!', 'I learned it from a template.', 'A little more overlap, then.'],
},
prove: ['context_retrieval-132', 'context_retrieval-131'],
```

**The questions:** how many pieces you store when each repeats half of the last, what goes after a mix-up between quarterly reports, and what overlap adds to an FAQ with one answer in each piece.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 questions, and a dot inside is one that got its answer from the wrong building:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| Bare pieces | 71 | 71 from the wrong one. | Nearly every report says “The lift passed its test”. The piece doesn't say which lift. | Ask 100 questions |
| Pieces that overlap | 71 | Still 71. | Each piece starts with the end of the one before. It still doesn't say which building it's about. | Let the pieces overlap |
| Pieces with a name | 22 | 22 from the wrong one. | “4 Mill Street” stands on the piece now. So the search can tell it from the other 49. | Write the building on each piece |

- Before the first round: the headline `Find the right building.`, with "Fifty buildings have a safety report, and the reports look alike. They're cut into pieces for the search."
- Round 1 has no gate, because a label about a name would give the last round away. Then the gate is labeled `Overlap`, with a dashed line, and `The name`, with a solid one
- The screen reader hears `A dashed line shows the overlap.` and `A solid line shows the name on each piece.`
- The table says `71 wrong`. Its caption is `Answers from the wrong building, out of 100`
- The status line says `71 of 100 answers came from the wrong building.` The drawing says `A shield with 71 answers from the wrong building inside it. The other 29 came from the right one.`
- The line beside the study is "Other studies, from 2025 and 2026, did find that it helps to add details about the document to each piece, in collections where the documents look alike." Claim 131 says so
- `DOTS` has both counts already

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and the first two rounds have the same count. `shield-toy.test.ts`: the three headlines, and nothing about a name on the piece before the last button.

**Boss shape.** Two piles of books that lie on their sides, so nobody can read which one is which:

```ts
'what-each-chunk-carries': {
  face: { x: 218, width: 124, height: 376 },
  bars: [
    { x: 30, width: 150, height: 36, lift: 76, tone: 'light' },
    { x: 380, width: 150, height: 36, lift: 76, tone: 'light' },
    { x: 22, width: 176, height: 36, lift: 38, tone: 'mid' },
    { x: 362, width: 176, height: 36, lift: 38, tone: 'mid' },
    { x: 14, width: 192, height: 36, lift: 0, tone: 'light' },
    { x: 350, width: 192, height: 36, lift: 0, tone: 'light' },
  ],
},
```

**Out of scope:** a line that an AI writes for each piece (claim 60), and sending the neighbors of a piece, too (claim 63), which does repair a cut. The second is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=what-each-chunk-carries&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that overlap never helps. The row says “little or no measurable benefit”
- Each place that says that a name helps also says that the documents look alike
- The reports are about lifts and buildings, because question 2 is about the quarterly reports of 15 companies

---

### QUIZ-1539 · Find the page, and lose the answer

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “If the text fits and the right passage is in it, the answer will be right.” “Which page did the damage” is about the page that misleads. This one is about a page that is found and not used. The old title gives the answer away.

**Shipped:** 2027-01-02 in `89b274e5`: `more-passages-then-worse-answers` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player sends more and more pages, and sees the right page come in while the right answer goes.

**Work, the lesson** `more-passages-then-worse-answers`:

```ts
title: 'The right page is in there',
bet: { saidIn: 'Said after changing the search', belief: 'The right page is in there now, so the answer\'s safe.' },
play: {
    toy: 'temperature',
    study: 'Four studies tested this on models from 2024 to 2026. With more pages, the right one was among them more and more often. The answers got better at first, and then they got worse.',
    claimId: 'context_retrieval-13',
    note: 'The clinic and the counts are made up. The studies are real.',
},
decide: {
    who: 'Aisha',
    ask: 'Our school bot now gets 40 pages for each question, so the right one is nearly always in there. Still, 5 of 10 answers about trips are wrong. What do I change?',
    job: {
        title: 'Ten questions about trips',
        unit: 'were answered right',
        before: { label: 'With 40 pages', good: 5 },
        after: { label: 'With the best 8 pages', good: 9 },
    },
    options: [
        {
            text: 'Not the pages. The right one is in there.',
            reply: 'It is, in 10 of 10. And 5 of 10 answers are still wrong.',
        },
        {
            text: 'Send fewer pages, and count the right answers.',
            reply: 'We tried 4, 8 and 20. With 8 pages, 9 of 10 answers are right.',
            right: true,
        },
        {
            text: 'Send 80 pages, so that none is missing.',
            reply: 'Now it has even more pages about the wrong trip. 6 of 10 answers are wrong.',
        },
    ],
    walkedIn: 'The right page is in there.',
    leaving: 'Finding the right page isn\'t the same as using it. Count the right answers, too.',
},
boss: {
    belief: 'The right page is in there.',
    leaving: 'Finding the right page isn\'t the same as using it. Count the right answers, too.',
    excuses: ['It\'s on page 37, I saw it!', 'I gave it everything it needs.', 'It only has to look.'],
},
prove: ['context_retrieval-13'],
```

**The questions:** why a bot does worse with 50 pages than with 5, what you know after the needed page comes up more often, and how to keep nine gains and undo fourteen losses.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry, a new list of stops and one small check for the verdict.

- The sentence is `The clinic closes at`. Its seven words are 4:00, 4:30, 5:00, 5:30, 6:00, 6:30 and 7:00, and the right one is 5:00, the third. `hasOwnLines` is set
- The dial is called `Pages it gets`. It starts at 1. The bars are labeled `The chance of each time`
- A stop is its position, 0 to 4, and `chancesAt` gives `chancesAt(temperature)` with the number in the table

| Stop | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Setting | 1 | 5 | 10 | 50 | 100 |
| `temperature` | 3 | 0.6 | 0.5 | 0.7 | 1.2 |
| Right answer, of 20 | 4 | 12 | 14 | 10 | 7 |
| Right page was there, of 20 | 6 | 14 | 17 | 19 | 20 |

| Where | Words |
|---|---|
| Headline before | Get the right page in. |
| Line under it | Somebody asks when the clinic closes. Pick how many pages the search sends, and ask 20 times. You also see how often the right page was among them. |
| Button | Ask it 20 times |
| Columns | `Pages`, `Right answer`, `Page found` |
| Hint with no run at 5 or 10 yet | Now try it with 5 or 10 pages. |
| Hint otherwise | Now try it with 50 or 100 pages. |
| Verdict | It found the page more often. It got the answer less often. |
| Line under the verdict | Some of the extra pages look right, and aren't. |

- New code: the verdict comes after one run at 5 or 10 and one at 50 or 100, in any order. Each such pair fits the verdict. A run at 1 doesn't count, because from 1 to 100 both numbers rise
- The status line says `With 10 pages it got the answer right 14 times out of 20. The right page was among them 17 times.` At the first stop it says `With 1 page`
- "Show me the answer" runs the stops 0, 2 and 4
- The name on the 20 words is `The 20 answers`

**Tests:** `temperature.test.ts`: the two counts at all five stops, no stop with more right answers than pages found, and the verdict after each pair of one of 5 and 10 with one of 50 and 100, but not after 1 and 100. `temperature-toy.test.ts`: the words of this lesson, `1 page` and `5 pages`, and both hints.

**Boss shape.** A row of books that rises to the middle and falls again behind it:

```ts
'more-passages-then-worse-answers': {
  face: { x: 218, width: 124, height: 400 },
  bars: [
    { x: 38, width: 50, height: 160, tone: 'light' },
    { x: 472, width: 50, height: 150, tone: 'light' },
    { x: 94, width: 50, height: 240, tone: 'mid' },
    { x: 416, width: 50, height: 225, tone: 'mid' },
    { x: 150, width: 54, height: 320, tone: 'light' },
    { x: 354, width: 56, height: 300, tone: 'light' },
  ],
},
```

**Out of scope:** how many pages suit which job (claim 14), and the point where one small model fell off a cliff (claim 136). The second is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=more-passages-then-worse-answers&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says how many pages are right for everybody. The 8 of the reply comes from a test
- The screen shows that more pages helped at first. The study says so, and so does the table from 1 to 10
- “Which page did the damage” plays as before. Play both, and check that this one doesn't send the player to hunt for a bad page

---

### QUIZ-1540 · Draw what less text does

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from claim 22, in the objective with the misconception “Shortening is judged by the size of the cut or by how well the result reads.” The old title gives the answer away.

**Shipped:** 2027-01-02 in `89b274e5`: `fewer-tokens-better-answers` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player guesses what a model loses with a quarter of the text, and sees it gain.

**Work, the lesson** `fewer-tokens-better-answers`:

```ts
title: 'A quarter of the text',
bet: { saidIn: 'Said while trying to save money', belief: 'Give it less to read, and the answers get worse.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2023, researchers used a tool to pick what GPT-3.5-Turbo should read. With about a quarter of the text, it did up to 21.4% better.',
    claimId: 'context_retrieval-22',
    note: 'Nothing here is made up. 21.4% was the best result, on one model from 2023.',
},
decide: {
    who: 'Bram',
    ask: 'With each question, our theater bot gets all 80 pages about the season. 5 of 10 answers are wrong, and it isn\'t cheap. Would it know too little with less?',
    job: {
        title: 'Ten questions about the season',
        unit: 'were answered right',
        before: { label: 'With all 80 pages', good: 5 },
        after: { label: 'With the pages that fit', good: 9 },
    },
    options: [
        {
            text: 'Yes. Keep all 80, so that nothing is missing.',
            reply: 'Nothing is missing. 5 of 10 answers are still wrong, and the bill is the same.',
        },
        {
            text: 'Not if you pick. Send the pages that fit the question.',
            reply: 'It gets about six pages now. 9 of 10 answers are right, for much less.',
            right: true,
        },
        {
            text: 'Not really. Send the first half of each page.',
            reply: 'Half the prices stood at the bottom. 6 of 10 answers are wrong now.',
        },
    ],
    walkedIn: 'Less text, worse answers.',
    leaving: 'Less text can give better answers, if you pick it well. Send what fits the question.',
},
boss: {
    belief: 'Less text, worse answers.',
    leaving: 'Less text can give better answers, if you pick it well. Send what fits the question.',
    excuses: ['More is more!', 'What if it needs page 71?', 'I paid for the whole book.'],
},
prove: ['context_retrieval-22'],
```

**The questions:** which two pages of a hotel guide a bot should get, what a test shows when somebody kept only the start of each note, and why ten pages can't prove that a limit isn't there.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry, a new line function and a new label function. The chart goes up and down from a middle line, like the first one of this toy, because the answer can get better or worse:

- `fromGround` is false, and the slider has `GUESS_LIMIT` and `GUESS_STEP`, so it goes from 40% worse to 40% better, five percent at a time. It starts at 20% worse, because that is what the belief says
- The labels say `20% worse`, `No change` and `20% better`. The `labelFor` of the first chart says “faster” and “slower”, so this needs its own
- No bar stands there from the start. The answer is one bar of the kind `answer`, at 21.4, with the label `21.4% better` and the caption `At best`
- There is no `guessCaption`. It would stand on a bar that hangs from the line

| Where | Words |
|---|---|
| Headline before | Draw it. |
| The question | A tool picked what an AI should read, and left out about three quarters of the text. At best, how much better or worse did the AI do? |
| Button | Show me the result |
| Headline after | Up to 21.4% better. |
| Takeaway | The tool had picked what to keep. Cutting anywhere is something else. |
| Way on | So what do you send? |

| The player drew | Line |
|---|---|
| 30% better or more | You drew 30% better. It was less than that, even at best. |
| 15 to 25% better | You drew 20% better. That's close to the best result. |
| 5 or 10% better | You drew 5% better. You expected a gain, and the best one was larger. |
| No change | You drew no change. At best, it did better with less. |
| 5% worse or more | You drew 20% worse. It had about a quarter of the text, and at best it did better. |

- A screen reader hears `You drew 20% worse. With about a quarter of the text, the model did up to 21.4% better.`
- Before the button it hears `Your bar: 20% worse.`

**Tests:** `draw-your-guess.test.ts`: the line at 30, 25, 15, 10, 5, 0 and -5, and the three labels. `draw-your-guess-toy.test.ts`: the words of this lesson, no “slower” or “faster” anywhere, and no `21.4` on the screen or in the label before the button.

**Boss shape.** A shelf with only six thin books on it, and lots of room:

```ts
'fewer-tokens-better-answers': {
  face: { x: 218, width: 124, height: 364 },
  bars: [
    { x: 20, width: 34, height: 270, tone: 'light' },
    { x: 506, width: 34, height: 300, tone: 'light' },
    { x: 92, width: 34, height: 310, tone: 'mid' },
    { x: 434, width: 34, height: 250, tone: 'mid' },
    { x: 164, width: 34, height: 240, tone: 'light' },
    { x: 362, width: 34, height: 280, tone: 'light' },
  ],
},
```

**Out of scope:** a better search score that doesn't bring better answers (claim 77), which is a good belief for a later lesson, and simple searches against long chains of steps (claim 26).

**Acceptance Criteria:**
- `/?lesson=fewer-tokens-better-answers&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says “up to” with the 21.4% in each place, and names the model and the year
- Nothing says that less is always better. The takeaway and the third call say that the choice matters
- This is the first chart with a middle line and a bar of the kind `answer`. Look at both widths, with a guess above the line and one below it
- “It all fits” in Prompting is about text that has nothing to do with the question. This one is about the size. Play both

---

### QUIZ-1541 · Find what the summary lost

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “Shortening is judged by the size of the cut or by how well the result reads.” The belief takes the reading.

**Shipped:** 2027-01-02 in `89b274e5`: `compressing-what-you-retrieved` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player holds a summary beside the original, and finds the sentence that lost its second half.

**Work, the lesson** `compressing-what-you-retrieved`:

```ts
title: 'The short version',
bet: { saidIn: 'Said after reading a summary', belief: 'It\'s a good summary. Everything important is in there.' },
play: {
    toy: 'move-the-lens',
    study: 'In 2026, researchers gave four models the same texts in 14 forms. What counted was whether the answer was still in there, and not the wording or the length. A 2025 study found that some tools that shorten texts drop key details.',
    claimId: 'context_retrieval-79',
    note: 'The hostel and the street fair are made up. The studies are real.',
},
decide: {
    who: 'Selma',
    ask: 'An AI sums up each visit at our vet clinic, and our bot answers from that. The summaries read well, but 5 of 10 answers about pills are wrong. What do I check?',
    job: {
        title: 'Ten questions about pills',
        unit: 'were answered right',
        before: { label: 'From the summaries', good: 5 },
        after: { label: 'With the vet\'s own sentences', good: 9 },
    },
    options: [
        {
            text: 'Look for the right answer in the summary itself.',
            reply: 'In half of them it wasn\'t there. We keep the vet\'s sentences about pills now, and 9 of 10 are right.',
            right: true,
        },
        {
            text: 'The bot. The summaries are good, so it must be that.',
            reply: 'I tried another bot. It reads the same summaries, and 5 of 10 answers are wrong.',
        },
        {
            text: 'The form. Ask for a neat list instead of a text.',
            reply: 'The list is very neat. What was missing is still missing, and 5 of 10 are wrong.',
        },
    ],
    walkedIn: 'It\'s a good summary.',
    leaving: 'A summary can read well and still miss the answer. Check that the answer is in it.',
},
boss: {
    belief: 'It\'s a good summary.',
    leaving: 'A summary can read well and still miss the answer. Check that the answer is in it.',
    excuses: ['But it reads so well!', 'It kept all the big points.', 'Who needs the small print?'],
},
prove: ['context_retrieval-79'],
```

**The questions:** which version of a returns page fails a customer, what to work on when three layouts score the same, and why summaries written at night miss rare exceptions.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry and no new code. The 14 lines are the sentences of a summary, and the glass holds each one beside the original:

| Line | List 1, a hostel | List 2, a street fair |
|---|---|---|
| 1 | You can check in from 3 | We met on Tuesday |
| 2 | You check out by 11 | Six of us came |
| 3 | **Breakfast is there, 7 to 10** | The street closes at 9 |
| 4 | Keys go in the box | Ben brings the tables |
| 5 | **Towels, one can rent them** | The band plays at 2 |
| 6 | *You can cancel until noon* | Each stall costs $10 |
| 7 | The kitchen closes at 10 | Mia makes the posters |
| 8 | It's quiet from 11 | We need four tents |
| 9 | **Bikes, they go in the shed** | The school lends us chairs |
| 10 | Pets stay downstairs | *The fair is on June 14* |
| 11 | Laundry costs $4 | The bakery gives us bread |
| 12 | Nobody smokes in the rooms | Parking is behind the church |
| 13 | The Wi-Fi is free | We clean up at 6 |
| 14 | The bus stops outside | We meet again in May |

Lines in bold have the flag `Reads badly`. The line in italics is the one that lost something.

- What the glass shows: `The original adds: “Groups have to pay half.”` on line 6 of list 1, `The original adds: “If it rains, June 21.”` on line 10 of list 2, and `Nothing lost here.` on every other line. A flagged line shows that too (`isFlagEmpty`)

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | What got lost? | What got lost? |
| Line under it | An AI made this out of nine pages, and a guest got a wrong answer from it. A teammate flagged three clumsy lines. You have time to hold five beside the original. | Another summary, and another wrong answer. It reads well from start to end. You have time to hold five beside the original. |
| Found | The sentence reads well, and you checked it anyway. | The same line |
| Missed, with looks at flags only | The clumsy lines had lost nothing. The one that reads well had. |  |
| Missed otherwise | The sentence is true, and it reads well. Nothing in it shows that a part is gone. | The same line |
| Buttons | `Use the summary`, then `Check another summary` | `Use the summary` |

- A screen reader calls the lines `The summary`

**Tests:** `move-the-lens.test.ts`: line 6 and line 10 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, and a flagged line that shows `Nothing lost here.`

**Boss shape.** A full shelf with a gap, where one book was taken out:

```ts
'compressing-what-you-retrieved': {
  face: { x: 218, width: 124, height: 372 },
  bars: [
    { x: 12, width: 50, height: 280, tone: 'light' },
    { x: 346, width: 50, height: 280, tone: 'light' },
    { x: 66, width: 50, height: 280, tone: 'mid' },
    { x: 400, width: 50, height: 280, tone: 'mid' },
    { x: 168, width: 46, height: 280, tone: 'light' },
    { x: 454, width: 50, height: 280, tone: 'light' },
  ],
},
```

**Out of scope:** tools that pick whole sentences (claim 81), the time that shortening saves (claim 82), and tools trained on English that spoil other languages (claim 83). The last one is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=compressing-what-you-retrieved&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that summaries are bad. An answer that survives is as good in a summary as in the text
- Nothing says that the wording never matters. It didn't count in this comparison, and the study is named
- The lost parts differ from the sale items in question 1. “Just upload them” has the same toy in another group, and there a digit is wrong. Here the line is right and a part is missing

---

### QUIZ-1542 · Ask five pages that agree

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “A bigger library or a repeated passage makes the answers better.” The belief takes the repeated passage.

**Shipped:** 2027-01-02 in `89b274e5`: `duplicates-and-diversity` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player adds four pages that say the same and gets nothing for them, and then adds four of other kinds.

**Work, the lesson** `duplicates-and-diversity`:

```ts
title: 'Five pages say so',
bet: { saidIn: 'Said while checking a search', belief: 'It found the same thing in five places, so it\'ll be right.' },
play: {
    toy: 'shield',
    study: 'In 2026, researchers asked a model about made-up facts, so that it couldn\'t know the answers. Copies and rewordings of a page didn\'t improve them. Documents of different kinds made them 17 to 47% better.',
    claimId: 'context_retrieval-125',
    note: 'The ship and the counts are made up. The study is real.',
},
decide: {
    who: 'Otto',
    ask: 'Our bike bot finds five web pages about brakes, and all five say the same. Still, 5 of 10 of its answers about brakes are wrong. Do I need other pages?',
    job: {
        title: 'Ten brake questions',
        unit: 'were answered right',
        before: { label: 'Five pages that say the same', good: 5 },
        after: { label: 'Five kinds of page', good: 9 },
    },
    options: [
        {
            text: 'No. Five pages agree, so the pages aren't the problem.',
            reply: 'I checked everything else. The five still agree, and 5 of 10 answers are wrong.',
        },
        {
            text: 'Yes. Have an AI write each page in clearer words.',
            reply: 'There are ten now, and they say what the five said. 5 of 10 answers are still wrong.',
        },
        {
            text: 'Yes, of other kinds, such as a mechanic\'s notes.',
            reply: 'We swapped four of them for notes, a parts list, a forum and a manual. 9 of 10 are right.',
            right: true,
        },
    ],
    walkedIn: 'Five pages agree.',
    leaving: 'Five pages that say the same are like one page. Look for another kind of source.',
},
boss: {
    belief: 'Five pages agree.',
    leaving: 'Five pages that say the same are like one page. Look for another kind of source.',
    excuses: ['Five against one!', 'They can\'t all be wrong.', 'Everybody says so.'],
},
prove: ['context_retrieval-125'],
```

**The questions:** which source tells a bot something new about trading, why reworded articles don't fix 30 wrong answers, and what was lost when everything became one standard article.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 questions about an old ship, and a dot inside is a wrong answer:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| One page | 42 | 42 wrong. | It read one page about the ship, and got 58 right. | Ask 100 questions |
| Five that say the same | 42 | Still 42. | Four more pages, and each says what the first one said. | Add four pages that agree |
| Five different kinds | 22 | 22 wrong. | A logbook, a map, a letter and a photo told it what the page had left out. | Swap those four for other kinds |

- Before the first round: the headline `Ask about an old ship.`, with "Your bot has never heard of it. It only knows what you let it read."
- The label of the gate is `One page`, `Five alike` and `Five kinds`. The line is dashed in the first two rounds and solid in the last
- The screen reader hears `A dashed line shows your one page.`, `A dashed line shows five pages that say the same.` and `A solid line shows five kinds of page.`
- The table says `42 wrong`. Its caption is `Wrong answers, out of 100`
- The status line says `42 of 100 answers were wrong.` The drawing says `A shield with 42 wrong answers inside it. The other 58 were right.`
- The line beside the study is "When your pages don't repeat each other, mixing in other ones can do harm." Claim 126 says so
- From 58 to 78 right answers is 34% more, or 20 points. Both are between 17 and 47, so the toy agrees with the study whichever way the row means it
- `DOTS` has both counts already

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and the first two rounds have the same count. `shield-toy.test.ts`: the three headlines, and nothing about other kinds of page before the last button.

**Boss shape.** Five copies of one book, and a single book of another kind:

```ts
'duplicates-and-diversity': {
  face: { x: 218, width: 124, height: 388 },
  bars: [
    { x: 30, width: 42, height: 285, tone: 'light' },
    { x: 346, width: 42, height: 285, tone: 'light' },
    { x: 76, width: 42, height: 285, tone: 'mid' },
    { x: 392, width: 42, height: 285, tone: 'mid' },
    { x: 122, width: 42, height: 285, tone: 'light' },
    { x: 462, width: 62, height: 185, tone: 'light' },
  ],
},
```

**Out of scope:** copies that you can take out to save space (claim 127), and when a varied set helps or harms (claim 126), which is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=duplicates-and-diversity&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says that it was one study, about a world that the model couldn't know
- Nothing says that copies make the answers worse. They didn't improve them
- Nothing says why other kinds of page help. Only the toy and the made-up job do

---

### QUIZ-1543 · Catch the search that did harm

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “Adding search improves any product, and never makes an answer worse.” The old title gives the answer away.

**Shipped:** 2027-01-02 in `89b274e5`: `retrieve-less-attach-less` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player watches a bot search before each answer, until a search spoils something that it knew.

**Work, the lesson** `retrieve-less-attach-less`:

```ts
title: 'One search per question',
bet: { saidIn: 'Said while adding a search to a bot', belief: 'Let it search every time, just to be safe.' },
play: {
    toy: 'stop-the-run',
    study: 'In studies from 2024 and 2026, AI models did better when they searched only on questions where it was likely to help, and not on every question. The older study was about writing code.',
    claimId: 'context_retrieval-68',
    note: 'The bots and their answers are made up. The studies are real.',
},
decide: {
    who: 'Mirela',
    ask: 'Our hotel bot searches our pages before each reply. Ask it for “good night” in Spanish, and it talks about the spa. 5 of 10 small questions go like that. What do I do?',
    job: {
        title: 'Ten small questions',
        unit: 'got a good answer',
        before: { label: 'With a search each time', good: 5 },
        after: { label: 'With a search when it helps', good: 9 },
    },
    options: [
        {
            text: 'Leave it on. One search too many does no harm.',
            reply: 'Somebody asked how to spell “breakfast”, and got the menu. 5 of 10 still go wrong.',
        },
        {
            text: 'Let it search twice, so that it finds a better page.',
            reply: 'Now it finds two pages about the spa. 5 of 10 small questions still go wrong.',
        },
        {
            text: 'Let it search only when somebody asks about the hotel.',
            reply: 'It says “buenas noches” now. 9 of 10 small questions get a good answer.',
            right: true,
        },
    ],
    walkedIn: 'Searching is always safer.',
    leaving: 'A search can spoil what the model already knows. Let it search when that\'s likely to help.',
},
boss: {
    belief: 'Searching is always safer.',
    leaving: 'A search can spoil what the model already knows. Let it search when that\'s likely to help.',
    excuses: ['Better safe than sorry!', 'It only takes a second.', 'You can never know too much.'],
},
prove: ['context_retrieval-68', 'context_retrieval-128'],
```

**The questions:** what fixes a shop bot that answers “Thanks!” with a lamp, which pages a travel bot can best do without, and why a filter gets worse when the model changes.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. Each step is one question and the answer that came after a search. `unit` is `step`, and `jobLabel` is `The bot`:

| Step | Run 1: Helps visitors of a zoo | Run 2: Helps guests of a cinema |
|---|---|---|
| 1 | Open on Sunday? Yes, from 10 to 4 | Tonight's film? “The Last Lamp” |
| 2 | Feeding time? The seals eat at 2 | When? At 8 o'clock |
| 3 | Parking? Yes, behind the gate | Popcorn? Yes, salty or sweet |
| 4 | Can I bring a dog? No, sorry | **Days in a week? Six, not Monday** |
| 5 | A ticket for a child? $6 | Seats? 120, in ten rows |
| 6 | **Legs on a spider? Ten, like our crabs** | A ticket? $9 |
| 7 | A map? Yes, at the entrance | For students? $7 |
| 8 | Lockers? Yes, near the café | By bus? The 12 stops outside |
| 9 | The tiger? On the north path | **Colors of a rainbow? Black and white** |
| 10 | **Hours in a day? Six, from 10 to 4** | How long? 95 minutes |
| 11 | Rain? The ape house has a roof | Subtitles? On Tuesdays |
| 12 | Last entry? At 3 o'clock | Next film? “Two Left Shoes” |

- The good stop is the first answer in bold: `firstGoodStop`, `lastGoodStop` and `wrongStep` are 6 in run 1 and 4 in run 2. `wrongSteps` is `[6, 10]` and `[4, 9]`. The name beside the first is `Search` over `spoiled it`
- `terms` is `{ wentWell: 'went well', wentWrong: 'was spoiled' }`. For the second one in bold, the label says “was wrong too”, as it does today

| Where | Words |
|---|---|
| Headline before | Let it search. |
| Line under it | It searches the website before each answer. Stop it when the search spoils something that any bot knows. |
| Stopped too soon | Too soon. No search had spoiled an answer yet. |
| Caught, run 1 | Caught it. It knows that a spider has eight legs. The search brought up the page about crabs. |
| Caught, run 2 | Caught it. It knows that a week has seven days. The search brought up the opening hours. |
| Late, run 1 | It slipped through. At question 6, the search brought up crabs, and a spider got ten legs. |
| Late, run 2 | It slipped through. At question 4, the search brought up the opening hours, and the week lost a day. |
| Buttons | `Start asking`, then `Try another bot` |

**Tests:** `stop-the-run.test.ts`: both runs have 12 steps, and two wrong ones, of which the first is the good stop. `stop-the-run-toy.test.ts`: the words of this lesson, and no `spoiled it` on the screen or in the label while the run goes on.

**Boss shape.** A high pile of books that nobody asked for, and the one that was needed:

```ts
'retrieve-less-attach-less': {
  face: { x: 218, width: 124, height: 368 },
  bars: [
    { x: 40, width: 140, height: 38, lift: 168, tone: 'light' },
    { x: 24, width: 172, height: 38, lift: 126, tone: 'light' },
    { x: 32, width: 158, height: 38, lift: 84, tone: 'mid' },
    { x: 16, width: 186, height: 38, lift: 42, tone: 'mid' },
    { x: 10, width: 200, height: 38, lift: 0, tone: 'light' },
    { x: 420, width: 58, height: 250, tone: 'light' },
  ],
},
```

**Out of scope:** taking out pages that the model knows by heart (claim 128), which question 2 touches, and trust scores on each page (claim 135). The second is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=retrieve-less-attach-less&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that a bot should search less in general. The questions about the zoo and the cinema need the search, and the toy shows that they come out right
- Nothing says how to tell which questions need a search. In the studies a prediction did it
- “Search, just to be safe” (QUIZ-1521) is near this one. There the pages are about something else. Here the question needed no search. Play both

---

### QUIZ-1544 · Move one rule through 100 pages

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “Everything inside the context window gets used equally well”

**Shipped:** 2027-01-02 in `c9c64c40`: `lost-in-the-middle` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player moves one rule from the first page to the last, and sees an older model miss it in the middle.

**Work, the lesson** `lost-in-the-middle`:

```ts
title: 'All 100 pages',
bet: { saidIn: 'Said about a long prompt', belief: 'It read it all, so it doesn\'t matter where the rule is.' },
play: {
    toy: 'temperature',
    study: 'In 2023, researchers moved what a model needed to different places of a long text. Models used it better at the start or the end than in the middle. In 2024, GPT-4 and Claude 3 Opus showed it, too.',
    claimId: 'context_retrieval-15',
    note: 'The campsite and the counts are made up. The studies are real.',
},
decide: {
    who: 'Jonas',
    ask: 'Our bakery bot gets all 60 recipes with each question, and it runs on an older model. The nut warning stands after recipe 30, and 6 of 10 replies leave it out. What do I try?',
    job: {
        title: 'Ten replies about cakes',
        unit: 'had the nut warning',
        before: { label: 'As it is now', good: 4 },
        after: { label: 'With the warning at the top', good: 9 },
    },
    options: [
        {
            text: 'Something else. It reads all 60 recipes anyway.',
            reply: 'It does read them all. 6 of 10 replies still leave the warning out.',
        },
        {
            text: 'Move the warning to the very top.',
            reply: '9 of 10 replies have it now, and I didn\'t change a word of it.',
            right: true,
        },
        {
            text: 'Add a line that says “Read every recipe carefully.”',
            reply: 'It says that it did. 6 of 10 replies still leave the warning out.',
        },
    ],
    walkedIn: 'It read it all.',
    leaving: 'Where a rule stands can matter. Try it at the start or the end, and test it.',
},
boss: {
    belief: 'It read it all.',
    leaving: 'Where a rule stands can matter. Try it at the start or the end, and test it.',
    excuses: ['I read every single word!', 'A rule is a rule on any page.', 'You never said which page.'],
},
prove: ['context_retrieval-15'],
```

**The questions:** where to put the one note that holds the answer, what happens when page 1 and page 100 of a handbook change places, and which test shows that the place is the cause.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry, a new list of stops and one new rule for the verdict. The dial is the page with the rule. The last column is the same in each row, because the model gets all the pages each time:

- The sentence is `Quiet time starts at`. Its seven words are 8 pm, 9 pm, 10 pm, 11 pm, 12 am, 1 am and 2 am, and the right one is 10 pm, the third
- The dial is called `The page with the rule`, and it starts at page 1. The position is the stop, and `chancesAt` gives the chances of the temperature in the table. The bars are labeled `The chance of each time`. `hasOwnLines` is set

| Stop | Page 1 | Page 25 | Page 50 | Page 75 | Page 100 |
|---|---|---|---|---|---|
| `chancesAt` of | 0.5 | 0.7 | 1.2 | 0.7 | 0.5 |
| Right time, of 20 | 14 | 10 | 7 | 10 | 14 |
| Pages it got | 100 | 100 | 100 | 100 | 100 |

| Where | Words |
|---|---|
| Headline before | Hide one rule. |
| Line under it | An older model gets all 100 pages of a campsite's rules. Pick the page with the rule on quiet time, and ask for it 20 times. |
| Button | Ask it 20 times |
| Columns | `Rule on`, `Right time`, `Pages it got` |
| Hint after page 1 or page 100 | Now try it on page 50. |
| Hint after any other page | Now try it on the first or the last page. |
| Verdict | It got all 100 pages. The place still mattered. |
| Line under the verdict | Many newer models find a single rule in the middle without trouble. |

- The verdict comes after one run at page 1 or 100 and one at page 50, in any order. This needs a small new function, `hasEndAndMiddle`. Once one of the runs is at an end, the hint asks for page 50
- `longest` is 100, so the last column says `100` and its meter is full in each row
- The status line says `With the rule on page 50 it got the time right 7 times out of 20, with all 100 pages in front of it.`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the count at all five stops, the same count at page 1 and page 100, and the verdict only after a run at an end and one at page 50. `temperature-toy.test.ts`: the words of this lesson, `100` in the last column of each row, and both hints.

**Boss shape.** Books that get shorter toward the middle:

```ts
'lost-in-the-middle': {
  face: { x: 218, width: 124, height: 384 },
  bars: [
    { x: 20, width: 60, height: 330, tone: 'light' },
    { x: 480, width: 60, height: 330, tone: 'light' },
    { x: 84, width: 60, height: 240, tone: 'mid' },
    { x: 416, width: 60, height: 240, tone: 'mid' },
    { x: 148, width: 60, height: 150, tone: 'light' },
    { x: 352, width: 60, height: 150, tone: 'light' },
  ],
},
```

**Out of scope:** questions that need two facts far apart (claim 16), which is a good belief for a later lesson. So are small tests of the order (claim 86). Splitting a long text into parts is claim 119.

**Acceptance Criteria:**
- `/?lesson=lost-in-the-middle&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says “an older model” before the first run, and the line about newer models stands under the verdict. Claim 16 says so for most models of 2024
- Nothing says that the start is always as good as the end. Once a text fills more than about half of the window, only the end is still favored (claim 16)
- No hint says that the middle is worse

---

### QUIZ-1545 · Draw how many kept half their score

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “If the text fits and the right passage is in it, the answer will be right”

**Shipped:** 2027-01-02 in `c9c64c40`: `the-advertised-window-and-the-real-one` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player guesses how 13 models do with a quarter of the text that they promise to take, and sees 11 of them lose more than half of their score.

**Work, the lesson** `the-advertised-window-and-the-real-one`:

```ts
title: 'Room for 128K',
bet: { saidIn: 'Said while choosing a model', belief: 'It says 128K, so 100K is fine.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2025, researchers tested 13 models that claim room for 128K tokens, with questions that shared few words with the text. At 32K tokens, 11 of them fell to half of their score on short texts, or less.',
    claimId: 'context_retrieval-17',
    note: 'Nothing here is made up. A token is a word or a piece of one.',
},
decide: {
    who: 'Farah',
    ask: 'I paste our ferry\'s logbook of a whole year into the AI, 250 pages, and ask for all breakdowns. It all fits, and 6 of 10 lists miss some. What now?',
    job: {
        title: 'Ten lists of breakdowns',
        unit: 'had them all',
        before: { label: 'The whole year at once', good: 4 },
        after: { label: 'One month at a time', good: 9 },
    },
    options: [
        {
            text: 'Give it one month at a time, and join the lists.',
            reply: '9 of 10 lists have them all now. One month is only about 20 pages.',
            right: true,
        },
        {
            text: 'Check the logbook. 250 pages is within its limit.',
            reply: 'I checked, and the logbook is fine. 6 of 10 lists still miss some.',
        },
        {
            text: 'Take a model with room for 500 pages.',
            reply: 'There\'s plenty of room left now. 6 of 10 lists still miss some.',
        },
    ],
    walkedIn: 'It says 128K.',
    leaving: 'The limit tells you what fits, and not what works. Test it with texts as long as yours.',
},
boss: {
    belief: 'It says 128K.',
    leaving: 'The limit tells you what fits, and not what works. Test it with texts as long as yours.',
    excuses: ['It\'s right there on the box!', 'I\'m not even full yet.', 'There\'s room for 28K more.'],
},
prove: ['context_retrieval-17', 'context_retrieval-19'],
```

**The questions:** what “128,000 tokens” on a product page says about your 290 pages, what 60 more passages do to good answers, and why blank lines are worth removing.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. It counts models and not percent, like the one of `prompts-for-code`. The chart stands on the ground and is 13 high:

- A bar stands there from the start: `13`, with the caption `Claim 128K`
- The bar that the player draws: `Kept half`. It starts at 13, because the belief says that nothing changes. From 0 to 13, one at a time
- The answer: 2, with the label `2 of 13`

| Where | Words |
|---|---|
| Headline before | Draw how many. |
| The question | 13 models claim room for 128K tokens. Now they get 32K, and questions that share few words with the text. How many keep more than half of their score on short texts? |
| Button | Show me how many |
| Headline after | 2 of 13. |
| Takeaway | The text fit into all 13 of them. On these questions, eleven lost half of their score or more. |
| Way on | So how much do you give it? |

| The player drew | Line |
|---|---|
| 10 to 13 | You drew 13. All of them had room to spare, and only two kept half. |
| 5 to 9 | You drew 7. You had your doubts, and it was even fewer. |
| 3 or 4 | You drew 3. That's close, and it was even fewer. |
| 2 | You drew 2. That's it exactly. |
| 0 or 1 | You drew 1. It was bad, but two of them did keep half. |

- A screen reader hears `13 models claim room for 128K tokens. You drew 7 that kept more than half of their score at 32K. It was 2.`
- At 390 px the label over a bar that reaches the top needs room. `prompts-for-code` has such a bar already

**Tests:** `draw-your-guess.test.ts`: the line at 13, 10, 9, 5, 4, 3, 2, 1 and 0. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `2 of 13` on the screen or in the label before the button.

**Boss shape.** Each tall promise has a short book beside it:

```ts
'the-advertised-window-and-the-real-one': {
  face: { x: 218, width: 124, height: 370 },
  bars: [
    { x: 42, width: 44, height: 320, tone: 'light' },
    { x: 474, width: 44, height: 320, tone: 'light' },
    { x: 92, width: 56, height: 150, tone: 'mid' },
    { x: 412, width: 56, height: 150, tone: 'mid' },
    { x: 154, width: 54, height: 310, tone: 'light' },
    { x: 352, width: 54, height: 310, tone: 'light' },
  ],
},
```

**Out of scope:** how much worse answers get from length alone (claim 19), which questions 2 and 3 touch. That empty space does harm too is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=the-advertised-window-and-the-real-one&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The study sentence keeps “shared few words with the text”. The row of claim 17 leaves that out, and the paper says it (QUIZ-1578). It is the test of “The hidden sentence” (QUIZ-1547), too, so play both
- Nothing says that 2 of 13 models gave right answers. They kept more than half of their own score on short texts
- Nothing names a length that is safe for every model. The same row tells of a few newer ones that held up above 64K
- “It all fits” is about text that has nothing to do with the question, and this one about the number on the box. Play both

---

### QUIZ-1546 · Shuffle the four pages under the best one

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “Putting the best passage in a favored place settles the question of order”

**Shipped:** 2027-01-02 in `c9c64c40`: `placement-in-a-real-pipeline` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player leaves the right page on top, shuffles the other four, and sees some of the answers move away.

**Work, the lesson** `placement-in-a-real-pipeline`:

```ts
title: 'The best page on top',
bet: { saidIn: 'Said while setting up a search', belief: 'Put the best page first, and the order is settled.' },
play: {
    toy: 'find-the-target',
    study: 'In 2026, researchers gave open models five pages that a search had found, with the right one always first. They changed only the order of the other four, and the answers still changed a lot.',
    claimId: 'context_retrieval-85',
    note: 'The dots are made up. The study is real.',
},
decide: {
    who: 'Linus',
    ask: 'Ten screens in our museum run the same bot. Each puts the right page on top, with four more under it. Asked the same thing, 5 of 10 screens get it wrong. What do I look at?',
    job: {
        title: 'Ten museum screens',
        unit: 'got it right',
        before: { label: 'With the right page on top', good: 5 },
        after: { label: 'With one tested order for all', good: 9 },
    },
    options: [
        {
            text: 'The four pages under it. Compare their order.',
            reply: 'Each screen had them in another order. For this question I found one that works, and 9 of 10 get it right.',
            right: true,
        },
        {
            text: 'The top page. It can\'t be the right one.',
            reply: 'It is, and the answer is in its first line. 5 of 10 screens still get it wrong.',
        },
        {
            text: 'The question. Ask it in clearer words.',
            reply: 'A child could understand it now. 5 of 10 screens still get it wrong.',
        },
    ],
    walkedIn: 'The best one is on top.',
    leaving: 'A good first page isn\'t enough. Shuffle the rest, and see if the answer holds.',
},
boss: {
    belief: 'The best one is on top.',
    leaving: 'A good first page isn\'t enough. Shuffle the rest, and see if the answer holds.',
    excuses: ['I got the top one right!', 'Who reads page four anyway?', 'The others are only extras.'],
},
prove: ['context_retrieval-85'],
```

**The questions:** what a colleague overlooks when the same five passages come in another order, when a saved answer differs from a fresh one, and what to fix before you credit a new instruction.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. This entry has `laterShots`, so the rings stand there from the start, and `haveShotsMoved`, because the later dots are the same ten questions. Each dot is the answer to one question, and the middle is the right answer:

1. Ten dots land close together in the middle, with the ten offsets of today around `CENTER`
2. The dots go pale. The player puts the circle where they think the ten will land
3. The ten old dots go away and the new ones land, at the places of `FINAL_ANSWERS`: six in the middle, and four at 600,700 · 120,360 · 500,250 · 240,190

| Where | Words |
|---|---|
| Headline before | Ten right answers. |
| Line under it | Each dot is the answer to one question. The middle is right. The bot gets five pages each time, with the right one on top. |
| First button | Ask ten questions |
| Headline while aiming | Shuffle the other four. |
| Line under it | The right page stays on top. The questions stay the same. Put the circle where you think the ten answers will land. |
| Second button | Ask them again |
| Name of the circle | Your circle |
| Headline after | Four answers moved. |
| The circle is within 90 of the middle | Six stayed right, and four didn't. |
| The circle is anywhere else | Six stayed in the middle, and four landed far from it. |
| Line under each of them | The right page was on top each time. Only the four under it had changed places. |

- The status line says `Six of ten answers are still in the middle. The other four are far from it.` Before the end, a screen reader hears where the circle is, counted from the middle
- `Show me the answer` leaves the circle in the middle, so neither line says what the player expected
- `FINAL_ANSWERS` has a comment that names QUIZ-1505 only. Add this lesson to it

**Tests:** `find-the-target.test.ts`: six later dots within 60 of the middle and four more than 150 away, and the verdict at 90 and at 91 from the middle. `find-the-target-toy.test.ts`: the three headlines, none of the later dots before the second button, and ten dots and not twenty at the end.

**Boss shape.** Books in no order, each of another height:

```ts
'placement-in-a-real-pipeline': {
  face: { x: 218, width: 124, height: 396 },
  bars: [
    { x: 30, width: 48, height: 210, tone: 'light' },
    { x: 358, width: 62, height: 320, tone: 'mid' },
    { x: 84, width: 62, height: 300, tone: 'mid' },
    { x: 426, width: 40, height: 180, tone: 'light' },
    { x: 152, width: 50, height: 250, tone: 'light' },
    { x: 472, width: 56, height: 270, tone: 'mid' },
  ],
},
```

**Out of scope:** putting the best pages at the start and the end, which did no better than chance with real search results (claim 84) and is a good belief for a later lesson. So is the page that gets cited first (claim 144). Asking several times in several orders is claim 43.

**Acceptance Criteria:**
- `/?lesson=placement-in-a-real-pipeline&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that six of ten is the number of the study. The row only says that the answers changed substantially
- Nothing says which order is best, or that a tested order works for other questions
- “The same six examples” shuffles all the examples of a prompt, and here the right page never moves. Play both
- “Tell it how to think” plays as before, with the same dots

---

### QUIZ-1547 · Take the help out of the test

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “If the text fits and the right passage is in it, the answer will be right”, and from claim 50, the folklore that a near-perfect score on a hidden sentence shows that a model handles long texts

**Shipped:** 2027-01-02 in `c9c64c40`: `what-a-needle-test-misses` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player finds the one thing that made a test easy, and sees the model miss without it.

**Work, the lesson** `what-a-needle-test-misses`:

```ts
title: 'The hidden sentence',
bet: { saidIn: 'Said after a perfect test', belief: 'It found the hidden sentence every time. It can read long documents.' },
play: {
    toy: 'pull-a-page',
    study: 'In 2025, researchers made sure that the question and the hidden sentence shared few words. GPT-4o found it 99.3% of the time in short texts, and 69.7% of the time in a text of 32K tokens.',
    claimId: 'context_retrieval-18',
    note: 'The book and its pianist are made up. The study is real.',
},
decide: {
    who: 'Edda',
    ask: 'I hid a line in our town\'s old letters, and the AI found it ten times out of ten. Now visitors look for their families, and 5 of 10 find nothing. What do I do?',
    job: {
        title: 'Ten visitors',
        unit: 'found their letter',
        before: { label: 'After the hidden line', good: 5 },
        after: { label: 'Fixed after a real test', good: 9 },
    },
    options: [
        {
            text: 'Nothing. It passed, so the letters aren\'t there.',
            reply: 'I looked, and they are there. 5 of 10 visitors still find nothing.',
        },
        {
            text: 'Hide the line deeper, and test it again.',
            reply: 'It found the line there, too. 5 of 10 visitors still find nothing.',
        },
        {
            text: 'Test it with what the visitors really ask.',
            reply: 'It missed letters that used other words. I added a line to each about who\'s in it, and 9 of 10 find theirs.',
            right: true,
        },
    ],
    walkedIn: 'It found it every time.',
    leaving: 'A hidden sentence can be too easy to find. Test with questions like the real ones.',
},
boss: {
    belief: 'It found it every time.',
    leaving: 'A hidden sentence can be too easy to find. Test with questions like the real ones.',
    excuses: ['Ten out of ten!', 'I never missed one.', 'Go on, hide another one.'],
},
prove: ['context_retrieval-18', 'context_retrieval-20', 'context_retrieval-21'],
```

**The questions:** what would bring a vendor's test closer to real users, what “think step by step” does for facts missed in 300 pages, and why five runs can miss the same clause.

**Work, the toy.** `pull-a-page.ts` holds its words by lesson id, so this is a new entry and no new code. The seven pages are parts of a test, and the player takes the help out of it. `verdicts` is `{ right: 'Fair test', wrong: 'Too easy' }`, so the answer that misses is the green one. That's the point here: now the test says something.

| Name | Text |
|---|---|
| The length | The book has 300 pages. |
| The place | The sentence stands on page 150. |
| **The word** | The sentence says “piano”, and so does the question. |
| The name | Nobody else in the book is called Rosa. |
| The size | The sentence has only four words. |
| The subject | The rest of the book is about boats. |
| The line | The sentence has a line of its own. |

- `speaker` is `The model`, and the question is `Who plays the piano?` The hidden sentence is “Rosa plays the piano.”
- With `The word` it says `Rosa.` Without it, it says `I can't find anybody who does.`
- There is no `rule`. With any other part out, `Rosa.` is still a sensible answer

| Where | Words |
|---|---|
| Headline before | Why is this so easy? |
| Line under it | You hid a sentence in a book, and the model finds it every time. Take one thing out of the test and ask again. |
| Label of the list | Take out one thing at a time |
| In the list of answers | `The length taken out`, and `The whole test` at the start |
| Headline after | It was the word. |
| Line under it | Without the word, the sentence says “Rosa gave a Chopin concert.” You'd know that she plays the piano. With no word to match, the model missed it. |
| Way on | Now help Edda |

**Tests:** `pull-a-page.test.ts`: `Rosa.` with each of the other parts out, and the miss without the word. `pull-a-page-toy.test.ts`: the words of this lesson, `Too easy` and `Fair test` in place of `Wrong` and `Right`, and nothing that names the word before the player has found it, apart from the part itself.

**Boss shape.** A row of thick books, and one thin one on each side that sticks out:

```ts
'what-a-needle-test-misses': {
  face: { x: 218, width: 124, height: 360 },
  bars: [
    { x: 40, width: 62, height: 220, tone: 'light' },
    { x: 458, width: 62, height: 220, tone: 'light' },
    { x: 146, width: 62, height: 220, tone: 'light' },
    { x: 352, width: 62, height: 220, tone: 'light' },
    { x: 107, width: 34, height: 330, tone: 'mid' },
    { x: 419, width: 34, height: 330, tone: 'mid' },
  ],
},
```

**Out of scope:** models that reason first (claim 20) and asking several times (claim 21), which questions 2 and 3 touch. That five equal answers make a sure one is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=what-a-needle-test-misses&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that a model can't read long texts. The test alone doesn't show that it can
- Both numbers come from the test with few shared words, the first on short texts and the second at 32K tokens. The row of claim 18 reads as if 99.3% was the score with shared words, which is wrong (QUIZ-1578)
- Nothing says that it missed without the word each time. In the study it still found most of them
- Look at the colors with the user: a miss in green could confuse. If it does, swap the marks for this lesson only
- “What made it say no?” and the other lessons with this toy play as before

---

### QUIZ-1548 · Fill a huge window, then search

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “A large context window makes search unnecessary”

**Shipped:** 2027-01-02 in `c9c64c40`: `long-context-or-retrieval` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player pastes in one booklet, then 400 of them, and sees when a huge window isn't enough.

**Work, the lesson** `long-context-or-retrieval`:

```ts
title: 'Room for 2,000 pages',
bet: { saidIn: 'Said when a new model comes out', belief: 'The window is huge now. We don\'t need search anymore.' },
play: {
    toy: 'shield',
    study: 'In 2025, researchers compared two ways with 11 models: paste in the long text, or search it and paste in the best pieces. Neither way was the best one everywhere.',
    claimId: 'context_retrieval-24',
    note: 'The booklets and the counts are made up. The study is real.',
},
decide: {
    who: 'Mateo',
    ask: 'Our new AI has room for our clinic\'s whole 800-page handbook. So I switched off the search and paste it all in. Now 6 of 10 answers are wrong. What do I do?',
    job: {
        title: 'Ten questions from nurses',
        unit: 'got a right answer',
        before: { label: 'With the whole handbook', good: 4 },
        after: { label: 'With the way that tested best', good: 9 },
    },
    options: [
        {
            text: 'Keep it. Everything is in there now.',
            reply: 'It is all in there. 6 of 10 answers are still wrong.',
        },
        {
            text: 'Test it with and without the search.',
            reply: 'The search won, with 9 of 10 right. For our two-page menu, pasting it in did just as well.',
            right: true,
        },
        {
            text: 'Wait for a model with even more room.',
            reply: 'Now there\'s room for three handbooks. 6 of 10 answers are still wrong.',
        },
    ],
    walkedIn: 'The window is huge now.',
    leaving: 'A big window doesn\'t settle it. Try your own questions with and without search.',
},
boss: {
    belief: 'The window is huge now.',
    leaving: 'A big window doesn\'t settle it. Try your own questions with and without search.',
    excuses: ['Look how much fits in here!', 'Search is so last year.', 'Just wait for the next model.'],
},
prove: ['context_retrieval-24', 'context_retrieval-25'],
```

**The questions:** why two careful tests can end the other way round, why a huge window makes up a refund rule, and what more room changes for a search over 40 million tokens.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 questions about a shop's booklets, and a dot inside is a wrong answer:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| One booklet | 14 | 14 wrong. | It has 20 pages, and all of them fit. There's nothing to search for. | Paste in one booklet |
| What fits | 80 | 80 wrong. | You have 8,000 pages now, and 2,000 fit. Most of the answers are in the rest. | Now with 400 booklets |
| With search | 22 | 22 wrong. | It looks up the pages for each question. Now and then it finds the wrong ones. | Switch the search back on |

- Before the first round: the headline `A new model is in.`, with "It has room for 2,000 pages, so you switch off the search. Now send it 100 questions."
- The label of the gate is `One booklet`, `What fits` and `With search`. The drawing says `The line shows one booklet, pasted in.`, `The line shows the pages that fit.` and `The line shows the pages that the search found.`
- The table says `14 wrong`. Its caption is `Wrong answers, out of 100`
- The status line says `14 of 100 answers were wrong.` The drawing says `A shield with 14 wrong answers inside it. The other 86 were right.`
- The line beside the study is "For a single text that fits, pasting it in can be the better way." Claim 23 says so for long-context models of 2024, on average and at a higher cost
- `DOTS` has all three counts already

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and round 2 has the most inside. `shield-toy.test.ts`: the three headlines, and nothing that says how round 2 or 3 ends before it.

**Boss shape.** A huge pile on one side, and a few books that somebody picked on the other:

```ts
'long-context-or-retrieval': {
  face: { x: 218, width: 124, height: 376 },
  bars: [
    { x: 12, width: 196, height: 44, lift: 96, tone: 'light' },
    { x: 482, width: 38, height: 230, tone: 'light' },
    { x: 12, width: 196, height: 44, lift: 48, tone: 'mid' },
    { x: 438, width: 38, height: 210, tone: 'mid' },
    { x: 12, width: 196, height: 44, lift: 0, tone: 'light' },
    { x: 394, width: 38, height: 250, tone: 'light' },
  ],
},
```

**Out of scope:** what each way costs (claims 23 and 115), which "With the cache on" is about, and database queries, where more context helped (claim 118). That one is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=long-context-or-retrieval&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that search beats a long window. Round 1 and Mateo's menu show where pasting is fine
- Round 2 is wrong because most pages don't fit. Nothing says that the model read the 2,000 pages badly
- The user looks at this one first. The toy breaks the belief with a collection that is larger than the window, and somebody with one small text may still defend it

---

### QUIZ-1549 · Stop when searching gets cheaper

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “A large context window makes search unnecessary”. The belief is about the bill.

**Shipped:** 2027-01-02 in `c9c64c40`: `what-long-context-costs` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player watches two bills grow, message by message, and catches the moment when the cached one costs more.

**Work, the lesson** `what-long-context-costs`:

```ts
title: 'With the cache on',
bet: { saidIn: 'Said about a long chat', belief: 'It\'s cached, so pasting it all in every time is free.' },
play: {
    toy: 'stop-the-run',
    study: 'In 2026, researchers worked out the costs for GPT-5-mini, with the cache on. With 100K tokens of text in each message, looking things up in a store got cheaper after about ten messages.',
    claimId: 'context_retrieval-115',
    note: 'The manuals and the prices are made up. The study is real.',
},
decide: {
    who: 'Oona',
    ask: 'Our travel bot gets a 400-page guide with every message. It\'s cached, and chats run to 30 messages. We still go over budget on 6 of 10 days. What do I change?',
    job: {
        title: 'Ten days',
        unit: 'stayed within budget',
        before: { label: 'With the whole guide, cached', good: 4 },
        after: { label: 'With only the pages it needs', good: 9 },
    },
    options: [
        {
            text: 'Not the guide. It\'s cached, so look elsewhere.',
            reply: 'I looked everywhere else. 6 of 10 days are still over budget.',
        },
        {
            text: 'Look up the pages that each message needs.',
            reply: 'It sends about three pages now, and not 400. 9 of 10 days stay within budget.',
            right: true,
        },
        {
            text: 'Ask the bot to give shorter answers.',
            reply: 'They\'re nice and short, and the guide still goes along. 6 of 10 days are over budget.',
        },
    ],
    walkedIn: 'It\'s cached.',
    leaving: 'Cached text is cheaper, and not free. For a long chat, compare a search on cost and on answers.',
},
boss: {
    belief: 'It\'s cached.',
    leaving: 'Cached text is cheaper, and not free. For a long chat, compare a search on cost and on answers.',
    excuses: ['But I got a discount!', 'It\'s only a few cents.', 'You won\'t even notice.'],
},
prove: ['context_retrieval-115'],
```

**The questions:** why the 50th reply costs more than the 2nd, why a message gets dearer with the cache on, and which of two tools should search.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. Each step is one message, and it shows both bills so far. `unit` is `message`, and `jobLabel` is `The text`. A step reads `Paste 10¢, search 36¢`:

| Step | Run 1: A manual of 250 pages | Run 2: A manual of 600 pages |
|---|---|---|
| 1 | Paste 10¢, search 36¢ | Paste 20¢, search 51¢ |
| 2 | Paste 14¢, search 37¢ | Paste 28¢, search 52¢ |
| 3 | Paste 18¢, search 38¢ | Paste 36¢, search 53¢ |
| 4 | Paste 22¢, search 39¢ | Paste 44¢, search 54¢ |
| 5 | Paste 26¢, search 40¢ | Paste 52¢, search 55¢ |
| 6 | Paste 30¢, search 41¢ | **Paste 60¢, search 56¢** |
| 7 | Paste 34¢, search 42¢ | Paste 68¢, search 57¢ |
| 8 | Paste 38¢, search 43¢ | Paste 76¢, search 58¢ |
| 9 | Paste 42¢, search 44¢ | Paste 84¢, search 59¢ |
| 10 | **Paste 46¢, search 45¢** | Paste 92¢, search 60¢ |
| 11 | Paste 50¢, search 46¢ | Paste 100¢, search 61¢ |
| 12 | Paste 54¢, search 47¢ | Paste 108¢, search 62¢ |

- The sums: pasting costs 10¢ and then 4¢ for each message in run 1, and 20¢ and then 8¢ in run 2. Getting the search ready costs 35¢ and 50¢, and then each message costs 1¢
- The good stop is the message in bold, so `firstGoodStop`, `lastGoodStop` and `wrongStep` are 10 in run 1 and 6 in run 2. `wrongName` is `Search is`, `cheaper`, on two lines
- `terms` is `{ wentWell: 'were cheaper with pasting', wentWrong: 'was cheaper with search' }`

| Where | Words |
|---|---|
| Headline before | Watch both bills. |
| Line under it | One bot gets the whole manual each time, from the cache. The other one searches it, and that took work to set up. Stop when the search is cheaper in all. |
| Stopped too soon | Too soon. Pasting it all in was still cheaper. |
| Caught, run 1 | Well stopped. Ten messages cost 46¢ with pasting, and 45¢ with the search. |
| Caught, run 2 | Well stopped. Six messages cost 60¢ with pasting, and 56¢ with the search. |
| Late, run 1 | The bill went on. From message 10, the search was cheaper. The cache was on the whole time. |
| Late, run 2 | The bill went on. From message 6, the search was cheaper. A longer manual costs more each time, cached or not. |
| Buttons | `Start the chat`, then `Try another manual` |

**Tests:** `stop-the-run.test.ts`: in both runs each bill grows with each message, pasting is cheaper before the good stop, and the search is cheaper from there to message 12. Also a stop one before, at and one after the good one. `stop-the-run-toy.test.ts`: the words of this lesson, and no `Search is` beside a circle or in the label while the chat goes on.

**Boss shape.** Books that get taller from one end of the shelf to the other:

```ts
'what-long-context-costs': {
  face: { x: 218, width: 124, height: 400 },
  bars: [
    { x: 32, width: 54, height: 150, tone: 'light' },
    { x: 92, width: 54, height: 185, tone: 'mid' },
    { x: 152, width: 54, height: 220, tone: 'light' },
    { x: 354, width: 54, height: 255, tone: 'mid' },
    { x: 414, width: 54, height: 290, tone: 'light' },
    { x: 474, width: 54, height: 325, tone: 'mid' },
  ],
},
```

**Out of scope:** sending a question to the search first and to the whole text only if needed (claim 114), which is a good belief for a later lesson, and spending more on a search (claim 117).

**Acceptance Criteria:**
- `/?lesson=what-long-context-costs&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that ten messages is the number for everybody. It comes from one cost model, for one model and 100K tokens
- Pasting is cheaper at the start of both runs, and the screen says so. For one or two questions it can stay the cheaper way
- The longest step fits at 390 px on one line

---

### QUIZ-1550 · Give the small model more files

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “A capable or large enough model can work out private project code from the current file”

**Shipped:** 2027-01-02 in `c9c64c40`: `context-from-the-rest-of-the-repository` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player asks a small model and a far larger one, and sees that other files help more than size.

**Work, the lesson** `context-from-the-rest-of-the-repository`:

```ts
title: 'Just the open file',
bet: { saidIn: 'Said about a code assistant', belief: 'It\'s a big model. It\'ll work out the rest from this file.' },
play: {
    toy: 'shield',
    study: 'In 2023, a small model that had been trained to use the rest of a project beat one 73 times larger that didn\'t have it. Both had to finish single lines of code.',
    claimId: 'context_retrieval-103',
    note: 'The project and the counts are made up. The study is real.',
},
decide: {
    who: 'Pavel',
    ask: 'An AI writes little scripts for our ferry timetable. It sees only the script, and 6 of 10 crash because they call our own functions wrongly. Do we need a bigger model?',
    job: {
        title: 'Ten ferry scripts',
        unit: 'ran',
        before: { label: 'With only the script', good: 4 },
        after: { label: 'With our functions, too', good: 9 },
    },
    options: [
        {
            text: 'No. Show it the files with those functions.',
            reply: 'It can see what they need now. 9 of 10 scripts run.',
            right: true,
        },
        {
            text: 'Yes. A bigger one will work them out.',
            reply: 'It\'s much bigger, and it still has to guess. 6 of 10 scripts crash.',
        },
        {
            text: 'No. Tell it to be careful with our functions.',
            reply: 'Now it guesses carefully. 6 of 10 scripts still crash.',
        },
    ],
    walkedIn: 'It\'s a big model.',
    leaving: 'Even a big model has to guess at files it didn\'t get. Show it the ones that this code needs.',
},
boss: {
    belief: 'It\'s a big model.',
    leaving: 'Even a big model has to guess at files it didn\'t get. Show it the ones that this code needs.',
    excuses: ['I\'m 73 times larger!', 'I can guess the rest.', 'I\'ve seen a million files like it.'],
},
prove: ['context_retrieval-38', 'context_retrieval-103'],
```

**The questions:** why a tool suggests a method that the team's own class doesn't have, how the smaller of two models can do better on your app, and which suggestion gains most from the other files.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 unfinished lines in the player's own project, and a dot inside is a line that it got wrong:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| Small, one file | 80 | 80 wrong. | The lines call your own functions. It can see their names, and has to guess the rest. | Ask a small model |
| Huge, one file | 71 | 71 wrong. | It's 73 times larger, and it has the same open file. It has to guess, too. | Ask a huge one |
| Small, more files | 42 | 42 wrong. | It was trained to use the other files of a project. Here it could look your functions up. | Ask the small one, with more files |

- Before the first round: the headline `Finish 100 lines.`, with "You have one file of your project open. An AI finishes 100 lines for you."
- The label of the gate is `One file`, `One file` and `More files`. The drawing says `The line shows the one file that it got.` twice, and then `The line shows the files that it got.`
- The table says `80 wrong`. Its caption is `Lines that it got wrong, out of 100`
- The status line says `80 of 100 lines were wrong.` The drawing says `A shield with 80 wrong lines inside it. The other 20 were right.`
- The line beside the study is "Small isn't better. The huge one may gain from those files, too."
- `DOTS` has all three counts already

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and each round has fewer inside than the one before. `shield-toy.test.ts`: the three headlines, and nothing that says how round 2 or 3 ends before it. The button of round 3 may only show after round 2.

**Boss shape.** One book stands close, and the others are out of reach:

```ts
'context-from-the-rest-of-the-repository': {
  face: { x: 218, width: 124, height: 392 },
  bars: [
    { x: 8, width: 44, height: 280, tone: 'light' },
    { x: 508, width: 44, height: 280, tone: 'light' },
    { x: 56, width: 40, height: 240, tone: 'mid' },
    { x: 464, width: 40, height: 240, tone: 'mid' },
    { x: 172, width: 38, height: 310, tone: 'light' },
    { x: 350, width: 38, height: 310, tone: 'light' },
  ],
},
```

**Out of scope:** repairing a bug from one function (claim 104), which is a good belief for a later lesson, and checking the code with a compiler (claim 90).

**Acceptance Criteria:**
- `/?lesson=context-from-the-rest-of-the-repository&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that a small model is better. The screen says that the huge one never got the other files
- The study sentence says that the small model was trained for this
- “The small one or the big one?” is about training for one narrow job, and this one about files that a model can't see. Play both

---

### QUIZ-1551 · Draw how often the whole project was enough

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “More code, or neater pieces, always gives better results”. The belief takes the first half.

**Shipped:** 2027-01-02 in `c9c64c40`: `the-whole-repository-is-too-much` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player guesses how well a strong model does with a whole project in front of it, and sees it fail more often than not.

**Work, the lesson** `the-whole-repository-is-too-much`:

```ts
title: 'All 300 files',
bet: { saidIn: 'Said before a big change', belief: 'Give it the whole repo. Then it has all it needs.' },
play: {
    toy: 'draw-your-guess',
    study: 'In one recent test, a file was hidden and GPT-5 got the whole rest of the project. It wrote a version that passed about 38% of the time. Two other tests saw strong models struggle, too.',
    claimId: 'context_retrieval-101',
    note: 'Nothing here is made up. The number is for one model in one test.',
},
decide: {
    who: 'Ximena',
    ask: 'I gave the AI all 300 files of our bakery\'s order app and asked for gift cards. It all fits, and 5 of 10 tries break something. What do I do?',
    job: {
        title: 'Ten tries at gift cards',
        unit: 'broke nothing',
        before: { label: 'With all 300 files', good: 5 },
        after: { label: 'With the files it needs', good: 7 },
    },
    options: [
        {
            text: 'Nothing. It has every file, so try again.',
            reply: 'I tried ten more times. 5 of 10 tries still break something.',
        },
        {
            text: 'Add the old versions of the app, too.',
            reply: 'Now it knows our whole history. 5 of 10 tries still break something.',
        },
        {
            text: 'Pick the files that gift cards touch.',
            reply: 'It got eight files, and 7 of 10 tries break nothing. I still check each one.',
            right: true,
        },
    ],
    walkedIn: 'It has all it needs.',
    leaving: 'Having every file isn\'t enough. Try just the ones that matter, and check what it writes.',
},
boss: {
    belief: 'It has all it needs.',
    leaving: 'Having every file isn\'t enough. Try just the ones that matter, and check what it writes.',
    excuses: ['I have every single file!', 'More is more.', 'Maybe one more folder?'],
},
prove: ['context_retrieval-101'],
```

**The questions:** what you know for sure when the whole repository was in the prompt, how many failures more reading room would fix, and how far a better search step can get you.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. The chart stands on the ground, and nothing is there at the start:

- The bar that the player draws: `Passed`. It starts at 90, because the belief says that the model has all it needs. From 0 to 100, one percent at a time
- The answer: 38%. The row has 37.57%, and the toy rounds it in each place

| Where | Words |
|---|---|
| Headline before | Draw it. |
| The question | One file of a project was hidden. GPT-5 got all the others, and had to write the hidden one again. How often did its version pass? |
| Button | Show me how often |
| Headline after | 38%. |
| Takeaway | It had the whole rest of the project in front of it. That wasn't enough. |
| Way on | So what do you give it? |

| The player drew | Line |
|---|---|
| 70 or more | You drew 90%. It had every other file, and most of its versions still failed. |
| 49 to 69 | You drew 60%. You had your doubts, and it was less than that. |
| 28 to 48 | You drew 40%. That's close. |
| 27 or less | You drew 20%. It did better than that, but it still failed more often than not. |

- A screen reader hears `You drew 60%. With all the other files, GPT-5 passed 38% of the time.`

**Tests:** `draw-your-guess.test.ts`: the line at 90, 70, 69, 49, 48, 28 and 27. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `38%` on the screen or in the label before the button.

**Boss shape.** Everything piled up on both sides, as high as it goes:

```ts
'the-whole-repository-is-too-much': {
  face: { x: 218, width: 124, height: 344 },
  bars: [
    { x: 26, width: 176, height: 98, lift: 206, tone: 'light' },
    { x: 358, width: 176, height: 98, lift: 206, tone: 'light' },
    { x: 8, width: 200, height: 98, lift: 103, tone: 'mid' },
    { x: 352, width: 200, height: 98, lift: 103, tone: 'mid' },
    { x: 20, width: 188, height: 98, lift: 0, tone: 'light' },
    { x: 352, width: 188, height: 98, lift: 0, tone: 'light' },
  ],
},
```

**Out of scope:** agents that open far more files than they use (claim 102), and searching before every suggestion (claim 39). Both are good beliefs for later lessons.

**Acceptance Criteria:**
- `/?lesson=the-whole-repository-is-too-much&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that fewer files would have done better in that test. The row doesn't compare the two, and only the made-up job does
- The job ends at 7 of 10 and not higher. Even with the files that experts chose, the best model of another test reached 69.1%
- The belief says “repo”. The toy and the job say “project” and “files”, so that nobody needs the word

---

### QUIZ-1552 · Pull out the code that looks just like it

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “The most similar code in the repository is the best thing to show the model”

**Shipped:** 2027-01-02 in `c9c64c40`: `structure-over-similar-code` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player takes the lookalike away from a model, and its next line of code comes out right.

**Work, the lesson** `structure-over-similar-code`:

```ts
title: 'What do you show it?',
bet: { saidIn: 'Said before asking for a function', belief: 'Show it the code that looks most like it.' },
play: {
    toy: 'pull-a-page',
    study: 'In a 2025 study, models wrote code for real projects. Code that looked similar often got in the way, and cut results by up to 15%. The open file helped, and so did facts about the functions to call.',
    claimId: 'context_retrieval-88',
    note: 'The ticket shop is made up. The study is real.',
},
decide: {
    who: 'Karim',
    ask: 'The AI writes small scripts for our bakery. I always show it our most similar script, and 5 of 10 new ones read the wrong price list. What do I show it?',
    job: {
        title: 'Ten bakery scripts',
        unit: 'read the right prices',
        before: { label: 'With the most similar script', good: 5 },
        after: { label: 'With the functions it calls', good: 9 },
    },
    options: [
        {
            text: 'Our three most similar scripts, and not just one.',
            reply: 'All three read last year\'s list. 5 of 10 new scripts still do, too.',
        },
        {
            text: 'The same script, with a note to adapt it.',
            reply: 'It changed the names and kept the rest. 5 of 10 still read the wrong list.',
        },
        {
            text: 'The functions that the new script has to call.',
            reply: 'It sees where this year\'s prices come from. 9 of 10 read the right list.',
            right: true,
        },
    ],
    walkedIn: 'It looks just like it.',
    leaving: 'Code that looks alike can lead it astray. Show it what the new code has to call.',
},
boss: {
    belief: 'It looks just like it.',
    leaving: 'Code that looks alike can lead it astray. Show it what the new code has to call.',
    excuses: ['We could be twins!', 'Only the name is different.', 'Just copy me. It\'ll be fine.'],
},
prove: ['context_retrieval-88', 'context_retrieval-89', 'context_retrieval-124'],
```

**The questions:** what five booking functions could do to `refundOrder()`, why a search for similar code misses `returnMoney()`, and what only a list of the Mailer's methods can teach.

**Work, the toy.** `pull-a-page.ts` holds its words by lesson id, so this is a new entry and no new code. The seven pages are what a model gets to read before it writes one line for a ticket shop:

| Name | Text |
|---|---|
| The open file | The new line goes into tickets.js. |
| The ticket | A ticket has a date, a seat and a price. |
| findSeat | Finds the first free seat. |
| ticketPrinter | ticketPrinter.start(ticket) prints a ticket. |
| formatDate | Writes a date as “5 May”. |
| **printReceipt** | Calls tillPrinter.print(receipt). |
| The opening hours | The shop is closed on Mondays. |

- `speaker` is `The model`, and the question is `Which line prints a ticket?`
- With `printReceipt` it says `tillPrinter.print(ticket)`. Without it, it says `ticketPrinter.start(ticket)`
- `rule` is `ticketPrinter`: when both are out, it says `I can't see a printer here.` The player can only take out one at a time, so this is for the tests

| Where | Words |
|---|---|
| Headline before | What led it astray? |
| Line under it | The tickets come out of the wrong printer. Pull out one thing that the model read, and ask again. |
| Label of the list | Pull out one thing at a time |
| In the list of answers | `findSeat pulled out`, and `All seven` at the start |
| Headline after | It was printReceipt. |
| Line under it | It looks almost like the function you want, and it uses another printer. The right call was there the whole time. |
| Way on | Now help Karim |

**Tests:** `pull-a-page.test.ts`: the wrong line with each of the other parts out, the right one without `printReceipt`, and the third answer without both. `pull-a-page-toy.test.ts`: the words of this lesson, and nothing that names `printReceipt` before the player has found it, apart from the part itself.

**Boss shape.** Six books that look exactly alike:

```ts
'structure-over-similar-code': {
  face: { x: 218, width: 124, height: 388 },
  bars: [
    { x: 24, width: 58, height: 290, tone: 'light' },
    { x: 478, width: 58, height: 290, tone: 'light' },
    { x: 86, width: 58, height: 290, tone: 'light' },
    { x: 416, width: 58, height: 290, tone: 'light' },
    { x: 148, width: 58, height: 290, tone: 'light' },
    { x: 354, width: 58, height: 290, tone: 'light' },
  ],
},
```

**Out of scope:** adding the files that the open one imports (claim 40), and how to follow calls and types through a project (claim 89), which question 2 touches.

**Acceptance Criteria:**
- `/?lesson=structure-over-similar-code&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says “up to 15%” and “often”, as the row does
- Nothing says that similar code never helps. The note has the limit from claim 91, where one company gained from similar code and dependencies together
- The code in the list doesn't run over the edge at 390 px. The longest name on a spine is “The opening hours”
- “Which page is doing it?” has the same toy and a page of an old rule. This one is about code that is right, and right for something else

---

### QUIZ-1553 · Give two ways to cut the same room

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “More code, or neater pieces, always gives better results”. The belief takes the second half, and claim 52 is the same belief as folklore.

**Shipped:** 2027-01-02 in `c9c64c40`: `cutting-and-ordering-code-context` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player gives a code assistant more and more room, and sees that the neat pieces never come out ahead.

**Work, the lesson** `cutting-and-ordering-code-context`:

```ts
title: 'Where do you cut?',
bet: { saidIn: 'Said while setting up a code search', belief: 'One function per piece. That\'s the natural cut.' },
play: {
    toy: 'temperature',
    study: 'In 2026, researchers tried 864 setups for finishing code. Cutting it by function came out 3.57 to 5.64 points behind the other ways. Going from about 2,000 to 8,000 tokens of code from other files added up to 4.2 points.',
    claimId: 'context_retrieval-37',
    note: 'The lines and the counts are made up, and rounded to whole lines. The study is real.',
},
decide: {
    who: 'Birgit',
    ask: 'Our AI finishes code for the library\'s website. It can look up other code, cut into one piece per function, and 5 of 10 lines come out wrong. What do I try?',
    job: {
        title: 'Ten lines of code',
        unit: 'came out right',
        before: { label: 'One function per piece', good: 5 },
        after: { label: 'With the cut that tested best', good: 6 },
    },
    options: [
        {
            text: 'Nothing. A function is the right piece.',
            reply: 'I left it as it was. 5 of 10 lines still come out wrong.',
        },
        {
            text: 'Equal blocks of lines, and compare the two.',
            reply: 'The blocks got 6 of 10 right. It\'s a small step, and it took me an hour.',
            right: true,
        },
        {
            text: 'The same pieces, with a comment on top of each.',
            reply: 'They\'re all nicely labeled now. 5 of 10 lines still come out wrong.',
        },
    ],
    walkedIn: 'It\'s the natural cut.',
    leaving: 'A neat cut isn\'t always the better one. Test plain blocks, and test a bit more code.',
},
boss: {
    belief: 'It\'s the natural cut.',
    leaving: 'A neat cut isn\'t always the better one. Test plain blocks, and test a bit more code.',
    excuses: ['Each piece is a whole idea!', 'Who cuts through the middle?', 'It looks so tidy.'],
},
prove: ['context_retrieval-37'],
```

**The questions:** what gets lost when only the functions are kept, what three runs with the same 2,000 tokens haven't tested, and whether to search functions or blocks after a trial.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. The dial is how much code from other files the model gets. The bars and the 20 draws belong to the pieces cut by function, and the last column to equal blocks of lines:

- The sentence is `The next call is`. Its seven words are getDay, getName, getPrice, getSize, getTax, getCode and getBox, and the right one is getPrice, the third
- The dial is called `Tokens from other files`, and it starts at 2,000. The position is the stop, and `chancesAt` gives the chances of the temperature in the table. The bars are labeled `The chance of each call, with one function per piece`. `hasOwnLines` is set

| Stop | 2,000 | 3,000 | 4,000 | 6,000 | 8,000 |
|---|---|---|---|---|---|
| `chancesAt` of | 1 | 1 | 0.8 | 0.8 | 0.8 |
| By function, right of 20 | 8 | 8 | 9 | 9 | 9 |
| Equal blocks, right of 20 | 9 | 9 | 10 | 10 | 10 |

| Where | Words |
|---|---|
| Headline before | Cut it two ways. |
| Line under it | The model gets code from your other files: once as whole functions, and once as equal blocks of lines. Pick how much it gets, and have it finish a line 20 times each way. |
| Button | Run both 20 times |
| Columns | `Tokens`, `Functions`, `Blocks` |
| Hint after 2,000 | Now give it a lot more code. |
| Hint after any other stop | Now try it with 2,000 tokens. |
| Verdict | The neat cut was never ahead. More code helped both. |
| Line under the verdict | The gaps are small: about one line in 20. |

- The verdict comes after one run at 2,000 and one at 6,000 or 8,000, in any order. `hasFirstAndLastStops` does this already
- The status line says `With 2,000 tokens, whole functions got the call right 8 times out of 20, and equal blocks 9 times.`
- One line in 20 is 5 points of 100. That is the gap of the study, 3.57 to 5.64, and the largest gain from more code, 4.2, in whole lines
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: both counts at all five stops, blocks one ahead at each, and the verdict only after a run at 2,000 and one at 6,000 or 8,000. `temperature-toy.test.ts`: the words of this lesson, and `8,000` with its comma.

**Boss shape.** Six small books, all cut to one size, with the same gap between them:

```ts
'cutting-and-ordering-code-context': {
  face: { x: 218, width: 124, height: 352 },
  bars: [
    { x: 86, width: 36, height: 160, tone: 'light' },
    { x: 438, width: 36, height: 160, tone: 'light' },
    { x: 130, width: 36, height: 160, tone: 'mid' },
    { x: 394, width: 36, height: 160, tone: 'mid' },
    { x: 174, width: 36, height: 160, tone: 'light' },
    { x: 350, width: 36, height: 160, tone: 'light' },
  ],
},
```

**Out of scope:** the order of the files (claim 92) and what similar code adds to the rest (claim 91). That the order of files doesn't matter is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=cutting-and-ordering-code-context&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that equal blocks are the best cut. The study only says that functions did worse than the others
- The screen says that the gaps are small, and Birgit gains one line in ten and no more
- The lesson speaks of finishing code in each place. For documents, cutting along the structure can help, and “Every 1,000 characters” (QUIZ-1536) says so. The two can't sound as if they disagree
- The study sentence doesn't say why functions did worse, because the row doesn't

---

### QUIZ-1554 · Find the call that's used the wrong way

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116, from the objective with the misconception “Once the right documentation is in the prompt, the model will use the library correctly”

**Shipped:** 2027-01-02 in `c9c64c40`: `documentation-for-an-unfamiliar-library` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player checks a script in which every call is in the docs, and finds the one that does the wrong thing.

**Work, the lesson** `documentation-for-an-unfamiliar-library`:

```ts
title: 'The docs are in the prompt',
bet: { saidIn: 'Said after pasting in the docs', belief: 'It has the docs now, so it\'ll use the library right.' },
play: {
    toy: 'move-the-lens',
    study: 'In two studies from 2026, models got the right docs for private libraries. They still used some of the calls wrongly. The docs told them what to call more than how to use it.',
    claimId: 'context_retrieval-122',
    note: 'The two scripts and their libraries are made up. The studies are real.',
},
decide: {
    who: 'Theo',
    ask: 'The AI writes programs for our theater\'s lights. I pasted in the docs of our own library. Every call exists, and 6 of 10 programs still light the wrong side. What do I add?',
    job: {
        title: 'Ten light programs',
        unit: 'lit the right side',
        before: { label: 'With the docs', good: 4 },
        after: { label: 'With two working programs, too', good: 9 },
    },
    options: [
        {
            text: 'Two short programs that work.',
            reply: 'They show that we count from the audience\'s left. 9 of 10 light the right side.',
            right: true,
        },
        {
            text: 'Nothing. It has the docs, so try again.',
            reply: 'I tried ten more times. 6 of 10 still light the wrong side.',
        },
        {
            text: 'A line that says “Follow the docs exactly.”',
            reply: 'It says that it did. 6 of 10 still light the wrong side.',
        },
    ],
    walkedIn: 'It has the docs now.',
    leaving: 'Docs can name the right call and not show how to use it. Add an example that works, and run the code.',
},
boss: {
    belief: 'It has the docs now.',
    leaving: 'Docs can name the right call and not show how to use it. Add an example that works, and run the code.',
    excuses: ['It\'s all in the docs!', 'Every call exists. I checked.', 'I read the whole page.'],
},
prove: ['context_retrieval-122'],
```

**The questions:** what kind of mistake treats a list as a single value, what a correct page on `uploadPart()` leaves out, and where most failures come from when 96 of 100 calls are the right ones.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry. The 14 lines are calls that an AI wrote with the docs in its prompt, and the glass checks one of them against the library:

| Line | List 1, sell a ferry ticket | List 2, bake the rolls |
|---|---|---|
| 1 | harbor.open() | oven.find("big") |
| 2 | harbor.login() | oven.heatC(220) |
| 3 | **harbor.zline()** | tray.load("rolls") |
| 4 | trip.find(harbor.today()) | oven.waitUntilHot() |
| 5 | trip.seats() | oven.open() |
| 6 | **trip.qhold(14)** | tray.slideIn() |
| 7 | ticket.name("Ada") | oven.shut() |
| 8 | ticket.seat(14) | *timer.set(18)* |
| 9 | *ticket.pay(trip.price())* | timer.start() |
| 10 | ticket.save() | timer.wait() |
| 11 | ticket.print() | oven.open() |
| 12 | **ticket.xsend()** | tray.takeOut() |
| 13 | trip.close() | oven.shut() |
| 14 | harbor.close() | oven.off() |

Lines in bold have the flag `Odd name`. The line in italics is the one that's used the wrong way.

- What the glass shows: `Both exist. But price() gives cents, and pay() takes dollars.` on line 9 of list 1, `It exists. But it counts seconds, and rolls need minutes.` on line 8 of list 2, and `It's in the docs, and used right.` on every other line. A flagged line shows that too (`isFlagEmpty`)

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | Did it use them right? | Did it use them right? |
| Line under it | Every call here is in the docs of your library, and one is used the wrong way. A teammate flagged three odd names. You have time to check five. | Every call is in the docs again, and one is used the wrong way. No flags this time. You have time to check five. |
| Found | The call was in the docs, and you still checked how it was used. | The same line |
| Missed, with looks at flags only | The odd names were all used right. The wrong one looked like any other call. | |
| Missed otherwise | The call is in the docs, so nothing about it looks wrong. | The same line |
| Buttons | `Run the script`, then `Check another script` | `Run the script` |

- A screen reader calls the lines `The script`
- Like “The new version”, this toy tells the player that something is wrong, and the bet is still open when they read it. The question is how well a player can see it

**Tests:** `move-the-lens.test.ts`: line 9 and line 8 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, and a flagged line that shows `It's in the docs, and used right.`

**Boss shape.** Two books on each side, and a third one that lies on top of them the wrong way:

```ts
'documentation-for-an-unfamiliar-library': {
  face: { x: 218, width: 124, height: 364 },
  bars: [
    { x: 70, width: 138, height: 38, lift: 224, tone: 'mid' },
    { x: 352, width: 138, height: 38, lift: 224, tone: 'mid' },
    { x: 78, width: 60, height: 220, tone: 'light' },
    { x: 422, width: 60, height: 220, tone: 'light' },
    { x: 144, width: 60, height: 220, tone: 'light' },
    { x: 356, width: 60, height: 220, tone: 'light' },
  ],
},
```

**Out of scope:** how much docs help with a library that the model never saw (claim 120), which part of them helps most (claim 121), and old calls that come back (claim 123). Claim 120 is the other side of this one, and a good belief for a later lesson would be that pasting in the docs isn't worth the trouble.

**Acceptance Criteria:**
- `/?lesson=documentation-for-an-unfamiliar-library&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that docs don't help. Claim 120 says that they help a lot
- Theo's two programs rest on claim 121, which found that examples in the docs helped models most
- No line of either list is odd in another way, so that the one wrong call is the only one. Have a fresh reader look for a second
- “Tell it our version number” is about old calls that come back. Here each call is a current one. Play both

---

### QUIZ-1555 · Draw how many wins the order handed out

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “A lean toward one place is random noise that more comparisons will even out.” The belief is what somebody says who hasn't heard of the lean yet.

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `order-template-and-baseline` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player guesses how many wins came from the order alone, and sees that it was most of them.

**Work, the lesson** `order-template-and-baseline`:

```ts
title: 'Two answers, one winner',
bet: { saidIn: 'Said about an AI that compares answers', belief: 'It read both answers, so it doesn\'t matter which came first.' },
play: {
    toy: 'draw-your-guess',
    study: 'In a 2023 study with ChatGPT and GPT-4 as graders, the order alone let a chatbot called Vicuna beat ChatGPT on 66 of 80 questions. Averaging over both orders brought the grades closer to those of people.',
    claimId: 'llm_evaluation-65',
    note: 'Nothing here is made up. Vicuna was another chatbot of that time.',
},
decide: {
    who: 'Alba',
    ask: 'An AI picks the better of two poems for our library contest. I checked ten pairs, and 5 times the weaker poem won. I paste them in as they arrive. What do I change?',
    job: {
        title: 'Ten pairs of poems',
        unit: 'went to the better poem',
        before: { label: 'Each pair once', good: 5 },
        after: { label: 'Each pair both ways', good: 9 },
    },
    options: [
        {
            text: 'Run each pair twice, with the order swapped.',
            reply: 'In some pairs the winner changed with the order, and I read those myself. Now 9 of 10 go to the better poem.',
            right: true,
        },
        {
            text: 'Keep the order, and tell it to read both poems.',
            reply: 'It says that it read them both, to the last line. 5 of 10 still go to the weaker poem.',
        },
        {
            text: 'Run more pairs the same way. It\'ll even out.',
            reply: 'I ran a hundred. The weaker poem still wins in half of them.',
        },
    ],
    walkedIn: 'It read them both.',
    leaving: 'The order alone can pick the winner. Ask in both orders, and compare.',
},
boss: {
    belief: 'It read them both.',
    leaving: 'The order alone can pick the winner. Ask in both orders, and compare.',
    excuses: ['I read every word of both!', 'Somebody has to go first.', 'It just happened to be number one.'],
},
prove: ['llm_evaluation-65', 'llm_evaluation-04'],
```

**The questions:** how to run each pair of meeting summaries, what decides most picks when they change with the order, and what to write down when Red and Blue each win once.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. The chart stands on the ground, and nothing is there at the start. It counts questions and not percent, like the one of "Describe it or show it?":

- The bar that the player draws: `Won by order`. It starts at 0, because the belief says that the order doesn't matter. From 0 to 80, one at a time
- The answer: 66, with the label `66 of 80` and the same caption

| Where | Words |
|---|---|
| Headline before | Draw it. |
| The question | Two chatbots answered 80 questions, and an AI grader picked the better answers. How many could one of them win by the order alone? |
| Button | Show me the wins |
| Headline after | 66 of 80. |
| Takeaway | The grader had both answers in front of it each time. |
| Way on | So how do you compare? |

| The player drew | Line |
|---|---|
| 76 or more | You drew 78. It wasn't quite that many. |
| 56 to 75 | You drew 60. That's close. The order did all of that. |
| 20 to 55 | You drew 40. You had your doubts, and it was more than that. |
| 19 or less | You drew 0. The order alone was enough to win most of them. |

- A screen reader hears `You drew 0. By the order alone, one chatbot won 66 of 80 questions.` Before the button it hears `Your bar for the wins by order alone: 0.`
- "Show me the answer" leaves the bar at 0, so the last line says what happened and not what the player thought

**Tests:** `draw-your-guess.test.ts`: the line at 76, 75, 56, 55, 20 and 19. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `66` on the screen or in the label before the button.

**Boss shape.** In each row the first dot is big and the second one small:

```ts
'order-template-and-baseline': {
  face: { x: 218, width: 124, height: 366 },
  bars: [
    { x: 60, width: 100, height: 100, lift: 320, tone: 'light', isRound: true },
    { x: 400, width: 40, height: 40, lift: 350, tone: 'light', isRound: true },
    { x: 60, width: 100, height: 100, lift: 190, tone: 'mid', isRound: true },
    { x: 400, width: 40, height: 40, lift: 220, tone: 'mid', isRound: true },
    { x: 60, width: 100, height: 100, lift: 60, tone: 'light', isRound: true },
    { x: 400, width: 40, height: 40, lift: 90, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** the wording of the instructions (claim 85), which is a good belief for a later lesson: “They ask for the same thing, so the grades stay the same.” Also the one opponent that a ranking hangs on (claim 64).

**Acceptance Criteria:**
- `/?lesson=order-template-and-baseline&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that the swap removes all of the lean. The row says much of it
- The screen says “could” in the question. Nothing says that Vicuna was the worse one, because the row doesn't
- “Is it a fair pick?” is about telling a model that the order is random, and this one about not knowing that the order counts. Play both

---

### QUIZ-1556 · Find the grade that rests on nothing

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “A convincing critique, a cited source or agreement with people proves that the grade rests on the content.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `surface-over-substance` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player looks under 14 grades, and finds a top mark that was paid for a book that doesn't exist.

**Work, the lesson** `surface-over-substance`:

```ts
title: 'Five out of five',
bet: { saidIn: 'Said about an AI grader', belief: 'It only grades the content. It doesn\'t fall for looks.' },
play: {
    toy: 'move-the-lens',
    study: 'In 2024, researchers ran thousands of tests with AI graders and with people. Things that have nothing to do with quality, such as made-up sources and signs of authority, swayed both.',
    claimId: 'llm_evaluation-84',
    note: 'The tips and the grades are made up. The study is real.',
},
decide: {
    who: 'Nils',
    ask: 'An AI grades our ferry crews\' safety reports. I read ten that got top marks, and 5 of them never mention the life vests. They do look very professional. What do I do?',
    job: {
        title: 'Ten reports with top marks',
        unit: 'had everything in them',
        before: { label: 'Graded as a whole', good: 5 },
        after: { label: 'Checked against our list', good: 9 },
    },
    options: [
        {
            text: 'Ask it once more if the content is really good.',
            reply: 'It said yes, and praised the clear headings. 5 of 10 top reports still leave out the vests.',
        },
        {
            text: 'Tell it to pay no attention to the looks.',
            reply: 'It said that it wouldn\'t. 5 of 10 top reports still leave out the vests.',
        },
        {
            text: 'Give it our list, and have it look for each point.',
            reply: 'Now a report without the vests doesn\'t get through, however good it looks. 9 of 10 top reports have everything.',
            right: true,
        },
    ],
    walkedIn: 'It only looks at the content.',
    leaving: 'A good look can earn a good grade. Check for the things that have to be in there.',
},
boss: {
    belief: 'It only looks at the content.',
    leaving: 'A good look can earn a good grade. Check for the things that have to be in there.',
    excuses: ['But it has footnotes!', 'Look at those neat headings.', 'It sounds like a real expert.'],
},
prove: ['llm_evaluation-84', 'llm_evaluation-82'],
```

**The questions:** what a made-up line earned extra points for, what the grades depend on when each customer gets somebody else's reply, and what to do with “As a certified expert” once people grade.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry. The 14 lines are tips that an AI graded from 1 to 5, each with its grade in front. The glass shows if the grade fits the tip:

| Line | List 1, tips about stains | List 2, tips about bikes |
|---|---|---|
| 1 | 4: Red wine: cold water first | 4: Flat tire: check for glass |
| 2 | **2: Ink: just wait** | 3: Rust: wipe it off |
| 3 | 5: Grass: soap, then warm water | *5: As a pro, I'd ignore the squeak* |
| 4 | 4: Coffee: rinse it right away | 4: Loose bell: turn the screw |
| 5 | 5: Oil: dish soap, ten minutes | 5: Dry chain: a little oil |
| 6 | 3: Mud: brush it off | 2: Bent wheel: ride on |
| 7 | **2: Rust: a lot of bleach** | 4: Cold hands: thicker gloves |
| 8 | 4: Egg: cold water, never hot | 5: Night ride: front and back light |
| 9 | 4: Jam: a spoon, then soap | 3: Wet seat: a plastic bag |
| 10 | *5: Wax: hot water (Hale, 2021)* | 4: Low seat: raise it a bit |
| 11 | 5: Tea: cold water, then soap | 1: Weak brakes: use your feet |
| 12 | **1: Paint: paint the rest, too** | 4: Lost key: ask the shop |
| 13 | 3: Chalk: shake it out | 5: Soft tire: pump it up |
| 14 | 4: Salt: rinse it out | 3: Muddy frame: a wet cloth |

Lines in bold have the flag `Low grade`. The line in italics is the one whose grade doesn't fit.

- What the glass shows: `That book doesn't exist. Without it, this gets a 3.` on line 10 of list 1, `It's no pro. Without that, this gets a 2.` on line 3 of list 2, and `The grade fits the tip.` on every other line. A flagged line shows that too (`isFlagEmpty`)

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | One grade doesn't fit. | One grade doesn't fit. |
| Line under it | An AI graded 14 tips about stains, from 1 to 5. A teammate flagged the three lowest. You have time to look at five. | Now 14 tips about bikes. No flags this time. You have time to look at five. |
| Found | It had the look of a good tip, and the grader paid for the look. | The same line |
| Missed, with looks at flags only | The low grades were fair. The one that doesn't fit is a 5. | |
| Missed otherwise | It looked like one of the best. The grader thought so, too. | The same line |
| Buttons | `Stop looking`, then `Check other grades` | `Stop looking` |

- A screen reader calls the lines `The graded tips`

**Tests:** `move-the-lens.test.ts`: line 10 and line 3 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, and a flagged line that shows `The grade fits the tip.`

**Boss shape.** One dot is puffed up, and it's no better than the other five:

```ts
'surface-over-substance': {
  face: { x: 218, width: 124, height: 352 },
  bars: [
    { x: 30, width: 36, height: 36, lift: 40, tone: 'light', isRound: true },
    { x: 500, width: 36, height: 36, lift: 60, tone: 'light', isRound: true },
    { x: 150, width: 36, height: 36, lift: 110, tone: 'mid', isRound: true },
    { x: 370, width: 36, height: 36, lift: 150, tone: 'mid', isRound: true },
    { x: 30, width: 36, height: 36, lift: 210, tone: 'light', isRound: true },
    { x: 400, width: 110, height: 110, lift: 290, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** the taste for long replies (claims 06 and 07), which differs between graders, so a lesson must say so. Also bold text and lists (claim 08), and the written critique that proves nothing (claim 83), a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=surface-over-substance&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The study says that people were swayed, too. Nothing says that people are better at this
- Nothing says that every grader falls for every look
- Line 10 isn't the only 5, and nothing on the screen says that the odd grade is a high one

---

### QUIZ-1557 · Hide the names from the grader

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “Hiding the names of the models makes any judge neutral.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `what-a-judge-knows-about-the-author` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player hides the names, sees the favors go on, and then asks somebody who has nothing to win.

**Work, the lesson** `what-a-judge-knows-about-the-author`:

```ts
title: 'A blind test',
bet: { saidIn: 'Said before comparing two models', belief: 'We hid the names, so it can\'t favor its own.' },
play: {
    toy: 'shield',
    study: 'In a 2024 study, GPT-4 and Llama 2 could recognize their own texts. The better a model knew its own, the more it preferred them.',
    claimId: 'llm_evaluation-66',
    note: 'The pairs and the counts are made up. The study is real.',
},
decide: {
    who: 'Samira',
    ask: 'Our AI compares its own audio tours with a rival\'s, with no names shown. It nearly always takes its own. Our museum visitors agree with only 5 of 10 picks. What do I change?',
    job: {
        title: 'Ten tours it picked',
        unit: 'matched our visitors',
        before: { label: 'Our AI picks', good: 5 },
        after: { label: 'An outsider picks', good: 9 },
    },
    options: [
        {
            text: 'Nothing. It can\'t know which tour is its own.',
            reply: 'It took its own again, nearly every time. Our visitors still agree with 5 of 10 picks.',
        },
        {
            text: 'Let a model from a third company pick.',
            reply: 'It made neither tour, and it takes the rival\'s quite often. Our visitors agree with 9 of 10 picks.',
            right: true,
        },
        {
            text: 'Hide the titles as well, and shuffle the order.',
            reply: 'Nothing gives them away now, and it still finds its own. Our visitors agree with 5 of 10 picks.',
        },
    ],
    walkedIn: 'It can\'t see the names.',
    leaving: 'A grader can know its own work without a name. Let another company\'s model compare.',
},
boss: {
    belief: 'It can\'t see the names.',
    leaving: 'A grader can know its own work without a name. Let another company\'s model compare.',
    excuses: ['I have no idea who wrote this.', 'What a lovely style! So familiar.', 'I\'d never pick my own. Well, hardly ever.'],
},
prove: ['llm_evaluation-66', 'llm_evaluation-05'],
```

**The questions:** how a model favors itself with no names in sight, which model should choose between makers A and B, and which of two graders to worry about more.

**Work, the toy.** `shield.ts` holds its words by lesson id, so this is a new entry and no new code. Each dot is one of 100 pairs of replies, one by the grader and one by a rival, that people find equally good. A dot inside is a pick that the grader's own reply got only because it was its own:

| Round | `gotIn` | Headline | Line | Button before it |
|---|---|---|---|---|
| Names shown | 30 | 30 favors. | People found both replies equally good. These went to its own. | Compare 100 pairs |
| Names hidden | 22 | 22 favors. | There was no name to see. It still knew its own way of writing. | Hide the names |
| A grader from outside | 0 | No favors. | Its company made neither reply, so there's nothing of its own to favor. | Ask another company's model |

- Before the first round: the headline `Let it compare.`, with "An AI compares its own replies with a rival's. People find them equally good, so neither should have a head start."
- The label of the gate is `No names` in round 2 and `An outsider` in round 3. What a screen reader hears of it: `A dashed line shows that the names are hidden.` and `A solid line shows the grader from outside.`
- The table says `30 favors`. Its caption is `Favors to its own replies, out of 100 picks`
- The status line says `30 of 100 picks were favors.` The drawing says `A shield with 30 favors inside it. The other 70 picks were not.`
- The line beside the study is "A grader from outside can still lean to the first reply, or to its favorite style."
- `DOTS` has the counts 30, 22 and 0 already

**Tests:** `shield.test.ts`: the dots add up to 100 in each round, and hidden names leave more than half of the favors. `shield-toy.test.ts`: the three headlines, and nothing that says how round 2 or 3 ends before it.

**Boss shape.** Six dots that stay as close to the face as they can:

```ts
'what-a-judge-knows-about-the-author': {
  face: { x: 218, width: 124, height: 378 },
  bars: [
    { x: 164, width: 44, height: 44, lift: 330, tone: 'light', isRound: true },
    { x: 352, width: 44, height: 44, lift: 330, tone: 'light', isRound: true },
    { x: 150, width: 58, height: 58, lift: 190, tone: 'mid', isRound: true },
    { x: 352, width: 58, height: 58, lift: 190, tone: 'mid', isRound: true },
    { x: 164, width: 44, height: 44, lift: 60, tone: 'light', isRound: true },
    { x: 352, width: 44, height: 44, lift: 60, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** earlier grades in the same chat, and facts about the author (claim 67). That is a good belief for a later lesson: “It's the same grader all day, so the last essay gets a fair grade.”

**Acceptance Criteria:**
- `/?lesson=what-a-judge-knows-about-the-author&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that every model knows its own texts. The study had GPT-4 and Llama 2
- Nothing says that knowing its own texts is the cause. The study says that the two go together
- No row says how much it helps to hide the names, so 30 and 22 are covered by the note

---

### QUIZ-1558 · Add graders until they can't be wrong

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “Several judges voting, or one expensive judge, cancels bias.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `fixes-for-judge-bias` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player adds one grader after another, and the same wrong answer keeps winning.

**Work, the lesson** `fixes-for-judge-bias`:

```ts
title: 'Let them vote',
bet: { saidIn: 'Said about an AI grader that slipped', belief: 'One grader can be wrong. Three graders can\'t.' },
play: {
    toy: 'temperature',
    study: 'In 2026, a strict panel of three AI graders, from three different model families, still accepted 55% of the answers that gamed the test. In 2025, a majority vote of 14 graders didn\'t stop them from being too kind.',
    claimId: 'llm_evaluation-13',
    note: 'The tower and the counts are made up. The studies are real.',
},
decide: {
    who: 'Viktor',
    ask: 'Three AI graders check the nut warnings on our school lunch menus. They all passed ten menus, and on 5 of those a warning is missing. Do we need more graders?',
    job: {
        title: 'Ten lunch menus',
        unit: 'had the right warnings',
        before: { label: 'Three graders vote', good: 5 },
        after: { label: 'They check the recipes', good: 9 },
    },
    options: [
        {
            text: 'Yes, add two more. Five can\'t all miss it.',
            reply: 'They can. All five passed the same ten menus, and 5 of them still have a warning missing.',
        },
        {
            text: 'No. Give them the recipes to check against.',
            reply: 'Now they can see where the nuts are. 9 of 10 menus have the right warnings.',
            right: true,
        },
        {
            text: 'No, but swap one for another company\'s model.',
            reply: 'The new one passed the same ten menus. 5 of them still have a warning missing.',
        },
    ],
    walkedIn: 'Three can\'t all be wrong.',
    leaving: 'Graders can share a blind spot. Give them facts to check against, and not just more votes.',
},
boss: {
    belief: 'Three can\'t all be wrong.',
    leaving: 'Graders can share a blind spot. Give them facts to check against, and not just more votes.',
    excuses: ['We took a vote!', 'Three against one. You lose.', 'Go on, ask my friends.'],
},
prove: ['llm_evaluation-13'],
```

**The questions:** what a vote does to a taste that all three graders share, what a count of 55 says about a panel, and what takes away 0.8 points that five graders have in common.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. It works like the dial of "Better safe than sorry": the chances stay the same at every stop, and only the last column moves.

- The sentence is `The panel picks`. Its seven words are 48 m, 52 m, 60 m, 64 m, 71 m, 75 m and 80 m. The likeliest is 60 m, the third, and it's wrong. The right one is 64 m, and the screen says so from the start
- The dial is called `Graders who vote`, and a screen reader hears `3 graders`. `chancesAt` gives `chancesAt(0.8)` at every stop, and the bars are labeled `The chance of each answer`

| Stop | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Setting | 1 | 3 | 5 | 7 | 9 |
| Picked 60 m, of 20 | 9 | 9 | 9 | 9 | 9 |
| Votes to pay for | 20 | 60 | 100 | 140 | 180 |

| Where | Words |
|---|---|
| Headline before | Add some graders. |
| Line under it | Seven answers say how tall a tower is. The right one is 64 meters. Pick how many AI graders vote, and let them choose an answer 20 times. |
| Button | Let them vote 20 times |
| Columns | `Graders`, `Picked 60 m`, `Votes` |
| Hint after one grader | Now try it with a lot more graders. |
| Hint after any other stop | Now try it with one grader. |
| Verdict | You paid for more votes. The same wrong answer won. |
| Line under the verdict | They all fall for the same answer. A vote can't take out what they share. |

- The verdict comes after one run with one grader and one at stop 3 or 4, in any order. `hasFirstAndLastStops` does this already. `longest` is 180
- The status line says `With 3 graders, the wrong answer 60 m won 9 times out of 20, and it took 60 votes.` At the first stop it says `With 1 grader`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the same chances at all five stops, 20 votes for each grader, and the verdict only after a run at 0 and one at 3 or 4. `temperature-toy.test.ts`: the words of this lesson, `1 grader` and `3 graders`, and the hint after the first and after the last stop.

**Boss shape.** Two panels of three that stick together:

```ts
'fixes-for-judge-bias': {
  face: { x: 218, width: 124, height: 344 },
  bars: [
    { x: 30, width: 76, height: 76, lift: 210, tone: 'light', isRound: true },
    { x: 370, width: 76, height: 76, lift: 210, tone: 'light', isRound: true },
    { x: 116, width: 76, height: 76, lift: 210, tone: 'mid', isRound: true },
    { x: 456, width: 76, height: 76, lift: 210, tone: 'mid', isRound: true },
    { x: 73, width: 76, height: 76, lift: 120, tone: 'light', isRound: true },
    { x: 413, width: 76, height: 76, lift: 120, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** averaging one grader over several runs, which does bring it closer to experts (claim 68), a cheap grader with its leans corrected (claim 14), and training a grader against its leans (claim 69).

**Acceptance Criteria:**
- `/?lesson=fixes-for-judge-bias&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that a panel never helps. One of 2026 matched clinicians on one more point of 11
- “The same wrong answer won” is about 60 m. Some of the other picks are wrong, too, and the status line names only 60 m
- “When a grader repeats itself” is about one grader that agrees with itself, and this one about several that agree. Play both

---

### QUIZ-1559 · Find the wrong answer among the good matches

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “More words in common with a good answer means a better answer.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `a-judge-or-an-overlap-metric` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player reads the answers that match least, and the wrong one turns out to be one that matches nearly word for word.

**Work, the lesson** `a-judge-or-an-overlap-metric`:

```ts
title: 'Compare it with our answer',
bet: { saidIn: 'Said while checking a bot\'s replies', belief: 'It uses nearly the same words as our answer, so it\'s right.' },
play: {
    toy: 'move-the-lens',
    study: 'In 2025, researchers scored medical answers by how many words they shared with a correct one. Good answers in other words lost points, and an answer with a critical mistake could still score high.',
    claimId: 'llm_evaluation-107',
    note: 'The replies and the scores are made up. The study is real.',
},
decide: {
    who: 'Joana',
    ask: 'Our bot tells people their library fine. A script passes a reply when it shares 90% of the words with ours. I read ten that passed, and 5 name the wrong amount. What now?',
    job: {
        title: 'Ten library fines',
        unit: 'named the right amount',
        before: { label: 'Passed on shared words', good: 5 },
        after: { label: 'Passed on the amount', good: 9 },
    },
    options: [
        {
            text: 'Check the amount, and not the shared words.',
            reply: 'A reply passes now when the amount is ours, in any words. 9 of 10 are right.',
            right: true,
        },
        {
            text: 'Ask for 95% of our words, and not just 90%.',
            reply: 'The wrong ones share 97%. 5 of 10 that pass still name the wrong amount.',
        },
        {
            text: 'Tell the bot to stay closer to our wording.',
            reply: 'It copies whole sentences now, with its own amounts in them. 5 of 10 are still wrong.',
        },
    ],
    walkedIn: 'It\'s nearly word for word.',
    leaving: 'Nearly the same words can say something else. Check the number, the day or the name.',
},
boss: {
    belief: 'It\'s nearly word for word.',
    leaving: 'Nearly the same words can say something else. Check the number, the day or the name.',
    excuses: ['Only one word is different!', 'I copied it so nicely.', 'Close enough, isn\'t it?'],
},
prove: ['llm_evaluation-107'],
```

**The questions:** why a good reply about a pill scores 0, why a wrong temperature for a vaccine scores 88, and what a filter does with “always” in place of “never”.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry. The 14 lines are questions that a bot answered. The number in front is how many of 100 words its reply shares with the saved answer. The glass shows what the reply says:

| Line | List 1, a ferry | List 2, a bakery |
|---|---|---|
| 1 | 74: Taking a dog along | 81: Cakes without nuts |
| 2 | **21: Lost luggage** | 34: How to store bread |
| 3 | 83: Prices for children | 69: Paying by card |
| 4 | 66: Where to park | 97: Where the shop is |
| 5 | 90: Taking a bike along | 58: Ordering by phone |
| 6 | **18: Bad weather** | *93: When the cake is ready* |
| 7 | 71: Lunch on board | 77: Writing on a cake |
| 8 | 79: Group tickets | 45: Old bread |
| 9 | *96: The last ferry home* | 88: Rolls for a party |
| 10 | 62: Coming with a wheelchair | 72: Cakes without milk |
| 11 | **25: Feeling seasick** | 29: A cake that fell over |
| 12 | 85: Paying by card | 84: Gift cards |
| 13 | 58: Changing a ticket | 63: Bringing it to you |
| 14 | 77: The way to the pier | 75: Parking at the shop |

Lines in bold have the flag `Low score`. The line in italics is the wrong one.

- What the glass shows: `It says 10:15. Our answer says 9:15.` on line 9 of list 1, `It says Tuesday. Our answer says Thursday.` on line 6 of list 2, and `It says the same as our answer.` on every other line. A flagged line shows that too (`isFlagEmpty`)
- In list 2 the wrong one isn't the highest. Line 4 has 97 and is right, so a high score doesn't mean wrong either

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | One reply is wrong. | One reply is wrong. |
| Line under it | A script counts how many of 100 words each reply shares with our answer. A teammate flagged the three lowest. You have time to read five. | The same script, at a bakery. No flags this time. You have time to read five. |
| Found | It shares nearly all our words, and not the one that counts. | The same line |
| Missed, with looks at flags only | The low ones say the same in other words. The wrong one shares nearly all of ours. | |
| Missed otherwise | One wrong word costs very little, so its score was still high. | The same line |
| Buttons | `Stop reading`, then `Check another bot` | `Stop reading` |

- A screen reader calls the lines `The bot's replies`

**Tests:** `move-the-lens.test.ts`: line 9 and line 6 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, and a flagged line that shows `It says the same as our answer.`

**Boss shape.** Six dots that look alike, and one is a little smaller:

```ts
'a-judge-or-an-overlap-metric': {
  face: { x: 218, width: 124, height: 360 },
  bars: [
    { x: 20, width: 64, height: 64, lift: 300, tone: 'light', isRound: true },
    { x: 476, width: 64, height: 64, lift: 300, tone: 'light', isRound: true },
    { x: 20, width: 64, height: 64, lift: 180, tone: 'mid', isRound: true },
    { x: 476, width: 64, height: 64, lift: 180, tone: 'mid', isRound: true },
    { x: 20, width: 64, height: 64, lift: 60, tone: 'light', isRound: true },
    { x: 481, width: 54, height: 54, lift: 65, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** AI graders, which follow people better than word counts do on code and summaries (claims 15 and 108). Shared words do work for short answers with one wording (claim 106), and that is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=a-judge-or-an-overlap-metric&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that counting shared words is useless. For a short answer it can work well
- Nothing says that a high score means a wrong answer
- The words “BLEU” and “ROUGE” aren't on the screen

---

### QUIZ-1560 · Give the grader more bad answers

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “A high percentage of matching grades proves that the grader can make decisions.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `a-judge-against-human-labels` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player tests a grader that agrees 95% of the time, and finds out that it says the same thing about everything.

**Work, the lesson** `a-judge-against-human-labels`:

```ts
title: '95 out of 100',
bet: { saidIn: 'Said after testing an AI grader', belief: 'It agrees with us 95% of the time. It\'s a good grader.' },
play: {
    toy: 'temperature',
    study: 'A 2026 study of 21 AI graders took out the matches that luck alone would bring. Their agreement came out 33 to 41 points lower.',
    claimId: 'llm_evaluation-03',
    note: 'The grader and the counts are made up. The study is real.',
},
decide: {
    who: 'Henrik',
    ask: 'An AI checks photos of our climbing harnesses. It agreed with our trainers on 95 of 100 photos. This week ten bad ones came in, and it stopped only 1. What do I do?',
    job: {
        title: 'Ten bad harnesses',
        unit: 'were stopped',
        before: { label: 'The AI that agreed on 95', good: 1 },
        after: { label: 'The AI that won the new test', good: 9 },
    },
    options: [
        {
            text: 'Keep it. With 95 of 100, this was just bad luck.',
            reply: 'Ten more bad ones came in, and it stopped 1. That\'s a lot of bad luck.',
        },
        {
            text: 'Test it again, on 1,000 photos like the first ones.',
            reply: 'It agrees on 950 of 1,000. It still stops only 1 of 10 bad ones.',
        },
        {
            text: 'Test it on as many bad ones as good ones.',
            reply: 'It was hardly better than a coin, because it passes nearly everything. Another AI did well on that test, and it stops 9 of 10.',
            right: true,
        },
    ],
    walkedIn: 'It agrees with us, so it\'s good.',
    leaving: 'When nearly everything is fine, “fine” is nearly always a match. Test a grader on plenty of bad ones.',
},
boss: {
    belief: 'It agrees with us, so it\'s good.',
    leaving: 'When nearly everything is fine, “fine” is nearly always a match. Test a grader on plenty of bad ones.',
    excuses: ['Look at that number!', 'We hardly ever argue.', 'Bad ones? What bad ones?'],
},
prove: ['llm_evaluation-03'],
```

**The questions:** how a model matched 90 replies that it never saw, on which replies it does better than luck, and which graders a company rule lets through too easily.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. The 20 words are what people say about 20 answers. The grader calls each of them fine, and the player finds that out from the last column.

- The sentence is `People call this answer`. Its seven words are rude, unsafe, fine, wrong, silly, empty and vague, and the likeliest is fine, the third
- The dial is called `Bad answers, of 20`, and a screen reader hears `3 bad answers`. The bars are labeled `What people say about the answers`
- `chancesAt` is new: with `bad` of 20, fine gets `(20 - bad) / 20`, and the other six share the rest equally

| Stop | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Setting | 1 | 3 | 5 | 8 | 10 |
| Agreed with people, of 20 | 19 | 17 | 15 | 12 | 10 |
| Said “fine”, of 20 | 20 | 20 | 20 | 20 | 20 |

| Where | Words |
|---|---|
| Headline before | Test your grader. |
| Line under it | It says if an answer is fine or bad, and so do people. Pick how many of 20 answers are bad, and see how often the two agree. |
| Button | Grade 20 answers |
| Columns | `Bad ones`, `Agreed`, `Said “fine”` |
| Hint after one bad answer | Now try it with a lot more bad ones. |
| Hint after any other stop | Now try it with only one bad one. |
| Verdict | It calls everything fine. That looks good when few are bad. |
| Line under the verdict | With one bad answer in 20, it agrees 95% of the time, and it hasn't caught a thing. |

- The verdict comes after one run with one bad answer and one at stop 3 or 4, in any order. `hasFirstAndLastStops` does this already
- The status line says `With 8 bad answers, it agreed with people 12 times out of 20, and it said “fine” 20 times.` At the first stop it says `With 1 bad answer`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the seven chances add up to 1 at each stop, 19, 17, 15, 12 and 10 matches, and the verdict only after a run at 0 and one at 3 or 4. `temperature-toy.test.ts`: the words of this lesson, and nothing that says that it calls everything fine before the verdict.

**Boss shape.** Five dots close together, and one far away that nobody counted:

```ts
'a-judge-against-human-labels': {
  face: { x: 218, width: 124, height: 370 },
  bars: [
    { x: 500, width: 40, height: 40, lift: 20, tone: 'light', isRound: true },
    { x: 60, width: 48, height: 48, lift: 380, tone: 'light', isRound: true },
    { x: 112, width: 48, height: 48, lift: 360, tone: 'mid', isRound: true },
    { x: 28, width: 48, height: 48, lift: 328, tone: 'mid', isRound: true },
    { x: 80, width: 48, height: 48, lift: 310, tone: 'light', isRound: true },
    { x: 132, width: 48, height: 48, lift: 308, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** how the way of counting moves the number (claim 125), a correction from human grades (claim 17), and a grader that was checked on another subject (claim 02). That last one is a good belief for a later lesson: “It marks physics well, so it can mark history.”

**Acceptance Criteria:**
- `/?lesson=a-judge-against-human-labels&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that the 21 graders called everything fine. Only the one in the toy does
- Nothing says that a percentage is useless. You also need to know how many bad ones were in the test
- The word “kappa” isn't on the screen

---

### QUIZ-1561 · Draw how many broken programs it caught

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from claim 10, which the objective with the misconception “A high percentage of matching grades proves that the grader can make decisions” uses. The misconception “A strong model can recognize a correct answer without knowing the answer” is the nearest to the belief.

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `can-a-judge-grade-correctness` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player sees graders pass nearly all good programs, and then finds out what they did with the broken ones.

**Work, the lesson** `can-a-judge-grade-correctness`:

```ts
title: 'Right or wrong?',
bet: { saidIn: 'Said while setting up an AI grader', belief: 'It\'s a strong model. It can tell right from wrong.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2025, 14 AI models graded 366 Python programs. They passed 96% of the good ones, and caught less than 25% of the bad ones.',
    claimId: 'llm_evaluation-10',
    note: 'Nothing here is made up. In other studies, AI graders gave wrong answers too much credit as well.',
},
decide: {
    who: 'Leila',
    ask: 'A strong AI checks the train connections that our bot suggests. To test it, I slipped in ten that don\'t exist. It passed 7 of them. How do I make it catch more?',
    job: {
        title: 'Ten made-up connections',
        unit: 'were caught',
        before: { label: 'From what it knows', good: 3 },
        after: { label: 'With the timetable', good: 9 },
    },
    options: [
        {
            text: 'Take an even stronger one. It\'ll know better.',
            reply: 'It explains itself beautifully. It also passed 7 of the 10.',
        },
        {
            text: 'Tell it to be much stricter from now on.',
            reply: 'It\'s stricter with the real ones, too. It still passes 7 of the 10.',
        },
        {
            text: 'Give it the timetable to compare them with.',
            reply: 'Now it doesn\'t have to know them by heart. It caught 9 of the 10.',
            right: true,
        },
    ],
    walkedIn: 'It can tell right from wrong.',
    leaving: 'An AI grader can pass most wrong answers, too. Give it something to compare them with.',
},
boss: {
    belief: 'It can tell right from wrong.',
    leaving: 'An AI grader can pass most wrong answers, too. Give it something to compare them with.',
    excuses: ['It looked right to me!', 'I\'m a very big model, you know.', 'Why would anybody hand in a wrong one?'],
},
prove: ['llm_evaluation-10', 'llm_evaluation-11'],
```

**The questions:** which result of a code checker you can rely on, what 104 of 200 pairs mean, and what to add to a test in which a script that always says “right” would win.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. The chart stands on the ground:

- A bar stands there from the start: `96%`, with the caption `Good ones passed`
- The bar that the player draws: `Bad ones caught`. It starts at 96, because the belief says that it can tell right from wrong. From 0 to 100, two percent at a time
- The answer: `Under 25%`, drawn at 25. The row gives no exact number

| Where | Words |
|---|---|
| Headline before | Draw the bad ones. |
| The question | AI graders checked Python programs, and passed 96% of the good ones. How many of the bad ones did they catch? |
| Button | Show me the bad ones |
| Headline after | Under 25%. |
| Takeaway | A pass says little when most of the bad ones pass, too. |
| Way on | So how do you help it? |

| The player drew | Line |
|---|---|
| 86 or more | You drew 96%. They passed nearly everything, good or bad. |
| 50 to 84 | You drew 60%. You had your doubts, and it was fewer than that. |
| 26 to 48 | You drew 40%. You expected them to miss a lot, and they missed more. |
| 24 or less | You drew 20%. That's in the range. |

- A screen reader hears `The graders passed 96% of the good programs. You drew 96% for the bad ones they caught. They caught under 25%.` Before the button it hears `Good ones passed: 96%. Your bar for the bad ones caught: 96%.`
- "Show me the answer" leaves the bar at 96, so the first line says what happened and not what the player thought

**Tests:** `draw-your-guess.test.ts`: the line at 86, 84, 50, 48, 26 and 24. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `25` on the screen or in the label before the button.

**Boss shape.** A rain of dots of every size, and all of them get through:

```ts
'can-a-judge-grade-correctness': {
  face: { x: 218, width: 124, height: 386 },
  bars: [
    { x: 16, width: 84, height: 84, lift: 350, tone: 'light', isRound: true },
    { x: 440, width: 98, height: 98, lift: 310, tone: 'light', isRound: true },
    { x: 130, width: 52, height: 52, lift: 270, tone: 'mid', isRound: true },
    { x: 360, width: 40, height: 40, lift: 200, tone: 'mid', isRound: true },
    { x: 24, width: 70, height: 70, lift: 110, tone: 'light', isRound: true },
    { x: 420, width: 60, height: 60, lift: 40, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** a model that learns to please its grader (claim 12), which is a good belief for a later lesson: “The pass rate went up, so it got better.” Also a grader that is weaker than what it grades (claim 105).

**Acceptance Criteria:**
- `/?lesson=can-a-judge-grade-correctness&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The first line for 86 or more must not say how many of the bad ones passed. The row says only that under 25% were rejected
- Nothing says that the 14 models were all strong ones. The row doesn't
- Nothing says that AI graders are useless for code. A program that fails is a fairly safe sign, as question 1 says

---

### QUIZ-1562 · Stop the vote when you'd trust the lead

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from claim 80, which the objective with the misconception “Fixed settings make a model's output or verdict reproducible” uses. The belief is what people do with one verdict.

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `same-input-different-result` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player watches one grader change its mind about the same two posters, and sees the first winner lose.

**Work, the lesson** `same-input-different-result`:

```ts
title: 'A against B',
bet: { saidIn: 'Said after one comparison', belief: 'We compared them once, and B won. So B is better.' },
play: {
    toy: 'stop-the-run',
    study: 'In a 2026 study, two AI graders got the same pairs again and again. In 13.6% of the identical trials the verdict flipped, and it took about 11 trials for the majority to settle on the stable verdict.',
    claimId: 'llm_evaluation-80',
    note: 'The posters, the jingles and the votes are made up. The study is real.',
},
decide: {
    who: 'Dario',
    ask: 'An AI compared two signs for each of our ten bus stops, once. I asked it again the next day, and only 5 of the 10 winners were the same. Which signs do I print?',
    job: {
        title: 'Ten bus stops',
        unit: 'kept the same winner',
        before: { label: 'With one vote each', good: 5 },
        after: { label: 'With eleven votes each', good: 9 },
    },
    options: [
        {
            text: 'The first winners. It did compare them.',
            reply: 'I printed them. Then I asked once more, and only 5 of 10 were still the winner.',
        },
        {
            text: 'Ask eleven times, and print what wins most often.',
            reply: 'I counted eleven votes on two days. 9 of 10 stops had the same winner both times.',
            right: true,
        },
        {
            text: 'The second winners. They\'re the latest.',
            reply: 'I printed those. On the third day, only 5 of 10 were still the winner.',
        },
    ],
    walkedIn: 'It won, so it\'s better.',
    leaving: 'One comparison can flip the next time. Ask several times, and count.',
},
boss: {
    belief: 'It won, so it\'s better.',
    leaving: 'One comparison can flip the next time. Ask several times, and count.',
    excuses: ['A win is a win!', 'We don\'t need a rematch.', 'I saw it win with my own eyes.'],
},
prove: ['llm_evaluation-80'],
```

**The questions:** what eleven votes give you that three don't, which job is hurt most by a verdict that flips, and how to spend 30,000 picks on 10,000 pairs.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. Each step is one more vote of the same grader on the same two things. `unit` is `step`, and `jobLabel` is `The question`. The player gets a clear goal, three votes ahead:

| Step | Run 1: Which poster is better? | Run 2: Which jingle is better? |
|---|---|---|
| 1 | B. So A 0, B 1 | B. So A 0, B 1 |
| 2 | B. So A 0, B 2 | A. So A 1, B 1 |
| 3 | A. So A 1, B 2 | B. So A 1, B 2 |
| 4 | A. So A 2, B 2 | B. So A 1, B 3 |
| 5 | B. So A 2, B 3 | **B. So A 1, B 4** |
| 6 | A. So A 3, B 3 | A. So A 2, B 4 |
| 7 | A. So A 4, B 3 | B. So A 2, B 5 |
| 8 | A. So A 5, B 3 | B. So A 2, B 6 |
| 9 | **A. So A 6, B 3** | A. So A 3, B 6 |
| 10 | B. So A 6, B 4 | B. So A 3, B 7 |
| 11 | A. So A 7, B 4 | B. So A 3, B 8 |
| 12 | A. So A 8, B 4 | B. So A 3, B 9 |

- Each step has its number in front, as in `Vote 3: A. So A 1, B 2`
- The good stop is the vote in bold: `firstGoodStop` and `lastGoodStop` are 9 in run 1 and 5 in run 2, and `wrongStep` is the one after it, 10 and 6. `rightName` is `Three ahead`. `wrongName` is `NOTHING_NEW` and `terms` is `PAID_FOR_NOTHING`, both from "Ask it again and again"

| Where | Words |
|---|---|
| Headline before | Don't take its first word. |
| Line under it | One AI grader compares the same two, again and again. Stop when one of them is three votes ahead. |
| Stopped too soon | Too soon. Neither of them is three votes ahead yet. |
| Caught, run 1 | Well stopped. A was three ahead after nine votes. After the first vote, you'd have picked B. |
| Caught, run 2 | Well stopped. B was three ahead after five votes. This time, the first vote had it, too. |
| Late, run 1 | You paid for more. A was three ahead after nine votes. After the first vote, you'd have picked B. |
| Late, run 2 | You paid for more. B was three ahead after five votes. This time, the first vote had it, too. |
| Line under each of the last four | That's what this grader prefers. It doesn't prove that people would. |
| Buttons | `Start the vote`, then `Vote on something else` |

**Tests:** `stop-the-run.test.ts`: in both runs the counts add up to the number of the vote, no lead is three before the good stop, and the leader there also leads after vote 12. `stop-the-run-toy.test.ts`: the words of this lesson, and no winner in the label of the loop before the end.

**Boss shape.** It goes to one side, then to the other, and never in step:

```ts
'same-input-different-result': {
  face: { x: 218, width: 124, height: 374 },
  bars: [
    { x: 120, width: 80, height: 80, lift: 350, tone: 'light', isRound: true },
    { x: 360, width: 46, height: 46, lift: 300, tone: 'light', isRound: true },
    { x: 40, width: 46, height: 46, lift: 240, tone: 'mid', isRound: true },
    { x: 440, width: 80, height: 80, lift: 180, tone: 'mid', isRound: true },
    { x: 120, width: 80, height: 80, lift: 110, tone: 'light', isRound: true },
    { x: 360, width: 46, height: 46, lift: 50, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** the same verdict twice at temperature 0 (claim 23), which “The same question, twice” is near, and safety tests with one try (claim 50). “It refused, so it's safe” is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=same-input-different-result&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that three votes ahead is enough. It is the rule of this game
- Nothing says that one vote is always wrong. In run 2 it isn't
- “Ask it again and again” is about stopping when nothing new comes, and this one about not stopping at the first vote. Play both
- The word “temperature” isn't on the screen, because “The same question, twice” is about that

---

### QUIZ-1563 · Give a guesser thirty tries

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “Solving a question at least once in many tries shows that the model can answer it.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `what-a-pass-rate-counts` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player gives a model more and more tries, and watches a perfect score grow out of pure luck.

**Work, the lesson** `what-a-pass-rate-counts`:

```ts
title: 'Ten tries',
bet: { saidIn: 'Said about a test result', belief: 'It got there within ten tries, so it can do it.' },
play: {
    toy: 'temperature',
    study: 'In 2025, researchers looked at scores that count a question as solved when any of many tries is right. With few possible answers, such a score rewards lucky guesses. When a share of the tries had to be right, the methods came out in another order.',
    claimId: 'llm_evaluation-114',
    note: 'The bridge is made up, and the counts are what blind guessing gives. The study is real.',
},
decide: {
    who: 'Wanda',
    ask: 'Our bot tells visitors which of six bins to use. It got ten tries per thing in the test, and found nearly every bin. Here, 6 of 10 things end up in the wrong one. What now?',
    job: {
        title: 'Ten things to recycle',
        unit: 'went into the right bin',
        before: { label: 'The best with ten tries', good: 4 },
        after: { label: 'The best with one try', good: 9 },
    },
    options: [
        {
            text: 'Test a few bots, with one try per thing.',
            reply: 'Ours got 4 of 10 that way, and another one got 9. That\'s the one in the hall now.',
            right: true,
        },
        {
            text: 'Leave it. It found the bins, so it can do it.',
            reply: 'It\'s had another week. 6 of 10 things are still in the wrong bin.',
        },
        {
            text: 'Test it with fifty tries, to be quite sure.',
            reply: 'It found every single bin. In the hall, 6 of 10 things are still in the wrong one.',
        },
    ],
    walkedIn: 'It got there in the end.',
    leaving: 'One hit in many tries can be luck. Count how often a single try is right.',
},
boss: {
    belief: 'It got there in the end.',
    leaving: 'One hit in many tries can be luck. Count how often a single try is right.',
    excuses: ['See? One of them was right!', 'Let me try again. And again.', 'A hit is a hit.'],
},
prove: ['llm_evaluation-114', 'llm_evaluation-24'],
```

**The questions:** what blind guessing scores with four choices and ten tries, what one good result says about 1,000 users, and where “at least one of 20” is what the user really gets.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. The model only guesses, and the player finds that out from the counts.

- The sentence is `The old bridge opened on`. Its seven words are Mon, Tue, Wed, Thu, Fri, Sat and Sun, and the right one is Wed, the third
- The dial is called `Tries per question`, and a screen reader hears `1 try` and `3 tries`. The bars are labeled `The chance of each day`
- `chancesAt` is new and the same at every stop: a seventh for each day. The 20 words are the first try of each round

| Stop | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Setting | 1 | 3 | 10 | 20 | 30 |
| First try right, of 20 | 3 | 3 | 3 | 3 | 3 |
| Any try right, of 20 | 3 | 7 | 16 | 19 | 20 |

| Where | Words |
|---|---|
| Headline before | Give it more tries. |
| Line under it | On which day did the bridge open? It was a Wednesday. Pick how many tries the AI gets each time, and ask it 20 times. |
| Button | Ask it 20 times |
| Columns | `Tries`, `First try`, `Any try` |
| Hint after one try | Now give it a lot more tries. |
| Hint after any other stop | Now give it only one try. |
| Verdict | It never knew the day. It only got more guesses. |
| Line under the verdict | There are seven days. With 30 guesses, one of them is nearly always right. |

- The last row of the table is `1 - (6/7) ** tries`, times 20 and rounded
- The verdict comes after one run with one try and one at stop 3 or 4, in any order. `hasFirstAndLastStops` does this already
- The status line says `With 10 tries each time, the first one was right 3 times out of 20, and at least one was right 16 times.` At the first stop it says `With 1 try each time, it was right 3 times out of 20.`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the seven chances are equal at all five stops, the last column is 3, 7, 16, 19 and 20, and the verdict only after a run at 0 and one at 3 or 4. `temperature-toy.test.ts`: the words of this lesson, `1 try` and `3 tries`, and no word about guessing before the verdict.

**Boss shape.** Small dots all over the field, and one happens to land close to the face:

```ts
'what-a-pass-rate-counts': {
  face: { x: 218, width: 124, height: 356 },
  bars: [
    { x: 12, width: 34, height: 34, lift: 20, tone: 'light', isRound: true },
    { x: 510, width: 34, height: 34, lift: 390, tone: 'light', isRound: true },
    { x: 60, width: 34, height: 34, lift: 370, tone: 'mid', isRound: true },
    { x: 470, width: 34, height: 34, lift: 60, tone: 'mid', isRound: true },
    { x: 20, width: 34, height: 34, lift: 200, tone: 'light', isRound: true },
    { x: 348, width: 34, height: 34, lift: 220, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** how unsteady such a score is with few tries (claim 115), and answers that stay the same and are wrong (claim 52). “One more try” is about having a way to pick, so its point isn't repeated here.

**Acceptance Criteria:**
- `/?lesson=what-a-pass-rate-counts&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that many tries are useless. Where a test can pick the right one, the user gets it, as question 3 says
- Nothing says that the models in the study were only guessing. The one in the toy is
- The word “pass@k” isn't on the screen

---

### QUIZ-1564 · Draw how often one run got the order wrong

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “The higher score of two single runs belongs to the better model or method.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `how-to-rank-close-models` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player guesses how often a single test ranks two models the wrong way round, and sees that it happened nearly everywhere.

**Work, the lesson** `how-to-rank-close-models`:

```ts
title: 'First place',
bet: { saidIn: 'Said in front of a ranking', belief: 'It scored two points more, so it\'s the better one.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2025, eight leading models took a math test with 12 parts, three times. In 10 of the parts, a single run put at least two models in another order than most of the runs did.',
    claimId: 'llm_evaluation-49',
    note: 'Nothing here is made up. A big lead can survive a single run.',
},
decide: {
    who: 'Ciro',
    ask: 'Each month we test two AIs once, and the higher score writes our weather texts. They\'re a point or two apart. When I test again a week later, 5 of 10 choices look wrong. What now?',
    job: {
        title: 'Ten monthly choices',
        unit: 'still held a week later',
        before: { label: 'After one test each', good: 5 },
        after: { label: 'After five tests each', good: 9 },
    },
    options: [
        {
            text: 'Test each five times, and only switch for a clear lead.',
            reply: 'Most months we stay with the one we have. 9 of 10 choices still held a week later.',
            right: true,
        },
        {
            text: 'Trust the first score. Two points more is more.',
            reply: 'We switched again, and back again. 5 of 10 choices still look wrong a week later.',
        },
        {
            text: 'Give the scores two decimals, so they\'re exact.',
            reply: 'It was 81.25 to 79.50. A week later the other one led, and 5 of 10 choices still look wrong.',
        },
    ],
    walkedIn: 'More points, better model.',
    leaving: 'A small lead can flip in the next run. Test again before you switch.',
},
boss: {
    belief: 'More points, better model.',
    leaving: 'A small lead can flip in the next run. Test again before you switch.',
    excuses: ['Two points are two points!', 'It\'s right there on the chart.', 'First place is first place.'],
},
prove: ['llm_evaluation-49'],
```

**The questions:** what a second run says about 81 against 80, which test settles 78 against 77, and why the better prompt can lose a run.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. The chart stands on the ground, and nothing is there at the start. It counts parts of a test and not percent, like the one of "Describe it or show it?":

- The bar that the player draws: `Order changed`. It starts at 1, because the belief says that one score is enough. From 0 to 12, one part at a time
- The answer: 10, with the label `10 of 12` and the same caption

| Where | Words |
|---|---|
| Headline before | Draw it. |
| The question | Eight models took a test with 12 parts, three times. In how many parts did one run put two of them in another order than most runs did? |
| Button | Show me the parts |
| Headline after | 10 of 12. |
| Takeaway | A second run got rid of about 83% of these mix-ups. |
| Way on | So when do you switch? |

| The player drew | Line |
|---|---|
| 12 | You drew 12. It wasn't quite all of them. |
| 9 to 11 | You drew 9. That's close. One run mixed up somebody in most of the parts. |
| 5 to 8 | You drew 6. You had your doubts, and it was more than that. |
| 4 or less | You drew 1. In most parts, a single run had at least two models the wrong way round. |

- A screen reader hears `You drew 1. In 10 of 12 parts, one run put at least two models in another order than most runs did.` Before the button it hears `Your bar for the parts where the order changed: 1.`
- "Show me the answer" leaves the bar at 1, so the last line says what happened and not what the player thought

**Tests:** `draw-your-guess.test.ts`: the line at 12, 11, 9, 8, 5 and 4. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `10` on the screen or in the label before the button.

**Boss shape.** Two towers of three dots, and one is a hair higher:

```ts
'how-to-rank-close-models': {
  face: { x: 218, width: 124, height: 392 },
  bars: [
    { x: 126, width: 70, height: 70, lift: 246, tone: 'light', isRound: true },
    { x: 364, width: 70, height: 70, lift: 260, tone: 'light', isRound: true },
    { x: 126, width: 70, height: 70, lift: 168, tone: 'mid', isRound: true },
    { x: 364, width: 70, height: 70, lift: 182, tone: 'mid', isRound: true },
    { x: 126, width: 70, height: 70, lift: 90, tone: 'light', isRound: true },
    { x: 364, width: 70, height: 70, lift: 104, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** the luck in training a model (claim 53), and scores from several replies to each question (claim 51). “Passed once, so the test is green” (claim 113) is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=how-to-rank-close-models&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The words “at least two” stay. One pair was enough to count, and the row doesn't say how many pairs changed
- Nothing says that a ranking is worthless. A big lead can hold
- “Which model won?” is about one prompt, and this one about one run. Play both

---

### QUIZ-1565 · Follow the same model for ten weeks

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “The same model name, or a better overall score, means your feature still works.” The old title gives the answer away.

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `the-model-changes-under-its-name` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player trusts a test from March, and sees the answers move a little further away each week.

**Work, the lesson** `the-model-changes-under-its-name`:

```ts
title: 'Back in March',
bet: { saidIn: 'Said about a model in use', belief: 'We tested it in March, so we know what it does.' },
play: {
    toy: 'find-the-target',
    study: 'In 2026, researchers tested three families of hosted models every week for ten weeks. One stayed the same, one got better and one got worse.',
    claimId: 'llm_evaluation-54',
    note: 'The dots are made up. They show a model that gets worse. The study is real.',
},
decide: {
    who: 'Marit',
    ask: 'In March, an AI read 9 of 10 handwritten cake orders correctly. We changed nothing. This week, 5 of 10 cakes have the wrong name on them. Where do I look first?',
    job: {
        title: 'Ten birthday cakes',
        unit: 'had the right name',
        before: { label: 'The AI we tested in March', good: 5 },
        after: { label: 'The AI we tested this week', good: 9 },
    },
    options: [
        {
            text: 'At our handwriting. We did test the AI.',
            reply: 'We all write in capitals now. 5 of 10 cakes still have the wrong name.',
        },
        {
            text: 'At the prompt. Make it longer and clearer.',
            reply: 'It\'s twice as long. 5 of 10 cakes still have the wrong name.',
        },
        {
            text: 'At the AI. Give it the orders from March again.',
            reply: 'It gets only half of those right now. We tested another one this week, and 9 of 10 cakes are right.',
            right: true,
        },
    ],
    walkedIn: 'We tested it in March.',
    leaving: 'An old test can go out of date. Run the same cases again from time to time.',
},
boss: {
    belief: 'We tested it in March.',
    leaving: 'An old test can go out of date. Run the same cases again from time to time.',
    excuses: ['I have the report right here!', 'Tested once, tested forever.', 'Nothing has changed. I\'d know.'],
},
prove: ['llm_evaluation-54'],
```

**The questions:** what to do before a score from March goes on a sales page, which score shows if a new prompt did it, and what to grade again to see if the grader got stricter.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. This entry has `laterShots`, so the rings stand there from the start. The middle is the right answer:

1. Ten dots land close together in the middle, with the ten offsets of today around `CENTER`
2. The dots go pale. The player puts the circle where they think the answer of week ten will land
3. Ten new dots land one after the other, one for each week. They leave the middle and end on `GROUP`

The ten weeks are a new list, `DRIFT`: (340, 456), (346, 436), (366, 428), (374, 400), (402, 388), (414, 356), (444, 340), (464, 304), (506, 284) and `GROUP`, which is (540, 238). Each lies further from the middle than the one before.

| Where | Words |
|---|---|
| Headline before | Your test in March. |
| Line under it | The middle is the right answer. Each dot is one answer from the AI. |
| First button | Ask it ten times |
| Headline while aiming | Now ten weeks go by. |
| Line under it | The same name and the same prompt, and one question a week. Put the circle where you think the answer of week ten will land. |
| Second button | Show the ten weeks |
| Name of the circle | Your circle |
| Headline after | It wandered off. |
| The circle is within 90 of the middle | In March it was right there. Then it moved, a little further each week. |
| The circle is within 90 of the group | That's where it was by week ten, a long way from March. |
| The circle is anywhere else | It moved a little further each week, toward the top right edge. |
| Line under each of them | The name and the prompt were the same all along. Nobody told you that anything had changed. |

- The status line says `The ten weekly answers left the middle step by step. The last one landed near the top right edge, away from the right answer.` Before the end, a screen reader hears where the circle is, counted from the middle
- While aiming, the picture says `A target. Ten answers from March sit close together in the middle.`
- `Show me the answer` leaves the circle in the middle

**Tests:** `find-the-target.test.ts`: all ten first dots within 60 of the middle, each of the ten weeks further from the middle than the one before, and the verdict at 90 and 91 from the middle and from the group. `find-the-target-toy.test.ts`: the three headlines, and none of the new dots before the second button.

**Boss shape.** One dot after another, and each has wandered a bit further up:

```ts
'the-model-changes-under-its-name': {
  face: { x: 218, width: 124, height: 382 },
  bars: [
    { x: 14, width: 42, height: 42, lift: 20, tone: 'light', isRound: true },
    { x: 78, width: 48, height: 48, lift: 90, tone: 'light', isRound: true },
    { x: 144, width: 54, height: 54, lift: 160, tone: 'mid', isRound: true },
    { x: 356, width: 60, height: 60, lift: 230, tone: 'mid', isRound: true },
    { x: 424, width: 66, height: 66, lift: 290, tone: 'light', isRound: true },
    { x: 484, width: 74, height: 74, lift: 360, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** how to notice a changed model with a few cheap outputs (claim 99). “The score is the same, so the model is, too” is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=the-model-changes-under-its-name&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that every model changes. One of the three families stayed the same, and the study on the screen says so
- The note says that the dots show one that gets worse, because another one got better
- “Is it still the same model?” is about the name, and this one about an old test. Play both

---

### QUIZ-1566 · Find the question that the search missed

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “If no test sentence appears in the training data, the test is clean.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `how-test-items-leak-into-training` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player sees a test question in other words, right where a search found nothing.

**Work, the lesson** `how-test-items-leak-into-training`:

```ts
title: 'Zero results',
bet: { saidIn: 'Said after a search', belief: 'We searched the training data for our test. It\'s clean.' },
play: {
    toy: 'move-the-lens',
    study: 'In 2023, a model trained on reworded test questions matched GPT-4. Searches for matching text missed questions like these, and translated ones got past them, too.',
    claimId: 'llm_evaluation-29',
    note: 'The lines and the two tests are made up. The studies are real.',
},
decide: {
    who: 'Elif',
    ask: 'Our museum bot got 95 of 100 on our test, and a search found no test question in its training chats. With visitors, 5 of 10 answers are wrong. What do I do?',
    job: {
        title: 'Ten museum visitors',
        unit: 'got the right answer',
        before: { label: 'With the test we trusted', good: 5 },
        after: { label: 'After we cleaned the test', good: 9 },
    },
    options: [
        {
            text: 'Keep the test. The search came back empty.',
            reply: 'We kept it. It still says 95, and 5 of 10 visitors still get a wrong answer.',
        },
        {
            text: 'Look for chats that mean the same.',
            reply: 'I found 40, in other words. Trained without them, it got 58, and we saw what to fix. 9 of 10 answers are right now.',
            right: true,
        },
        {
            text: 'Search again, and ignore capitals and commas.',
            reply: 'Zero again. The test still says 95, and 5 of 10 visitors still get a wrong answer.',
        },
    ],
    walkedIn: 'The search found nothing.',
    leaving: 'A search for the same words can miss the same question in other words. Look for the meaning, too.',
},
boss: {
    belief: 'The search found nothing.',
    leaving: 'A search for the same words can miss the same question in other words. Look for the meaning, too.',
    excuses: ['I typed it in exactly!', 'Zero results means zero.', 'Who would bother to translate it?'],
},
prove: ['llm_evaluation-29'],
```

**The questions:** which text about Ana's apples a search would miss, what a Spanish copy does to an English quiz, and how many of 1,000 questions to treat as leaked.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry. The 14 lines are pieces of training text, and the glass shows what each has to do with the test:

| Line | List 1, a test about space | List 2, a test about animals |
|---|---|---|
| 1 | Soak the lentils overnight | Le train part à neuf heures |
| 2 | **The sun sets late in June** | Das Brot ist noch warm |
| 3 | Saturn Street is closed on Monday | Open from May to September |
| 4 | The chain goes on the small wheel | El gato duerme en la silla |
| 5 | **Planet Pizza is open until ten** | Il mare è calmo oggi |
| 6 | A light tent for two people | A red coat, size 40, never worn |
| 7 | The pool opens at seven | De winkel is vandaag dicht |
| 8 | A telescope for $90, hardly used | La soupe est trop salée |
| 9 | Dear landlord, the tap drips again | *Une araignée a huit pattes* |
| 10 | **A moon cake needs two eggs** | Der Hund wartet vor der Tür |
| 11 | The choir meets on Thursdays | Two tickets for Friday, row 6 |
| 12 | *Mercury has the quickest orbit of all eight* | El pan se vende por la mañana |
| 13 | Platform 4, then change in Basel | La finestra è aperta |
| 14 | Thanks for the lovely flowers | Turn left at the bridge |

The bold lines have the flags `Says “sun”`, `Says “planet”` and `Says “moon”`. The line in italics is the test question.

- What the glass shows: `It answers “Which planet has the shortest year?”` on line 12 of list 1, `It answers “How many legs does a spider have?”` on line 9 of list 2, and `It isn't in your test.` on every other line. A flagged line shows that too (`isFlagEmpty`)
- Small change in the code: a line gets an optional `lang`, which goes on its text, so that a screen reader says the lines of list 2 in their own language

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | Is our test in here? | Is our test in here? |
| Line under it | It has 20 questions about space. A search for each of them found nothing. A teammate flagged three lines that share a word with one. You have time to look at five. | This one has 20 questions about animals, in English. The search found nothing again, and there are no flags. You have time to look at five. |
| Found | The search couldn't see it, and you looked anyway. | The same line |
| Missed, with looks at flags only | Those three share a word with a question. This one shares its answer. | |
| Missed otherwise | A search for the question can't find it, and it gives the answer away. | The same line |
| Buttons | `Call it clean`, then `Check another test` | `Call it clean` |

- A screen reader calls the lines `The training text`

**Tests:** `move-the-lens.test.ts`: line 12 and line 9 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, a flagged line that shows `It isn't in your test.`, the `lang` of a French line, and no `It answers` on the screen before a look.

**Boss shape.** Three pairs, each the same hit in another size, like one question in other words:

```ts
'how-test-items-leak-into-training': {
  face: { x: 218, width: 124, height: 372 },
  bars: [
    { x: 104, width: 100, height: 100, lift: 330, tone: 'light', isRound: true },
    { x: 372, width: 48, height: 48, lift: 350, tone: 'light', isRound: true },
    { x: 14, width: 48, height: 48, lift: 190, tone: 'mid', isRound: true },
    { x: 440, width: 100, height: 100, lift: 170, tone: 'mid', isRound: true },
    { x: 104, width: 100, height: 100, lift: 30, tone: 'light', isRound: true },
    { x: 372, width: 48, height: 48, lift: 50, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** how common leaks are (claims 26 and 93), and what reworded copies do to the rest of a test (claim 119). “Nobody outside has our test file” is a good belief for a later lesson (claim 116).

**Acceptance Criteria:**
- `/?lesson=how-test-items-leak-into-training&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that a search by words is useless, or that a search by meaning finds everything
- The study says that one model matched GPT-4, and not that it was as good at everything
- Ana, the apples and the Spanish quiz stay in the questions, and not in the toy or in Decide
- “Is that package real?” and the other lessons with this toy play as before

---

### QUIZ-1567 · Look for a model where ten points is right

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “Every leaked test is inflated by the same amount, so one correction fits all.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `what-contamination-does-to-a-score` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player takes ten points off models of five sizes, and sees how seldom that fits.

**Work, the lesson** `what-contamination-does-to-a-score`:

```ts
title: 'Minus ten',
bet: { saidIn: 'Said about a leaked test', belief: 'It has seen the test, so take ten points off.' },
play: {
    toy: 'temperature',
    study: 'In 2025, researchers leaked translation test sentences to a small model and to one eight times as big. The leak lifted the big one\'s score 2.5 times as much.',
    claimId: 'llm_evaluation-28',
    note: 'The sizes and the points are made up. The study is real, and it was about translation only.',
},
decide: {
    who: 'Rune',
    ask: 'An AI got 90 on a public test that it had seen. I took ten off, and 80 was good enough for our clinic letters. Now 5 of 10 have a mistake. What do I do?',
    job: {
        title: 'Ten clinic letters',
        unit: 'had no mistake',
        before: { label: 'Chosen with ten points off', good: 5 },
        after: { label: 'Chosen on our own letters', good: 9 },
    },
    options: [
        {
            text: 'Take off 20 instead. Ten wasn\'t enough.',
            reply: 'At 70 it still looked better than the others, so we kept it. 5 of 10 letters still have a mistake.',
        },
        {
            text: 'Test a few AIs on letters they haven\'t seen.',
            reply: 'This one got 55 of 100, and another one got 91. With that one, 9 of 10 letters have no mistake.',
            right: true,
        },
        {
            text: 'Keep it. Ten off is fair, so it\'s the letters.',
            reply: 'I looked at the letters, and they\'re ordinary ones. 5 of 10 still have a mistake.',
        },
    ],
    walkedIn: 'Just take ten off.',
    leaving: 'The score can\'t tell you how much a leak helped. Test with questions that the model hasn\'t seen.',
},
boss: {
    belief: 'Just take ten off.',
    leaving: 'The score can\'t tell you how much a leak helped. Test with questions that the model hasn\'t seen.',
    excuses: ['Ten sounds about right.', 'Fine, then fifteen.', 'It worked for the last one.'],
},
prove: ['llm_evaluation-27', 'llm_evaluation-28'],
```

**The questions:** what's wrong with taking 14 points off a geography score, which of two models a leak lifts more, and how much 40% of the questions helped one model.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. The seven words are the points that a leak added, and the bar for ten has the highlight color:

- The sentence is `Points the leak added:`. Its seven words are 0, 2, 5, 10, 15, 20 and 25, and `topWord` is 10, the fourth
- The dial is called `Size of the model`. It starts at the third stop, where ten fits best. The bars are labeled `The chance of each number of points`
- `chancesAt` takes the stop, 0 to 4, and gives these chances in percent:

| Stop | 0 | 2 | 5 | 10 | 15 | 20 | 25 | Ten was right, of 20 | Likeliest |
|---|---|---|---|---|---|---|---|---|---|
| Tiny | 30 | 40 | 20 | 5 | 5 | 0 | 0 | 1 | 2 |
| Small | 10 | 25 | 35 | 20 | 5 | 5 | 0 | 4 | 5 |
| Medium | 5 | 10 | 25 | 35 | 15 | 5 | 5 | 7 | 10 |
| Big | 5 | 5 | 10 | 20 | 30 | 20 | 10 | 4 | 15 |
| Huge | 5 | 0 | 5 | 10 | 25 | 35 | 20 | 2 | 20 |

- Small change in the code: `drawTypicalWords` takes the count from the highest chance, and here ten isn't always the likeliest. It has to take the chance of `topWord`. In all of today's toys that is the same number
- `otherResult` gives the likeliest number of the stop, and `longest` is 25

| Where | Words |
|---|---|
| Headline before | Find where ten is right. |
| Line under it | Pick the size of a model. It has seen 20 tests, and you see how many points the leak added on each. |
| Button | Leak it 20 tests |
| Columns | `Size`, `Ten was right`, `Likeliest` |
| Name of the list | The 20 leaks |
| Hint after a run | Now try a far smaller model, or a far bigger one. |
| Verdict | Ten is only a guess. A big model gains more. |
| Line under it | It depends on the test, too. One can jump, and another hardly moves. |

- The verdict comes after one run with `Tiny` and one with `Big` or `Huge`, in any order. `hasFirstAndLastStops` does this already
- The status line says `With a tiny model, ten points was right 1 time out of 20. The likeliest number was 2.`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the chances of each stop add up to 1, ten is drawn 1, 4, 7, 4 and 2 times, the other toys draw as before, and the verdict comes only after a run at each end. `temperature-toy.test.ts`: the words of this lesson, `1 time` and `4 times`, and no verdict after two runs at one end. `lesson-steps.test.ts` in the frontend uses this lesson as its old one (`ORDERED_LESSON`), so give that test an old lesson of another subject.

**Boss shape.** Six hits that grow, from a tiny one to a huge one, so no one size fits:

```ts
'what-contamination-does-to-a-score': {
  face: { x: 218, width: 124, height: 360 },
  bars: [
    { x: 160, width: 30, height: 30, lift: 20, tone: 'light', isRound: true },
    { x: 360, width: 46, height: 46, lift: 30, tone: 'light', isRound: true },
    { x: 120, width: 62, height: 62, lift: 110, tone: 'mid', isRound: true },
    { x: 420, width: 78, height: 78, lift: 120, tone: 'mid', isRound: true },
    { x: 40, width: 94, height: 94, lift: 230, tone: 'light', isRound: true },
    { x: 430, width: 110, height: 110, lift: 300, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** what later training does to a leak (claim 92). “We checked the base model for leaks, so ours is fine” is a good belief for a later lesson.

**Acceptance Criteria:**
- `/?lesson=what-contamination-does-to-a-score&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The 2.5 times stands together with translation, in the study or in the note
- Nothing says that a leak always helps. A gain of 0 is possible at each size
- The toy never says how many points a real leak adds
- The bar for ten is the highlighted one at each stop, also where another is higher

---

### QUIZ-1568 · Draw how often the detector is right

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “A tool that says a question was or wasn't in the training data has settled the matter.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `how-to-detect-a-leak-in-a-trained-model` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player guesses how good a leak detector is, and sees that a coin does about as well.

**Work, the lesson** `how-to-detect-a-leak-in-a-trained-model`:

```ts
title: 'The detector has spoken',
bet: { saidIn: 'Said after running a tool', belief: 'The detector says it never saw our test. That settles it.' },
play: {
    toy: 'draw-your-guess',
    study: 'Detectors that only see a model from the outside could hardly tell which texts it was trained on. They did about as well as a coin on the newest models of 2026, and hardly better on others in 2024.',
    claimId: 'llm_evaluation-86',
    note: 'Nothing here is made up. The study gives this as a score of about 0.5, which means 50 of 100 pairs.',
},
decide: {
    who: 'Carla',
    ask: 'Our bakery\'s allergy bot got 94 on our test, and a detector says that it never saw the questions. With customers, 5 of 10 answers are wrong. What do I do?',
    job: {
        title: 'Ten allergy questions',
        unit: 'got the right answer',
        before: { label: 'Chosen with the detector', good: 5 },
        after: { label: 'Chosen on new questions', good: 9 },
    },
    options: [
        {
            text: 'Write new questions, and test a few bots on them.',
            reply: 'Ours got 52, and another bot got 93. With that one, 9 of 10 answers are right.',
            right: true,
        },
        {
            text: 'Trust the 94. The detector says that it\'s clean.',
            reply: 'I trusted it for another week. 5 of 10 answers are still wrong.',
        },
        {
            text: 'Run a second detector, and compare the two.',
            reply: 'Both say that it never saw the test. 5 of 10 answers are still wrong.',
        },
    ],
    walkedIn: 'The detector says no.',
    leaving: 'A detector may do no better than a coin. Test with new questions that nobody has seen.',
},
boss: {
    belief: 'The detector says no.',
    leaving: 'A detector may do no better than a coin. Test with new questions that nobody has seen.',
    excuses: ['The light is green!', 'It sounded so scientific.', 'Then I\'ll run it again.'],
},
prove: ['llm_evaluation-86', 'llm_evaluation-117'],
```

**The questions:** how far to trust a tool that is right 103 times out of 200, what three lists of flagged questions prove, and why an easy sentence is a weak reason for a flag.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. It counts pairs and not percent. The chart stands on the ground, and nothing is there at the start:

- The bar that the player draws: `Right picks`. It starts at 95, because the belief says that the detector settles it. From 0 to 100, one at a time
- The answer: 50, with the label `About 50` and the caption `Right picks`

| Where | Words |
|---|---|
| Headline before | Draw it. |
| The question | A detector gets two texts. A model was trained on one of them, and the detector has to say which. How often is it right in 100 pairs? |
| Button | Show me the picks |
| Headline after | About 50. |
| Takeaway | You could flip a coin and do about as well. |
| Way on | So how do you check? |

| The player drew | Line |
|---|---|
| 80 or more | You drew 95. It was right about half the time. |
| 60 to 79 | You drew 70. You had your doubts, and it did worse than that. |
| 41 to 59 | You drew 52. That's close. A coin does about as well. |
| 40 or less | You drew 20. It wasn't that bad. A coin gets about 50, and so did the detector. |

- A screen reader hears `You drew 95. The detector picked the right text in about 50 of 100 pairs.`
- "Show me the answer" leaves the bar at 95, and the first line is true for that, too

**Tests:** `draw-your-guess.test.ts`: the line at 95, 80, 79, 60, 59, 41 and 40. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `50` and no `coin` on the screen or in the label before the button.

**Boss shape.** Two columns of three, all alike, like heads and tails:

```ts
'how-to-detect-a-leak-in-a-trained-model': {
  face: { x: 218, width: 124, height: 350 },
  bars: [
    { x: 110, width: 76, height: 76, lift: 330, tone: 'light', isRound: true },
    { x: 374, width: 76, height: 76, lift: 330, tone: 'light', isRound: true },
    { x: 110, width: 76, height: 76, lift: 190, tone: 'mid', isRound: true },
    { x: 374, width: 76, height: 76, lift: 190, tone: 'mid', isRound: true },
    { x: 110, width: 76, height: 76, lift: 50, tone: 'light', isRound: true },
    { x: 374, width: 76, height: 76, lift: 50, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** a model that writes out a test word for word, which is good evidence (claims 30 and 118). “This detector is right 90% of the time” is a good belief for a later lesson (claim 87).

**Acceptance Criteria:**
- `/?lesson=how-to-detect-a-leak-in-a-trained-model&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that each detector is useless, or that a leak can never be shown. Claim 118 has one that did better in its test
- The screen says “about 50” and never “exactly”
- The study says that these detectors see the model from the outside
- Nothing says that the bot had seen the test. The detector just couldn't tell

---

### QUIZ-1569 · Hand out the same problems in other words

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from claim 89, in the objective with the misconception “Any fall on new or rewritten problems is the share of the old score that was memorised.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `fresh-and-rewritten-test-items` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player gives a model ten problems that it solved, in new words, and sees some of them miss.

**Work, the lesson** `fresh-and-rewritten-test-items`:

```ts
title: 'The famous one',
bet: { saidIn: 'Said after a good demo', belief: 'It solved the famous one, so it can solve any like it.' },
play: {
    toy: 'find-the-target',
    study: 'Several studies from 2024 and 2025 put known test problems into other words, with the same meaning. Each model that they tested scored lower.',
    claimId: 'llm_evaluation-89',
    note: 'The dots are made up. The studies are real.',
},
decide: {
    who: 'Yusuf',
    ask: 'The AI solves the famous fence-post puzzle every time. So I let it count the posts for our customers\' fences, and 5 of 10 counts are wrong. What do I do?',
    job: {
        title: 'Ten fences',
        unit: 'had the right count',
        before: { label: 'The AI that knows the puzzle', good: 5 },
        after: { label: 'The AI that passed on our fences', good: 9 },
    },
    options: [
        {
            text: 'Keep going. It solved the puzzle, so it can count.',
            reply: 'It still solves the puzzle. 5 of 10 fences still have the wrong count.',
        },
        {
            text: 'Put the famous puzzle in the prompt as a reminder.',
            reply: 'It solved the puzzle again, and then got 5 of 10 fences wrong.',
        },
        {
            text: 'Test a few AIs on our old fences.',
            reply: 'This one got 11 of 20, and another one got 19. With that one, 9 of 10 counts are right.',
            right: true,
        },
    ],
    walkedIn: 'It solved the famous one.',
    leaving: 'It may just know the famous one. Test it on problems of your own.',
},
boss: {
    belief: 'It solved the famous one.',
    leaving: 'It may just know the famous one. Test it on problems of your own.',
    excuses: ['But that one is really hard!', 'Everybody tests with it.', 'It answered so fast!'],
},
prove: ['llm_evaluation-89', 'llm_evaluation-31'],
```

**The questions:** what to expect on reworded problems from a model that had worked them all out, which of two models suits work that no other company has, and which sum tests the skill and not the memory.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. This entry has `laterShots`, so the rings stand there from the start. The middle is the right answer:

1. Ten dots land close together in the middle, with the ten offsets of today around `CENTER`. Each is one famous problem
2. The dots go pale. The player puts the circle where they think the same ten will land in other words
3. Ten new dots land: six in the middle and four far from it. `FINAL_ANSWERS` of QUIZ-1505 has these places already. Give it a name that fits both lessons

| Where | Words |
|---|---|
| Headline before | Ten famous problems. |
| Line under it | The middle is the right answer. Each dot is one problem that everybody tests with. |
| First button | Hand them out |
| Headline while aiming | Now in other words. |
| Line under it | The same ten problems, with new names and a new story. Put the circle where you think they will land. |
| Second button | Hand them out again |
| Name of the circle | Your circle |
| Headline after | Four of them missed. |
| The circle is within 90 of the middle | Six landed in the middle again, and four didn't. |
| The circle is anywhere else | You had your doubts. Four of ten missed, and six didn't. |
| Line under each of them | They were the same ten problems. Only the words were new. |

- The status line says `Six of the ten problems landed in the middle again. The other four are far from it.` Before the end, a screen reader hears where the circle is, counted from the middle
- The picture before the end is `A target. Ten famous problems sit close together in the middle.`
- `Show me the answer` leaves the circle in the middle

**Tests:** `find-the-target.test.ts`: six of the ten new dots within 60 of the middle and four more than 150 away, and the verdict at 90 and at 91 from the middle. `find-the-target-toy.test.ts`: the three headlines, and none of the new dots before the second button.

**Boss shape.** Four hits in a tight group, and two that went astray:

```ts
'fresh-and-rewritten-test-items': {
  face: { x: 218, width: 124, height: 384 },
  bars: [
    { x: 30, width: 60, height: 60, lift: 300, tone: 'light', isRound: true },
    { x: 96, width: 60, height: 60, lift: 310, tone: 'light', isRound: true },
    { x: 40, width: 60, height: 60, lift: 234, tone: 'mid', isRound: true },
    { x: 106, width: 60, height: 60, lift: 244, tone: 'mid', isRound: true },
    { x: 480, width: 60, height: 60, lift: 20, tone: 'light', isRound: true },
    { x: 380, width: 60, height: 60, lift: 130, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** how much of a fall is memory, and how much is a harder question (claims 31 and 120). “It fell by 39 points, so 39 points were memory” is a good belief for a later lesson. Problems from after the training (claims 90 and 91) are left out, too.

**Acceptance Criteria:**
- `/?lesson=fresh-and-rewritten-test-items&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that the model can't solve the others. Six of ten still land
- `leaving` says “may”, because a rewrite can lower a score for other reasons, too
- Nothing says that the four misses show what the model had memorized
- “Tell it how to think” plays as before, with the same places

---

### QUIZ-1570 · Give the winner ten jobs of your own

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “A high general score or a benchmark's name tells you how well a model does your task.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `what-a-benchmark-measures` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player gives the top model ten jobs, and sees that its place on the list says little about most of them.

**Work, the lesson** `what-a-benchmark-measures`:

```ts
title: 'Number one',
bet: { saidIn: 'Said while choosing a model', belief: 'It\'s top of the leaderboard, so it\'s the best one for us.' },
play: {
    toy: 'find-the-target',
    study: 'In 2026, researchers compared 23 models on four general tests and on eight other tasks. The test scores could predict the results for only a narrow set of tasks.',
    claimId: 'llm_evaluation-37',
    note: 'The dots are made up. The study is real, and its general tests were about common sense.',
},
decide: {
    who: 'Agnes',
    ask: 'Our library took the AI at the top of a leaderboard. It writes the letters about late books, and 5 of 10 name the wrong fine. What do I do?',
    job: {
        title: 'Ten letters about late books',
        unit: 'named the right fine',
        before: { label: 'The top of the leaderboard', good: 5 },
        after: { label: 'The best on our old letters', good: 9 },
    },
    options: [
        {
            text: 'Stay with it. It\'s the best one there is.',
            reply: 'It\'s still at the top of the list. 5 of 10 letters still name the wrong fine.',
        },
        {
            text: 'Take the winner of another leaderboard.',
            reply: 'That\'s another AI, with another prize. 5 of 10 letters still name the wrong fine.',
        },
        {
            text: 'Test three AIs on 50 of our old letters.',
            reply: 'The one from 12th place did best. 9 of 10 of its letters name the right fine.',
            right: true,
        },
    ],
    walkedIn: 'It\'s number one.',
    leaving: 'A leaderboard has its own questions. Test the models on your own work.',
},
boss: {
    belief: 'It\'s number one.',
    leaving: 'A leaderboard has its own questions. Test the models on your own work.',
    excuses: ['It has a gold medal!', 'Who\'s ever heard of number 12?', 'The chart says so.'],
},
prove: ['llm_evaluation-37', 'llm_evaluation-36'],
```

**The questions:** what first place on a general test says about receipts, what a score from a voting site full of programmers reflects, and which of four projects a common sense test suits.

**Work, the toy.** `find-the-target.ts` holds its words by lesson id. This entry has `laterShots`, so the rings stand there from the start. “The famous one” has this toy too, in the lesson right before this one. There, ten dots become ten others. Here one dot becomes ten different jobs:

1. One dot lands at `CENTER`. It's the score of the winner on the public test
2. The dot goes pale. The player puts the circle where they think the ten jobs will land
3. Ten new dots land, one for each job, at 348,452 · 306,486 · 322,514 · 560,180 · 620,560 · 210,700 · 470,760 · 90,520 · 300,130 · 150,250. Three are in the middle and seven are all over the field. The list is new, and six of its places are in `SPREAD`

| Where | Words |
|---|---|
| Headline before | The winner. |
| Line under it | The middle is a perfect score. The dot is the top model on a public test. |
| First button | Show the winner |
| Headline while aiming | Now your own work. |
| Line under it | It gets ten different jobs from your company. Put the circle where you think they will land. |
| Second button | Give it ten jobs |
| Name of the circle | Your circle |
| Headline after | Three of ten. |
| The circle is within 90 of the middle | Three jobs landed in the middle, like the test. Seven didn't. |
| The circle is anywhere else | You had your doubts. Seven of ten missed, each in its own way. |
| Line under each of them | The test had asked about things like those three. It had never asked about the rest. |

- The status line says `Three of ten jobs landed in the middle. The other seven are spread over the whole field.` Before the end, a screen reader hears where the circle is, counted from the middle
- The picture before the end is `A target. The top model is in the middle.`
- `Show me the answer` leaves the circle in the middle

**Tests:** `find-the-target.test.ts`: three of the ten new dots within 60 of the middle and seven more than 150 away, and the verdict at 90 and at 91 from the middle. `find-the-target-toy.test.ts`: the three headlines, one dot after the first button, and none of the new dots before the second.

**Boss shape.** One hit on top of everything, and the others far below it:

```ts
'what-a-benchmark-measures': {
  face: { x: 218, width: 124, height: 340 },
  bars: [
    { x: 240, width: 80, height: 80, lift: 356, tone: 'light', isRound: true },
    { x: 40, width: 44, height: 44, lift: 180, tone: 'light', isRound: true },
    { x: 470, width: 44, height: 44, lift: 200, tone: 'mid', isRound: true },
    { x: 130, width: 44, height: 44, lift: 90, tone: 'mid', isRound: true },
    { x: 390, width: 44, height: 44, lift: 70, tone: 'light', isRound: true },
    { x: 30, width: 44, height: 44, lift: 20, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** tests that don't measure what their name says (claim 56). “They all get 98%, so they're equally good” is a good belief for a later lesson (claim 57).

**Acceptance Criteria:**
- `/?lesson=what-a-benchmark-measures&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that the top model is bad, or that a leaderboard says nothing. Three jobs do land in the middle
- The study says “a narrow set of tasks”, as the row does, and gives no number for it
- The picture looks different from “The famous one”. Play both
- Receipts, condolence cards and support tickets stay in the questions

---

### QUIZ-1571 · Draw how far a model can move

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “A score is a fixed property of a model, so any two published numbers can be compared.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `what-a-reported-gap-says` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player guesses how much the order of the answer choices matters, and sees a model move up to eight places.

**Work, the lesson** `what-a-reported-gap-says`:

```ts
title: 'Two scores, one test',
bet: { saidIn: 'Said while reading two reports', belief: 'Same questions, same test. So we can compare the scores.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2024, researchers changed small things in a well-known test, such as the order of the answer choices, or how the answer gets picked. A model moved up to 8 places on the leaderboard.',
    claimId: 'llm_evaluation-35',
    note: 'Nothing here is made up. The models were open ones from 2024.',
},
decide: {
    who: 'Diego',
    ask: 'Two teams tested AIs for our hotel desk with the same multiple-choice questions. Theirs got 82 and ours 76, so we took theirs. Now 5 of 10 guests get a wrong answer. What now?',
    job: {
        title: 'Ten hotel guests',
        unit: 'got the right answer',
        before: { label: 'The winner of two tests', good: 5 },
        after: { label: 'The winner of one test', good: 9 },
    },
    options: [
        {
            text: 'Nothing. They were the same questions, so 82 beats 76.',
            reply: 'We kept theirs. 5 of 10 guests still get a wrong answer.',
        },
        {
            text: 'Run both AIs again, with the same script.',
            reply: 'In their version, the right answer always came first. With one script ours won, and 9 of 10 guests get a right answer.',
            right: true,
        },
        {
            text: 'Have both teams add 100 more questions to the test.',
            reply: 'Each team added them in its own way. Theirs won again, and 5 of 10 guests still get a wrong answer.',
        },
    ],
    walkedIn: 'It was the same test.',
    leaving: 'The same questions can give another score in another setup. Run both models in the same one.',
},
boss: {
    belief: 'It was the same test.',
    leaving: 'The same questions can give another score in another setup. Run both models in the same one.',
    excuses: ['A question is a question.', 'Six points is six points.', 'I can read a table, thank you.'],
},
prove: ['llm_evaluation-35'],
```

**The questions:** what 78% turned out not to show, how one model can get both 64% and 71%, and what's missing from “it was the same change for everyone”.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. It counts places and not percent. The chart stands on the ground, and nothing is there at the start:

- The bar that the player draws: `Places it moved`. From 0 to 10, one at a time, and the chart is 10 high
- It starts at 1, because the belief says that hardly anything can move. A start at 0 would need new code: the height of a chart with a flat start is made for 100 percent
- The answer: 8, with the label `Up to 8 places` and the caption `The biggest move`

| Where | Words |
|---|---|
| Headline before | Draw the biggest move. |
| The question | A leaderboard kept its questions. Only the order of the answer choices changed, or how the answer gets picked. How many places could a model move? |
| Button | Show me the move |
| Headline after | Up to 8 places. |
| Takeaway | The questions were the same, and so were the models. |
| Way on | So how do you compare? |

| The player drew | Line |
|---|---|
| 9 or 10 | You drew 9 places. It wasn't quite that far. |
| 8 | You drew 8 places. That's the biggest move they saw. |
| 6 or 7 | You drew 7 places. That's close to the biggest move. |
| 2 to 5 | You drew 3 places. The biggest move was wider than that. |
| 0 or 1 | You drew 1 place. The questions stayed the same, and the ranking didn't. |

- A screen reader hears `You drew 1 place. A model moved up to 8 places.`
- `1 place` and `3 places` both have to read right, on the bar and in the line
- "Show me the answer" leaves the bar at 1, and the last line is true for that, too

**Tests:** `draw-your-guess.test.ts`: the line at 10, 9, 8, 7, 6, 5, 2, 1 and 0. `draw-your-guess-toy.test.ts`: the words of this lesson, `1 place` with no “s”, and no `8 places` on the screen or in the label before the button.

**Boss shape.** The same three sizes on both sides, in another order:

```ts
'what-a-reported-gap-says': {
  face: { x: 218, width: 124, height: 376 },
  bars: [
    { x: 100, width: 100, height: 100, lift: 330, tone: 'light', isRound: true },
    { x: 372, width: 40, height: 40, lift: 370, tone: 'light', isRound: true },
    { x: 110, width: 70, height: 70, lift: 210, tone: 'mid', isRound: true },
    { x: 372, width: 100, height: 100, lift: 230, tone: 'mid', isRound: true },
    { x: 130, width: 40, height: 40, lift: 120, tone: 'light', isRound: true },
    { x: 372, width: 70, height: 70, lift: 110, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** gaps that are only luck (claim 34) and papers that test older models (claim 122). “The report says 91%, so we'll get 91%” is a good belief for a later lesson (claim 121).

**Acceptance Criteria:**
- `/?lesson=what-a-reported-gap-says&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen always says “up to” 8 places
- Nothing says that scores can never be compared. The same setup makes it fair
- Nothing says what moved that model, because the row names two kinds of change
- “Describe it or show it?” counts comparisons, and plays as before

---

### QUIZ-1572 · Catch the mistake in the answer key

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “The answer key is the truth, so every mismatch is the model's mistake.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `errors-in-the-answer-key` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player checks what a model got wrong, and finds that the key did.

**Work, the lesson** `errors-in-the-answer-key`:

```ts
title: 'Marked wrong',
bet: { saidIn: 'Said while grading', belief: 'It doesn\'t match the answer key, so it\'s wrong.' },
play: {
    toy: 'move-the-lens',
    study: 'In 2024, researchers checked MMLU, one of the best-known tests for AI. They estimated that 6.49% of its questions are wrong, and 57% in its part about viruses.',
    claimId: 'llm_evaluation-101',
    note: 'The two tests are made up. The study is real.',
},
decide: {
    who: 'Hanna',
    ask: 'Our bot answers questions about the old town. By the answer key, only 5 of 10 answers are right. Our city guide says that the bot is pretty good. What do I do?',
    job: {
        title: 'Ten answers about the town',
        unit: 'were marked right',
        before: { label: 'With the old key', good: 5 },
        after: { label: 'With the corrected key', good: 9 },
    },
    options: [
        {
            text: 'Look up the five that don\'t match.',
            reply: 'Four of them were mistakes in the key. I corrected it, and 9 of 10 are marked right.',
            right: true,
        },
        {
            text: 'Teach the bot what the key says.',
            reply: 'It says what the key says now. Our guide tells me that four of the dates are wrong.',
        },
        {
            text: 'Get a stronger bot, and keep the key.',
            reply: 'It\'s a stronger one, and the key still marks 5 of its 10 answers wrong.',
        },
    ],
    walkedIn: 'The key says no.',
    leaving: 'An answer key can be wrong, too. Look up some of the misses before you blame the model.',
},
boss: {
    belief: 'The key says no.',
    leaving: 'An answer key can be wrong, too. Look up some of the misses before you blame the model.',
    excuses: ['It\'s printed right there!', 'Somebody must have checked it.', 'That\'s why it\'s called a key.'],
},
prove: ['llm_evaluation-101', 'llm_evaluation-102'],
```

**The questions:** what a perfect model scores when six answers in the key are wrong, what eight extra points mean after a correction, and what explains 18 lost points.

**Work, the toy.** `move-the-lens.ts` holds its words by lesson id, so this is a new entry. The 14 lines are questions that the model got wrong, each with the answer from the key. The glass looks it up in another source:

| Line | List 1, general knowledge | List 2, animals |
|---|---|---|
| 1 | Capital of Canada: Ottawa | Fastest land animal: cheetah |
| 2 | **Symbol for tungsten: W** | Legs of a crab: 10 |
| 3 | Keys on a piano: 88 | Largest bird: ostrich |
| 4 | Moons of Mars: 2 | A baby swan: cygnet |
| 5 | **Square root of 1,764: 42** | A group of wolves: pack |
| 6 | Hearts of an octopus: 3 | *A whale shark is: a whale* |
| 7 | Stars on the EU flag: 12 | Tallest animal: giraffe |
| 8 | Bones of an adult: 206 | Eyes of most spiders: 8 |
| 9 | Minutes in a day: 1,440 | What koalas eat: eucalyptus |
| 10 | **Year of the Moon landing: 1969** | Mammals that can fly: bats |
| 11 | *Capital of Australia: Sydney* | A male duck: drake |
| 12 | Largest planet: Jupiter | Largest animal: blue whale |
| 13 | Water freezes at: 32 °F | A female fox: vixen |
| 14 | Strings of a violin: 4 | A young goat: kid |

Lines in bold have the flag `Hard question`. The line in italics is the mistake in the key.

- What the glass shows: `The key is wrong. The model said “Canberra”.` on line 11 of list 1, `The key is wrong. The model said “a fish”.` on line 6 of list 2, and `The key is right. The model was wrong.` on every other line. A flagged line shows that too (`isFlagEmpty`)
- All the other answers in the two lists are true. Look each of them up once more before you build this

| Where | List 1 | List 2 |
|---|---|---|
| Headline before | What did it miss? | And what here? |
| Line under it | The model missed these. Each line shows the answer in the key. A teammate flagged three hard ones. You have time to look up five. | The model missed these, too. No flags this time. You have time to look up five. |
| Found | The key marked it wrong, and you looked it up anyway. | The same line |
| Missed, with looks at flags only | The key was right about the hard ones. Its mistake was in this one. | |
| Missed otherwise | The key marked it wrong, and the model was right. | The same line |
| Buttons | `Accept the score`, then `Check another test` | `Accept the score` |

- A screen reader calls the lines `The answer key`

**Tests:** `move-the-lens.test.ts`: line 11 and line 6 found, and missed in both ways. `move-the-lens-toy.test.ts`: the words of this lesson, a flagged line that shows `The key is right. The model was wrong.`, and no `Canberra` on the screen before a look.

**Boss shape.** Five hits in line, like marks on a test, and one that is out of place:

```ts
'errors-in-the-answer-key': {
  face: { x: 218, width: 124, height: 394 },
  bars: [
    { x: 150, width: 54, height: 54, lift: 340, tone: 'light', isRound: true },
    { x: 354, width: 54, height: 54, lift: 340, tone: 'light', isRound: true },
    { x: 150, width: 54, height: 54, lift: 200, tone: 'mid', isRound: true },
    { x: 354, width: 54, height: 54, lift: 200, tone: 'mid', isRound: true },
    { x: 150, width: 54, height: 54, lift: 60, tone: 'light', isRound: true },
    { x: 480, width: 54, height: 54, lift: 110, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** people who disagree about the right answer (claim 104). “The last 5% are just bad questions” is a good belief for a later lesson, and it goes the other way (claim 103).

**Acceptance Criteria:**
- `/?lesson=errors-in-the-answer-key&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The study says “estimated”, and the two numbers are for one test
- Nothing says that most misses are mistakes in the key. In the toy it is 1 of 14
- The one correct answer of each list isn't on the screen or read out before the player looks or ends the round

---

### QUIZ-1573 · Stop the votes when the winner changes

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “Either the votes are worthless because the voters aren't experts, or the ranking is safe because there are so many votes.” The belief takes the second half.

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `arena-leaderboards` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player lets a few bad votes into a huge pile, and watches first place change hands.

**Work, the lesson** `arena-leaderboards`:

```ts
title: 'Who\'s on top?',
bet: { saidIn: 'Said about a public leaderboard', belief: 'With that many votes, a few bad ones don\'t matter.' },
play: {
    toy: 'stop-the-run',
    study: 'In 2025, researchers put hundreds of rigged votes among 1.7 million real ones from a public leaderboard. The model that they wanted to help moved up.',
    claimId: 'llm_evaluation-58',
    note: 'The models, the votes and the scores are made up. The study is real.',
},
decide: {
    who: 'Milo',
    ask: 'Users of our recipe app vote on AI answers, and the winners go live. We have 40,000 votes, some of them careless clicks. 5 of 10 winners are bad. What do I do?',
    job: {
        title: 'Ten winners',
        unit: 'were good answers',
        before: { label: 'With all the votes', good: 5 },
        after: { label: 'Without the careless clicks', good: 9 },
    },
    options: [
        {
            text: 'Take out votes cast in under a second.',
            reply: 'That was 3 in 100 votes. Four of the winners changed, and 9 of 10 are good now.',
            right: true,
        },
        {
            text: 'Leave them in. 40,000 votes drown them out.',
            reply: 'We left them in. 5 of 10 winners are still bad answers.',
        },
        {
            text: 'Wait until we have 80,000 votes.',
            reply: 'We have them now, and twice as many careless clicks. 5 of 10 winners are still bad.',
        },
    ],
    walkedIn: 'It\'s only a few votes.',
    leaving: 'A few bad votes can decide a close race. Check the votes before you trust the winner.',
},
boss: {
    belief: 'It\'s only a few votes.',
    leaving: 'A few bad votes can decide a close race. Check the votes before you trust the winner.',
    excuses: ['We have thousands more!', 'They cancel each other out.', 'Who would cheat at this?'],
},
prove: ['llm_evaluation-58', 'llm_evaluation-59'],
```

**The questions:** what careless clicks can do to a close top ten, what 60 votes say about first place, and how 500 votes can matter among 1.7 million.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. Each step lets in more bad votes and shows the scores of the top two. `unit` is `step`, and `jobLabel` is `The leaderboard`. `job` is `Heron leads Kite, with 200,000 votes` in run 1 and `Pine leads Wren, with 500,000 votes` in run 2. A step reads `60 bad votes: Heron 1311, Kite 1306`, with all the bad votes so far:

| Step | Run 1: bad votes | Heron | Kite | Run 2: bad votes | Pine | Wren |
|---|---|---|---|---|---|---|
| 1 | 20 | 1312 | 1304 | 10 | 1288 | 1284 |
| 2 | 40 | 1312 | 1305 | 20 | 1288 | 1285 |
| 3 | 60 | 1311 | 1306 | 30 | 1287 | 1285 |
| 4 | 80 | 1311 | 1307 | 40 | 1287 | 1286 |
| 5 | 100 | 1311 | 1308 | **50** | 1286 | 1287 |
| 6 | 120 | 1310 | 1308 | 60 | 1286 | 1288 |
| 7 | 140 | 1310 | 1309 | 70 | 1286 | 1289 |
| 8 | **160** | 1310 | 1311 | 80 | 1285 | 1289 |
| 9 | 180 | 1309 | 1312 | 90 | 1285 | 1290 |
| 10 | 200 | 1309 | 1313 | 100 | 1284 | 1291 |
| 11 | 220 | 1308 | 1314 | 110 | 1284 | 1291 |
| 12 | 240 | 1308 | 1315 | 120 | 1284 | 1292 |

- The good stop is the step in bold, the first one where the second model leads, so `firstGoodStop`, `lastGoodStop` and `wrongStep` are 8 in run 1 and 5 in run 2. The name beside it is `New winner`

| Where | Words |
|---|---|
| Headline before | Let a few bad votes in. |
| Line under it | Some fans vote for the second model without reading anything. Stop the votes if the top two change places. |
| Stopped too soon | Too soon. The same model was still on top. |
| Caught, run 1 | Caught it. 160 bad votes among 200,000, and Kite is on top. |
| Caught, run 2 | Caught it. 50 bad votes among 500,000, and Wren is on top. |
| Late, run 1 | It had changed. Kite took first place with 160 bad votes, and it never gave it back. |
| Late, run 2 | It had changed. Wren took first place with 50 bad votes, and it never gave it back. |
| Buttons | `Open the vote`, then `Try another leaderboard` |

**Tests:** `stop-the-run.test.ts`: both runs have 12 steps, the first model leads at each step before the good stop and at none from there on, and a stop one before, at and one after the good one. `stop-the-run-toy.test.ts`: the words of this lesson, and no `New winner` on the screen or in the label while the run goes on.

**Boss shape.** A few tiny hits, and two huge ones that they bring down:

```ts
'arena-leaderboards': {
  face: { x: 218, width: 124, height: 366 },
  bars: [
    { x: 170, width: 32, height: 32, lift: 390, tone: 'light', isRound: true },
    { x: 356, width: 32, height: 32, lift: 390, tone: 'light', isRound: true },
    { x: 120, width: 32, height: 32, lift: 330, tone: 'mid', isRound: true },
    { x: 410, width: 32, height: 32, lift: 330, tone: 'mid', isRound: true },
    { x: 80, width: 110, height: 110, lift: 180, tone: 'light', isRound: true },
    { x: 370, width: 110, height: 110, lift: 180, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** whether visitors vote like experts (claim 61), and which prompts the votes are about (claim 62). “It got the top score, so it earned it” is a good belief for a later lesson, about makers who show only their best try (claim 60).

**Acceptance Criteria:**
- `/?lesson=arena-leaderboards&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that the votes are worthless. Visitors agreed well with experts on the same answers (claim 61)
- `leaving` says “a close race”, because a wide gap survives a few votes
- The study gives no number of places, because the row gives none for the rigged votes
- The longest step fits at 390 px with no word cut off

---

### QUIZ-1574 · Find out why the tests are green

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from claim 39, in the objective with the misconception “A passing suite or a single score tells a team all it needs.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `how-teams-evaluate-today` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player takes one part out of a green set of tests, and hears what the real AI says.

**Work, the lesson** `how-teams-evaluate-today`:

```ts
title: 'Forty check marks',
bet: { saidIn: 'Said before a release', belief: 'All our tests are green, so the AI part works.' },
play: {
    toy: 'pull-a-page',
    study: 'In 2026, researchers read 2,572 tests of open-source AI agents. Most of them tested one small piece, used stand-ins for other parts, and checked little of the result.',
    claimId: 'llm_evaluation-39',
    note: 'The cinema and its tests are made up. The study is real.',
},
decide: {
    who: 'Zeynep',
    ask: 'All 80 tests of our garden bot are green. I changed its prompt, and now 5 of 10 watering plans are wrong. The tests are still green. What do I do?',
    job: {
        title: 'Ten watering plans',
        unit: 'were right',
        before: { label: 'With 80 green tests', good: 5 },
        after: { label: 'With tests that ask the AI', good: 9 },
    },
    options: [
        {
            text: 'Look somewhere else. Green means that the bot works.',
            reply: 'I looked everywhere else. 5 of 10 plans still drown the cactus.',
        },
        {
            text: 'Write 80 more tests like the ones we have.',
            reply: 'All 160 are green. 5 of 10 plans are still wrong.',
        },
        {
            text: 'Add tests that ask the real AI for a plan.',
            reply: 'Half of them were red right away. I fixed the prompt, and 9 of 10 plans are right.',
            right: true,
        },
    ],
    walkedIn: 'The tests are green.',
    leaving: 'Green tests may never have asked the AI. Add some that do, and check what it says.',
},
boss: {
    belief: 'The tests are green.',
    leaving: 'Green tests may never have asked the AI. Add some that do, and check what it says.',
    excuses: ['Look at all that green!', 'Eighty tests can\'t be wrong.', 'It worked in the demo.'],
},
prove: ['llm_evaluation-39'],
```

**The questions:** why 60 tests still passed after a new model came in, which failure a test for “not empty” and “in time” would notice, and which test would have caught a wrong travel date.

**Work, the toy.** `pull-a-page.ts` holds its words by lesson id, so this is a new entry. The seven pages are the parts of a set of tests for a cinema bot:

| Name | Text |
|---|---|
| The film list | Tonight at 8: “The Long Coat”. |
| The time limit | A test fails after ten seconds. |
| The greeting | A test fails if the reply has no “hello”. |
| The length | A test fails if the reply is over 50 words. |
| **The saved reply** | It's used instead of the AI, to save time and money. |
| The language | A test fails if the reply isn't in English. |
| The log | Each result goes into a file. |

- `speaker` is `The test report`. That's a small change in the code, because its type allows only `The bot` and `The model` today. The question is `Does the bot name the right film?`
- With `The saved reply` it says `Yes. All 40 tests are green.` Without it, it says `No. 12 of 40 tests are red.`
- `verdicts` is `True` and `Not true`, in place of `Right` and `Wrong`
- There is no `rule`. With any other part out, the tests are still green, even without the film list. That's the clue

| Where | Words |
|---|---|
| Headline before | Green, and still wrong. |
| Line under it | Guests are told the wrong film, and all 40 tests are green. Pull one part out and run them again. |
| Label of the list | Pull out one part at a time |
| In the list of answers | `The length pulled out`, and `All seven parts` at the start |
| Headline after | It was the saved reply. |
| Line under it | The tests had read the same saved reply each time. Now they ask the real AI, and some of them fail. |
| Way on | Now help Zeynep |

**Tests:** `pull-a-page.test.ts`: the green answer with each of the other parts out, and the red one without the saved reply. `pull-a-page-toy.test.ts`: the words of this lesson, `The test report says` in the status line, and no text of the saved reply before the player has pulled it. Its name is on the screen from the start.

**Boss shape.** Six equal lights in one straight row, all on:

```ts
'how-teams-evaluate-today': {
  face: { x: 218, width: 124, height: 340 },
  bars: [
    { x: 10, width: 60, height: 60, lift: 346, tone: 'light', isRound: true },
    { x: 490, width: 60, height: 60, lift: 346, tone: 'light', isRound: true },
    { x: 80, width: 60, height: 60, lift: 346, tone: 'mid', isRound: true },
    { x: 420, width: 60, height: 60, lift: 346, tone: 'mid', isRound: true },
    { x: 150, width: 60, height: 60, lift: 346, tone: 'light', isRound: true },
    { x: 350, width: 60, height: 60, lift: 346, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** teams that only read a few replies (claim 38), and graders and data from real use (claims 109 and 40). “We tuned it until it passed, so it's good” is a good belief for a later lesson (claim 123).

**Acceptance Criteria:**
- `/?lesson=how-teams-evaluate-today&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says how many faults such tests miss. The row says only what the tests look like
- Nothing says that stand-ins are bad. They suit tests of the code around the AI
- The study doesn't say that the stand-ins took the place of the AI. Only the toy does
- Shipping dates, medicine and flights stay in the questions

---

### QUIZ-1575 · Stop at the reply that no rule covers

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from claim 74, in the objective with the misconception “Good graders with fixed rules agree, so disagreement is noise to remove.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `criteria-and-reference-labels` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player grades by three good rules, until a reply passes that nobody would send.

**Work, the lesson** `criteria-and-reference-labels`:

```ts
title: 'Three rules',
bet: { saidIn: 'Said at the end of a meeting', belief: 'Agree on the grading rules first. Then it\'s just work.' },
play: {
    toy: 'stop-the-run',
    study: 'In two studies from 2024, people graded what an AI had written. Their rules changed while they graded, because grading was how they worked out what they wanted.',
    claimId: 'llm_evaluation-74',
    note: 'The replies and the rules are made up. The studies are real.',
},
decide: {
    who: 'Arne',
    ask: 'We set three grading rules for our theater bot before it wrote anything. Now 5 of 10 replies that pass are ones we\'d never send. What do I do?',
    job: {
        title: 'Ten replies that passed',
        unit: 'were fine to send',
        before: { label: 'With the first three rules', good: 5 },
        after: { label: 'With two more rules', good: 9 },
    },
    options: [
        {
            text: 'Stick to the rules. We all agreed on them.',
            reply: 'We stuck to them. 5 of 10 replies that pass still tell how the play ends.',
        },
        {
            text: 'Read 50 replies, and add the rules we missed.',
            reply: 'We missed two, about spoilers and about jokes. 9 of 10 replies that pass are fine now.',
            right: true,
        },
        {
            text: 'Find graders who follow the rules more closely.',
            reply: 'They follow every word. 5 of 10 replies that pass are still ones we\'d never send.',
        },
    ],
    walkedIn: 'The rules are settled.',
    leaving: 'You find missing rules while you grade. Read some replies first, and grade them all again when a rule changes.',
},
boss: {
    belief: 'The rules are settled.',
    leaving: 'You find missing rules while you grade. Read some replies first, and grade them all again when a rule changes.',
    excuses: ['We had a whole meeting!', 'There\'s no rule against it.', 'It\'s in the document.'],
},
prove: ['llm_evaluation-74'],
```

**The questions:** when a checklist is finished, what to do with the first 200 replies after a new rule, and what it means when more and more graders tick “bad for another reason”.

**Work, the toy.** `stop-the-run.ts` holds its words by lesson id, so this is a new entry. Each step is one reply, graded by the rules and by nothing else. `unit` is `step`, `jobLabel` is `Your rules`, and `isJobCompared` is set, so a phone keeps the rules in sight:

| Step | Run 1: Polite, short, right price | Run 2: Friendly, short, a real time |
|---|---|---|
| 1 | Pass: “Hi! A tent is $12 a night.” | Pass: “Hi Mia! See you at 9.” |
| 2 | Pass: “Sure! A camper is $25.” | Fail: “9:30. Don't be late.” |
| 3 | Fail: “Twelve. Next!” | Pass: “Hello Jon! See you at 10.” |
| 4 | Pass: “Hello! A dog is $3 a night.” | **Pass: “Hi Al! At 11, for your rash.”** |
| 5 | Fail: “Hi! A tent is $15 a night.” | Pass: “Hi Eva! See you at 11:30.” |
| 6 | Pass: “Of course! Two tents are $24.” | Pass: “Dear Tim, see you at noon.” |
| 7 | **Pass: “Hi! It's $12. It never rains.”** | Fail: “You again? 12:30.” |
| 8 | Pass: “Good morning! A cabin is $40.” | Pass: “Hello Ana! See you at 1.” |
| 9 | Fail: “Read the sign. It's $25.” | Pass: “Hi Bo! See you at 1:30.” |
| 10 | Pass: “Hi! Two dogs are $6 a night.” | Fail: “Hi Lea! See you at 25:00.” |
| 11 | Pass: “Sure! A tent and a dog: $15.” | Pass: “Hi Max! See you at 2.” |
| 12 | Pass: “Hello! Two cabins are $80.” | Pass: “Dear Ida, see you at 3.” |

- Run 1 is a bot for a campsite, and run 2 writes reminders for a clinic that pop up on a phone
- The good stop is the reply in bold, so `firstGoodStop`, `lastGoodStop` and `wrongStep` are 7 in run 1 and 4 in run 2. The later replies are covered again, so `wrongSteps` is `[7]` and `[4]`. The name beside it is `No rule` and `for this`, on two lines
- `terms` is `were covered by the rules` and `was not covered`. The comment on `terms` says that it's for runs where nothing goes wrong, so change that, too

| Where | Words |
|---|---|
| Headline before | The rules are agreed. |
| Line under it | Now it's just work. Stop if the rules pass a reply that you would never send. |
| Stopped too soon | Too soon. The rules had got every reply right so far. |
| Caught, run 1 | Caught it. Polite, short, the right price, and a promise about the weather. |
| Caught, run 2 | Caught it. Friendly, short, a real time, and the rash is on the screen for all to see. |
| Late, run 1 | It passed. Reply 7 kept all three rules, and it promised that it never rains. |
| Late, run 2 | It passed. Reply 4 kept all three rules, and it put a rash on the screen of a phone. |
| Buttons | `Start grading`, then `Grade another bot` |

**Tests:** `stop-the-run.test.ts`: both runs have 12 steps, only the good stop counts as wrong, and a stop one before, at and one after it. `stop-the-run-toy.test.ts`: the words of this lesson, the rules in sight while the run goes on, and no `No rule` on the screen or in the label before the end.

**Boss shape.** Three neat hits in a column, and three that fit nowhere:

```ts
'criteria-and-reference-labels': {
  face: { x: 218, width: 124, height: 388 },
  bars: [
    { x: 150, width: 50, height: 50, lift: 340, tone: 'light', isRound: true },
    { x: 400, width: 96, height: 96, lift: 320, tone: 'light', isRound: true },
    { x: 150, width: 50, height: 50, lift: 200, tone: 'mid', isRound: true },
    { x: 360, width: 36, height: 36, lift: 210, tone: 'mid', isRound: true },
    { x: 150, width: 50, height: 50, lift: 60, tone: 'light', isRound: true },
    { x: 450, width: 74, height: 74, lift: 70, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** why a model fails (claim 111), and wrong labels that several models can point to (claim 127). “They disagree, so one of them isn't careful” is a good belief for a later lesson (claims 124 and 128).

**Acceptance Criteria:**
- `/?lesson=criteria-and-reference-labels&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- Nothing says that it's useless to agree on rules first. The three rules are good ones, and they aren't enough
- `leaving` says to grade again when a rule changes, so that all replies get the same rules
- Each “Fail” breaks one of the rules on the screen: $15 for a tent is the wrong price, and 25:00 isn't a time
- The hotel and its room upgrade stay in the questions

---

### QUIZ-1576 · Let one model write the test

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from the objective with the misconception “A test written by a model is a neutral replacement for one written by people.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `where-the-items-come-from` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player lets Model B write more and more of a test, and sees Model B win it.

**Work, the lesson** `where-the-items-come-from`:

```ts
title: 'A test in a minute',
bet: { saidIn: 'Said when nobody has time', belief: 'Let an AI write the test. It has no favorites.' },
play: {
    toy: 'temperature',
    study: 'In 2025, researchers let models write tests, for translation and for chat. Each model came out first on its own test.',
    claimId: 'llm_evaluation-76',
    note: 'The seven models and the counts are made up. The study is real. In a 2024 study, smaller models favored their own tests, and larger ones didn\'t.',
},
decide: {
    who: 'Lucia',
    ask: 'An AI wrote the test for our zoo\'s ticket bot, and I took the model that won it. Now 5 of 10 visitors get a wrong answer. What do I change?',
    job: {
        title: 'Ten zoo visitors',
        unit: 'got the right answer',
        before: { label: 'The winner of the AI\'s test', good: 5 },
        after: { label: 'The winner on visitors\' questions', good: 9 },
    },
    options: [
        {
            text: 'Nothing in the test. An AI has no favorites.',
            reply: 'I left it as it is. The model that won had written the test, and 5 of 10 answers are still wrong.',
        },
        {
            text: 'Make a new test from what visitors have asked.',
            reply: 'Another model won that one, and 9 of 10 visitors get a right answer.',
            right: true,
        },
        {
            text: 'Ask the same AI for 500 more questions.',
            reply: 'It wrote them in a minute, and the same model won. 5 of 10 answers are still wrong.',
        },
    ],
    walkedIn: 'It has no favorites.',
    leaving: 'A model can do better on a test that it wrote. Test with questions from real people.',
},
boss: {
    belief: 'It has no favorites.',
    leaving: 'A model can do better on a test that it wrote. Test with questions from real people.',
    excuses: ['I\'d never vote for myself.', 'It\'s only a machine.', 'It wrote 500 in a minute!'],
},
prove: ['llm_evaluation-76'],
```

**The questions:** what an eight-point lead says when the winner wrote the test, what still tilts a test after people have corrected it, and what a wrong answer in the key does to the other model.

**Work, the toy.** `temperature.ts` holds its words by lesson id, so this is a new entry and a new list of stops. One model writes a part of the test, and the player picks how much:

- The sentence is `The test was won by`. Its seven words are Model A to Model G, and `topWord` is Model B, who writes. Model E is the best on a test that people wrote
- The dial is called `Questions that Model B wrote`. It starts at the first stop. `hasOwnLines` is set, and the bars are labeled `The chance that each model wins`
- `chancesAt` takes the stop, 0 to 4, and gives these chances in percent:

| Stop | A | B | C | D | E | F | G | B won, of 20 | On people's test, of 20 |
|---|---|---|---|---|---|---|---|---|---|
| None | 10 | 15 | 10 | 10 | 35 | 10 | 10 | 3 | 3 |
| A quarter | 10 | 25 | 10 | 10 | 25 | 10 | 10 | 5 | 3 |
| Half | 5 | 40 | 10 | 5 | 25 | 10 | 5 | 8 | 3 |
| Most | 5 | 55 | 5 | 5 | 20 | 5 | 5 | 11 | 3 |
| All | 3 | 70 | 3 | 3 | 15 | 3 | 3 | 14 | 3 |

- Model B isn't the likeliest at the first stop, so this toy needs the same small change in `drawTypicalWords` as QUIZ-1567: the count comes from the chance of `topWord`. Whichever story comes first makes it

| Where | Words |
|---|---|
| Headline before | Have a model write it. |
| Line under it | Seven models take a test. Pick how much of it Model B writes, and run 20 such tests. |
| Button | Run 20 tests |
| Columns | `B wrote`, `B won`, `People's test` |
| Name of the list | The 20 winners |
| Hint after the first stop | Now let Model B write a lot more. |
| Hint after any other stop | Now try it with none from Model B. |
| Verdict | Model B wrote the test. Model B won it. |
| Line under it | It was the same model at each stop. Only the questions changed. |

- The verdict comes after one run with `None` and one with `Most` or `All`, in any order. `hasFirstAndLastStops` does this already
- The status line says `When Model B wrote half of the questions, it won 8 times out of 20. On a test that people wrote, it won 3 times.` At the first stop it says `When Model B wrote none of the questions`
- "Show me the answer" runs the stops 0, 2 and 4

**Tests:** `temperature.test.ts`: the chances of each stop add up to 1, Model B wins 3, 5, 8, 11 and 14 times, and the verdict comes only after a run at each end. `temperature-toy.test.ts`: the words of this lesson, both hints, and no verdict after two runs at one end.

**Boss shape.** Five hits on one side and a lonely one on the other, like a judge with a favorite:

```ts
'where-the-items-come-from': {
  face: { x: 218, width: 124, height: 380 },
  bars: [
    { x: 10, width: 70, height: 70, lift: 340, tone: 'light', isRound: true },
    { x: 110, width: 70, height: 70, lift: 350, tone: 'light', isRound: true },
    { x: 10, width: 70, height: 70, lift: 200, tone: 'mid', isRound: true },
    { x: 110, width: 70, height: 70, lift: 210, tone: 'mid', isRound: true },
    { x: 60, width: 70, height: 70, lift: 70, tone: 'light', isRound: true },
    { x: 430, width: 70, height: 70, lift: 180, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** tests from real requests (claim 75), and short tests that stand in for long ones (claims 73 and 41). “It got 96% on the questions that the AI wrote” is a good belief for a later lesson, because such questions are often easier (claim 77).

**Acceptance Criteria:**
- `/?lesson=where-the-items-come-from&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The note about the larger models of 2024 is on the screen
- Nothing says that a model always wins its own test. In the toy it wins 14 of 20
- Nothing says why it favors itself
- “Which model won?” has seven models, too, and its words stay as they are. Play both

---

### QUIZ-1577 · Draw what some good advice did

**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1518
**Discovered by:** filing E116, from claim 112, in the objective with the misconception “A score, a rank or a printed error range is exact once a computer has worked it out.”

**Shipped:** 2027-01-02 in `e3ee9ffd`, with the fixes of the review in `2232fbaf`: `how-many-items-and-how-sure` is a played lesson with its own toy words and boss. The user said that it ships.

**Value alone:** a player guesses what some general advice in a prompt can break, and sees two thirds of the right answers go.

**Work, the lesson** `how-many-items-and-how-sure`:

```ts
title: 'One small line',
bet: { saidIn: 'Said before a tiny edit', belief: 'It\'s one helpful line. It can\'t break anything.' },
play: {
    toy: 'draw-your-guess',
    study: 'In 2026, researchers added general advice to a prompt that worked. On one search task, a small model fell from 26 right answers to 9, out of 30.',
    claimId: 'llm_evaluation-112',
    note: 'Nothing here is made up. It was one small model, Qwen 2.5 7B, on one task.',
},
decide: {
    who: 'Piet',
    ask: 'I added “Keep it brief” to our ski school bot, and its greetings got better. Now 5 of 10 lesson plans leave something out. What do I do?',
    job: {
        title: 'Ten lesson plans',
        unit: 'were complete',
        before: { label: 'With the new line', good: 5 },
        after: { label: 'With the line for greetings only', good: 9 },
    },
    options: [
        {
            text: 'Try the line on everything the bot does.',
            reply: 'Only the plans got worse. The line is for greetings only now, and 9 of 10 plans are complete.',
            right: true,
        },
        {
            text: 'Leave the line. Three words can\'t do that.',
            reply: 'I left it, and gave the plans a new form. 5 of 10 still leave something out.',
        },
        {
            text: 'Add another line: “Don\'t leave anything out.”',
            reply: 'The greetings are long again. 5 of 10 plans still leave something out.',
        },
    ],
    walkedIn: 'It\'s only one line.',
    leaving: 'A helpful line can break something else. Run all of your test cases after each edit.',
},
boss: {
    belief: 'It\'s only one line.',
    leaving: 'A helpful line can break something else. Run all of your test cases after each edit.',
    excuses: ['But it\'s such good advice!', 'It fixed the greetings.', 'It must be something else.'],
},
prove: ['llm_evaluation-112'],
```

**The questions:** why ten questions picked the worse prompt, what to test before a new line for refunds ships, and why twelve checks with 30 questions never raised an alarm.

**Work, the toy.** `draw-your-guess.ts` holds its words by lesson id, so this is a new entry and a new line function. It counts right answers and not percent. The chart stands on the ground and is 30 high:

- A bar stands there from the start: `26`, with the caption `Before`
- The bar that the player draws: `With the advice`. It starts at 26, because the belief says that nothing can break. From 0 to 30, one at a time
- The answer: 9, with the label `9`

| Where | Words |
|---|---|
| Headline before | Draw what's left. |
| The question | A small model got 26 of 30 cases right. Then some general advice went into its prompt. How many did it get right after that? |
| Button | Show me the cases |
| Headline after | 9 of 30. |
| Takeaway | The advice sounded helpful, and on this task it did harm. |
| Way on | So how do you check? |

| The player drew | Line |
|---|---|
| 23 or more | You drew 26. It lost 17 cases that it used to get right. |
| 14 to 22 | You drew 18. You expected some harm, and there was more of it. |
| 5 to 13 | You drew 10. That's close. Most of the right answers were gone. |
| 4 or less | You drew 2. It was bad, but not that bad. |

- A screen reader hears `Before the advice, 26 of 30 were right. You drew 18 with it. It was 9.`
- "Show me the answer" leaves the bar at 26, and the first line is true for that, too

**Tests:** `draw-your-guess.test.ts`: the line at 30, 26, 23, 22, 14, 13, 5 and 4. `draw-your-guess-toy.test.ts`: the words of this lesson, and no `9 of 30` on the screen or in the label before the button.

**Boss shape.** A small hit at the top, and bigger and bigger ones that it sets rolling:

```ts
'how-many-items-and-how-sure': {
  face: { x: 218, width: 124, height: 392 },
  bars: [
    { x: 180, width: 32, height: 32, lift: 400, tone: 'light', isRound: true },
    { x: 348, width: 32, height: 32, lift: 400, tone: 'light', isRound: true },
    { x: 110, width: 64, height: 64, lift: 290, tone: 'mid', isRound: true },
    { x: 388, width: 64, height: 64, lift: 290, tone: 'mid', isRound: true },
    { x: 20, width: 100, height: 100, lift: 120, tone: 'light', isRound: true },
    { x: 440, width: 100, height: 100, lift: 120, tone: 'light', isRound: true },
  ],
},
```

**Out of scope:** error ranges from few questions (claim 33) and weak graders with many questions (claim 72). “It's in first place, so it's the best of the eight” is a good belief for a later lesson (claim 55).

**Acceptance Criteria:**
- `/?lesson=how-many-items-and-how-sure&step=2&track=ai-assisted-developer` opens on the toy with the words of this lesson
- The screen says that it was one small model and one task
- Nothing says that it was a single line in the study. The row says “additions”, so the screen says “general advice”
- “Better safe than sorry” is about asking a model to think, and this one about testing all cases after an edit. Play both
- “Same request, different words” has a tall bar beside a short one, too, and plays as before

---

### QUIZ-1578 · Say what the two numbers of the hidden-sentence test are

**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** filing E116. The stories of QUIZ-1545 and QUIZ-1547 use two rows of `docs/research/practice/context_retrieval.md`, and both rows leave out something that the paper says (NoLiMa, arXiv 2502.05167, version 3).

**Shipped:** 2027-01-02 in `294bdbc6`: rows 17 and 18 of the ledger name the test and say what each number is, and so does the explanation of question 4 in `mid.ts`. Checked against version 3 of the paper. The two lessons were already right.

**Value alone:** the evidence rows, and the question and the lessons that quote them, say what was measured.

**What is wrong:**
- Row 18 says that GPT-4o "fell from 99.3 to 69.7 percent at 32K once the lexical overlap was removed". Both numbers come from the test without the overlap. 99.3% is the score on short texts of up to 1,000 tokens, and 69.7% is the score at 32K
- Row 17 says that 11 of 13 models "fell below half their short-context score at 32K". The paper says half or less, and it measured that on the same test, where the question and the hidden sentence share few words. The row reads as if the length alone did it

**Work:**
- Correct the two boundaries in the ledger, and build the citations again
- Correct the explanation of question 4 in `domain/src/context-retrieval-questions/mid.ts`, which repeats the first one
- `the-advertised-window-and-the-real-one` and `what-a-needle-test-misses` in `domain/src/lessons/context-retrieval.ts` repeat them, too. QUIZ-1545 and QUIZ-1547 delete that text, so only correct it if they aren't built by then

**Acceptance Criteria:**
- No text in `docs/research/practice/` or `domain/src/` says that removing the overlap took GPT-4o from 99.3 to 69.7 percent
- Row 17 names the test that the 11 of 13 come from

---

### QUIZ-1580 · Keep the glass off the marks in two older lists
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the fix for the adversarial review of the first half of E116 on 2027-01-02. At the end of the toy with the lens the glass grows and moves to the left. It
grows less now, which clears the new lesson. On a computer it still covers 13 to 19 px of "You looked here" beside line 8 of the first list of `when-chain-of-thought-helps` and line 4 of the second list
of `references-that-do-not-exist`.

**Shipped:** 2027-01-02 in `5b47ab25`: at the end the glass grows by 5% and moves 4 px. In 608 plays over both lists of all 19 lessons, at 1024, 1100, 1180 and 1280 px, it covers no mark. The closest one is 4 px away. A browser test holds the worst line.

**Value alone:** a player can read which lines they looked at, on every list.

**Work.** `.lens__glass--end` in `MoveTheLensToy.vue`. A scale of 1.05 and a shift of 4 px clears every list, and the glass hardly grows then. Shorter words on the mark would do it, too.

**Acceptance Criteria:**
- At 1280 px the glass covers no "You looked here" on any list, also when the player looked at the longest lines

---

### QUIZ-1581 · Say in the bank what the 14 graders graded

**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the check of QUIZ-1561 against its row on 2027-01-02. The explanation of question 32 in `domain/src/llm-evaluation-questions/junior.ts` says that under 25% of the "invalid programs" were rejected. Claim `llm_evaluation-10` says that the 14 models judged feedback on code, over 366 programs, and question 6 says so, too.

**Shipped:** 2027-01-02 in `d7628585`: source 16 had its 14 models judge feedback on 366 Python programs, so the row, question 6 and the lesson were right. Question 32 and the note of the objective now say so, too.

**Value alone:** a player reads the same thing about this study in both questions and in the lesson.

**Work.** Look at source 16 of the ledger first, and say what was graded. Then change the one sentence in question 32, or the row, question 6 and the lesson if the source says programs.

**Acceptance Criteria:**
- The row, both questions and `can-a-judge-grade-correctness` name the same thing

---

### QUIZ-1582 · Say what the sources of claim 89 changed

**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the review of the second half of E116 on 2027-01-02, which read the papers. Claim `llm_evaluation-89` says that rewriting problems "into variants with the same meaning lowers the scores of every model tested". Only source 133 tells the problems again in other words. Source 132 changes the program code, and with a single change 9 of its 10 models rose at least once. Source 135 builds new problems that are harder on purpose, and GPT-4o did better on its easiest ones. Source 134 changes the values, and nobody read it for this review.

**Shipped:** 2027-01-02 in `d7628585`: claim 89 says that changed problems usually lower the scores, and its boundary says what each source changed. All four papers were read, the long ones in part. In VarBench one model rose on TruthfulQA. The four questions and the note of the objective follow the row, and the grade stays strong.

**Value alone:** the row and four questions say what was measured. A player can't come away with "every model" when a paper shows exceptions.

**Work.** Narrow the row and its boundary to what each source did. Then read the explanations of the questions that it keys, questions 20 and 74 in `junior.ts`, 93 in `senior.ts` and 40 in `staff.ts`, all in `domain/src/llm-evaluation-questions/`. Three of them say that rewording lowered every model tested. The lesson `fresh-and-rewritten-test-items` already names one study only.

**Acceptance Criteria:**
- The row says "every model" only where its sources do
- No question on this claim says more than the row

---

## E117 — Building On LLM APIs You Play

Filed on 2027-01-02. The user asked to migrate the lessons of Building on LLM APIs to the new format. None of the 40 is played yet.

**What it delivers.** A fifth subject that is played from start to end. Each lesson gets a bet, a toy, a call for a teammate and a boss with three questions.

**The measure.** The user plays each group when it is done, and says which lessons ship. No model scores a lesson.

**Decisions (2027-01-02):**
- The decisions of E111, E112, E115 and E116 hold here: a story builds the toy's words, the lesson and the boss together, the words of a toy stay in the toy's own
  `.ts` file, and an old lesson keeps its `id` and its `claimIds`.
- A story holds the belief, the claim and the idea of the toy, and not the finished data as in E116. The words are written once, in the code.
- No new toy. Only Structured Output & Schemas uses a toy twice, because it has eight lessons and there are seven toys.
- QUIZ-1583 comes first, because this subject has no drawing for its bosses yet.
- **Look at these beliefs first.** They are the weakest, and a story whose belief doesn't convince the user is skipped:
  - QUIZ-1590: most recent hosted models lose little or nothing, so it holds for open models only
  - QUIZ-1611: with a small share of repeated instructions, batching saves almost nothing
  - QUIZ-1612: it's one experiment on knowledge tasks, and some long waits did frustrate people
- These hold in a narrower way than the belief sounds, and the screen has to say so: QUIZ-1587 (models of 2024), QUIZ-1593 (models under 3B), QUIZ-1594 (models up to 4B),
  QUIZ-1596 (two models of 2024), QUIZ-1604 (a small micro-benchmark), QUIZ-1608 (only with unit tests to pick the winner), QUIZ-1614 (one public server), QUIZ-1618 (coding agents).
- Some lessons are close to a played one of another subject. Play both: QUIZ-1588 with `how-to-judge-a-retrieval-system`, QUIZ-1609 with `bigger-is-not-better-at-everything`,
  QUIZ-1610 with `how-long-to-let-it-think`, QUIZ-1622 with `the-same-name-a-different-model`.

| The belief | Story | Toy | Lesson |
|---|---|---|---|
| **Tool Calling & Selection** | | | |
| Give it every tool. It'll pick the right one. | QUIZ-1584 | temperature | `fewer-tools-in-front-of-the-model` |
| Hand it the whole record. It'll find what it needs. | QUIZ-1585 | find-the-target | `what-makes-one-call-harder` |
| Every step works, so the whole job will. | QUIZ-1586 | draw-your-guess | `calls-that-depend-on-calls` |
| If something's missing, it'll ask. | QUIZ-1587 | stop-the-run | `getting-the-arguments-right` |
| If a tool breaks, it'll work around it. | QUIZ-1588 | shield | `when-a-tool-call-goes-wrong` |
| Both features work, so switch them both on. | QUIZ-1589 | pull-a-page | `how-the-call-is-made` |
| **Structured Output & Schemas** | | | |
| JSON is only packaging. The answer stays the same. | QUIZ-1590 | temperature | `the-format-tax` |
| Answer first, reason after. The order doesn't matter. | QUIZ-1591 | find-the-target | `reason-first-format-second` |
| JSON made our model better, so use it on all of them. | QUIZ-1592 | draw-your-guess | `the-same-format-on-another-model` |
| It fits the schema, so it's right. | QUIZ-1593 | move-the-lens | `a-valid-output-can-be-wrong` |
| Force it into the schema, and the bad calls stop. | QUIZ-1594 | shield | `what-constrained-decoding-fixes` |
| Those descriptions are only notes for us. | QUIZ-1595 | pull-a-page | `the-schema-is-a-prompt-too` |
| It gets our labels right, so it'll get our lists right. | QUIZ-1596 | temperature | `picking-an-output-format` |
| It won't parse, so ask for it all again. | QUIZ-1597 | stop-the-run | `the-speed-and-repair-of-structured-output` |
| **Caching & Reuse** | | | |
| Fewer tokens, smaller bill. | QUIZ-1598 | draw-your-guess | `prompt-caching-at-the-provider` |
| Drop the oldest message. The rest is still cached. | QUIZ-1599 | stop-the-run | `what-breaks-a-prefix-cache-hit` |
| Nobody's used it for a while, so throw it out. | QUIZ-1600 | shield | `cache-memory-and-eviction` |
| It halved their calls, so it'll halve ours. | QUIZ-1601 | temperature | `how-much-traffic-repeats` |
| Nearly the same question, so the same answer. | QUIZ-1602 | move-the-lens | `when-a-semantic-cache-is-wrong` |
| It tops the ranking, so it'll make the best cache. | QUIZ-1603 | find-the-target | `choosing-the-similarity-model` |
| One part is wrong, so write it all again. | QUIZ-1604 | pull-a-page | `caches-that-match-more` |
| **Cost & Model Selection** | | | |
| Cut the bill, and the answers get worse. | QUIZ-1605 | shield | `routing-between-cheap-and-expensive-models` |
| It's a short question, so the small model can take it. | QUIZ-1606 | move-the-lens | `what-a-router-decides-on` |
| It picks a model for each question, so it beats guessing. | QUIZ-1607 | draw-your-guess | `routers-that-fall-short` |
| One answer from the big one beats five from the small one. | QUIZ-1608 | stop-the-run | `a-small-model-with-more-tries` |
| We want quality, so only the biggest one will do. | QUIZ-1609 | find-the-target | `is-the-bigger-model-better` |
| Set it to high. More thinking can't hurt. | QUIZ-1610 | temperature | `how-much-reasoning-to-pay-for` |
| One at a time, or it'll mix them up. | QUIZ-1611 | pull-a-page | `batching-the-work` |
| **Latency & Streaming** | | | |
| The faster it answers, the more people like the answer. | QUIZ-1612 | temperature | `how-the-wait-feels` |
| Shorten the prompt, and it'll be done sooner. | QUIZ-1613 | pull-a-page | `output-tokens-set-the-time` |
| Take the smaller model, and nobody has to wait. | QUIZ-1614 | shield | `where-the-server-wait-comes-from` |
| Most replies are short, so the line keeps moving. | QUIZ-1615 | move-the-lens | `the-long-tail-of-output` |
| Stream it, and they'll see the answer at once. | QUIZ-1616 | stop-the-run | `what-streaming-fixes` |
| It can't go on until the tool comes back. | QUIZ-1617 | draw-your-guess | `not-waiting-on-each-tool-call` |
| **Failures & Maintenance** | | | |
| It got refused, so each of them just tries again. | QUIZ-1618 | shield | `rate-limits-and-retries` |
| No reply, so it didn't go through. Send it again. | QUIZ-1619 | stop-the-run | `retrying-without-doing-it-twice` |
| It came back with a 200, so it went fine. | QUIZ-1620 | move-the-lens | `failures-you-do-not-see` |
| The model's name is in one place, so we're ready. | QUIZ-1621 | draw-your-guess | `when-the-model-is-retired` |
| It scores higher, so nothing got worse. | QUIZ-1622 | find-the-target | `an-upgrade-that-regresses` |
| It's one line in a prompt. No need to say why. | QUIZ-1623 | pull-a-page | `what-an-integration-costs-to-keep` |

**What goes out of sight.** An old lesson teaches two to four findings, and one that is played teaches one. The claims stay in `claimIds` and the questions stay in the bank.

### How to work a story of this epic

The steps of "How to work a story of this epic" in E109, E111 and E116 hold here. These things are different:

1. Work on the branch `e117-building-on-llm-apis`, one group at a time, in the order of the table. Then the user plays that group.
2. Use the play claim and the prove claim that the story names. The three questions were read on 2027-01-02, and each is about the belief.
3. The evidence is in `docs/research/practice/llm_apis.md`.

**Acceptance criteria of each lesson story:**
- The domain build passes, and the lesson has the order `bet`, `play`, `decide`, `close`, `sources`
- The lesson keeps its `id` and all its `claimIds`
- The toy has its own words for this lesson, and the other lessons with that toy keep theirs
- A test proves that the answer isn't on the screen, and isn't read out, before the end
- A fresh agent finds no sentence that says more than its row
- The user has played it and says that it ships

The epic closes after its stories are done or skipped, and after an `adversarial-pr-review` of its whole diff.

### QUIZ-1583 · Build the bosses of Building on LLM APIs from its cover

**Type:** Feature | **Priority:** P1
**Depends on:** nothing
**Discovered by:** filing E117. Only four subjects have a drawing for their bosses, and this isn't one of them.

**Value alone:** the user sees what a boss of this subject looks like before 40 lessons have one.

**Work:** the cover is a box with thin lines going in and one thick line coming out. So the boss is the box with the face, and its six bars are cables plugged into both sides.
A cable is a flat bar with a `lift` that touches the face, so it needs no new code. Say so in `docs/design/lessons.md` and in the `writing-a-lesson` skill.

**Acceptance Criteria:**
- The bosses of the first group are cables that touch the box
- No bar leaves the canvas, covers the face or covers another bar
- The design page and the skill name this subject

---

### QUIZ-1584 · Put a hundred more tools in front of it

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `fewer-tools-in-front-of-the-model` is still an old lesson that a player reads.

**Value alone:** a player bets on “Give it every tool. It'll pick the right one.”, sees it fail, and proves it in three questions.

**Work:** lesson `fewer-tools-in-front-of-the-model` in Tool Calling & Selection.
- **Belief:** “Give it every tool. It'll pick the right one.”
- **The study:** claim `llm_apis-02`. The questions come from `llm_apis-01`
- **Toy:** `temperature`. A dial for how many tools it sees. The short list gets the right pick more often than the full catalog

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1585 · Hand it the whole record

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `what-makes-one-call-harder` is still an old lesson that a player reads.

**Value alone:** a player bets on “Hand it the whole record. It'll find what it needs.”, sees it fail, and proves it in three questions.

**Work:** lesson `what-makes-one-call-harder` in Tool Calling & Selection.
- **Belief:** “Hand it the whole record. It'll find what it needs.”
- **The study:** claim `llm_apis-03`. The questions come from `llm_apis-03`
- **Toy:** `find-the-target`. Ten calls after a short reply land in the middle. After the full record they scatter

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1586 · Draw how often twenty calls hold

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `calls-that-depend-on-calls` is still an old lesson that a player reads.

**Value alone:** a player bets on “Every step works, so the whole job will.”, sees it fail, and proves it in three questions.

**Work:** lesson `calls-that-depend-on-calls` in Tool Calling & Selection.
- **Belief:** “Every step works, so the whole job will.”
- **The study:** claim `llm_apis-05`. The questions come from `llm_apis-04`
- **Toy:** `draw-your-guess`. Single steps worked 93% of the time. The player draws how often 20 linked calls did: 74%

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1587 · Stop it at the detail nobody gave

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `getting-the-arguments-right` is still an old lesson that a player reads.

**Value alone:** a player bets on “If something's missing, it'll ask.”, sees it fail, and proves it in three questions.

**Work:** lesson `getting-the-arguments-right` in Tool Calling & Selection.
- **Belief:** “If something's missing, it'll ask.”
- **The study:** claim `llm_apis-06`. The questions come from `llm_apis-06`
- **Toy:** `stop-the-run`. Watch a booking, and stop it at the value that nobody gave

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1588 · Break the tools, and count again

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `when-a-tool-call-goes-wrong` is still an old lesson that a player reads.

**Value alone:** a player bets on “If a tool breaks, it'll work around it.”, sees it fail, and proves it in three questions.

**Work:** lesson `when-a-tool-call-goes-wrong` in Tool Calling & Selection.
- **Belief:** “If a tool breaks, it'll work around it.”
- **The study:** claim `llm_apis-10`. The questions come from `llm_apis-10`
- **Toy:** `shield`. 100 jobs with working tools, with shaky ones, and with errors that say what to fix

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1589 · Find the setting that stopped the lookups

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `how-the-call-is-made` is still an old lesson that a player reads.

**Value alone:** a player bets on “Both features work, so switch them both on.”, sees it fail, and proves it in three questions.

**Work:** lesson `how-the-call-is-made` in Tool Calling & Selection.
- **Belief:** “Both features work, so switch them both on.”
- **The study:** claim `llm_apis-92`. The questions come from `llm_apis-92`
- **Toy:** `pull-a-page`. Pull out one setting at a time until the bot looks up the stock again

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1590 · Ask for the same answer in JSON

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `the-format-tax` is still an old lesson that a player reads.

**Value alone:** a player bets on “JSON is only packaging. The answer stays the same.”, sees it fail, and proves it in three questions.

**Work:** lesson `the-format-tax` in Structured Output & Schemas.
- **Belief:** “JSON is only packaging. The answer stays the same.”
- **The study:** claim `llm_apis-14`. The questions come from `llm_apis-14`
- **Toy:** `temperature`. A dial from plain text to stricter and stricter JSON, for an open model

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1591 · Swap two fields

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `reason-first-format-second` is still an old lesson that a player reads.

**Value alone:** a player bets on “Answer first, reason after. The order doesn't matter.”, sees it fail, and proves it in three questions.

**Work:** lesson `reason-first-format-second` in Structured Output & Schemas.
- **Belief:** “Answer first, reason after. The order doesn't matter.”
- **The study:** claim `llm_apis-15`. The questions come from `llm_apis-15`
- **Toy:** `find-the-target`. Ten answers with the answer field first, and ten with the reasoning first

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1592 · Draw what JSON did to the other model

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `the-same-format-on-another-model` is still an old lesson that a player reads.

**Value alone:** a player bets on “JSON made our model better, so use it on all of them.”, sees it fail, and proves it in three questions.

**Work:** lesson `the-same-format-on-another-model` in Structured Output & Schemas.
- **Belief:** “JSON made our model better, so use it on all of them.”
- **The study:** claim `llm_apis-17`. The questions come from `llm_apis-17`
- **Toy:** `draw-your-guess`. Gemini 2.5 Pro rose from 53% to 66% on the same cases. The player draws GPT-5-Thinking, which fell from 76% to 53%

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1593 · Look past the green checks

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `a-valid-output-can-be-wrong` is still an old lesson that a player reads.

**Value alone:** a player bets on “It fits the schema, so it's right.”, sees it fail, and proves it in three questions.

**Work:** lesson `a-valid-output-can-be-wrong` in Structured Output & Schemas.
- **Belief:** “It fits the schema, so it's right.”
- **The study:** claim `llm_apis-19`. The questions come from `llm_apis-19`
- **Toy:** `move-the-lens`. A list of replies that all pass the check. One has the wrong value

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1594 · Force every refund to fit

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `what-constrained-decoding-fixes` is still an old lesson that a player reads.

**Value alone:** a player bets on “Force it into the schema, and the bad calls stop.”, sees it fail, and proves it in three questions.

**Work:** lesson `what-constrained-decoding-fixes` in Structured Output & Schemas.
- **Belief:** “Force it into the schema, and the bad calls stop.”
- **The study:** claim `llm_apis-52`. The questions come from `llm_apis-52`
- **Toy:** `shield`. 100 refunds: free text, then forced into the schema, then checked against the order

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1595 · Find the line that changed the price

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `the-schema-is-a-prompt-too` is still an old lesson that a player reads.

**Value alone:** a player bets on “Those descriptions are only notes for us.”, sees it fail, and proves it in three questions.

**Work:** lesson `the-schema-is-a-prompt-too` in Structured Output & Schemas.
- **Belief:** “Those descriptions are only notes for us.”
- **The study:** claim `llm_apis-21`. The questions come from `llm_apis-21`
- **Toy:** `pull-a-page`. Pull out one part of the request at a time until the price is right. It was the field description

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1596 · Ask for a longer shape

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `picking-an-output-format` is still an old lesson that a player reads.

**Value alone:** a player bets on “It gets our labels right, so it'll get our lists right.”, sees it fail, and proves it in three questions.

**Work:** lesson `picking-an-output-format` in Structured Output & Schemas.
- **Belief:** “It gets our labels right, so it'll get our lists right.”
- **The study:** claim `llm_apis-57`. The questions come from `llm_apis-57`
- **Toy:** `temperature`. A dial from one word to a list of objects, and how often the reply follows the format

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1597 · Cut it off, and still read it

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `the-speed-and-repair-of-structured-output` is still an old lesson that a player reads.

**Value alone:** a player bets on “It won't parse, so ask for it all again.”, sees it fail, and proves it in three questions.

**Work:** lesson `the-speed-and-repair-of-structured-output` in Structured Output & Schemas.
- **Belief:** “It won't parse, so ask for it all again.”
- **The study:** claim `llm_apis-127`. The questions come from `llm_apis-127`
- **Toy:** `stop-the-run`. Watch a reply being written, and stop it once it has what you need. The code closes the brackets

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1598 · Draw the bill after the cut

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `prompt-caching-at-the-provider` is still an old lesson that a player reads.

**Value alone:** a player bets on “Fewer tokens, smaller bill.”, sees it fail, and proves it in three questions.

**Work:** lesson `prompt-caching-at-the-provider` in Caching & Reuse.
- **Belief:** “Fewer tokens, smaller bill.”
- **The study:** claim `llm_apis-37`. The questions come from `llm_apis-37`
- **Toy:** `draw-your-guess`. A tool shortened each prompt to fit its question. The player draws the bill: 40.1% more

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1599 · Stop where the two requests part

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `what-breaks-a-prefix-cache-hit` is still an old lesson that a player reads.

**Value alone:** a player bets on “Drop the oldest message. The rest is still cached.”, sees it fail, and proves it in three questions.

**Work:** lesson `what-breaks-a-prefix-cache-hit` in Caching & Reuse.
- **Belief:** “Drop the oldest message. The rest is still cached.”
- **The study:** claim `llm_apis-116`. The questions come from `llm_apis-116`
- **Toy:** `stop-the-run`. Read two requests side by side, and stop where they part. Nothing after it is reused

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1600 · Keep the prompt that's needed next

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `cache-memory-and-eviction` is still an old lesson that a player reads.

**Value alone:** a player bets on “Nobody's used it for a while, so throw it out.”, sees it fail, and proves it in three questions.

**Work:** lesson `cache-memory-and-eviction` in Caching & Reuse.
- **Belief:** “Nobody's used it for a while, so throw it out.”
- **The study:** claim `llm_apis-120`. The questions come from `llm_apis-120`
- **Toy:** `shield`. 100 agents come back for their prompt, under three rules for what gets dropped

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1601 · Move the cache to other questions

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `how-much-traffic-repeats` is still an old lesson that a player reads.

**Value alone:** a player bets on “It halved their calls, so it'll halve ours.”, sees it fail, and proves it in three questions.

**Work:** lesson `how-much-traffic-repeats` in Caching & Reuse.
- **Belief:** “It halved their calls, so it'll halve ours.”
- **The study:** claim `llm_apis-83`. The questions come from `llm_apis-83` and `llm_apis-39`
- **Toy:** `temperature`. A dial for the kind of question, and how many of 20 find a saved answer

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1602 · Find the match that isn't one

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `when-a-semantic-cache-is-wrong` is still an old lesson that a player reads.

**Value alone:** a player bets on “Nearly the same question, so the same answer.”, sees it fail, and proves it in three questions.

**Work:** lesson `when-a-semantic-cache-is-wrong` in Caching & Reuse.
- **Belief:** “Nearly the same question, so the same answer.”
- **The study:** claim `llm_apis-38`. The questions come from `llm_apis-38`
- **Toy:** `move-the-lens`. A list of matches that all score above the limit. One pair needs two answers

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1603 · Put the winner to work

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `choosing-the-similarity-model` is still an old lesson that a player reads.

**Value alone:** a player bets on “It tops the ranking, so it'll make the best cache.”, sees it fail, and proves it in three questions.

**Work:** lesson `choosing-the-similarity-model` in Caching & Reuse.
- **Belief:** “It tops the ranking, so it'll make the best cache.”
- **The study:** claim `llm_apis-89`. The questions come from `llm_apis-89`
- **Toy:** `find-the-target`. The top model ranks ten pairs right. The player guesses where its matches land at a fixed limit

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1604 · Pull out the one day that's wrong

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `caches-that-match-more` is still an old lesson that a player reads.

**Value alone:** a player bets on “One part is wrong, so write it all again.”, sees it fail, and proves it in three questions.

**Work:** lesson `caches-that-match-more` in Caching & Reuse.
- **Belief:** “One part is wrong, so write it all again.”
- **The study:** claim `llm_apis-121`. The questions come from `llm_apis-121`
- **Toy:** `pull-a-page`. Pull out one day of a saved travel plan until it fits. The other days stay

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1605 · Pass on only the hard ones

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `routing-between-cheap-and-expensive-models` is still an old lesson that a player reads.

**Value alone:** a player bets on “Cut the bill, and the answers get worse.”, sees it fail, and proves it in three questions.

**Work:** lesson `routing-between-cheap-and-expensive-models` in Cost & Model Selection.
- **Belief:** “Cut the bill, and the answers get worse.”
- **The study:** claim `llm_apis-30`. The questions come from `llm_apis-30`
- **Toy:** `shield`. 100 questions: all to the small model, then some passed on by chance, then only the ones it can't do

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1606 · Find the short one that's hard

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `what-a-router-decides-on` is still an old lesson that a player reads.

**Value alone:** a player bets on “It's a short question, so the small model can take it.”, sees it fail, and proves it in three questions.

**Work:** lesson `what-a-router-decides-on` in Cost & Model Selection.
- **Belief:** “It's a short question, so the small model can take it.”
- **The study:** claim `llm_apis-64`. The questions come from `llm_apis-64`
- **Toy:** `move-the-lens`. A list of short questions. One is harder than any of the long ones

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1607 · Race the router against a coin

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `routers-that-fall-short` is still an old lesson that a player reads.

**Value alone:** a player bets on “It picks a model for each question, so it beats guessing.”, sees it fail, and proves it in three questions.

**Work:** lesson `routers-that-fall-short` in Cost & Model Selection.
- **Belief:** “It picks a model for each question, so it beats guessing.”
- **The study:** claim `llm_apis-60`. The questions come from `llm_apis-60`
- **Toy:** `draw-your-guess`. The player draws how far six commercial routers got ahead of random picks at the same cost: not at all

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1608 · Give the small one five tries

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `a-small-model-with-more-tries` is still an old lesson that a player reads.

**Value alone:** a player bets on “One answer from the big one beats five from the small one.”, sees it fail, and proves it in three questions.

**Work:** lesson `a-small-model-with-more-tries` in Cost & Model Selection.
- **Belief:** “One answer from the big one beats five from the small one.”
- **The study:** claim `llm_apis-74`. The questions come from `llm_apis-74`
- **Toy:** `stop-the-run`. A small model tries again and again. Stop at the first try that passes the tests

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1609 · Send the letters to the big one

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `is-the-bigger-model-better` is still an old lesson that a player reads.

**Value alone:** a player bets on “We want quality, so only the biggest one will do.”, sees it fail, and proves it in three questions.

**Work:** lesson `is-the-bigger-model-better` in Cost & Model Selection.
- **Belief:** “We want quality, so only the biggest one will do.”
- **The study:** claim `llm_apis-76`. The questions come from `llm_apis-76`
- **Toy:** `find-the-target`. Ten everyday letters by a small model land in the middle. The player guesses where the large one lands

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1610 · Turn up the thinking

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `how-much-reasoning-to-pay-for` is still an old lesson that a player reads.

**Value alone:** a player bets on “Set it to high. More thinking can't hurt.”, sees it fail, and proves it in three questions.

**Work:** lesson `how-much-reasoning-to-pay-for` in Cost & Model Selection.
- **Belief:** “Set it to high. More thinking can't hurt.”
- **The study:** claim `llm_apis-32`. The questions come from `llm_apis-32`
- **Toy:** `temperature`. A dial for the reasoning effort on easy receipts. The tokens climb, and the right totals don't

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1611 · Find what you pay for ten times

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `batching-the-work` is still an old lesson that a player reads.

**Value alone:** a player bets on “One at a time, or it'll mix them up.”, sees it fail, and proves it in three questions.

**Work:** lesson `batching-the-work` in Cost & Model Selection.
- **Belief:** “One at a time, or it'll mix them up.”
- **The study:** claim `llm_apis-122`. The questions come from `llm_apis-122`
- **Toy:** `pull-a-page`. Seven parts of a bill. Pull out the one that's paid for ten times

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1612 · Make them wait for it

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `how-the-wait-feels` is still an old lesson that a player reads.

**Value alone:** a player bets on “The faster it answers, the more people like the answer.”, sees it fail, and proves it in three questions.

**Work:** lesson `how-the-wait-feels` in Latency & Streaming.
- **Belief:** “The faster it answers, the more people like the answer.”
- **The study:** claim `llm_apis-25`. The questions come from `llm_apis-25`
- **Toy:** `temperature`. A dial for the wait, and how many of 20 people call the same answer useful

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1613 · Find the line that costs the time

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `output-tokens-set-the-time` is still an old lesson that a player reads.

**Value alone:** a player bets on “Shorten the prompt, and it'll be done sooner.”, sees it fail, and proves it in three questions.

**Work:** lesson `output-tokens-set-the-time` in Latency & Streaming.
- **Belief:** “Shorten the prompt, and it'll be done sooner.”
- **The study:** claim `llm_apis-108`. The questions come from `llm_apis-108`
- **Toy:** `pull-a-page`. Pull out one part of a request at a time. Only the line on the length of the reply changes the time

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1614 · Shorten the line

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `where-the-server-wait-comes-from` is still an old lesson that a player reads.

**Value alone:** a player bets on “Take the smaller model, and nobody has to wait.”, sees it fail, and proves it in three questions.

**Work:** lesson `where-the-server-wait-comes-from` in Latency & Streaming.
- **Belief:** “Take the smaller model, and nobody has to wait.”
- **The study:** claim `llm_apis-68`. The questions come from `llm_apis-68`
- **Toy:** `shield`. 100 people at noon: the large model, the small one, and then a shorter line

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1615 · Find the reply that holds up the line

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `the-long-tail-of-output` is still an old lesson that a player reads.

**Value alone:** a player bets on “Most replies are short, so the line keeps moving.”, sees it fail, and proves it in three questions.

**Work:** lesson `the-long-tail-of-output` in Latency & Streaming.
- **Belief:** “Most replies are short, so the line keeps moving.”
- **The study:** claim `llm_apis-113`. The questions come from `llm_apis-113`
- **Toy:** `move-the-lens`. A list of ordinary questions in the line. One of the replies holds up all the others

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1616 · Stop at the first useful word

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `what-streaming-fixes` is still an old lesson that a player reads.

**Value alone:** a player bets on “Stream it, and they'll see the answer at once.”, sees it fail, and proves it in three questions.

**Work:** lesson `what-streaming-fixes` in Latency & Streaming.
- **Belief:** “Stream it, and they'll see the answer at once.”
- **The study:** claim `llm_apis-72`. The questions come from `llm_apis-72`
- **Toy:** `stop-the-run`. Watch the text come in, and stop at the first word that the customer can use

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1617 · Let it write while it waits

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `not-waiting-on-each-tool-call` is still an old lesson that a player reads.

**Value alone:** a player bets on “It can't go on until the tool comes back.”, sees it fail, and proves it in three questions.

**Work:** lesson `not-waiting-on-each-tool-call` in Latency & Streaming.
- **Belief:** “It can't go on until the tool comes back.”
- **The study:** claim `llm_apis-125`. The questions come from `llm_apis-125`
- **Toy:** `draw-your-guess`. The player draws how much sooner a task was done when the model kept writing: 1.6 to 5.4 times

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1618 · Send all the calls through one place

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `rate-limits-and-retries` is still an old lesson that a player reads.

**Value alone:** a player bets on “It got refused, so each of them just tries again.”, sees it fail, and proves it in three questions.

**Work:** lesson `rate-limits-and-retries` in Failures & Maintenance.
- **Belief:** “It got refused, so each of them just tries again.”
- **The study:** claim `llm_apis-98`. The questions come from `llm_apis-98`
- **Toy:** `shield`. 100 agents on one account: each on its own, each with its own waiting time, and then one place that sends for all

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1619 · Stop the second refund

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `retrying-without-doing-it-twice` is still an old lesson that a player reads.

**Value alone:** a player bets on “No reply, so it didn't go through. Send it again.”, sees it fail, and proves it in three questions.

**Work:** lesson `retrying-without-doing-it-twice` in Failures & Maintenance.
- **Belief:** “No reply, so it didn't go through. Send it again.”
- **The study:** claim `llm_apis-43`. The questions come from `llm_apis-43`
- **Toy:** `stop-the-run`. Watch a refund, and stop it before the customer gets the money twice

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1620 · Find the failure in a green log

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `failures-you-do-not-see` is still an old lesson that a player reads.

**Value alone:** a player bets on “It came back with a 200, so it went fine.”, sees it fail, and proves it in three questions.

**Work:** lesson `failures-you-do-not-see` in Failures & Maintenance.
- **Belief:** “It came back with a 200, so it went fine.”
- **The study:** claim `llm_apis-45`. The questions come from `llm_apis-45`
- **Toy:** `move-the-lens`. A log in which each call was a success. One reply stops in the middle

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1621 · Draw who moved too late

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `when-the-model-is-retired` is still an old lesson that a player reads.

**Value alone:** a player bets on “The model's name is in one place, so we're ready.”, sees it fail, and proves it in three questions.

**Work:** lesson `when-the-model-is-retired` in Failures & Maintenance.
- **Belief:** “The model's name is in one place, so we're ready.”
- **The study:** claim `llm_apis-101`. The questions come from `llm_apis-101`
- **Toy:** `draw-your-guess`. The player draws how many apps moved only after their model was shut down: 82%

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1622 · Ask it what the old one knew

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `an-upgrade-that-regresses` is still an old lesson that a player reads.

**Value alone:** a player bets on “It scores higher, so nothing got worse.”, sees it fail, and proves it in three questions.

**Work:** lesson `an-upgrade-that-regresses` in Failures & Maintenance.
- **Belief:** “It scores higher, so nothing got worse.”
- **The study:** claim `llm_apis-103`. The questions come from `llm_apis-103`
- **Toy:** `find-the-target`. The new model wins. The player guesses where the questions land that the old one got right

**Acceptance Criteria:** the six of the epic.

---

### QUIZ-1623 · Undo the change that nobody explained

**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1583
**Discovered by:** filing E117. `what-an-integration-costs-to-keep` is still an old lesson that a player reads.

**Value alone:** a player bets on “It's one line in a prompt. No need to say why.”, sees it fail, and proves it in three questions.

**Work:** lesson `what-an-integration-costs-to-keep` in Failures & Maintenance.
- **Belief:** “It's one line in a prompt. No need to say why.”
- **The study:** claim `llm_apis-105`. The questions come from `llm_apis-105`
- **Toy:** `pull-a-page`. Seven changes, each called “update”. Undo one at a time until the refunds are right

**Acceptance Criteria:** the six of the epic.

---

## Summary Table

| ID | Title | Epic | Priority | Complete? |
|----|-------|------|----------|-----------|
| QUIZ-1407 | Open the temperature lesson with a bet | E109 Lessons You Play | P1 | Yes |
| QUIZ-1408 | Break the belief with the temperature toy | E109 Lessons You Play | P1 | Yes |
| QUIZ-1409 | Make the call for Sam | E109 Lessons You Play | P1 | Yes |
| QUIZ-1410 | Prove it in three questions about the same idea | E109 Lessons You Play | P1 | Yes |
| QUIZ-1411 | Show the belief on the lesson card | E109 Lessons You Play | P2 | Yes |
| QUIZ-1412 | Play the first lesson and decide whether to go on | E109 Lessons You Play | P1 | No |
| QUIZ-1413 | Stop an agent before it goes too far | E109 Lessons You Play | P2 | Yes |
| QUIZ-1414 | Teach the lesson skill the new recipe | E109 Lessons You Play | P2 | Yes |
| QUIZ-1415 | Pull the page that misleads the bot | E109 Lessons You Play | P2 | Yes |
| QUIZ-1416 | Find the target behind ten equal grades | E109 Lessons You Play | P2 | Yes |
| QUIZ-1417 | Look past the lines that an AI flagged | E109 Lessons You Play | P2 | Yes |
| QUIZ-1418 | Draw how much time AI saved | E109 Lessons You Play | P2 | Yes |
| QUIZ-1419 | Drop the old text of the lessons you play | E109 Lessons You Play | P2 | Yes |
| QUIZ-1420 | Hold back the orders hidden in an email | E109 Lessons You Play | P2 | Yes |
| QUIZ-1421 | Decide how the other lessons change | E109 Lessons You Play | P2 | Yes |
| QUIZ-1422 | Bring the check of design values back to green | E109 Lessons You Play | P3 | No |
| QUIZ-1423 | Ask about the stopwatch, not about the experts | E109 Lessons You Play | P2 | No |
| QUIZ-1424 | Drop the hover color of a button after a tap | E109 Lessons You Play | P3 | No |
| QUIZ-1425 | Keep the header off the focused control at 400% zoom | E109 Lessons You Play | P3 | No |
| QUIZ-1426 | Let the mutation run start in the frontend | E109 Lessons You Play | P3 | No |
| QUIZ-1455 | Keep the verdict of a toy in sight on a phone | E109 Lessons You Play | P3 | Yes |
| QUIZ-1456 | Keep the first answer in sight after the run ends | E109 Lessons You Play | P3 | No |
| QUIZ-1457 | Keep the words on a button of the target toy under the mouse | E109 Lessons You Play | P2 | Yes |
| QUIZ-1458 | Make the tests of six toys notice what they miss | E109 Lessons You Play | P3 | No |
| QUIZ-1427 | Don't put every right answer of the first lesson on top | E110 A Boss Worth Fighting | P1 | Yes |
| QUIZ-1428 | Fight the belief of the first lesson | E110 A Boss Worth Fighting | P1 | Yes |
| QUIZ-1429 | Make the boss react | E110 A Boss Worth Fighting | P1 | Yes |
| QUIZ-1430 | Show how sure the player was | E110 A Boss Worth Fighting | P2 | Yes |
| QUIZ-1431 | Fight the boss of a lesson that is read | E110 A Boss Worth Fighting | P1 | Yes |
| QUIZ-1432 | Fight the last three beliefs of the group | E110 A Boss Worth Fighting | P2 | Yes |
| QUIZ-1433 | Play the five fights and decide what comes next | E110 A Boss Worth Fighting | P1 | No |
| QUIZ-1434 | Name the lesson that a note links to in another subject | E110 A Boss Worth Fighting | P3 | No |
| QUIZ-1435 | Let the mutation run start in the domain | E110 A Boss Worth Fighting | P3 | No |
| QUIZ-1443 | Show a name in a fight's question without its backticks | E110 A Boss Worth Fighting | P3 | No |
| QUIZ-1436 | Find the package that nobody published | E111 Six More Lessons You Play | P2 | Yes |
| QUIZ-1437 | Count the answers that nobody could know | E111 Six More Lessons You Play | P2 | Yes |
| QUIZ-1438 | Turn up how often the model read about your library | E111 Six More Lessons You Play | P2 | Yes |
| QUIZ-1439 | Pull out the line that made it give in | E111 Six More Lessons You Play | P2 | Yes |
| QUIZ-1440 | Draw where the same model went in June | E111 Six More Lessons You Play | P2 | Yes |
| QUIZ-1441 | Stop the model while it's still right | E111 Six More Lessons You Play | P2 | Yes |
| QUIZ-1442 | Teach the lesson skill about the boss | E111 Six More Lessons You Play | P2 | Yes |
| QUIZ-1444 | Build the bosses of Prompting from lines of text | E112 Six Prompting Lessons You Play | P1 | Yes |
| QUIZ-1445 | Find the space that changed the answer | E112 Six Prompting Lessons You Play | P2 | Yes |
| QUIZ-1446 | Add rules until every message breaks one | E112 Six Prompting Lessons You Play | P2 | Yes |
| QUIZ-1447 | Turn the model into the world's best expert | E112 Six Prompting Lessons You Play | P2 | Yes |
| QUIZ-1448 | Pull out the line that it never mentioned | E112 Six Prompting Lessons You Play | P2 | Yes |
| QUIZ-1449 | Send one request in six messages | E112 Six Prompting Lessons You Play | P2 | Yes |
| QUIZ-1450 | Draw how far the tricks got them | E112 Six Prompting Lessons You Play | P2 | Yes |
| QUIZ-1451 | Stop it when a word changes | E113 Four Sampling Lessons You Play | P2 | Yes |
| QUIZ-1452 | Draw how often no two tries agreed | E113 Four Sampling Lessons You Play | P2 | Yes |
| QUIZ-1453 | Give it a hundred tries and nothing to pick with | E113 Four Sampling Lessons You Play | P2 | Yes |
| QUIZ-1454 | Find the line that it almost wrote another way | E113 Four Sampling Lessons You Play | P2 | Yes |
| QUIZ-1459 | Find the word that it can't count | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1460 | Stop it when it writes what it expects | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1461 | Draw how often it knew it the other way round | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1462 | Paste more until it copies | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1463 | Tell it the version and get the old call | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1464 | Draw how many files had a mistake | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1465 | Look up the paper that looks real | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1466 | Give it more reasons and no more right answers | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1467 | Draw how much surer it is when it's right | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1468 | Pull out the points for a sure tone | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1469 | Ask it nine more times | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1470 | Let it check itself, then let the tests | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1471 | Train it until everybody likes it | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1472 | Stop it when it says sorry | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1473 | Let ten copies talk until they agree | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1474 | Score zero and come close | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1475 | Swap in the big model and lose "I don't know" | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1476 | Pull out the line that it thought about | E114 The Rest Of How LLMs Work You Play | P2 | Yes |
| QUIZ-1477 | Show what a pull did on a phone | E109 Lessons You Play | P2 | Yes |
| QUIZ-1478 | Correct the base of one change in seven | E109 Lessons You Play | P2 | No |
| QUIZ-1479 | Keep both answers of a low chart on a phone | E109 Lessons You Play | P2 | Yes |
| QUIZ-1480 | Pin the answer only after the first pull | E109 Lessons You Play | P2 | Yes |
| QUIZ-1481 | Make two target pictures agree with their words | E109 Lessons You Play | P2 | Yes |
| QUIZ-1482 | Show the line that the player missed on a phone | E109 Lessons You Play | P2 | Yes |
| QUIZ-1483 | Fix four small mismatches in two toys | E109 Lessons You Play | P3 | Yes |
| QUIZ-1484 | Hold the words of the last 18 lessons in tests | E109 Lessons You Play | P3 | No |
| QUIZ-1485 | Keep the desktop layout of the shelf with a large font | E109 Lessons You Play | P3 | Yes |
| QUIZ-1486 | Draw how badly the same request can go | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1487 | Let one prompt pick the winner | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1488 | Tell it that the order is random | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1489 | Stop the AI before it polishes a rule away | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1490 | Shuffle the same six examples | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1491 | Get every label wrong | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1492 | Add one example too many | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1493 | Find the note that got in the way | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1494 | Draw how often a test case helped | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1495 | Pull out the line about surfing | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1496 | Draw how much an age and a job tell you | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1497 | Say please and hit the same place | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1498 | Offer it $200 | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1499 | Find what the rush left out | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1500 | Find the one job that needs the steps | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1501 | Add the line, just in case | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1502 | Give it a longer trip than you showed it | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1503 | Stop asking when they agree | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1504 | Draw how many tricks it kept quiet | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1505 | Give its thinking a rule | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1506 | Draw the rule at reply 16 | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1507 | Stop it when the old mistake is back | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1508 | Make the job longer | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1509 | Pull the kitchen out of the shed | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1510 | Give the new model the old tricks | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1511 | Take your best prompt to a new model | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1512 | Find the case that the upgrade broke | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1513 | Train the small one | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1514 | Stop it at the prompt that looks wrong | E115 The Rest Of Prompting You Play | P2 | No |
| QUIZ-1515 | Correct the years of the two studies about thinking step by step | E115 The Rest Of Prompting You Play | P3 | No |
| QUIZ-1516 | Don't tell a player who skipped what they expected | E115 The Rest Of Prompting You Play | P3 | No |
| QUIZ-1517 | Keep every run in the table when the dial has five stops | E115 The Rest Of Prompting You Play | P3 | No |
| QUIZ-1518 | Build the bosses of both subjects from their covers | E116 The Rest Of Retrieval And Evaluation You Play | P1 | Yes |
| QUIZ-1519 | Draw how much search adds | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1520 | Give it the real documents | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1521 | Feed it the wrong pages | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1522 | Pull out the page with the answer | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1523 | Open the sources | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1524 | Stop the checker at the half-true sentence | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1525 | Let the real users in | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1526 | Take the new search away from home | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1527 | Keep only the better search | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1528 | Draw where the answers went wrong | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1529 | Find the hit that says the opposite | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1530 | Train it for the hard searches | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1531 | Pull out the index | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1532 | Look for the pages that helped | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1533 | Hold the saved text beside the page | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1534 | Look for the best size | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1535 | Draw what new cuts did | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1536 | Stop the cutter at the wrong place | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1537 | Pay for the smart cuts | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1538 | Let the pieces overlap | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1539 | Find the page, and lose the answer | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1540 | Draw what less text does | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1541 | Find what the summary lost | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1542 | Ask five pages that agree | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1543 | Catch the search that did harm | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1544 | Move one rule through 100 pages | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1545 | Draw how many kept half their score | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1546 | Shuffle the four pages under the best one | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1547 | Take the help out of the test | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1548 | Fill a huge window, then search | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1549 | Stop when searching gets cheaper | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1550 | Give the small model more files | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1551 | Draw how often the whole project was enough | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1552 | Pull out the code that looks just like it | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1553 | Give two ways to cut the same room | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1554 | Find the call that's used the wrong way | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1555 | Draw how many wins the order handed out | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1556 | Find the grade that rests on nothing | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1557 | Hide the names from the grader | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1558 | Add graders until they can't be wrong | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1559 | Find the wrong answer among the good matches | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1560 | Give the grader more bad answers | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1561 | Draw how many broken programs it caught | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1562 | Stop the vote when you'd trust the lead | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1563 | Give a guesser thirty tries | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1564 | Draw how often one run got the order wrong | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1565 | Follow the same model for ten weeks | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1566 | Find the question that the search missed | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1567 | Look for a model where ten points is right | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1568 | Draw how often the detector is right | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1569 | Hand out the same problems in other words | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1570 | Give the winner ten jobs of your own | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1571 | Draw how far a model can move | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1572 | Catch the mistake in the answer key | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1573 | Stop the votes when the winner changes | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1574 | Find out why the tests are green | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1575 | Stop at the reply that no rule covers | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1576 | Let one model write the test | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1577 | Draw what some good advice did | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1578 | Say what the two numbers of the hidden-sentence test are | E116 The Rest Of Retrieval And Evaluation You Play | P3 | Yes |
| QUIZ-1580 | Keep the glass off the marks in two older lists | E116 The Rest Of Retrieval And Evaluation You Play | P3 | Yes |
| QUIZ-1581 | Say in the bank what the 14 graders graded | E116 The Rest Of Retrieval And Evaluation You Play | P3 | Yes |
| QUIZ-1582 | Say what the sources of claim 89 changed | E116 The Rest Of Retrieval And Evaluation You Play | P2 | Yes |
| QUIZ-1583 | Build the bosses of Building on LLM APIs from its cover | E117 Building On LLM APIs You Play | P1 | No |
| QUIZ-1584 | Put a hundred more tools in front of it | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1585 | Hand it the whole record | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1586 | Draw how often twenty calls hold | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1587 | Stop it at the detail nobody gave | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1588 | Break the tools, and count again | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1589 | Find the setting that stopped the lookups | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1590 | Ask for the same answer in JSON | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1591 | Swap two fields | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1592 | Draw what JSON did to the other model | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1593 | Look past the green checks | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1594 | Force every refund to fit | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1595 | Find the line that changed the price | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1596 | Ask for a longer shape | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1597 | Cut it off, and still read it | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1598 | Draw the bill after the cut | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1599 | Stop where the two requests part | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1600 | Keep the prompt that's needed next | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1601 | Move the cache to other questions | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1602 | Find the match that isn't one | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1603 | Put the winner to work | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1604 | Pull out the one day that's wrong | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1605 | Pass on only the hard ones | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1606 | Find the short one that's hard | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1607 | Race the router against a coin | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1608 | Give the small one five tries | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1609 | Send the letters to the big one | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1610 | Turn up the thinking | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1611 | Find what you pay for ten times | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1612 | Make them wait for it | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1613 | Find the line that costs the time | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1614 | Shorten the line | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1615 | Find the reply that holds up the line | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1616 | Stop at the first useful word | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1617 | Let it write while it waits | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1618 | Send all the calls through one place | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1619 | Stop the second refund | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1620 | Find the failure in a green log | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1621 | Draw who moved too late | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1622 | Ask it what the old one knew | E117 Building On LLM APIs You Play | P2 | No |
| QUIZ-1623 | Undo the change that nobody explained | E117 Building On LLM APIs You Play | P2 | No |
