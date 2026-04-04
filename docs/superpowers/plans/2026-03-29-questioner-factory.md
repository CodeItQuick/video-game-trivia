# Questioner Factory — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove all `questionerType === 'mbti'` string branches from `Game` by defining an `IQuestioner` interface, injecting the questioner via the constructor, and routing creation through a `QuestionerFactory`.

**Architecture:** A new `IQuestioner` interface unifies `Questioner` and `MBTIQuestioner`. Difficulty state and adaptive logic move from `Game` into `Questioner`. `QuestionerFactory` maps a string type to an `IQuestioner` instance and owns the `QuestionerType` string alias. `Game` receives `IQuestioner` as its first constructor argument — no branching, no type strings.

**Tech Stack:** TypeScript 5, Vitest 4 (domain), Node.js CJS (server)

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `domain/src/questioner-interface.ts` | `IQuestioner` interface |
| Create | `domain/src/questioner-factory.ts` | `QuestionerFactory` + `QuestionerType` alias |
| Create | `domain/tests/questioner-factory.test.ts` | Factory unit tests |
| Modify | `domain/src/questioner.ts` | Implements `IQuestioner`; absorbs difficulty state |
| Modify | `domain/src/mbti-questioner.ts` | Implements `IQuestioner`; adds new interface methods |
| Modify | `domain/src/game.ts` | Constructor takes `IQuestioner`; zero type branching |
| Modify | `domain/src/game-runner.ts` | Pass `new Questioner()` to `Game` |
| Modify | `domain/tests/game.test.ts` | Update `new Game(cw)` → `new Game(new Questioner(), cw)`; update direct `Questioner` test calls |
| Modify | `server/src/session-store.js` | Use `QuestionerFactory.create(questionerType)` |

> **Build note:** Domain TypeScript compiles to `server/src/domain/dist/` via `npm run build` in `domain/`. Domain tests (vitest) run directly against TypeScript source via esbuild — no build step needed for them. The server tests consume the compiled dist, so `npm run build` must run before verifying server tests (Task 6).

---

## Task 1: Create `IQuestioner` interface

**Files:**
- Create: `domain/src/questioner-interface.ts`

- [ ] **Step 1: Create the interface file**

Create `domain/src/questioner-interface.ts`:

```typescript
import { Question } from './question.js';

export interface IQuestioner {
    // Question display — questioner owns its own internal difficulty/state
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

    // Number of meaningful answer choices for the current question (4 or 6).
    getAnswerCount(): number;

    // Total questions needed to complete one quiz session.
    readonly totalQuestionsNeeded: number;

    // Personality results — null for non-personality quizzes.
    getPersonalityType(): string | null;
    getPersonalityScores(): { EI: number; NS: number; TF: number; JP: number } | null;
}
```

- [ ] **Step 2: Verify the domain still builds**

```bash
cd domain && npx vitest run
```

Expected: all existing tests PASS (interface file has no runtime effect)

- [ ] **Step 3: Commit**

```bash
git add domain/src/questioner-interface.ts
git commit -m "feat: add IQuestioner interface"
```

---

## Task 2: Update `Questioner` to implement `IQuestioner`

**Files:**
- Modify: `domain/src/questioner.ts`
- Modify: `domain/tests/game.test.ts` (direct Questioner test calls only)

- [ ] **Step 1: Replace `domain/src/questioner.ts` with the updated implementation**

Replace the full contents of `domain/src/questioner.ts`:

