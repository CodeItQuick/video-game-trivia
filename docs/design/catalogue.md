# The Catalogue design

The user chose this design on 2026-12-31, as "F", out of six. It treats the
subjects of a track like books on shelves: each one has its own drawn cover, and
the page stays white and quiet around them. E108 in
[`../backlog/visual-design.md`](../backlog/visual-design.md) builds it.

This page holds the exact values. When a value here and a story disagree, the
story wins. When neither says, look at the pictures.

| Picture | Shows |
|---|---|
| [track-1280.png](catalogue/track-1280.png) | The track page on a computer |
| [track-390.png](catalogue/track-390.png) | The track page on a phone |
| [question-1280.png](catalogue/question-1280.png) | A question on a computer, after an answer |
| [question-390.png](catalogue/question-390.png) | The same question on a phone |

The two files that came with the design are in the app now: `e2e/support/screen-faults.ts`
and `frontend/src/subject-covers.ts`.

## Colors

QUIZ-1391 renames the token `sage` to `accent` and then sets these values. The
names on the left are the names after the rename. A token that is not listed
keeps its value.

| Token | Value | On white | On `--color-surface` |
|---|---|---|---|
| `--color-bg` | `#FFFFFF` | | |
| `--color-surface` | `#F3F4F8` | | |
| `--color-border` | `#D5D8E3` | 1.42:1, structure only | 1.29:1 |
| `--color-border-control` | `#7C8296` | 3.82:1 | 3.48:1 |
| `--color-accent` | `#171B2E` | 17.04:1 | 15.50:1 |
| `--color-accent-hover` | `#34468F` | 8.68:1 | 7.90:1 |
| `--color-accent-text` | `#34468F` | 8.68:1 | 7.90:1 |
| `--color-text-primary` | `#171B2E` | 17.04:1 | 15.50:1 |
| `--color-text-secondary` | `#565C72` | 6.63:1 | 6.03:1 |

The tokens that keep their value were measured on the new backgrounds too:

| Token | On white | On `--color-surface` |
|---|---|---|
| `--color-amber`, `--color-grade-contested` | 5.52:1 | 5.03:1 |
| `--color-rose-text` | 5.33:1 | 4.85:1 |
| `--color-correct` | 6.38:1 | 5.81:1 |
| `--color-incorrect` | 6.26:1 | 5.70:1 |
| `--color-grade-strong` | 6.95:1 | 6.33:1 |
| `--color-grade-moderate` | 7.20:1 | 6.55:1 |
| `--color-grade-folklore` | 6.76:1 | 6.15:1 |
| `--color-grade-unsupported`, `--color-grade-retired` | 5.59:1 | 5.09:1 |

## Cover colors

QUIZ-1394 adds these tokens. Each family of covers has three colors, and all of
them share one highlight.

| Token | Value | Use it for |
|---|---|---|
| `--color-cover-navy` | `#1C2B63` | The ground of a navy cover |
| `--color-cover-navy-mid` | `#34468F` | Its quiet shapes |
| `--color-cover-navy-light` | `#B4C1EE` | Its bright shapes, and small text on it (7.49:1) |
| `--color-cover-teal` | `#0F4746` | |
| `--color-cover-teal-mid` | `#1F6A67` | |
| `--color-cover-teal-light` | `#A9D8D1` | Small text on teal: 6.68:1 |
| `--color-cover-wine` | `#5F1D3A` | |
| `--color-cover-wine-mid` | `#87355A` | |
| `--color-cover-wine-light` | `#EDB9CB` | Small text on wine: 7.20:1 |
| `--color-cover-highlight` | `#F3B27C` | The one shape that stands out on each cover |

## Type

One family, Schibsted Grotesk, in 400, 500, 600 and 700, from Google Fonts.
Numbers in `.tabular-nums` keep Plus Jakarta Sans. The tabular figures of
Schibsted Grotesk also widen the comma and the period, which leaves gaps in a
number.

| Text | Size | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| Track name | `clamp(2.25rem, 4.6vw, 3.5rem)` | 700 | 1.04 | -0.03em |
| Subject name in the panel | `2.125rem` | 700 | 1.1 | -0.025em |
| The question | `clamp(1.6875rem, 2.8vw, 2.125rem)` | 700 | 1.18 | -0.025em |
| Shelf name | `1.5rem` | 700 | 1.25 | -0.02em |
| Line under the track name, question setup | `1.1875rem` | 400 | 1.5 | 0 |
| Card title | `1.125rem` | 700 | 1.25 | -0.01em |
| Everything else | `1rem` | 400 | 1.5 | 0 |

## Shape and space

