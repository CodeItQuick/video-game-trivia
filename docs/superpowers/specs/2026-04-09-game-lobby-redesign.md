# GameLobby Redesign — Design Spec
**Date:** 2026-04-09
**Status:** Approved

---

## Context

The GameLobby is the first screen a candidate sees when taking an HR assessment. It currently renders a plain title card and a vertical list of colored buttons — one per quiz. This redesign replaces that with a professional, candidate-friendly quiz selection experience using the Option B palette (Slate + Sage Green).

---

## Palette & Typography

| Role | Color | Hex |
|---|---|---|
| Page background | Warm light gray | `#F5F4F1` |
| Card surface | White | `#FFFFFF` |
| Border | Warm gray | `#E0DDD8` |
| Primary accent | Sage green | `#4A7C6B` |
| Primary accent hover | Dark sage | `#3A6357` |
| Secondary accent | Dusty rose | `#C4756A` |
| Text primary | Dark charcoal | `#1E2328` |
| Text secondary | Medium gray | `#6B7280` |
| Chip background | Warm light gray | `#F5F4F1` |

**Fonts:**
- Headings: `Libre Baskerville` (Google Fonts)
- Body / UI: `DM Sans` (Google Fonts)

---

## Page Layout

Three vertical zones:

1. **Header** — centered, `padding-top: 80px`. Heading "Select Your Assessment" in Libre Baskerville `2.5rem`, charcoal. A short centered decorative bar in sage green (`3px` height, `48px` wide) sits below the heading. Subtitle in DM Sans `1rem`, muted gray: "Choose the quiz that matches your role."

2. **Card Grid** — `max-width: 896px` (Tailwind `max-w-4xl`), centered with auto horizontal margins, `padding: 40px 24px`. Two-column CSS grid, `gap: 20px`.

3. **Footer** — `padding-bottom: 64px`, no additional content.

---

## Card Anatomy

Each `QuizDefinition` in the registry renders one card. Card structure top to bottom:

### Top Accent Bar
- Height: `4px`, full card width
- Color: sage green `#4A7C6B`
- Border radius: top-left and top-right `12px` only

### Card Body
- Padding: `24px`
- Internal two-column layout:
  - **Left column**: emoji at `2.5rem` line-height, quiz label in Libre Baskerville `1.1rem` bold, charcoal `#1E2328`
  - **Right column**: three info chips (see below), right-aligned, stacked with `gap: 6px`

### Info Chips
Derived from existing `QuizDefinition` fields — no new fields added:

| Chip | Derivation |
|---|---|
| Question count | `"${totalQuestions} Questions"` |
| Estimated time | `answerStyle === 'multiple-choice' ? totalQuestions * 2 : totalQuestions * 1` → `"~N min"` |
| Answer style | `answerStyle === 'multiple-choice' ? "Multiple Choice" : "Personality Assessment"` |

Chip styling: DM Sans `0.75rem`, background `#F5F4F1`, border `1px solid #E0DDD8`, border-radius `6px`, padding `2px 8px`, text color `#6B7280`.

### CTA Button
- Full width, below the body content
- Label: "Start Assessment"
- Background: sage green `#4A7C6B`, text white, DM Sans medium
- Border radius: `8px`, padding `12px`
- Hover: background `#3A6357`

---

## Interactions

| Trigger | Behaviour |
|---|---|
| Card hover | `translateY(-3px)`, deeper box shadow, top accent bar transitions to dusty rose `#C4756A`. Transition: `200ms ease`. |
| "Start Assessment" click | Button shows spinner, disables to prevent double-click. Existing `requestNewInstance` API call runs. |
| API error | Styled error banner: light red background, warm red border and text, "Dismiss" button. Replaces current raw Tailwind alert. |

No page-load animations. No staggered reveals.

---

## Responsive Behaviour

- `≥ 640px`: 2-column card grid
- `< 640px`: single-column, full-width cards. Inner card layout (emoji/chips) stacks vertically.

---

## Implementation Scope

**Files to change:**
- `frontend/src/features/lobby/GameLobby.vue` — full component rewrite
- `frontend/src/style.css` — add Google Font imports (`Libre Baskerville`, `DM Sans`)
- `frontend/index.html` — add `<link>` preconnect for Google Fonts (if not already present)

**Files NOT changed:**
- `quiz-registry/quiz-registry.ts` and all `QuizDefinition` files — no new fields needed
- All other feature components (GamePlay, GameOver, etc.) — out of scope for this change

---

## Out of Scope

- Redesign of GamePlay, GameOver, PlayerSetup, or Navbar
- Adding descriptions or difficulty ratings to quiz definitions
- Any backend changes