```typescript
import {Question} from "./question.js";
import easyQuestions from "./dev_questions/junior_dev.js";
import mediumQuestions from "./dev_questions/mid_level_dev.js";
import hardQuestions from "./dev_questions/senior_dev.js";
import extremeQuestions from "./dev_questions/staff_dev.js";
import {IQuestioner} from "./questioner-interface.js";

// entity, has behaviour
export class Questioner implements IQuestioner {
    private easy: Question[] = [];
    private medium: Question[] = [];
    private hard: Question[] = [];
    private extreme: Question[] = [];
    private currentQuestionIdxOrdering = 0;
    private currentQuestion?: Question;
    private currentQuestionDifficulty: 'easy' | 'medium' | 'hard' | 'extreme' = 'hard';

    readonly totalQuestionsNeeded = 10;

    readonly randIdx: number[][] = [
        [0,1,2,3,4,5],
        [0,1,2,3,5,4],
        [0,1,2,4,3,5],
        [0,1,2,5,3,4],
        [0,2,1,3,4,5],
        [0,2,1,4,3,5],
        [0,2,1,5,3,4],
        [0,3,1,2,4,5],
        [0,3,1,4,2,5],
        [0,3,1,5,2,4],
        [0,4,1,2,3,5],
        [0,4,1,3,2,5],
        [0,4,1,5,2,3],
        [0,5,1,2,3,4],
        [0,5,1,3,2,4],
        [0,5,1,4,2,3],
        [1,0,2,3,4,5],
        [1,0,2,4,3,5],
        [1,0,2,5,3,4],
        [1,3,0,2,4,5],
        [1,3,0,4,2,5],
        [1,3,0,5,2,4],
        [1,4,0,2,3,5],
        [1,4,0,3,2,5],
        [1,4,0,5,2,3],
        [1,5,0,2,3,4],
        [1,5,0,3,2,4],
        [1,5,0,4,2,3]
    ];

    constructor() {
        const numberOfQuestions = Math.min(
            easyQuestions.length,
            mediumQuestions.length,
            hardQuestions.length,
            extremeQuestions.length,
            160
        );
        this.easy    = this.loadQuestions(easyQuestions,    100, numberOfQuestions);
        this.medium  = this.loadQuestions(mediumQuestions,  200, numberOfQuestions);
        this.hard    = this.loadQuestions(hardQuestions,    300, numberOfQuestions);
        this.extreme = this.loadQuestions(extremeQuestions, 400, numberOfQuestions);
    }

    private loadQuestions(rawList: typeof easyQuestions, defaultMmr: number, limit: number): Question[] {
        return rawList.slice(0, limit).map(raw => this.toQuestion(raw, defaultMmr));
    }

    private toQuestion(raw: { question: string; a: string; b: string; c: string; d: string; e: string; f: string; mmr?: number; tags?: string[] }, defaultMmr: number): Question {
        return new Question(
            raw.question,
            [raw.a, raw.b, raw.c, raw.d, raw.e, raw.f],
            raw.mmr ?? defaultMmr,
            raw.tags ?? []
        );
    }

    // Optional params kept for backward compatibility during transition;
    // when called with no args the questioner uses its own internal difficulty.
    public displayQuestionAndAnswers(
        difficulty?: 'easy' | 'medium' | 'hard' | 'extreme',
        randIdxOrdering?: number
    ): [string, string, string, string, string, string, string] {
        const diff = difficulty ?? this.currentQuestionDifficulty;
        const hasSixAnswers = diff === 'hard' || diff === 'extreme';
        const totalOrderings = hasSixAnswers ? 28 : 24;
        const ordering = randIdxOrdering ?? Math.floor(Math.random() * totalOrderings);
        this.currentQuestionIdxOrdering = ordering;

        let arr: Question[];
        if (diff === 'easy') arr = this.easy;
        else if (diff === 'medium') arr = this.medium;
        else if (diff === 'hard') arr = this.hard;
        else arr = this.extreme;

        if (arr.length === 0) {
            return ["", "", "", "", "", "", ""];
        }

        const randQuestionIdx = Math.floor(Math.random() * arr.length);
        this.currentQuestion = arr[randQuestionIdx];
        arr.splice(randQuestionIdx, 1);

        const idxs = this.randIdx[this.currentQuestionIdxOrdering];
        const q = this.currentQuestion!;
        return [
            q.message(),
            q.answer(idxs[0]),
            q.answer(idxs[1]),
            q.answer(idxs[2]),
            q.answer(idxs[3]),
            q.answer(idxs[4]),
            q.answer(idxs[5])
        ];
    }

    public displayCategory(difficulty?: 'easy' | 'medium' | 'hard' | 'extreme'): string {
        const diff = difficulty ?? this.currentQuestionDifficulty;
        switch (diff) {
            case 'easy': return "The category is Junior Developer";
            case 'medium': return "The category is Mid-Level Developer";
            case 'hard': return "The category is Senior Developer";
            case 'extreme': return "The category is Staff Developer";
            default: return "";
        }
    }

    public getCurrentCategory(): string {
        return this.currentQuestionDifficulty;
    }

    public getAnswerCount(): number {
        const d = this.currentQuestionDifficulty;
        return (d === 'hard' || d === 'extreme') ? 6 : 4;
    }

    public onAnswerResult(
        consecutiveCorrect: number,
        consecutiveWrong: number
    ): { resetCorrect: boolean; resetWrong: boolean } {
        let resetCorrect = false;
        let resetWrong = false;
        if (consecutiveCorrect >= 2) {
            if (this.currentQuestionDifficulty === 'easy') this.currentQuestionDifficulty = 'medium';
            else if (this.currentQuestionDifficulty === 'medium') this.currentQuestionDifficulty = 'hard';
            else if (this.currentQuestionDifficulty === 'hard') this.currentQuestionDifficulty = 'extreme';
            resetCorrect = true;
        } else if (consecutiveWrong >= 3) {
            if (this.currentQuestionDifficulty === 'extreme') this.currentQuestionDifficulty = 'hard';
            else if (this.currentQuestionDifficulty === 'hard') this.currentQuestionDifficulty = 'medium';
            else if (this.currentQuestionDifficulty === 'medium') this.currentQuestionDifficulty = 'easy';
            resetWrong = true;
        }
        return { resetCorrect, resetWrong };
    }

    public getPersonalityType(): string | null { return null; }
    public getPersonalityScores(): null { return null; }

    answer(guess: number): { isCorrect: boolean; partialCredit: number } {
        const correctIndex = 2;
        const guessedOriginalIndex = this.randIdx[this.currentQuestionIdxOrdering][guess];
        if (guessedOriginalIndex === correctIndex) {
            return { isCorrect: true, partialCredit: 1.0 };
        } else if (guessedOriginalIndex === 3) {
            return { isCorrect: false, partialCredit: 0.5 };
        } else {
            return { isCorrect: false, partialCredit: 0 };
        }
    }

    public getCurrentQuestionMmr(): number {
        return this.currentQuestion?.mmr?.() ?? 100;
    }

    public getCurrentQuestionTags(): string[] {
        return this.currentQuestion?.tags?.() ?? [];
    }

    public getCurrentQuestion(): Question | undefined {
        return this.currentQuestion;
    }

    public getCurrentAnswerOrdering(): number[] {
        return this.randIdx[this.currentQuestionIdxOrdering];
    }
}
```

