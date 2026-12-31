# Lessons you play

The user chose this design on 2026-12-31, after looking at three ideas, a mix of the
three, and the same recipe drawn for six more subjects. E109 in
[`../backlog/interactive-lessons.md`](../backlog/interactive-lessons.md) builds it.

This page holds what every lesson shares. The words and rules of one lesson are in its
story. When this page and a story disagree, the story wins. When neither says, look at
the picture. Beside each picture is an `.html` file with the same name, and its inline
styles are the exact sizes, weights and spaces.

## The recipe

A lesson takes one wrong belief that a developer could say out loud, and breaks it.

1. **Bet.** The belief fills the screen. The player says how much they believe it.
2. **Play.** The cover of the subject becomes a toy. The player uses it until it shows
   that the belief is wrong. Then one real study says the same.
3. **Decide.** A teammate has a problem on a real job and asks what to do. The right
   call ends with what the player walked in with and what they leave with.
4. **Prove it.** Three questions from the bank, all about the same idea.
5. **Sources.** The page that lessons have today.

| Picture | Shows |
|---|---|
| [bet-1280.png](lessons/bet-1280.png), [bet-390.png](lessons/bet-390.png) | The bet, with an answer picked |
| [play-before-1280.png](lessons/play-before-1280.png) | The temperature toy before the first run |
| [play-1280.png](lessons/play-1280.png), [play-390.png](lessons/play-390.png) | The same toy after three runs |
| [decide-before-1280.png](lessons/decide-before-1280.png) | The question of a teammate, before the call |
| [decide-1280.png](lessons/decide-1280.png), [decide-390.png](lessons/decide-390.png) | The same screen after the right call |
| [stop-the-run-1280.png](lessons/stop-the-run-1280.png) | The toy of Agents & Tool Use |
| [pull-a-page-1280.png](lessons/pull-a-page-1280.png) | The toy of Context & Retrieval |
| [find-the-target-1280.png](lessons/find-the-target-1280.png) | The toy of Evaluating LLM Output |
| [move-the-lens-1280.png](lessons/move-the-lens-1280.png) | The toy of Reviewing AI-Generated Code |
| [draw-your-guess-1280.png](lessons/draw-your-guess-1280.png) | The toy of AI-Assisted Workflow |
| [hold-the-shield-1280.png](lessons/hold-the-shield-1280.png) | The toy of AI Security |

## The screen

Bet, Play and Decide each fill one panel in place of the lesson page.

- The panel is as wide as the page allows, up to 1208 px. It is at least
  `calc(100dvh - 8.5rem)` high, so the site header and the panel fill a computer screen.
  Its corners are `--corner-xl`.
- The colors come from the family of the subject: put `cover-navy`, `cover-teal` or
  `cover-wine` on the panel, from `coverFor(lesson.branchId ?? '').family`. Then use
  `--cover-base`, `--cover-mid`, `--cover-light` and `--cover-highlight`.
- White text or `--cover-light` text stands on `--cover-base`. White text also stands on
  `--cover-mid`. Text on `--cover-light` or `--cover-highlight` is `--color-text-primary`.
- On the white side of a split panel, use the page colors: `--color-text-primary`,
  `--color-text-secondary`, `--color-border`, `--color-surface`. A wrong result is
  `--color-incorrect` and a right one is `--color-correct`, always with the word.
- The one filled button is a pill, 54 px high. On a colored ground it is
  `--cover-highlight` with `--color-text-primary` text. On white it is the primary
  `AppButton`.

**The head** is the same on all three, at the top left: the name of the subject (a link
to the lesson list), the title of the lesson, and three marks named `Bet`, `Play` and
`Decide`. Each mark has a 4 px line under it, in `--cover-highlight` for the current and
the earlier ones, and in `--cover-mid` for the later ones. On a light ground the reached ones
are `--cover-base`, because the highlight barely shows there. An earlier mark is a link back
to its step. The current one is bold and has `aria-current="step"`.

**The strip** opens the white side of Play and Decide: the belief in quotes, and
`You bet: Certain`. A toy with no white side shows the belief as a line of text above its
headline, as its picture does.

## Bet

The five answers are the same in every lesson, in this order: `No way`, `I doubt it`,
`No idea`, `I think so`, `Certain`. They are native radio buttons in a `fieldset` with
the legend `Do you buy it?`, drawn as five bars that stand on the bottom edge. The heights
are 120, 178, 140, 214 and 340 px. On a phone they are rows from the left edge, 46, 58,
50, 70 and 92% wide.