- The page is at most 1208 px wide, with 24 px of padding at each side.
- Corners: 20 px on the open-subject panel and on the question's cover, 14 px on
  a card's cover and on an answer option, and a full pill on a button.
- There are no shadows. A panel stands out by its `--color-surface` ground.
- Primary button: accent fill, white text, 600, at least 50 px high, 26 px of
  padding at each side.
- Secondary button: no fill, a 1.5 px accent edge, 600, at least 48 px high,
  20 px of padding at each side.
- Focus: a 3 px `--color-accent-hover` ring, 3 px away.
- A card's cover rises 4 px on hover, over 260 ms with `--ease-out`, and only
  under `prefers-reduced-motion: no-preference`. The global rule in `style.css` makes a
  move instant, and does not stop it.

## The track page

From top to bottom:

1. **The header.** The site name at the left. The track, Mistakes and Log in at
   the right.
2. **The page head.** The track name, one line about the page, and the 10-question
   test as a secondary button at the right.
3. **The open subject.** The next subject for the player. A panel with the cover at the left. At the right: a status
   line, the subject's name, what it covers, its topics in two columns, and one
   filled button with the next lesson beside it.
4. **The next activity.** Today's dashboard: the suggestion and its reason, the
   mistakes, the reviews and the study settings. The mockup leaves it out.
5. **The shelves.** Three on the AI-Assisted Developer track, with four cards each.
   A card is a cover, a name, a status and, once the subject is started, a thin
   progress bar in the cover's color. It links to the page of its subject.
6. **Your progress.** Today's score and the four counts. The mockup leaves them out.

| Shelf | Subjects, in order |
|---|---|
| Understand the model | `llm-fundamentals`, `prompting`, `context-retrieval`, `llm-evaluation` |
| Build with it | `llm-apis`, `agentic-coding`, `agent-specs`, `ai-security` |
| Work with it every day | `ai-code-review`, `ai-workflow`, `vibe-coding`, `ai-governance` |

A computer shows four cards in a row, and a phone shows two.

### The words of a status

`subjectStatus` returns the first line that fits:

| When | Status |
|---|---|
| The subject has no quiz (`built` is false) | `No bank yet` |
| It has no lessons, and is complete | `Complete` |
| It has no lessons, and a quiz in it is taken | `Quiz taken` |
| It has no lessons | `Quizzes only for now` |
| It is complete (`progress.complete`) | `Complete, 29 lessons` |
| At least one lesson is read | `8 of 35 lessons` |
| Otherwise | `37 lessons` |

A subject with every lesson read and a quiz still to take is not complete, so it
says `29 of 29 lessons`. The app decides what complete means, and this design does
not change that.

`topicNote` returns the first line that fits:

| When | Note |
|---|---|
| The topic has a quiz attempt (`quiz`) | `Quiz 8 of 10`, from the latest attempt |
| It was passed before attempts were kept (`taken`, no `quiz`) | `Quiz passed` |
| It has no lessons | `Quiz` |
| At least one lesson is read | `3 of 6` |
| Otherwise | `6 lessons` |

One lesson is `1 lesson`, not `1 lessons`, in both.

## The question screen

A computer shows two columns: the cover at the left, 340 px wide, and the question
at the right, at most 720 px wide. The cover holds the subject, the topic, "Question
3 of 10", a 4 px progress bar and the drawing. A phone shows the cover first, as a
short band with no drawing, so that the question stays near the top.

The question comes after its setup. The options stand in one column, aligned left,
each at least 60 px high.

After an answer, the verdict stands in place of the question: `Right`, `Partly right` or
`Wrong`. The question, the marked options, the reason and its sources follow, then one filled
button, `Next question` or `See your results`. The cover does not change until the next
question. A survey has no right answer, so it goes on at once.

## Where the app differs from the pictures

| In the pictures | In the app | Why |
|---|---|---|
| The options have no edge | They keep a 1 px `--color-border-control` edge | `e2e/accessibility.spec.ts` holds an answer option to a 3:1 edge |
| The header has no track button | It keeps one | It is the way back from every other page, and between tracks when two are listed |
| The dashboard, the score and the counts are missing | They stay, below the panel and at the foot | Players use them, and nobody decided to remove them |
| The verdict stands under the options, and a wrong answer says "Not quite" | It stands above the question, and says `Wrong` | It is the reply of the Practice page, and a phone shows it with no scroll |
| The subject's name and its topics have no mark | A "›" ends each one | A phone has no hover to show that they are links |
| "Complete" means that every lesson is read | It keeps the app's meaning | A subject also needs its topics and its whole-subject quiz |
| A phone shows the drawing above the question | It does not | The drawing pushed the question more than 400 px down |