- [ ] **Step 2: Update direct Questioner test calls in `domain/tests/game.test.ts`**

Find and replace the five tests that call `Questioner` directly (starting at the `'should randomize the question answers'` test). Replace with:

```typescript
    it('should randomize the question answers when prompted for display', () => {
        const questioner = new Questioner();

        const question = questioner.displayQuestionAndAnswers();

        expect(question.length).to.eq(7);
        expect(question[1]).to.exist;
        expect(question[2]).to.exist;
        expect(question[3]).to.exist;
        expect(question[4]).to.exist;
        expect(question[5]).to.exist;
        expect(question[6]).to.exist;
    })
    it('when randomized the question answers when prompted for display should know the answer', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers();
        const ordering = questioner.getCurrentAnswerOrdering();
        const correctIdx = ordering.indexOf(2);
        const answer = questioner.answer(correctIdx);
        expect(answer.isCorrect).to.eq(true);
        expect(answer.partialCredit).to.eq(1.0);
    })
    it('when not randomized the question answers when prompted for display should know the answer', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers();
        const ordering = questioner.getCurrentAnswerOrdering();
        const correctIdx = ordering.indexOf(2);
        const answer = questioner.answer(correctIdx);
        expect(answer.isCorrect).to.eq(true);
        expect(answer.partialCredit).to.eq(1.0);
    })
    it('when not randomized the question answers when prompted for display should know when wrong', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers();
        const ordering = questioner.getCurrentAnswerOrdering();
        const wrongIdx = ordering.indexOf(0);
        const answer = questioner.answer(wrongIdx);
        expect(answer.isCorrect).to.eq(false);
        expect(answer.partialCredit).to.eq(0);
    })
    it('should give partial credit for answer d (50%)', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers();
        const ordering = questioner.getCurrentAnswerOrdering();
        const partialIdx = ordering.indexOf(3);
        const answer = questioner.answer(partialIdx);
        expect(answer.isCorrect).to.eq(false);
        expect(answer.partialCredit).to.eq(0.5);
    })
    it('should give partial credit for answer d when randomized', () => {
        const questioner = new Questioner();
        questioner.displayQuestionAndAnswers();
        const ordering = questioner.getCurrentAnswerOrdering();
        const partialIdx = ordering.indexOf(3);
        const answer = questioner.answer(partialIdx);
        expect(answer.isCorrect).to.eq(false);
        expect(answer.partialCredit).to.eq(0.5);
    })
```

