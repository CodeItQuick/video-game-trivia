# QUIZ-010: System Design Question Bank + TieredQuestioner

**Date:** 2026-04-04
**Ticket:** QUIZ-010 — Author System Design question bank (40+ questions) and introduce `TieredQuestioner` base class
**Epic:** E3 Question Banks | Priority: P1

## Problem

`Questioner` hardcodes developer-tier names (`easy/medium/hard/extreme`) and category display strings (`"The category is Junior Developer"` etc.) directly in its implementation. Adding `SystemDesignQuestioner` — and the 7 further quiz types planned in QUIZ-011–017 — would duplicate all adaptive difficulty logic across each class.

## Design

### Approach

Extract all adaptive difficulty logic from `Questioner` into a new `TieredQuestioner` base class that accepts question banks and category display strings as constructor arguments. `Questioner` and `SystemDesignQuestioner` each become thin subclasses that call `super(...)` with their own files and labels. `QuestionerFactory` gains one new branch.

### File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `domain/src/tiered-questioner.ts` | All adaptive difficulty logic; question bank + label injection |
| Modify | `domain/src/questioner.ts` | Thin subclass — `extends TieredQuestioner` with developer files + labels |
| Create | `domain/src/system-design-questioner.ts` | Thin subclass — `extends TieredQuestioner` with system design files + labels |
| Create | `domain/src/system_design_questions/architect.ts` | 10+ easy-tier system design questions |
| Create | `domain/src/system_design_questions/principal.ts` | 10+ medium-tier system design questions |
| Create | `domain/src/system_design_questions/staff.ts` | 10+ hard-tier system design questions |
| Create | `domain/src/system_design_questions/distinguished.ts` | 10+ extreme-tier system design questions |
| Modify | `domain/src/questioner-factory.ts` | Add `'system-design'` → `new SystemDesignQuestioner()` |
| Create | `domain/tests/tiered-questioner.test.ts` | Unit tests for TieredQuestioner behaviour |
| Modify | `domain/tests/questioner-factory.test.ts` | Add system-design factory test |

### `TieredQuestioner` base class (`domain/src/tiered-questioner.ts`)

Constructor signature:

```typescript
type RawQuestion = {
    question: string;
    a: string; b: string; c: string; d: string; e: string; f: string;
    mmr?: number;
    tags?: string[];
};

type CategoryLabels = {
    easy: string;
    medium: string;
    hard: string;
    extreme: string;
};

constructor(
    easyRaw: RawQuestion[],
    mediumRaw: RawQuestion[],
    hardRaw: RawQuestion[],
    extremeRaw: RawQuestion[],
    categoryLabels: CategoryLabels
)
```

All logic from the current `Questioner` moves here unchanged:

- `randIdx` table (28 orderings)
- `currentQuestionDifficulty: 'easy' | 'medium' | 'hard' | 'extreme'` initialised to `'hard'`
- `displayQuestionAndAnswers()` — picks difficulty pool, randomises ordering
- `displayCategory()` — returns `categoryLabels[currentQuestionDifficulty]`
- `onAnswerResult(cc, cw)` — 2 correct → up; 3 wrong → down; returns `{ resetCorrect, resetWrong }`
- `getCurrentCategory()` — returns raw difficulty string
- `getAnswerCount()` — returns 6 for hard/extreme, 4 for easy/medium
- `answer(guess)` — correct at index 2, partial credit at index 3
- `totalQuestionsNeeded = 10`
- `getPersonalityType()` → `null`
- `getPersonalityScores()` → `null`

`TieredQuestioner implements IQuestioner`.

### `Questioner` (`domain/src/questioner.ts`)

Becomes a thin subclass:

```typescript
export class Questioner extends TieredQuestioner {
    constructor() {
        super(easyQuestions, mediumQuestions, hardQuestions, extremeQuestions, {
            easy:    'The category is Junior Developer',
            medium:  'The category is Mid-Level Developer',
            hard:    'The category is Senior Developer',
            extreme: 'The category is Staff Developer'
        });
    }
}
```

No interface changes. All existing `new Questioner()` call sites and tests remain valid.

### `SystemDesignQuestioner` (`domain/src/system-design-questioner.ts`)

