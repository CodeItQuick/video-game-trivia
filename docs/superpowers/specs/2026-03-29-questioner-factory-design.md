# QUIZ-009: Extract QuestionerType into QuestionerFactory

**Date:** 2026-03-29
**Ticket:** QUIZ-009 — Extract `QuestionerType` from `game.ts` into the domain's own registry concept
**Epic:** E2 Tech Debt | Priority: P3

## Problem

`game.ts` declares `export type QuestionerType = 'developer' | 'mbti'` and branches on it in five distinct places:

1. `totalQuestionsNeeded` — `mbti ? 24 : 10` in constructor
2. `adjustDifficulty` — only called for `questionerType === 'developer'`
3. Statistics category — `mbti ? currentMBTICategory : currentQuestionDifficulty`
4. `askQuestion()` — entirely different API calls for MBTI vs developer
5. `getMBTIPersonalityType()` / `getMBTIScores()` — guarded by `questionerType !== 'mbti'`

Adding new quiz types (QUIZ-018+) requires editing `Game` for every branch. The fix is constructor injection with a unified `IQuestioner` interface.

## Design

### New file: `domain/src/questioner-interface.ts`

```typescript
import { Question } from './question';

export interface IQuestioner {
    // Question display — questioner owns its own difficulty/state
    displayQuestionAndAnswers(): (string | undefined)[];
    displayCategory(): string;

    // Answer evaluation
    answer(guess: number): { isCorrect: boolean; partialCredit: number };

    // Adaptive difficulty — called after each answer.
    // Returns whether Game should reset the player's consecutive counters.
    onAnswerResult(
        consecutiveCorrect: number,
        consecutiveWrong: number
    ): { resetCorrect: boolean; resetWrong: boolean };

    // Current question state
    getCurrentQuestion(): Question | undefined;
    getCurrentQuestionMmr(): number;
    getCurrentQuestionTags(): string[];
    getCurrentAnswerOrdering(): number[];

    // Category string used for statistics recording.
    // Developer: 'easy' | 'medium' | 'hard' | 'extreme'
    // MBTI: 'Extraversion' | 'Introversion' | etc.
    getCurrentCategory(): string;

    // Number of answer choices for the current question (4 or 6).
    // Used by Game to build the wrongAnswerDetails answer array.
    getAnswerCount(): number;

    // Total questions needed to complete one quiz session.
    readonly totalQuestionsNeeded: number;

    // Personality results — null for non-personality quizzes.
    getPersonalityType(): string | null;
    getPersonalityScores(): { EI: number; NS: number; TF: number; JP: number } | null;
}
```

### New file: `domain/src/questioner-factory.ts`

```typescript
import { IQuestioner } from './questioner-interface';
import { Questioner } from './questioner';
import { MBTIQuestioner } from './mbti-questioner';

export type QuestionerType = string; // open string — new quiz types need no changes here

export class QuestionerFactory {
    static create(questionerType: QuestionerType): IQuestioner {
        if (questionerType === 'mbti') return new MBTIQuestioner();
        return new Questioner(); // default: developer
    }
}
```

`QuestionerType` lives here, not in `game.ts`. Adding a new quiz type adds one `if` branch in this factory — nothing else changes.

### Changes to `domain/src/questioner.ts`

Implement `IQuestioner`. Move the following from `Game` into `Questioner`:

- `currentQuestionDifficulty: 'easy' | 'medium' | 'hard' | 'extreme'` — initialised to `'hard'`
- Randomization logic (`hasSixAnswers`, `totalOrderings`, `fourChoices`) — called inside `displayQuestionAndAnswers()`
- `adjustDifficulty` logic — moved into `onAnswerResult(consecutiveCorrect, consecutiveWrong)`

New/changed methods:

| Method | Behaviour |
|--------|-----------|
| `displayQuestionAndAnswers()` | Computes own `fourChoices`, picks difficulty pool, returns 7-element array |
| `displayCategory()` | Returns category string for current difficulty |
| `onAnswerResult(cc, cw)` | Runs difficulty adjustment; returns `{ resetCorrect, resetWrong }` |
| `getCurrentCategory()` | Returns current difficulty string (`'hard'`, `'medium'`, etc.) |
| `getAnswerCount()` | Returns 6 if current difficulty is `'hard'` or `'extreme'`, else 4 |
| `totalQuestionsNeeded` | Readonly property, value `10` |
| `getPersonalityType()` | Returns `null` |
| `getPersonalityScores()` | Returns `null` |