- [ ] **Step 3: Run domain tests**

```bash
cd domain && npx vitest run
```

Expected: all tests PASS

- [ ] **Step 4: Commit**

```bash
git add domain/src/questioner.ts domain/tests/game.test.ts
git commit -m "feat: Questioner implements IQuestioner with internal difficulty state"
```

---

## Task 3: Update `MBTIQuestioner` to implement `IQuestioner`

**Files:**
- Modify: `domain/src/mbti-questioner.ts`

- [ ] **Step 1: Add `implements IQuestioner` and new methods to `MBTIQuestioner`**

Add `import {IQuestioner} from "./questioner-interface.js";` at the top of `domain/src/mbti-questioner.ts`.

Change the class declaration to:
```typescript
export class MBTIQuestioner implements IQuestioner {
```

Add `readonly totalQuestionsNeeded = 24;` as a class field after the existing private fields.

Add these four methods after `getCurrentAnswerOrdering()`:

```typescript
    public getCurrentCategory(): string {
        if (!this.currentCategory) return '';
        const categoryNames: Record<string, string> = {
            E: 'Extraversion', I: 'Introversion',
            S: 'Sensing',      N: 'Intuition',
            T: 'Thinking',     F: 'Feeling',
            J: 'Judging',      P: 'Perceiving'
        };
        return categoryNames[this.currentCategory] ?? '';
    }

    public getAnswerCount(): number {
        return 4;
    }

    public onAnswerResult(
        _consecutiveCorrect: number,
        _consecutiveWrong: number
    ): { resetCorrect: boolean; resetWrong: boolean } {
        return { resetCorrect: false, resetWrong: false };
    }

    public getPersonalityType(): string | null {
        return this.calculateMBTIType();
    }

    public getPersonalityScores(): { EI: number; NS: number; TF: number; JP: number } | null {
        return this.getMBTIScores();
    }
```

- [ ] **Step 2: Run domain tests**

```bash
cd domain && npx vitest run
```

Expected: all tests PASS

- [ ] **Step 3: Commit**

```bash
git add domain/src/mbti-questioner.ts
git commit -m "feat: MBTIQuestioner implements IQuestioner"
```

---

## Task 4: Create `QuestionerFactory`

**Files:**
- Create: `domain/src/questioner-factory.ts`
- Create: `domain/tests/questioner-factory.test.ts`

- [ ] **Step 1: Write the failing tests**