```typescript
export class SystemDesignQuestioner extends TieredQuestioner {
    constructor() {
        super(architectQuestions, principalQuestions, staffQuestions, distinguishedQuestions, {
            easy:    'The category is System Design (Architect)',
            medium:  'The category is System Design (Principal)',
            hard:    'The category is System Design (Staff)',
            extreme: 'The category is System Design (Distinguished)'
        });
    }
}
```

### Question files (`domain/src/system_design_questions/`)

Each file exports a `RawQuestion[]` using the same shape as `senior_dev.ts`:

```typescript
const architectQuestions: RawQuestion[] = [
    {
        question: '...',
        a: '...', b: '...', c: '...', d: '...', e: '...', f: '...',
        mmr: 250,
        tags: ['Distributed Systems', 'Scalability']
    },
    // ...
];
export default architectQuestions;
```

**Answer convention (same as all existing files):**
- `c` is always the correct answer (full credit)
- `d` is the partial-credit answer (50%)
- `a`, `b`, `e`, `f` are wrong

**MMR defaults per tier:**
- `architect.ts` (easy): 250
- `principal.ts` (medium): 300
- `staff.ts` (hard): 350
- `distinguished.ts` (extreme): 400

**Minimum question counts:** 10 per file (40 total).

**Topic coverage across all four files:**
- Distributed systems fundamentals (CAP theorem, consistency models, partition tolerance)
- Database selection (relational vs document vs columnar vs graph trade-offs)
- Caching strategies (write-through, write-behind, cache-aside, TTL)
- API design (REST, GraphQL, gRPC trade-offs; versioning; rate limiting)
- Scalability patterns (horizontal vs vertical scaling, sharding, read replicas)
- Load balancing (algorithms, sticky sessions, health checks)
- Microservices vs monolith trade-offs (deployment, coupling, data ownership)
- Messaging and event-driven architecture (queues, pub/sub, at-least-once delivery)

**Tag vocabulary:**

| Tag | Covers |
|-----|--------|
| `"Distributed Systems"` | CAP, consistency, replication |
| `"Database Selection"` | SQL vs NoSQL, polyglot persistence |
| `"Caching"` | Cache strategies, invalidation |
| `"API Design"` | REST, GraphQL, gRPC |
| `"Scalability"` | Sharding, partitioning, scaling patterns |
| `"Load Balancing"` | Algorithms, reverse proxies |
| `"Microservices"` | Service decomposition, coupling |
| `"Messaging"` | Queues, pub/sub, event streaming |

### `QuestionerFactory` update

```typescript
if (questionerType === 'system-design') return new SystemDesignQuestioner();
```

Added before the default `return new Questioner()` fallback.

## Testing

### New: `domain/tests/tiered-questioner.test.ts`

Tests run against a `TieredQuestioner` constructed with minimal stub question arrays (3 questions per tier):

| Test | Assertion |
|------|-----------|
| `displayCategory()` returns injected label for each tier | calls setter indirectly via difficulty state |
| `getAnswerCount()` returns 6 for hard and extreme | state starts at hard |
| `getAnswerCount()` returns 4 after dropping to easy | after 6 wrong answers |
| `onAnswerResult(2, 0)` increases difficulty and resets correct counter | hard → extreme |
| `onAnswerResult(0, 3)` decreases difficulty and resets wrong counter | hard → medium |
| `totalQuestionsNeeded` is 10 | property check |
| `getPersonalityType()` returns null | |
| `getPersonalityScores()` returns null | |

### Modified: `domain/tests/questioner-factory.test.ts`

Add:
```typescript
it('creates a SystemDesignQuestioner for system-design type', () => {
    const q = QuestionerFactory.create('system-design');
    expect(q).toBeInstanceOf(SystemDesignQuestioner);
});

it('system-design questioner has totalQuestionsNeeded of 10', () => {
    const q = QuestionerFactory.create('system-design');
    expect(q.totalQuestionsNeeded).toBe(10);
});
```

### Unchanged

- `domain/tests/game.test.ts` — no changes; `new Questioner()` still works
- `server/tests/` — no changes; server layer unaffected
- All 43 existing domain tests and 35 server tests must pass after the refactor
