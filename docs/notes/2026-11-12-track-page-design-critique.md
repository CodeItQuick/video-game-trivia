# Design critique: AI-Assisted Developer track page

Page: `http://localhost:5173/?track=ai-assisted-developer`, read on 2026-11-12 at
800x600 and at 375x812 (mobile), signed out, with no progress.

## Overall impression

The page is calm and readable. The primary action, "Take the 10-question test",
is the first thing that the eye finds, and that is correct for a new visitor.
The largest gap is the "recommended order". The header promises an order, but
the grid shows twelve equal cards with twelve equal buttons. The reader cannot
see where to start or how the branches depend on each other.

## Findings

Severity: Critical blocks the goal, Moderate slows the user, Minor is polish.

| # | Finding | Severity | Area |
|---|---------|----------|------|
| 1 | No "start here" signal. Twelve identical "Start this branch" buttons have equal weight. | Moderate | Hierarchy |
| 2 | The order is not visible. "After How LLMs Work" is small gray text. A two-column grid reads left to right, so the reading order and the dependency order disagree. | Moderate | Usability |
| 3 | Opening "Pick topics" on one card stretches the card next to it. The neighbor's buttons drop to the bottom and leave a large empty area. | Moderate | Layout |
| 4 | On mobile, the navigation wraps. "Log in" breaks over two lines, and the header uses about 120px of an 812px screen. | Moderate | Mobile |
| 5 | "0 / 100" has no unit or label. The reader cannot tell what 100 counts. | Moderate | Usability |
| 6 | The "Lessons" link appears on two cards only. It makes the "Start this branch" button narrower on those cards, so button widths differ across the grid. | Minor | Consistency |
| 7 | The "Lessons" link is 20px high. WCAG 2.5.8 asks for 24px. | Minor | Accessibility |
| 8 | A "Not started" pill sits on all twelve cards. At zero progress, it repeats one fact twelve times. | Minor | Hierarchy |
| 9 | Every description starts with "Measures whether you know". The distinct part of each sentence starts after the fifth word. | Minor | Copy |
| 10 | Topic chips show a bare number, for example "Hallucination & Fabrication 67". The number has no label. "Pick up to 2" has no visible link to the "Start this branch" button. | Minor | Usability |
| 11 | The browser tab says "Developer Quizzes" on every track. | Minor | Consistency |

## Accessibility measurements

- Color contrast passes AA for all measured text. The lowest pair is the white
  label on the green test button, at 4.79:1. The gray secondary text is 5.08:1
  on the page and 5.59:1 on a card.
- Target sizes: "Start this branch" is 44px, "Pick topics" is 27px, and
  "Lessons" is 20px (fails WCAG 2.5.8).
- Text size: the "Not started" pill is 11.5px and the prerequisite line is
  12.5px. Both are below a comfortable 13px floor for secondary text.
- Focus: a visible focus outline exists. Heading order is correct (one `h1`,
  one `h2` for each card).

## What works well

- One clear primary action, with a reassurance line ("No account needed") under
  it.
- Contrast is sound throughout, and the serif headings give each card a clear
  title.
- The descriptions say what each branch measures, not only its topic name.

## Story-ready tickets

Filed as E47, QUIZ-664 to QUIZ-671, on 2026-11-12. The first two drafts below
were not filed. E45 already decided them: QUIZ-655 chose a left-to-right order
with no visible number, and QUIZ-656 keeps the role test as the start until the
player has a rating. The "Start with 2 topics" half of the topic-chip draft was
also dropped, because QUIZ-654 already names the picks on the toggle.

### Mark the first branch to start

**Finding:** 1. **Acceptance:** with no progress, the first branch in the
recommended order carries a "Start here" label, and its button uses the
primary style. After the user completes a branch, the label moves to the next
branch with all prerequisites complete. The other buttons keep the secondary
style.

### Show the recommended order on the grid

**Finding:** 2. **Acceptance:** each card shows its position in the order (for
example "1", "2"). The grid fills top to bottom in that order on a single
column, or the two columns follow the numbers. The prerequisite line names the
prerequisite as a link to that card.

### Keep a card the same when its neighbor opens topics

**Finding:** 3. **Acceptance:** with "Pick topics" open on one card, the card
next to it keeps its buttons in the same position. Use `align-items: start` on
the grid, or keep the action row at the top of the card body.

### Keep the mobile navigation on one line

**Finding:** 4. **Acceptance:** at 375px width, each navigation item fits on one
line, and the header is 64px high or less. Shorten the labels on mobile (for
example "Backend", "AI-Assisted") or move them into a menu.

### Label the track score

**Finding:** 5. **Acceptance:** the score reads as a labeled quantity (for
example "0 / 100 track score"), or a tooltip or line under it says what the
number counts.

### Give every card the same action row

**Findings:** 6 and 7. **Acceptance:** "Start this branch" has the same width on
every card. "Lessons" sits in the same row as "Pick topics", with a 24px
minimum target height.

### Hide the status pill at zero progress

**Finding:** 8. **Acceptance:** a card with no attempts shows no "Not started"
pill. A card with progress shows the pill at 12px or larger.

### Shorten the branch descriptions

**Finding:** 9. **Acceptance:** each description starts with its distinct
subject. The page header says once what the branches measure.

### Label the topic chips and tie them to Start

**Finding:** 10. **Acceptance:** each chip count reads "67 questions" or has an
accessible label with that text. When the user picks topics, the button text
changes to name the selection (for example "Start with 2 topics").

### Name the track in the browser tab

**Finding:** 11. **Acceptance:** the document title is the track name, for
example "AI-Assisted Developer · Developer Quizzes".

## Not reviewed

Signed-in state, a track with progress, dark mode, and the "Lessons" and quiz
pages. The lesson and quiz pages have audits from 2026-11-11 in this folder.