Create `domain/tests/questioner-factory.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { QuestionerFactory } from '../src/questioner-factory.js';
import { Questioner } from '../src/questioner.js';
import { MBTIQuestioner } from '../src/mbti-questioner.js';

describe('QuestionerFactory', () => {
    it('creates a Questioner for developer type', () => {
        const q = QuestionerFactory.create('developer');
        expect(q).toBeInstanceOf(Questioner);
    });

    it('creates an MBTIQuestioner for mbti type', () => {
        const q = QuestionerFactory.create('mbti');
        expect(q).toBeInstanceOf(MBTIQuestioner);
    });

    it('creates a Questioner for unknown types', () => {
        const q = QuestionerFactory.create('unknown-type');
        expect(q).toBeInstanceOf(Questioner);
    });

    it('developer questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('developer');
        expect(q.totalQuestionsNeeded).toBe(10);
    });

    it('mbti questioner has totalQuestionsNeeded of 24', () => {
        const q = QuestionerFactory.create('mbti');
        expect(q.totalQuestionsNeeded).toBe(24);
    });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
cd domain && npx vitest run tests/questioner-factory.test.ts
```

Expected: FAIL — `Cannot find module '../src/questioner-factory.js'`

- [ ] **Step 3: Create `domain/src/questioner-factory.ts`**

```typescript
import { IQuestioner } from './questioner-interface.js';
import { Questioner } from './questioner.js';
import { MBTIQuestioner } from './mbti-questioner.js';

export type QuestionerType = string;

export class QuestionerFactory {
    static create(questionerType: QuestionerType): IQuestioner {
        if (questionerType === 'mbti') return new MBTIQuestioner();
        return new Questioner();
    }
}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
cd domain && npx vitest run tests/questioner-factory.test.ts
```

Expected: PASS — 5 tests

- [ ] **Step 5: Commit**

```bash
git add domain/src/questioner-factory.ts domain/tests/questioner-factory.test.ts
git commit -m "feat: add QuestionerFactory"
```

---

## Task 5: Update `Game` constructor + fix remaining test calls

**Files:**
- Modify: `domain/src/game.ts`
- Modify: `domain/src/game-runner.ts`
- Modify: `domain/tests/game.test.ts`

- [ ] **Step 1: Replace `domain/src/game.ts` with the refactored version**

Replace the full contents of `domain/src/game.ts`:

