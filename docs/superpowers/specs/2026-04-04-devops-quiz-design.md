# QUIZ-011 + QUIZ-019: DevOps & Cloud Quiz

**Date:** 2026-04-04
**Tickets:** QUIZ-011 (question bank) + QUIZ-019 (frontend)
**Epic:** E3 Question Banks + E4 New Quizzes | Priority: P1
**Depends on:** QUIZ-009 (done), QUIZ-010/018 pattern established

---

## Problem

No DevOps & Cloud quiz exists. QUIZ-011 requires 40+ questions and a `DevOpsQuestioner` class. QUIZ-019 requires the frontend quiz entry. These are implemented together following the exact pattern established by QUIZ-010 + QUIZ-018.

---

## Design

### Approach

Replicate the QUIZ-010 + QUIZ-018 pattern exactly:
1. Four question data files (10 questions each, 4 difficulty tiers)
2. `DevOpsQuestioner extends TieredQuestioner` — thin subclass with tier labels
3. `QuestionerFactory` gains `'devops'` branch
4. Frontend: definition file, `GameOver.vue`, `Statistics.vue`, registry entry

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `domain/src/devops_questions/rookie.ts` | 10 easy-tier questions (MMR 250) |
| Create | `domain/src/devops_questions/sre.ts` | 10 medium-tier questions (MMR 300) |
| Create | `domain/src/devops_questions/platform.ts` | 10 hard-tier questions (MMR 350) |
| Create | `domain/src/devops_questions/staff.ts` | 10 extreme-tier questions (MMR 400) |
| Create | `domain/src/devops-questioner.ts` | Thin subclass of `TieredQuestioner` |
| Modify | `domain/src/questioner-factory.ts` | Add `'devops'` branch |
| Modify | `domain/tests/questioner-factory.test.ts` | Two new devops factory tests |
| Create | `frontend/src/quizzes/devops/devops-quiz.definition.ts` | Quiz metadata |
| Create | `frontend/src/quizzes/devops/GameOver.vue` | SRE-style rank display |
| Create | `frontend/src/quizzes/devops/Statistics.vue` | Difficulty + tag breakdown |
| Modify | `frontend/src/quiz-registry/quiz-registry.ts` | Register devops quiz (4th entry) |
| Modify | `frontend/test/features/lobby/GameLobby.test.ts` | Update button count 3 → 4, add devops tests |

---

## Domain Components

### Question Tiers

Topics covered across all tiers: CI/CD pipelines, container orchestration (Kubernetes), cloud provider services (AWS/GCP/Azure), infrastructure-as-code, observability, incident management.

| File | Tier label | MMR | Focus |
|------|-----------|-----|-------|
| `rookie.ts` | 🟢 Rookie | 250 | CI/CD basics, containers intro, cloud fundamentals |
| `sre.ts` | 🟡 SRE | 300 | Kubernetes internals, IaC, monitoring patterns |
| `platform.ts` | 🟠 Platform Engineer | 350 | Multi-cloud, incident management, SLO/SLA/SLI |
| `staff.ts` | 🔴 Staff Platform Engineer | 400 | Platform architecture, reliability at scale, FinOps |

### `DevOpsQuestioner`

```typescript
export class DevOpsQuestioner extends TieredQuestioner {
    constructor() {
        super(rookieQuestions, sreQuestions, platformQuestions, staffQuestions, {
            easy:    'The category is DevOps (Rookie)',
            medium:  'The category is DevOps (SRE)',
            hard:    'The category is DevOps (Platform Engineer)',
            extreme: 'The category is DevOps (Staff Platform Engineer)'
        });
    }
}
```

### `QuestionerFactory` update

```typescript
if (questionerType === 'devops') return new DevOpsQuestioner();
```

### Factory tests (2 new)

```typescript
it('creates a DevOpsQuestioner for devops type', () => {
    const q = QuestionerFactory.create('devops');
    expect(q).toBeInstanceOf(DevOpsQuestioner);
});

it('devops questioner has totalQuestionsNeeded of 10', () => {
    const q = QuestionerFactory.create('devops');
    expect(q.totalQuestionsNeeded).toBe(10);
});
```

---

## Frontend Components

### `devops-quiz.definition.ts`

```typescript
{
  id: 'devops',
  label: 'DevOps & Cloud Quiz',
  emoji: '☁️',
  buttonColor: 'bg-orange-600 hover:bg-orange-700 focus:bg-orange-700',
  totalQuestions: 10,
  questionerType: 'devops',
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
  answerCount: 6,
}
```

### `GameOver.vue` — SRE-style ranks

| MMR range | Rank |
|-----------|------|
| < 2000 | On-Call Rookie |
| 2000–2499 | Site Reliability Engineer |
| 2500–2999 | Senior SRE |
| 3000–3499 | Platform Engineer |
| 3500–3999 | Staff Platform Engineer |
| ≥ 4000 | 🔥 Reliability Legend |

MMR displayed in orange (`text-orange-400`). Rank coloured red → orange → yellow → green → pink glow at legend tier.

### `Statistics.vue` — difficulty labels

- `easy` → `🟢 Rookie`
- `medium` → `🟡 SRE`
- `hard` → `🟠 Platform Engineer`
- `extreme` → `🔴 Staff Platform Engineer`

Identical structure to `system-design/Statistics.vue`.

### Lobby test updates

- Button count: `toHaveLength(3)` → `toHaveLength(4)`
- Add render test for `'DevOps & Cloud Quiz'`
- Add fetch/emit tests for `button[3]` with `questioner_type=devops`

---

## Testing

- Domain: 58 total tests after adding 2 new factory tests (56 existing + 2)
- Server: 35 tests unchanged
- Frontend: all existing tests pass + devops lobby tests green
