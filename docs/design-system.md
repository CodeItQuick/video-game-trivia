# Design System

This document describes the design system of the frontend as it is on
2026-11-12. It has three parts: an audit, the current tokens and patterns, and
the extensions that E49 in `docs/backlog/lesson-system-and-ui.md` plans.

The source of truth for every value is `frontend/src/style.css`. Its `@theme`
block registers each token as a CSS variable and as a Tailwind utility, so
`bg-accent` and `var(--color-accent)` hold one value.

## Audit

The audit counted values in the 96 `.vue` files under `frontend/src`. The
counts come from `grep` and can change after any commit.

**Score: 52 / 100.** This number is a judgment, not a measurement. The color
tokens are complete and documented, and their contrast is measured. Every other
token category is missing, and the components are copied, not shared.

### Token coverage

| Category | Tokens defined | Values that bypass the tokens |
|---|---|---|
| Color | 16 | 38 files use the Tailwind default palette, for example `text-red-700` (30 uses) and `text-gray-700` (8 uses). 8 files hold a hex value. |
| Type size | 0 | 14 sizes in scoped CSS and 11 as arbitrary classes. `text-[0.8rem]` has 203 uses. |
| Radius | 0 | 6 Tailwind sizes, 7 scoped values, and `rounded-[5px]` with 168 uses. |
| Shadow | 0 | 2 scoped values and 3 Tailwind sizes. |
| Motion | 1 easing | 5 durations. `400ms` has 84 uses. |
| Spacing | 0 | Tailwind's default scale, with no project rule. |
| Font family | 2 | None. |

84 of the 88 uses of `text-red-700`, `text-orange-700` and `text-amber-700` are
in the quiz statistics panels. They color the difficulty tiers, and no token
names that meaning.

### Component completeness

| Pattern | Shared component | States | Focus style | Docs |
|---|---|---|---|---|
| Button | None. 49 buttons carry 49 class strings. | Varies | 4 of 30 files | This file |
| Error banner | Global classes in `style.css`, used in 12 places | Default, hover | Browser default | This file |
| Chip | Scoped to `RoleTrack.vue` and `TopicPicker.vue` | Rated, complete, next, unbuilt, picked, short | Browser default | This file |
| Card | `SimpleCard.vue` (1 user) and scoped `.branch` | Default, complete, unbuilt, next | Not applicable | This file |
| Topic picker | `TopicPicker.vue` | Closed, open, loading, failed | Ring on the toggle | This file |
| Statistics panel | None. 31 copies, and 25 are identical. | Not applicable | Not applicable | `quizzes/CLAUDE.md` |
| Results screen | None. 31 copies that differ in rank titles and the quiz name. | Not applicable | Not applicable | `quizzes/CLAUDE.md` |

### Naming

- The repo has `features/game-over/Statistics.vue` and 31
  `quizzes/<topic>/Statistics.vue` files. The name does not say which one
  is the shell and which one is the panel.
- Scoped classes use BEM (`branch__start`, `chip--rated`), and Tailwind
  markup uses utilities. Both styles are in use, with no rule for which one a
  new component uses.
- `ButtonGroup.vue` and `Navbar.vue` carry 8 `dark:` classes, but the app has
  no dark theme.

### Priority actions

1. Add type, radius, shadow and duration tokens. The arbitrary values repeat
   hundreds of times, so one token replaces many values.
2. Draw the 25 identical statistics panels from one component. This removes
   most of the repeated arbitrary values in one change.
3. Add a button component with a visible focus style. Today 26 of the 30
   files with buttons or links depend on the browser's default focus ring.

## Tokens

### Color