`Certain` is not picked at the start. Nothing is. A bar turns `--cover-highlight` when it
is picked. The button `Lock it in` is disabled until then.

The bet is kept in this browser, under `quiz.lessonBet.<lesson id>`. With no bet kept,
such as on another device, the strip shows only the belief.

## Play

Every toy follows these rules:

- It starts with one short order as its headline, such as `Go on. Make it smarter.`
- The player acts at least once before anything is given away. The verdict, the study and
  the way on show only after the toy made its point. The story says when that is.
- A text button `Show me the answer` stands under the toy until then, for a player who
  cannot or does not want to play. It shows the same end state.
- After the point is made, the headline changes to the verdict, the study line and the
  small note show, and the filled button leads to Decide.
- The numbers of a toy are made up, and the small note on the screen says so. The study
  is real. Its sentence is in the lesson data, and it never says more than the row of its
  claim in `docs/research/practice/`.
- What the toy works out is a pure function in a `.ts` file next to the component, and
  that file has the tests. Chance comes in as a `random` argument, so a test can set it.

## Decide

A colored side shows the job: its name, the line `A made-up job, to try the idea on.`,
and ten cells for how it goes today, such as `4 of 10 scripts ran`. The cover of the
subject fills the space under it.

The white side is a chat. The teammate asks, and three answers stand at the right as
outlined bubbles. The picked one becomes a filled bubble, and the teammate replies with
what happened.

- After a wrong call, the reply says what went wrong on the job. Under it stands the text
  button `Try another answer`, which brings the three answers back.
- After the right call, the second row of cells shows the job after the change, and the
  recap appears with the filled button `Prove it in 3 questions` and the line
  `All three are about this idea.`

The recap depends on the bet:

| The bet | Heading | You walked in with | You’re leaving with |
|---|---|---|---|
| `No way`, `I doubt it` | You called it | You doubted it, and you were right. | the `leaving` text |
| `No idea` | Now you know | No idea either way. | the `leaving` text |
| `I think so`, `Certain` | You changed your mind | the `walkedIn` text, struck through | the `leaving` text |
| None kept | Take this with you | no line | the `leaving` text |

## Phone

Below 1024 px every panel is one column. It runs to both edges of the screen, with no
corners, and the page has no sideways scroll at 390 px. The colored side comes first and
the white side under it. A filled button is as wide as the column. In a table of results
the meters go away and the numbers stay. The picture of the subject under the job goes
away.

## Motion

Motion marks the moments that pay off, and nothing else moves.

- A picked bar rises 8 px, in `--duration-base`.
- Results that come in a group, such as 20 words, 10 cells or 100 dots, appear one after
  the other, 40 ms apart, with a CSS `animation-delay`. They are all in the page from the
  start, so a test and a screen reader need not wait.
- The verdict uses the class `stamp-in` from `style.css`.
- The line through the old belief draws from left to right in 300 ms.

Under `prefers-reduced-motion: reduce` each of these shows its end state at once.

## Keyboard and screen reader

- Everything works with the keyboard alone, and each control has a visible focus ring.
- One `role="status"` line in each toy says the result of each move in words, such as
  `At 1.4 it said “blue” 6 times out of 20, and got 14 exam answers right.`
- A drawing is an `svg` with `role="img"` and an `aria-label` that says what it shows now.
- `Step 2 of 5` stays on the page as `sr-only` text in `.lesson-step-count`, and takes the
  focus on a step change, as it does today.
- Each screen has one `h1`: the belief on Bet, the headline on Play, the title of the
  lesson on Decide.
- When a control that has the focus goes away, the focus moves to what replaced it.

## Words

- Write as one developer talks to another. Use contractions and short sentences.
- The belief is at most 12 words, and somebody could really say it.
- A teammate’s reply says what happened, not which finding applies. `Another six crashed
  last night` is right. `The finding rules this out` is wrong.
- Name one thing the player can picture: a refund, a config file, a card charged twice.

## Where the app differs from the pictures

| In the pictures | In the app | Why |
|---|---|---|
| The screen has no site header, and the color runs to every edge | The header stays, and the color is a panel with corners | The header is the way out, and every page of the Catalogue design has it |
| `Lock it in` stands above the bars | It stands there, but comes after the bars in the page order | A keyboard and a screen reader meet the choice before the button |
| The toys of six subjects have no marks | They show `Bet`, `Play` and `Decide` too | Every lesson says where the player is |
| Some words and buttons differ from the story | The words of the story | The stories were checked against the studies and the rules of each toy after the drawings |
| No toy shows a way to skip it | Each has `Show me the answer` | Not everybody can use a slider or a drawing |
