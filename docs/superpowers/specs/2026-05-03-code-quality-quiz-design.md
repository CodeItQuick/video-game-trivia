# Code Quality & Clean Code Quiz — Design Spec

**Date:** 2026-05-03  
**Tickets:** QUIZ-016 (question bank), QUIZ-024 (domain + frontend)  
**Depends on:** QUIZ-009 (questioner factory — complete)

---

## Overview

Add a Code Quality & Clean Code quiz to the HR assessment platform. Covers SOLID principles, refactoring patterns, code smells, TDD, design patterns, and coupling/cohesion. Follows the same structure as all existing tiered quizzes (most recently Frontend Specialisation).

---

## Domain (QUIZ-016)

### Question Bank

Four files under `domain/src/code_quality_questions/`, 10 questions each, 6-answer format (a–f with two correct-ish answers at c and d, four distractors at a, b, e, f):

| File | Tier | Topics |
|------|------|--------|
| `code_reviewer.ts` | easy | SOLID basics, naming conventions, single responsibility, DRY intro |
| `clean_coder.ts` | medium | Refactoring patterns, code smells, TDD red-green-refactor, Law of Demeter |
| `software_craftsperson.ts` | hard | Design patterns (GoF), coupling/cohesion, YAGNI vs DRY trade-offs, clean architecture |
| `principal_engineer.ts` | extreme | Legacy remediation, evolutionary design, measuring code quality (cyclomatic complexity, code coverage thresholds), strangler fig |

Each question has at least 2 `tags` drawn from: `SOLID`, `Refactoring`, `Code Smells`, `TDD`, `Design Patterns`, `Coupling`, `Cohesion`, `Naming`, `Clean Architecture`, `Legacy Code`.

### Questioner

`domain/src/code-quality-questioner.ts` — `CodeQualityQuestioner extends TieredQuestioner`:

```
easy:    'The category is Code Quality (Code Reviewer)'
medium:  'The category is Code Quality (Clean Coder)'
hard:    'The category is Code Quality (Software Craftsperson)'
extreme: 'The category is Code Quality (Principal Engineer)'
```

Register `'code-quality'` → `new CodeQualityQuestioner()` in `questioner-factory.ts`.

---

## Frontend (QUIZ-024)

### Quiz Definition

`frontend/src/quizzes/code-quality/code-quality-quiz.definition.ts`:

```
id:            'code-quality'
label:         'Code Quality & Clean Code Quiz'
emoji:         '🧹'
buttonColor:   'bg-teal-600 hover:bg-teal-700 focus:bg-teal-700'
totalQuestions: 10
questionerType: 'code-quality'
showTags:       true
answerStyle:    'multiple-choice'
autoAdvance:    false
answerCount:    6
```

### GameOver.vue

Rank ladder based on `finalMmr`:

| MMR | Rank |
|-----|------|
| < 2000 | Code Reviewer |
| 2000–2499 | Clean Coder |
| 2500–2999 | Software Craftsperson |
| 3000–3999 | Principal Engineer |
| ≥ 4000 | 🏆 Clean Code Legend |

Colour progression: red → orange → yellow → green → pink glow (matches existing quizzes).

### Statistics.vue

Same structure as `frontend-specialisation/Statistics.vue`. Difficulty label map:

```
easy:    '🟢 Code Reviewer'
medium:  '🟡 Clean Coder'
hard:    '🟠 Software Craftsperson'
extreme: '🔴 Principal Engineer'
```

Sections: Overall Performance, Performance by Difficulty, Strongest Topics, Areas for Improvement, All Topics Covered.

### Registry

Add `codeQualityQuizDefinition` import and entry to `frontend/src/quiz-registry/quiz-registry.ts`.

---

## Testing

- Domain: build passes (`npm run build` in `domain/`)
- Domain: existing tests still pass (`npm test` in `domain/`)
- Frontend: build passes (`npm run build` in `frontend/`)
- Frontend: existing tests still pass (`npm test` in `frontend/`)
- Manual: quiz appears in lobby, 10 questions served, GameOver and Statistics render correctly

---

## Out of Scope

- New test files (per project convention: tests written after production code, existing tests must pass)
- Any changes to other quiz types