| Token | Value | Use it for |
|---|---|---|
| `--color-bg` | `#FFFFFF` | The page background |
| `--color-surface` | `#F3F4F8` | Panels, cards and raised controls. It stands out by its ground, with no shadow. |
| `--color-border` | `#D5D8E3` | Structural borders, which can be faint |
| `--color-border-control` | `#7C8296` | The border of a control. It measures 3.82:1 on `--color-bg`. |
| `--color-accent` | `#171B2E` | The one primary action on a page, as a fill with white text |
| `--color-accent-hover` | `#34468F` | Hover on accent, and the focus ring. 8.68:1 on `--color-bg`, 7.90:1 on `--color-surface`. |
| `--color-rose` | `#C4756A` | A fill only. As text it measures 3.13:1. |
| `--color-amber` | `#8A6116` | The "Partly" verdict of a truth check. 5.52:1 on `--color-bg`. |
| `--color-accent-text` | `#34468F` | Accent-colored text. The same value as `--color-accent-hover`. 8.68:1 on `--color-bg`, 7.90:1 on `--color-surface`. |
| `--color-rose-text` | `#A2554B` | Rose-colored text. 5.33:1 and 4.85:1. |
| `--color-correct` | `#2E6B3F` | A right answer. It is not the link color. 6.38:1 and 5.81:1. |
| `--color-incorrect` | `#A4402F` | A wrong answer. 6.26:1 and 5.70:1. |
| `--color-grade-strong` | `#245E86` | The "strong" evidence grade. 6.95:1 and 6.33:1. |
| `--color-grade-moderate` | `#4A4FA0` | The "moderate" evidence grade. 7.20:1 and 6.55:1. |
| `--color-grade-contested` | `#8A6116` | The "contested" evidence grade. The amber value. 5.52:1 and 5.03:1. |
| `--color-grade-folklore` | `#7A4A7E` | The "folklore" evidence grade. 6.76:1 and 6.15:1. |
| `--color-grade-unsupported` | `#626875` | The "unsupported" evidence grade. 5.59:1 and 5.09:1. |
| `--color-grade-retired` | `#626875` | The "retired" evidence grade. It shares the unsupported value. |
| `--color-text-primary` | `#171B2E` | Body text and headings |
| `--color-text-secondary` | `#565C72` | Supporting text. 6.63:1 on `--color-bg`, 6.03:1 on `--color-surface`. |
| `--color-cover-*` | 10 values | The subject covers only. Navy, teal and wine have a ground, a `-mid` and a `-light` step, and all share `--color-cover-highlight`. |
| `--color-error-*` | 5 values | The error banner only |

**Accent rule.** A page has one full-accent element at rest. On the
track page it is the button of the open subject, and the role test is always an
outline (QUIZ-1396).

### Type

| Token | Value | Use it for |
|---|---|---|
| `--font-heading` | Schibsted Grotesk | Page and card titles |
| `--font-body` | Schibsted Grotesk | Everything else |

The size tokens are named `--type-*`, not `--text-*`. Tailwind's `text-xl`
reads `--text-xl`, so a `--text-xl` of 1.75rem would change 45 uses of
`text-xl` from 1.25rem. In Tailwind markup, write
`text-(length:--type-sm)`.

| Token | Value | Use it for |
|---|---|---|
| `--type-xs` | `0.75rem` | A chip, a hint, or a small link. 12 px is the floor for a state that the player reads. |
| `--type-sm` | `0.85rem` | Supporting text, a small button, or the error banner |
| `--type-base` | `1rem` | Body text and card titles |
| `--type-lg` | `1.25rem` | A section heading, or a large button |
| `--type-xl` | `1.75rem` | A page heading on the lesson pages, or the track title on a phone |
| `--type-2xl` | `2.5rem` | The title of a chapter page, and the track score |
| `--type-display` | `clamp(2.25rem, 4.6vw, 3.5rem)` | The title of the track page only |
| `--type-question` | `clamp(1.6875rem, 2.8vw, 2.125rem)` | The question of a quiz or a practice |

A size between two steps takes the nearest step. A tie moves away from
`--type-base`. Thus 0.8rem takes `--type-xs`, and 1.5rem takes `--type-xl`.

### Motion

| Token | Value | Use it for |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Color and size transitions |
| `--duration-fast` | `150ms` | A small control, for example the error dismiss button |
| `--duration-base` | `200ms` | A button or a card |

### Corner

The radius tokens are named `--corner-*`, not `--radius-*`. Tailwind's
`rounded-lg` reads `--radius-lg`, so a `--radius-lg` of 12px would change
243 uses of `rounded-lg` from 8px to 12px.

| Token | Value | Use it for |
|---|---|---|
| `--corner-sm` | `6px` | A chip, or a control inside a `--corner-md` box |
| `--corner-md` | `8px` | The error banner |
| `--corner-lg` | `14px` | A card, an answer option, or a cover |
| `--corner-xl` | `20px` | A large panel, such as the cover beside a question |
| `--corner-full` | `9999px` | A pill, or a bar with round ends |

A nested corner is the outer corner less the padding. It is never more than
the outer corner. The error banner shows the rule: the dismiss button takes
`--corner-sm` inside the banner's `--corner-md`.

### Shadow

| Token | Value | Use it for |
|---|---|---|
| `--shadow-card` | `none` | A card. The Catalogue design has no shadows (E108). |

`style.css` stops all animation under `prefers-reduced-motion`, with one
exception: the question cross-fade, which changes only opacity.

## Patterns

### Buttons

Use `frontend/src/components/AppButton.vue` for a button or a link that
looks like a button. Its `variant` prop is `primary` (the default),
`secondary` or `text`. It renders an `<a>` when it gets an `href`, and a
`<button type="button">` otherwise. Its rules are inside `:where()`, so a
page can change a size or a color with one class and no `!important`.

Every variant has these states:

| State | Visual |
|---|---|
| Focus | 3 px `--color-accent-hover` outline, 3 px offset. It measures 8.68:1 on `--color-bg` and 7.90:1 on `--color-surface`. `.text-link` and the error banner use the same ring. |
| Disabled | 0.7 opacity, default cursor |
| Touch screen | A 44 px minimum height or more |

