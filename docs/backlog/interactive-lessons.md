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
**Type:** Bug | **Priority:** P3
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
| QUIZ-1455 | Keep the verdict of a toy in sight on a phone | E109 Lessons You Play | P3 | No |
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
