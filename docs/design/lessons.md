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
4. **Prove it.** Three questions from the bank, all about the same idea. In E110 this
   becomes the boss fight below.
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
| [boss-ask-1280.png](lessons/boss-ask-1280.png), [boss-ask-390.png](lessons/boss-ask-390.png) | The boss fight, with an answer picked |
| [boss-right-1280.png](lessons/boss-right-1280.png), [boss-right-390.png](lessons/boss-right-390.png) | After a right answer |
| [boss-wrong-1280.png](lessons/boss-wrong-1280.png), [boss-wrong-390.png](lessons/boss-wrong-390.png) | After a wrong answer |
| [boss-won-1280.png](lessons/boss-won-1280.png), [boss-won-390.png](lessons/boss-won-390.png) | The end of a fight that the player won |
| [boss-lost-1280.png](lessons/boss-lost-1280.png) | The end of a fight that the player lost |
| [boss-won-read-1280.png](lessons/boss-won-read-1280.png), [boss-won-read-390.png](lessons/boss-won-read-390.png) | The same end in a lesson that is read, with its note |
| [boss-four-1280.png](lessons/boss-four-1280.png) | The other four bosses of How LLMs Work |
| [boss-prompting-1280.png](lessons/boss-prompting-1280.png) | The six bosses of Prompting, made of lines of text |
| [boss-retrieval-1280.png](lessons/boss-retrieval-1280.png) | A boss of Context & Retrieval, made of books |
| [boss-evaluation-1280.png](lessons/boss-evaluation-1280.png) | A boss of Evaluating LLM Output, made of round dots |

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

## The boss fight

The user called the fight of today "too plain looking and not entertaining enough", and
chose this one on 2026-12-31. E110 builds it for the five lessons of Sampling &
Reproducibility. Every other lesson keeps the fight in `BossFight.vue` for now.

[boss-fight.html](lessons/boss-fight.html) is a mockup that you can play. Its CSS has
the sizes, and its script has the drawings and the words. Where it differs from this
page, this page wins. The bar at its top belongs to the mockup, and so do its last two
lessons, which show that the idea works for other subjects.

**The idea.** The wrong belief is the boss. It's built from the shapes on the cover of
its subject, it has a face, and it says the belief out loud. The player answers a
question, and says how sure they are by how hard they hit.

**The rules.** In a fight of `n` questions the belief starts with `2 × n` and the player
with `n + 2`.

- The three hits are `Poke`, `Hit` and `All in`. They count 1, 2 and 3.
- A right answer takes that much off the belief. A wrong one takes it off the player.
  Neither falls below 0.
- Before the last round the belief stops at 1, so every question is asked. When that rule
  saves it, the screen says `It won’t go down before the last question.`
- The fight ends after the last round, or as soon as the player has 0. The player won if
  the belief has 0.

**The panel.** The fight fills the same panel as Play and Decide, with the class
`lesson-panel--split`: the boss on the colored side, and the player on the white side.
The end fills the whole panel with color. Each side has its life as a row of cells, with
the count in words above it, such as `3 of 6`. A round badge says `Round 1 of 3`.

**The question.** The setup, the question as the `h1`, and four native radio buttons. The
three hits stand under `How sure are you?`, and they're disabled until an answer is
picked. `← Back` opens the step before the fight, and `Skip the fight` the sources.

**The result.**

| When | Heading |
|---|---|
| Right | `Right. 3 off it.` |
| Right, and the belief already had 1 before the last round | `Right. It’s barely standing.` |
| Wrong | `Wrong. 2 off you.` |
| Wrong, and the player has 0 | `Wrong. That was your last one.` |

Under it stand the question, the picked answer and the right one, each with its label:
`Your answer`, `The right answer`, or `Your answer, and the right one`. After a wrong
answer the explanation is open. After a right one it's behind `Why is that right?`. The
button says `Next round`, and `See how it ended` once the fight is over.

**The end.**