The track page, the topic picker toggle and the step buttons of the lesson
pages use it (QUIZ-719). The buttons of the error banner keep the error
banner pattern.

### Primary button

An accent fill with white text, a full pill, 600 weight, and a 50 px minimum
height. Its padding is 10 px by 26 px. Use it once a page, for the action that the page exists for.

| State | Visual |
|---|---|
| Default | `--color-accent` fill |
| Hover | `--color-accent-hover` fill |

Examples: `.featured__go` in `FeaturedSubject.vue`, `.lesson-step-next` in
`LessonPage.vue`.

### Secondary button

No fill, a 1.5 px `--color-accent` border, a full pill, primary text, and a 48 px
minimum height. Its padding is 10 px by 20 px. Hover fills it with
`--color-surface`. Examples: `#start-role-test` in `RoleTrack.vue`,
`.lesson-step-back` in `LessonPage.vue`.

### Text button

Underlined text with no fill, for an optional action. It takes the weight and
the color of its parent. Its hit area is 24 px tall, and 44 px on a touch
screen. Examples: `.topics-toggle` in `TopicPicker.vue`, `.featured__quiz`
in `FeaturedSubject.vue`.

### Header

`TheNavbar.vue` has a `--color-bg` ground, a thin line below and a 1208 px
maximum width. The site name is at the left and links to `/`. The links are at
the right, 28 px apart and 44 px high, and take a row of their own on a phone. A
2 px underline marks the open page. The focus ring has no offset, so the edge of a
phone does not cut it.

### Answer options

`ButtonGroup.vue` draws one left-aligned column, 720 px wide at most, with a 10 px
gap. An option is at least 60 px high, with `--corner-lg`, 10 px by 22 px padding
and 500 weight. Its focus ring is the ring of `AppButton.vue`. The question above is the
`h1` of the screen and takes `--type-question`, and its setup is
`--color-text-secondary` at 1.1875rem.

### Reply to an answer

`GamePlay.vue` and `PracticePage.vue` put it in place of the question: a verdict in words,
which takes the focus, then `QuestionReview` with `why-after-answers`, then one filled button.
An error of that button shows beside it, because the top of the page can be off screen.

### Cover panel

`CoverPanel.vue` takes a `subject`, a `title` and an optional `eyebrow`, and a slot.
It stands beside a question and beside the results, 340 px wide from 1024 px. Below
that it lies on top, without its drawing. The quiz puts its progress in the slot: a
4 px bar of `--cover-highlight` on `--cover-mid`.

### Track page

`FeaturedSubject.vue` shows one subject open on `--color-surface` with
`--corner-xl`, and holds the one filled button of the page. Its name and its topics end with
a "›", because a phone has no hover to show that they are links. `SubjectCard.vue` is
one link to the page of its subject: a cover with `--corner-lg`, the name, the status in words, and a 4 px bar
in the color of the cover.
`shelves.ts` names the shelves, four cards a row from 768 px and two below.
`subjectStatus` and `topicNote` in `progress.ts` give the words of each status.

The page is 1208 px at most with 24 px at each side. `GamePage.vue` gives the
sides, so a page adds none of its own.

### Chip

A small label with a 1 px border that states a fact in words. The track has one,
"Subscribers only". Topic chips in `TopicPicker.vue` are pill-shaped. A picked chip
has an accent fill, and a chip with too few questions has a line through it, with
its reason in visible text (QUIZ-631).

### Error banner

The classes `.error-banner` and `.error-dismiss` in `style.css`, used on
every screen. The dismiss button takes `--corner-sm` inside the banner's
`--corner-md`, so the two curves stay concentric. Give the banner `role="alert"`.

### Subject cover

`SubjectCover.vue` draws the cover of one subject from `subject-covers.ts`. A
subject with no drawing gets the plain cover. The classes `.cover-navy`,
`.cover-teal` and `.cover-wine` in `style.css` set `--cover-base`, `--cover-mid`,
`--cover-light` and `--cover-highlight`, so a card or a panel can use the colors of
its cover. A cover is always `aria-hidden`: the name beside it says the same.

### Status in words

A lesson card shows "✓ Completed" or "Started" (QUIZ-658, QUIZ-660). A subject
card shows "Complete, 29 lessons", and the open subject shows "Next step". Never show a state by color only.

## Rules for a new component

1. Take a color from the tokens. Do not use the Tailwind default palette or
   a hex value.
2. Give every button and link a visible `:focus-visible` style.
3. Give every control a 44 px hit area on a touch screen.
4. Say each state in words.
5. Keep one full-accent element on a page.

E49 in `docs/backlog/lesson-system-and-ui.md` adds the missing tokens, a button component and a check that
stops new hard-coded values.