### Changes to `domain/src/mbti-questioner.ts`

Implement `IQuestioner`. Most methods already exist under slightly different names:

| Method | Behaviour |
|--------|-----------|
| `displayQuestionAndAnswers()` | Calls existing logic with `0` — no params needed |
| `displayCategory()` | Already exists |
| `onAnswerResult(cc, cw)` | No-op; returns `{ resetCorrect: false, resetWrong: false }` |
| `getCurrentCategory()` | Returns current MBTI dimension string (e.g., `'Extraversion'`) — already tracked as `currentCategory` internally |
| `getAnswerCount()` | Returns `4` |
| `totalQuestionsNeeded` | Readonly property, value `24` |
| `getPersonalityType()` | Wraps existing `calculateMBTIType()` |
| `getPersonalityScores()` | Wraps existing `getMBTIScores()` |

### Changes to `domain/src/game.ts`

**Constructor signature changes:**

```typescript
constructor(
    questioner: IQuestioner,
    consoleWrapper: ConsoleWrapper | typeof console = console,
    displayMessages: DisplayMessages = new DisplayMessages()
)
```

- `questionerType` parameter removed
- `QuestionerType`, `Questioner`, `MBTIQuestioner` imports removed
- `currentQuestionDifficulty` field removed (lives in `Questioner` now)

**All `questionerType === 'mbti'` branches removed:**

| Was | Becomes |
|-----|---------|
| `questionerType === 'mbti' ? 24 : 10` | `questioner.totalQuestionsNeeded` |
| `if (questionerType === 'mbti') { mbtiQuestioner.displayQuestionAndAnswers(0) ... }` | `questioner.displayQuestionAndAnswers()` |
| `this.questionerType === 'mbti' ? this.currentMBTICategory : this.currentQuestionDifficulty` | `questioner.getCurrentCategory()` |
| `if (this.questionerType === 'developer') { adjustDifficulty(...) }` | `const r = questioner.onAnswerResult(cc, cw); if (r.resetCorrect) player.consecutiveCorrect = 0; ...` |
| `if (this.currentQuestionDifficulty === 'hard') { question[5], question[6] }` | `questioner.getAnswerCount() === 6` |
| `if (this.questionerType !== 'mbti') return '';` | removed — `getMBTIPersonalityType()` returns `questioner.getPersonalityType() ?? ''` |
| `if (this.questionerType !== 'mbti') return null;` | removed — `getMBTIScores()` returns `questioner.getPersonalityScores()` |

`getMBTIPersonalityType()` and `getMBTIScores()` stay as named methods on `Game` — they delegate to `questioner.getPersonalityType()` and `questioner.getPersonalityScores()`.

### Changes to `server/src/session-store.js`

`SessionStore.create()` currently calls `new Game(undefined, undefined, questionerType)`. It becomes:

```js
const { QuestionerFactory } = require('./domain/dist/questioner-factory');
// ...
create(sessionId, questionerType = 'developer') {
    const questioner = QuestionerFactory.create(questionerType);
    const session = {
        game: new Game(questioner),
        winner: false,
        correctAnswer: null,
        questionerType,
        createdAt: Date.now()
    };
    // ...
}
```

`session.questionerType` remains on the session object — `app.js` uses it to decide what to include in HTTP responses (that is server-layer logic, not domain logic).

### Changes to `domain/tests/game.test.ts`

All tests that construct `Game` directly pass a `Questioner` instance instead of a string:

```typescript
// Before
const game = new Game(consoleWrapper);

// After
const game = new Game(new Questioner(), consoleWrapper);
```

No test logic changes — just constructor call updates.

## Testing

- **`domain/tests/game.test.ts`** — constructor calls updated; all test assertions unchanged
- **`domain/tests/mbti-questioner.test.ts`** — unaffected
- **`server/tests/app.test.js`** — unaffected (tests HTTP layer)
- **`server/tests/session-store.test.js`** — `store.create()` calls now go through `QuestionerFactory`; test assertions unchanged

All 35 existing tests must pass after the refactor. No new tests added.