```typescript
import {ConsoleWrapper} from "./consoleWrapper.js";
import {Turn} from "./turn.js";
import {DisplayMessages} from "./displayMessages.js";
import {Player} from "./player.js";
import {Statistics} from "./statistics.js";
import {IQuestioner} from "./questioner-interface.js";

/**
 * Responsibility: Keeps track of the current game state
 */
export class Game {
    private turn: Turn = new Turn();
    private questioner: IQuestioner;
    private statistics: Statistics = new Statistics();
    private totalQuestionsNeeded: number;

    private console: ConsoleWrapper | typeof console;
    private _displayMessages: DisplayMessages;
    private currentQuestionMmr: number = 100;
    private lastQuestionText: string = '';
    private lastQuestionAnswers: string[] = [];
    private lastCorrectAnswerIndex: number = -1;
    private lastAnswerOrdering: number[] = [];

    constructor(
        questioner: IQuestioner,
        consoleWrapper: ConsoleWrapper | typeof console = console,
        displayMessages: DisplayMessages = new DisplayMessages()
    ) {
        this.questioner = questioner;
        this.console = consoleWrapper;
        this._displayMessages = displayMessages;
        this.totalQuestionsNeeded = questioner.totalQuestionsNeeded;
    }

    public add(name: string): void {
        this.turn.addPlayer(name);
        this.console.log(name + " was added");
        this.console.log(this._displayMessages.displayPlayerNumber(this.turn.numberOfPlayers()));
    }

    public answerQuestion(guess: number): { isCorrect: boolean; partialCredit: number } {
        return this.questioner.answer(guess);
    }

    public wrongAnswer(): void {
        this.console.log('Question was incorrectly answered');

        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) return;

        const mmrBefore = currentPlayer.mmr;
        currentPlayer.deductPenalty(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;

        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(
                currentQuestion.message(),
                this.questioner.getCurrentCategory(),
                currentQuestion.tags(),
                false,
                mmrChange
            );
        }

        this.console.log(this._displayMessages.displayPenaltyMessage(
            currentPlayer.name, currentPlayer.mmr, this.questioner.getCurrentCategory()
        ));

        const r = this.questioner.onAnswerResult(
            currentPlayer.consecutiveCorrect,
            currentPlayer.consecutiveWrong
        );
        if (r.resetCorrect) currentPlayer.consecutiveCorrect = 0;
        if (r.resetWrong) currentPlayer.consecutiveWrong = 0;
    }

    public partialCreditAnswer(creditPercentage: number): void {
        this.console.log('Question was partially answered correctly');

        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) return;

        currentPlayer.consecutiveCorrect++;
        currentPlayer.consecutiveWrong = 0;

        const mmrBefore = currentPlayer.mmr;
        const partialMmr = Math.round(this.currentQuestionMmr * creditPercentage);
        currentPlayer.addPartialCredit(partialMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;

        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(
                currentQuestion.message(),
                this.questioner.getCurrentCategory(),
                currentQuestion.tags(),
                true,
                mmrChange
            );
        }

        this.console.log(`${currentPlayer.name} earned ${partialMmr} MMR (${creditPercentage * 100}% credit). Total MMR: ${currentPlayer.mmr}`);

        const r = this.questioner.onAnswerResult(
            currentPlayer.consecutiveCorrect,
            currentPlayer.consecutiveWrong
        );
        if (r.resetCorrect) currentPlayer.consecutiveCorrect = 0;
        if (r.resetWrong) currentPlayer.consecutiveWrong = 0;
    }

    public correctAnswer(): void {
        this.console.log("Answer was correct!!!!");
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) return;

        const mmrBefore = currentPlayer.mmr;
        currentPlayer.addCorrectAnswer(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;

        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(
                currentQuestion.message(),
                this.questioner.getCurrentCategory(),
                currentQuestion.tags(),
                true,
                mmrChange
            );
        }

        this.console.log(this._displayMessages.displayRewardPlayer(
            currentPlayer.name,
            currentPlayer.correctAnswers,
            currentPlayer.totalQuestionsAnswered,
            currentPlayer.mmr
        ));

        const r = this.questioner.onAnswerResult(
            currentPlayer.consecutiveCorrect,
            currentPlayer.consecutiveWrong
        );
        if (r.resetCorrect) currentPlayer.consecutiveCorrect = 0;
        if (r.resetWrong) currentPlayer.consecutiveWrong = 0;
    }

    public askQuestion(): [string, (string | undefined)[], boolean] {
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return ['', [], false];
        }

        const question = this.questioner.displayQuestionAndAnswers() || [];
        const category = this.questioner.displayCategory();

        this.currentQuestionMmr = this.questioner.getCurrentQuestionMmr();

        this.lastQuestionText = question[0] || '';
        this.lastQuestionAnswers = [
            question[1] || '',
            question[2] || '',
            question[3] || '',
            question[4] || '',
            ...(this.questioner.getAnswerCount() === 6 ? [question[5] || '', question[6] || ''] : [])
        ];
        this.lastAnswerOrdering = this.questioner.getCurrentAnswerOrdering();
        this.lastCorrectAnswerIndex = this.lastAnswerOrdering.indexOf(2);

        this.console.log(category);
        this.console.log(question?.[0] || '');

        return [category, question, false];
    }

    // Code Smell: middleman - but moving it would be worse
    public rotatePlayer(): void {
        this.turn.rotatePlayer();
    }

    // Code Smell: middleman - but moving it would be worse
    public currentPlayerWon(): boolean {
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) return false;
        return currentPlayer.hasPlayerWon(this.totalQuestionsNeeded);
    }

    public currentPlayer(): Player | undefined {
        return this.turn.retrieveCurrentPlayer();
    }

    public getStatistics(): Statistics {
        return this.statistics;
    }

    public getCurrentQuestionTags(): string[] {
        return this.questioner.getCurrentQuestionTags();
    }

    public getLastQuestionDetails(): {
        questionText: string;
        answers: string[];
        correctAnswerIndex: number;
    } {
        return {
            questionText: this.lastQuestionText,
            answers: this.lastQuestionAnswers,
            correctAnswerIndex: this.lastCorrectAnswerIndex
        };
    }

    public getTotalQuestionsNeeded(): number {
        return this.totalQuestionsNeeded;
    }

    public getMBTIPersonalityType(): string {
        return this.questioner.getPersonalityType() ?? '';
    }

    public getMBTIScores(): { EI: number; NS: number; TF: number; JP: number } | null {
        return this.questioner.getPersonalityScores();
    }
}
```