| When | Heading | Under it | Filled button | Text button |
|---|---|---|---|---|
| The belief has 0 | `Gone.` | the `leaving` text of the boss | `See the sources` | `Fight it again` |
| The last round is over, and both have some left | `Still up.` | `It has 2 left.`, then `You were right every time, so hit harder.` or `You can miss one, but not the last one.` | `Fight it again` | `Go on to the sources` |
| The player has 0, in any round | `It got you.` | `It had 5 left.` | `Fight it again` | `Go on to the sources` |

Before the last round the belief stops at 1, so nobody wins with a miss at the end.

The belief stands above the heading, and it's struck through when it's gone. Beside it is
one row for each round, with the hit and `Right` or `Wrong`. Under the rows, one line says
how sure the player was:

| All in | Line |
|---|---|
| Never, and every answer right | `You never went all in, and you were right every time. Trust yourself more.` |
| Never | `You never went all in.` |
| Once | `You went all in once, and you were right.` or `… and you were wrong.` |
| More often, always right or always wrong | `You went all in twice, and you were right every time.` or `… wrong every time.` |
| More often, and mixed | `You went all in 3 times, and you were right once.` |

Counts read `once`, `twice`, `3 times`.

**What the boss says.** The first line that fits:

| When | Line |
|---|---|
| A question, and the belief has 1 left | `I’m fine. I’m still standing.` |
| A question, and the player has 2 or less | `You look tired.` |
| Any other question | the belief |
| After a right answer | the next of its `excuses` |
| After a wrong `All in` | `All in? On that?` |
| After any other wrong answer | `See?` and the belief |

**How the boss looks.** It's `smug` at a question, and `worried` once the belief has a
third or less left. It's `hurt` after a right answer, the last one too, and it `laughs`
after a wrong one and at the end of a fight that the player didn't win. At the end of a
fight that the player won it lies flat, `out`. It has one bar for each point of its life, and a bar falls off for each
point that it loses. Its eyes follow the answer that the player points at or picks,
whichever one that is, so it gives nothing away. The bars of How LLMs Work stand on the
ground. The bosses of Prompting are built from lines of text, like the prompt on the cover
of that subject, so each line has a `lift` above the ground. The bosses of Context & Retrieval are books
on a shelf, and a book that lies down has a `lift`. Those of Evaluating LLM Output are
round dots, like the hits on the target of that cover, so each one has `isRound`. Those of
Building on LLM APIs are cables plugged into the box of that cover, so each one is flat, has a
`lift` and touches the face.

**Motion.** `docs/design/lessons/boss-fight.html` has each of these as a CSS animation,
by the name in the first column. Nothing else moves.

Each one but `breathe` plays once, right after the click that caused it. The page hides a
step and shows it again, and a browser then starts every CSS animation over. So when the
player leaves the step, the fight settles: it shows its end state, as under reduced motion,
until the next click in it.

| Name | What moves | How long |
|---|---|---|
| `rise` | The boss comes up from the ground when the fight starts | 700 ms |
| `pop` | What it says | 350 ms |
| `breathe` | The face, while it waits | 2.4 s, twice for each question and at the end |
| `shake` | The boss, after a right answer | 450 ms |
| `fall` | Each bar that it loses, 90 ms apart | 900 ms |
| `blow` | The number that it lost, such as `−3` | 1.1 s, then gone |
| `lunge` | The boss, after a wrong answer | 600 ms |
| `drain`, `ouch` | The cells that the belief or the player just lost | 500 and 600 ms |
| `squash` | The face, when the belief is gone | 700 ms |
| `strike`, `stamp` | The line through the belief, then `Gone.` | 400 and 500 ms |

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
- In a fight the focus goes after each hit to the heading of the result, such as `Right. 3
  off it.`, then to the next question, and at the end to the heading. So the line says only the
  rest: `The answer is “…”. The belief has 3 of 6 left. You have 5 of 5 left.`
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