- [ ] **Step 2: Update `domain/src/game-runner.ts` line 39**

Find:
```typescript
        const game = new Game(consoleWrapper);
```

Replace with:
```typescript
        const { Questioner } = await import('./questioner.js');
        const game = new Game(new Questioner(), consoleWrapper);
```

- [ ] **Step 3: Update all `new Game(...)` calls in `domain/tests/game.test.ts`**

Add `import {Questioner} from '../src/questioner.js';` to the imports at the top of the file (alongside the existing imports).

Find every occurrence of `new Game(consoleWrapper)` and replace with `new Game(new Questioner(), consoleWrapper)`.

Find every occurrence of `new Game(consoleWrapper)` inside tests that use `new ConsoleWrapper()` and apply the same pattern. There are approximately 20 occurrences — replace all of them.

- [ ] **Step 4: Run domain tests**

```bash
cd domain && npx vitest run
```

Expected: all tests PASS (including the 5 new factory tests)

- [ ] **Step 5: Commit**

```bash
git add domain/src/game.ts domain/src/game-runner.ts domain/tests/game.test.ts
git commit -m "refactor: Game takes IQuestioner via constructor injection, removes all questionerType branching"
```

---

## Task 6: Build domain + update server

**Files:**
- Modify: `server/src/session-store.js`

- [ ] **Step 1: Build the domain to update the dist files**

```bash
cd domain && npm run build
```

Expected: exits with code 0, no TypeScript errors. This writes compiled output to `server/src/domain/dist/`.

- [ ] **Step 2: Verify the new dist files exist**

```bash
ls server/src/domain/dist/questioner-interface.js server/src/domain/dist/questioner-factory.js
```

Expected: both files listed

- [ ] **Step 3: Update `server/src/session-store.js` to use `QuestionerFactory`**

In `server/src/session-store.js`, replace:

```js
const { Game } = require('./domain/dist/game');
```

with:

```js
const { Game } = require('./domain/dist/game');
const { QuestionerFactory } = require('./domain/dist/questioner-factory');
```

Replace the `create` method body:

```js
    create(sessionId, questionerType = 'developer') {
        const session = {
            game: new Game(undefined, undefined, questionerType),
            winner: false,
            correctAnswer: null,
            questionerType,
            createdAt: Date.now()
        };
        this.#sessions.set(sessionId, session);
        return session;
    }
```

with:

```js
    create(sessionId, questionerType = 'developer') {
        const questioner = QuestionerFactory.create(questionerType);
        const session = {
            game: new Game(questioner),
            winner: false,
            correctAnswer: null,
            questionerType,
            createdAt: Date.now()
        };
        this.#sessions.set(sessionId, session);
        return session;
    }
```

- [ ] **Step 4: Run the full server test suite**

```bash
cd server && npx vitest run
```

Expected: PASS — all 35 tests (9 session-store + 26 app)

- [ ] **Step 5: Commit**

```bash
git add server/src/domain/dist/ server/src/session-store.js
git commit -m "refactor: session-store uses QuestionerFactory to create questioner instances"
```
