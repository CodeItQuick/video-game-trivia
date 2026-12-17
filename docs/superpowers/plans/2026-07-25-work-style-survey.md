# Work Style & Character Traits Survey Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship QUIZ-049 (a 95-question nine-factor work-style question bank) and QUIZ-050 (a survey that draws 27 of them — 3 per factor — and reports a normalised nine-factor profile).

**Architecture:** Nine question-bank files under `domain/src/work_style_questions/`, each exporting plain objects with a factor tag and a `reverseScored` flag. A `WorkStyleQuestioner` implementing `IQuestioner` draws 3 questions per factor at construction, interleaves them round-robin so no factor clusters, accumulates a raw 3–15 score per factor, and normalises to 0–100. The existing `getPersonalityScores()` contract is widened from the MBTI-specific `{EI,NS,TF,JP}` shape to `Record<string, number>` so a nine-key profile can travel the existing pipe to the frontend without new endpoints.

**Tech Stack:** TypeScript (domain, ESM with `.js` import specifiers), Vitest (domain + frontend tests), Fastify (server), Vue 3 `<script setup lang="ts">` + Tailwind (frontend).

## Global Constraints

- Never edit `server/src/dist/` directly. Edit `domain/src/`, then run `npm run build` from `domain/`.
- Domain imports use `.js` specifiers even for `.ts` sources (e.g. `import { Question } from './question.js'`).
- After every task: `cd domain && npm test && npm run build && npm run lint`. Frontend tasks additionally: `cd frontend && npm test && npm run build`.
- All 95 questions use the identical 5-point Likert answer set. `QuizDefinition.answerCount` is static per quiz — variable per-question option counts are **not** supported by `GamePlay.vue`.
- Answer weights are 1–5 (guess index 0–4 maps to weight 1–5). Reverse-scored questions use `6 - weight`.
- Factor tag slugs, exactly: `patience`, `communication`, `cooperation`, `do-it-now`, `ownership`, `perseverance`, `attention-to-detail`, `openness-to-change`, `locus-of-control`.
- Bank sizes, exactly: 6, 15, 16, 7, 9, 14, 11, 5, 12 (total 95). Draw is 3 per factor (total 27).
- This is a survey: no MMR movement, no correct answers. `getCurrentQuestionMmr()` returns `0`; `answer()` always returns `isCorrect: false`.

---

## File Structure

**Create:**
- `domain/src/work_style_questions/work-style-question.ts` — factor tag union, raw question type, factor label map, bank-size constants
- `domain/src/work_style_questions/patience.ts` (6)
- `domain/src/work_style_questions/communication.ts` (15)
- `domain/src/work_style_questions/cooperation.ts` (16)
- `domain/src/work_style_questions/do_it_now.ts` (7)
- `domain/src/work_style_questions/ownership.ts` (9)
- `domain/src/work_style_questions/perseverance.ts` (14)
- `domain/src/work_style_questions/attention_to_detail.ts` (11)
- `domain/src/work_style_questions/openness_to_change.ts` (5)
- `domain/src/work_style_questions/locus_of_control.ts` (12)
- `domain/src/work_style_questions/index.ts` — assembles `workStyleBank`
- `domain/src/work-style-questioner.ts` — the questioner
- `domain/tests/work-style-bank.test.ts` — bank integrity
- `domain/tests/work-style-questioner.test.ts` — draw, interleave, scoring
- `frontend/src/quizzes/work-style/work-style-quiz.definition.ts`
- `frontend/src/quizzes/work-style/GameOver.vue`
- `frontend/src/quizzes/work-style/Statistics.vue`

**Modify:**
- `domain/src/questioner-interface.ts:37` — widen `getPersonalityScores()` return type
- `domain/src/mbti-questioner.ts:234-236` — match widened type
- `domain/src/game.ts:217-223` — add generic passthroughs
- `domain/src/questioner-factory.ts` — register `work-style`
- `server/src/app.js:165-188` — add work-style fields to `/api/statistics`
- `frontend/src/quizzes/statistics-types.ts` — add profile fields
- `frontend/src/quiz-registry/quiz-registry.ts` — register the definition

---

### Task 1: Widen the personality-scores contract

The current `getPersonalityScores()` returns a hardcoded MBTI shape. A nine-factor profile cannot fit it. Widen to `Record<string, number>` and add generic passthroughs on `Game` so the server can read a profile without MBTI-named methods.

**Files:**
- Modify: `domain/src/questioner-interface.ts:37`
- Modify: `domain/src/mbti-questioner.ts:234-236`
- Modify: `domain/src/game.ts:217-223`
- Test: `domain/tests/game.test.ts`

**Interfaces:**
- Consumes: nothing.
- Produces: `IQuestioner.getPersonalityScores(): Record<string, number> | null`; `Game.getPersonalityScores(): Record<string, number> | null`; `Game.getPersonalityType(): string`.

- [ ] **Step 1: Write the failing test**

Append to `domain/tests/game.test.ts`:

```typescript
describe('Game personality passthroughs', () => {
    it('exposes a generic personality profile for mbti', () => {
        const game = new Game('mbti');
        game.addPlayer('Tester');
        game.askQuestion();
        game.answerQuestion(3);
        const profile = game.getPersonalityScores();
        expect(profile).not.toBeNull();
        expect(Object.keys(profile as Record<string, number>)).toContain('EI');
    });

    it('exposes a generic personality type for mbti', () => {
        const game = new Game('mbti');
        game.addPlayer('Tester');
        game.askQuestion();
        game.answerQuestion(3);
        expect(game.getPersonalityType()).toHaveLength(4);
    });
});
```

If `game.test.ts` does not already import `Game` and the Vitest helpers, add at the top:

```typescript
import { describe, it, expect } from 'vitest';
import { Game } from '../src/game.js';
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd domain && npx vitest run tests/game.test.ts`
Expected: FAIL — `game.getPersonalityScores is not a function`.

- [ ] **Step 3: Widen the interface**

In `domain/src/questioner-interface.ts`, replace line 37:

```typescript
    getPersonalityScores(): { EI: number; NS: number; TF: number; JP: number } | null;
```

with:

```typescript
    // Personality/profile scores keyed by dimension or factor.
    // MBTI: { EI, NS, TF, JP }. Work Style: nine factor slugs.
    getPersonalityScores(): Record<string, number> | null;
```

- [ ] **Step 4: Match the widened type in MBTIQuestioner**

In `domain/src/mbti-questioner.ts`, replace lines 234-236:

```typescript
    public getPersonalityScores(): { EI: number; NS: number; TF: number; JP: number } | null {
        return this.getMBTIScores();
    }
```

with:

```typescript
    public getPersonalityScores(): Record<string, number> | null {
        return this.getMBTIScores();
    }
```

`getMBTIScores()` keeps its precise return type — it is still used directly by `Game.getMBTIScores()`.

- [ ] **Step 5: Add generic passthroughs on Game**

In `domain/src/game.ts`, replace lines 217-223:

```typescript
    public getMBTIPersonalityType(): string {
        return this.questioner.getPersonalityType() ?? '';
    }

    public getMBTIScores(): { EI: number; NS: number; TF: number; JP: number } | null {
        return this.questioner.getPersonalityScores();
    }
```

with:

```typescript
    public getMBTIPersonalityType(): string {
        return this.getPersonalityType();
    }

    public getMBTIScores(): Record<string, number> | null {
        return this.getPersonalityScores();
    }

    public getPersonalityType(): string {
        return this.questioner.getPersonalityType() ?? '';
    }

    public getPersonalityScores(): Record<string, number> | null {
        return this.questioner.getPersonalityScores();
    }
```

- [ ] **Step 6: Run the full domain suite**

Run: `cd domain && npm test`
Expected: PASS, including the two new tests. If `mbti-questioner.test.ts` asserts on `getPersonalityScores()` with typed property access, it still compiles — `Record<string, number>` permits `scores.EI`.

- [ ] **Step 7: Build and lint**

Run: `cd domain && npm run build && npm run lint`
Expected: clean build into `server/src/dist/`, no lint errors.

- [ ] **Step 8: Commit**

```bash
git add domain/src/questioner-interface.ts domain/src/mbti-questioner.ts domain/src/game.ts domain/tests/game.test.ts
git commit -m "refactor(domain): widen personality scores to a factor-keyed record

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

### Task 2: Bank types and the first three factor files

**Files:**
- Create: `domain/src/work_style_questions/work-style-question.ts`
- Create: `domain/src/work_style_questions/patience.ts`
- Create: `domain/src/work_style_questions/communication.ts`
- Create: `domain/src/work_style_questions/cooperation.ts`

**Interfaces:**
- Consumes: nothing.
- Produces: `WorkStyleFactorTag` (union of nine slugs), `WorkStyleRawQuestion { question: string; factor: WorkStyleFactorTag; reverseScored: boolean }`, `WORK_STYLE_FACTORS: WorkStyleFactorTag[]`, `WORK_STYLE_FACTOR_LABELS: Record<WorkStyleFactorTag, string>`, `WORK_STYLE_BANK_SIZES: Record<WorkStyleFactorTag, number>`, and three default-exported `WorkStyleRawQuestion[]` arrays.

- [ ] **Step 1: Create the shared types file**

Create `domain/src/work_style_questions/work-style-question.ts`:

```typescript
export type WorkStyleFactorTag =
    | 'patience'
    | 'communication'
    | 'cooperation'
    | 'do-it-now'
    | 'ownership'
    | 'perseverance'
    | 'attention-to-detail'
    | 'openness-to-change'
    | 'locus-of-control';

export interface WorkStyleRawQuestion {
    question: string;
    factor: WorkStyleFactorTag;
    // When true, a high agreement score counts against the factor.
    reverseScored: boolean;
}

export const WORK_STYLE_FACTORS: WorkStyleFactorTag[] = [
    'patience',
    'communication',
    'cooperation',
    'do-it-now',
    'ownership',
    'perseverance',
    'attention-to-detail',
    'openness-to-change',
    'locus-of-control',
];

export const WORK_STYLE_FACTOR_LABELS: Record<WorkStyleFactorTag, string> = {
    'patience': 'Patience',
    'communication': 'Good Communication Skills',
    'cooperation': 'Cooperation with Peers',
    'do-it-now': 'Do It Now Approach',
    'ownership': 'Responsibility and Ownership',
    'perseverance': 'Commitment and Perseverance',
    'attention-to-detail': 'Attention to Detail',
    'openness-to-change': 'Openness to Change',
    'locus-of-control': 'Locus of Control',
};

export const WORK_STYLE_BANK_SIZES: Record<WorkStyleFactorTag, number> = {
    'patience': 6,
    'communication': 15,
    'cooperation': 16,
    'do-it-now': 7,
    'ownership': 9,
    'perseverance': 14,
    'attention-to-detail': 11,
    'openness-to-change': 5,
    'locus-of-control': 12,
};

export const QUESTIONS_PER_FACTOR = 3;
```

- [ ] **Step 2: Create the patience bank (6 questions)**

Create `domain/src/work_style_questions/patience.ts`:

```typescript
import { WorkStyleRawQuestion } from './work-style-question.js';

const patienceQuestions: WorkStyleRawQuestion[] = [
    { question: 'I stay calm when a colleague takes a long time explaining something I already understand.', factor: 'patience', reverseScored: false },
    { question: 'I can wait for a slow process to finish without repeatedly checking on it.', factor: 'patience', reverseScored: false },
    { question: 'I lose my temper when plans change at the last minute.', factor: 'patience', reverseScored: true },
    { question: 'I am comfortable sharing space or resources with someone I did not choose to work with.', factor: 'patience', reverseScored: false },
    { question: 'When someone is late without warning, I let it go rather than dwell on it.', factor: 'patience', reverseScored: false },
    { question: 'Repeating the same explanation to different people frustrates me.', factor: 'patience', reverseScored: true },
];

export default patienceQuestions;
```

- [ ] **Step 3: Create the communication bank (15 questions)**

Create `domain/src/work_style_questions/communication.ts`:

```typescript
import { WorkStyleRawQuestion } from './work-style-question.js';

const communicationQuestions: WorkStyleRawQuestion[] = [
    { question: 'I show genuine interest when people are talking to me, whatever the subject may be.', factor: 'communication', reverseScored: false },
    { question: 'I look for the feeling behind the words people are using.', factor: 'communication', reverseScored: false },
    { question: 'I avoid judging the other person while they are still speaking.', factor: 'communication', reverseScored: false },
    { question: 'I check my understanding by summarising back what the other person said.', factor: 'communication', reverseScored: false },
    { question: 'I adjust how much technical detail I give based on who I am talking to.', factor: 'communication', reverseScored: false },
    { question: 'I ask questions before offering my own opinion.', factor: 'communication', reverseScored: false },
    { question: 'I interrupt once I can already tell where someone is going.', factor: 'communication', reverseScored: true },
    { question: 'I find it hard to admit when I have not understood something.', factor: 'communication', reverseScored: true },
    { question: 'I put effort into making my written updates easy to skim.', factor: 'communication', reverseScored: false },
    { question: 'I tell people bad news early rather than waiting until I have a solution.', factor: 'communication', reverseScored: false },
    { question: 'I notice when someone in a meeting has not had a chance to speak.', factor: 'communication', reverseScored: false },
    { question: 'I let disagreements pass rather than raising them.', factor: 'communication', reverseScored: true },
    { question: 'I can explain a decision I personally disagree with fairly to someone else.', factor: 'communication', reverseScored: false },
    { question: 'I follow up in writing after an important verbal conversation.', factor: 'communication', reverseScored: false },
    { question: 'People often tell me they were unclear on what I meant.', factor: 'communication', reverseScored: true },
];

export default communicationQuestions;
```

- [ ] **Step 4: Create the cooperation bank (16 questions)**

Create `domain/src/work_style_questions/cooperation.ts`:

```typescript
import { WorkStyleRawQuestion } from './work-style-question.js';

const cooperationQuestions: WorkStyleRawQuestion[] = [
    { question: 'I participate in teams, but I avoid them when I can.', factor: 'cooperation', reverseScored: true },
    { question: 'When working in a team, I prefer to take up individual assignments.', factor: 'cooperation', reverseScored: true },
    { question: 'I prefer shorter meetings and often feel drained after them.', factor: 'cooperation', reverseScored: true },
    { question: 'I offer help to a teammate before they ask for it.', factor: 'cooperation', reverseScored: false },
    { question: 'I share credit for work that went well.', factor: 'cooperation', reverseScored: false },
    { question: 'I am willing to drop my preferred approach when the team picks another.', factor: 'cooperation', reverseScored: false },
    { question: 'I keep teammates informed of changes that affect their work.', factor: 'cooperation', reverseScored: false },
    { question: 'I find it easier to do a task myself than to explain it to someone else.', factor: 'cooperation', reverseScored: true },
    { question: 'I make an effort to understand what other roles on the team actually do.', factor: 'cooperation', reverseScored: false },
    { question: 'I raise concerns with the team rather than quietly working around them.', factor: 'cooperation', reverseScored: false },
    { question: 'I am comfortable being the person who does the unglamorous part of a shared task.', factor: 'cooperation', reverseScored: false },
    { question: 'I get impatient when a group decision takes longer than my own would have.', factor: 'cooperation', reverseScored: true },
    { question: 'I check whether my work creates extra work for someone downstream.', factor: 'cooperation', reverseScored: false },
    { question: 'I would rather a teammate learn a task than keep owning it myself.', factor: 'cooperation', reverseScored: false },
    { question: 'I contribute in meetings even when the topic sits outside my area.', factor: 'cooperation', reverseScored: false },
    { question: 'I avoid asking colleagues for help because I do not want to bother them.', factor: 'cooperation', reverseScored: true },
];

export default cooperationQuestions;
```

- [ ] **Step 5: Verify it compiles**

Run: `cd domain && npx tsc --noEmit`
Expected: no errors. (No test yet — the integrity test lands in Task 4 once all nine files exist.)

- [ ] **Step 6: Commit**

```bash
git add domain/src/work_style_questions/
git commit -m "feat(domain): add work-style bank types and first three factor banks

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

### Task 3: Factor files four through six

**Files:**
- Create: `domain/src/work_style_questions/do_it_now.ts`
- Create: `domain/src/work_style_questions/ownership.ts`
- Create: `domain/src/work_style_questions/perseverance.ts`

**Interfaces:**
- Consumes: `WorkStyleRawQuestion` from `./work-style-question.js` (Task 2).
- Produces: three default-exported `WorkStyleRawQuestion[]` arrays of length 7, 9, and 14.

- [ ] **Step 1: Create the do-it-now bank (7 questions)**

Create `domain/src/work_style_questions/do_it_now.ts`:

```typescript
import { WorkStyleRawQuestion } from './work-style-question.js';

const doItNowQuestions: WorkStyleRawQuestion[] = [
    { question: 'I love starting new projects, especially seemingly impossible ones.', factor: 'do-it-now', reverseScored: false },
    { question: 'I quickly lose interest in a project once it is up and running.', factor: 'do-it-now', reverseScored: true },
    { question: 'I start a task the day it lands rather than the day it is due.', factor: 'do-it-now', reverseScored: false },
    { question: 'I put off tasks I find unpleasant until they become urgent.', factor: 'do-it-now', reverseScored: true },
    { question: 'I would rather ship something imperfect this week than something polished next month.', factor: 'do-it-now', reverseScored: false },
    { question: 'When I notice a small problem, I fix it immediately rather than noting it for later.', factor: 'do-it-now', reverseScored: false },
    { question: 'I need a deadline close by before I can make myself start.', factor: 'do-it-now', reverseScored: true },
];

export default doItNowQuestions;
```

- [ ] **Step 2: Create the ownership bank (9 questions)**

Create `domain/src/work_style_questions/ownership.ts`:

```typescript
import { WorkStyleRawQuestion } from './work-style-question.js';

const ownershipQuestions: WorkStyleRawQuestion[] = [
    { question: 'I see myself as someone who does a thorough job.', factor: 'ownership', reverseScored: false },
    { question: 'I see myself as someone who can be somewhat careless.', factor: 'ownership', reverseScored: true },
    { question: 'I take responsibility for a failure even when other factors contributed.', factor: 'ownership', reverseScored: false },
    { question: 'I follow through on commitments without being reminded.', factor: 'ownership', reverseScored: false },
    { question: 'I look for the cause of a problem in my own work first.', factor: 'ownership', reverseScored: false },
    { question: 'I leave a task unfinished once it turns out to be someone else\'s remit.', factor: 'ownership', reverseScored: true },
    { question: 'I keep track of what I have promised and to whom.', factor: 'ownership', reverseScored: false },
    { question: 'When something goes wrong on my watch, I tell people before they find out another way.', factor: 'ownership', reverseScored: false },
    { question: 'I consider a task done only when someone else could pick it up cleanly.', factor: 'ownership', reverseScored: false },
];

export default ownershipQuestions;
```

- [ ] **Step 3: Create the perseverance bank (14 questions)**

Create `domain/src/work_style_questions/perseverance.ts`:

```typescript
import { WorkStyleRawQuestion } from './work-style-question.js';

const perseveranceQuestions: WorkStyleRawQuestion[] = [
    { question: 'Whether I work for myself or someone else, my level of effort does not change.', factor: 'perseverance', reverseScored: false },
    { question: 'I do not compromise on the quality of whatever work I do.', factor: 'perseverance', reverseScored: false },
    { question: 'I usually find myself cramming at the last minute.', factor: 'perseverance', reverseScored: true },
    { question: 'I keep working on a hard problem after the initial interest has worn off.', factor: 'perseverance', reverseScored: false },
    { question: 'I give up on a problem once I have tried my usual approaches.', factor: 'perseverance', reverseScored: true },
    { question: 'I finish what I start even when no one is checking.', factor: 'perseverance', reverseScored: false },
    { question: 'Setbacks make me more determined rather than less.', factor: 'perseverance', reverseScored: false },
    { question: 'I hold the same standard on work nobody will review.', factor: 'perseverance', reverseScored: false },
    { question: 'I lose motivation when progress is slow and invisible.', factor: 'perseverance', reverseScored: true },
    { question: 'I return to a difficult task the next day rather than avoiding it.', factor: 'perseverance', reverseScored: false },
    { question: 'I see long projects through to the end.', factor: 'perseverance', reverseScored: false },
    { question: 'I would rather move on to something new than push through the last ten percent.', factor: 'perseverance', reverseScored: true },
    { question: 'I keep going when I cannot yet tell whether the approach will work.', factor: 'perseverance', reverseScored: false },
    { question: 'I hold my standard even when the deadline is tight.', factor: 'perseverance', reverseScored: false },
];

export default perseveranceQuestions;
```

- [ ] **Step 4: Verify it compiles**

Run: `cd domain && npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 5: Commit**

```bash
git add domain/src/work_style_questions/
git commit -m "feat(domain): add do-it-now, ownership, and perseverance banks

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

### Task 4: Final three factor files, bank index, and integrity test

**Files:**
- Create: `domain/src/work_style_questions/attention_to_detail.ts`
- Create: `domain/src/work_style_questions/openness_to_change.ts`
- Create: `domain/src/work_style_questions/locus_of_control.ts`
- Create: `domain/src/work_style_questions/index.ts`
- Test: `domain/tests/work-style-bank.test.ts`

**Interfaces:**
- Consumes: `WorkStyleRawQuestion`, `WORK_STYLE_FACTORS`, `WORK_STYLE_BANK_SIZES` (Task 2); the six banks from Tasks 2–3.
- Produces: `workStyleBank: WorkStyleRawQuestion[]` (all 95, exported from `./work_style_questions/index.js`).

- [ ] **Step 1: Write the failing integrity test**

Create `domain/tests/work-style-bank.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { workStyleBank } from '../src/work_style_questions/index.js';
import {
    WORK_STYLE_FACTORS,
    WORK_STYLE_BANK_SIZES,
    QUESTIONS_PER_FACTOR,
} from '../src/work_style_questions/work-style-question.js';

describe('Work Style question bank', () => {
    it('holds exactly 95 questions', () => {
        expect(workStyleBank).toHaveLength(95);
    });

    it('matches the specified bank size for every factor', () => {
        for (const factor of WORK_STYLE_FACTORS) {
            const count = workStyleBank.filter(q => q.factor === factor).length;
            expect(count, `factor ${factor}`).toBe(WORK_STYLE_BANK_SIZES[factor]);
        }
    });

    it('gives every factor enough questions to satisfy a draw', () => {
        for (const factor of WORK_STYLE_FACTORS) {
            const count = workStyleBank.filter(q => q.factor === factor).length;
            expect(count, `factor ${factor}`).toBeGreaterThanOrEqual(QUESTIONS_PER_FACTOR);
        }
    });

    it('tags every question with a known factor', () => {
        for (const question of workStyleBank) {
            expect(WORK_STYLE_FACTORS).toContain(question.factor);
        }
    });

    it('has no duplicate question text', () => {
        const texts = workStyleBank.map(q => q.question);
        expect(new Set(texts).size).toBe(texts.length);
    });

    it('includes at least one reverse-scored question in every factor', () => {
        for (const factor of WORK_STYLE_FACTORS) {
            const reversed = workStyleBank.filter(q => q.factor === factor && q.reverseScored);
            expect(reversed.length, `factor ${factor}`).toBeGreaterThan(0);
        }
    });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd domain && npx vitest run tests/work-style-bank.test.ts`
Expected: FAIL — cannot resolve `../src/work_style_questions/index.js`.

- [ ] **Step 3: Create the attention-to-detail bank (11 questions)**

Create `domain/src/work_style_questions/attention_to_detail.ts`:

```typescript
import { WorkStyleRawQuestion } from './work-style-question.js';

const attentionToDetailQuestions: WorkStyleRawQuestion[] = [
    { question: 'I can describe myself as a person who goes into every detail of a project.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'I can describe myself as a person who is short and precise.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'I just do not notice the little things that other people do.', factor: 'attention-to-detail', reverseScored: true },
    { question: 'I re-read my work before sending it.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'I notice inconsistencies in formatting, naming, or wording.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'I skim documents rather than reading them closely.', factor: 'attention-to-detail', reverseScored: true },
    { question: 'I check edge cases before considering something complete.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'Small errors in someone else\'s work jump out at me.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'I lose the overall picture once I start focusing on details.', factor: 'attention-to-detail', reverseScored: true },
    { question: 'I keep notes precise enough that they are still useful weeks later.', factor: 'attention-to-detail', reverseScored: false },
    { question: 'I verify numbers rather than trusting them at a glance.', factor: 'attention-to-detail', reverseScored: false },
];

export default attentionToDetailQuestions;
```

- [ ] **Step 4: Create the openness-to-change bank (5 questions)**

Create `domain/src/work_style_questions/openness_to_change.ts`:

```typescript
import { WorkStyleRawQuestion } from './work-style-question.js';

const opennessToChangeQuestions: WorkStyleRawQuestion[] = [
    { question: 'I see myself as someone who is original and comes up with new ideas.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I see myself as someone who is curious about many different things.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I prefer familiar ways of working to unfamiliar ones.', factor: 'openness-to-change', reverseScored: true },
    { question: 'I look forward to reorganisations and changes in direction.', factor: 'openness-to-change', reverseScored: false },
    { question: 'I try tools or methods outside what my role strictly requires.', factor: 'openness-to-change', reverseScored: false },
];

export default opennessToChangeQuestions;
```

- [ ] **Step 5: Create the locus-of-control bank (12 questions)**

Create `domain/src/work_style_questions/locus_of_control.ts`:

```typescript
import { WorkStyleRawQuestion } from './work-style-question.js';

const locusOfControlQuestions: WorkStyleRawQuestion[] = [
    { question: 'Whether or not I get to be a leader depends on my ability.', factor: 'locus-of-control', reverseScored: false },
    { question: 'My life is controlled by accidental happenings.', factor: 'locus-of-control', reverseScored: true },
    { question: 'When I make plans, I am almost certain I can make them work.', factor: 'locus-of-control', reverseScored: false },
    { question: 'What happens to me is mostly a matter of luck.', factor: 'locus-of-control', reverseScored: true },
    { question: 'I can largely determine what happens in my career.', factor: 'locus-of-control', reverseScored: false },
    { question: 'Getting what I want has little to do with luck.', factor: 'locus-of-control', reverseScored: false },
    { question: 'Many of the unhappy things in people\'s lives are partly due to bad luck.', factor: 'locus-of-control', reverseScored: true },
    { question: 'In the long run, people get the respect they deserve at work.', factor: 'locus-of-control', reverseScored: false },
    { question: 'There is little I can do to change the direction my team takes.', factor: 'locus-of-control', reverseScored: true },
    { question: 'When I do not get what I want, it is usually because I did not work hard enough.', factor: 'locus-of-control', reverseScored: false },
    { question: 'My success at work depends mainly on being in the right place at the right time.', factor: 'locus-of-control', reverseScored: true },
    { question: 'I can usually protect my own interests at work.', factor: 'locus-of-control', reverseScored: false },
];

export default locusOfControlQuestions;
```

- [ ] **Step 6: Create the bank index**

Create `domain/src/work_style_questions/index.ts`:

```typescript
import { WorkStyleRawQuestion } from './work-style-question.js';
import patienceQuestions from './patience.js';
import communicationQuestions from './communication.js';
import cooperationQuestions from './cooperation.js';
import doItNowQuestions from './do_it_now.js';
import ownershipQuestions from './ownership.js';
import perseveranceQuestions from './perseverance.js';
import attentionToDetailQuestions from './attention_to_detail.js';
import opennessToChangeQuestions from './openness_to_change.js';
import locusOfControlQuestions from './locus_of_control.js';

export const workStyleBank: WorkStyleRawQuestion[] = [
    ...patienceQuestions,
    ...communicationQuestions,
    ...cooperationQuestions,
    ...doItNowQuestions,
    ...ownershipQuestions,
    ...perseveranceQuestions,
    ...attentionToDetailQuestions,
    ...opennessToChangeQuestions,
    ...locusOfControlQuestions,
];

export * from './work-style-question.js';
```

- [ ] **Step 7: Run the integrity test**

Run: `cd domain && npx vitest run tests/work-style-bank.test.ts`
Expected: PASS — 6 tests.

- [ ] **Step 8: Build and lint**

Run: `cd domain && npm test && npm run build && npm run lint`
Expected: full suite passes, clean build, no lint errors.

- [ ] **Step 9: Commit**

```bash
git add domain/src/work_style_questions/ domain/tests/work-style-bank.test.ts
git commit -m "feat(domain): complete 95-question work-style bank with integrity tests

Closes QUIZ-049.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

QUIZ-049 is complete at this point. Tasks 5 onward implement QUIZ-050.

### Task 5: WorkStyleQuestioner — the 3-per-factor draw

**Files:**
- Create: `domain/src/work-style-questioner.ts`
- Test: `domain/tests/work-style-questioner.test.ts`

**Interfaces:**
- Consumes: `workStyleBank`, `WORK_STYLE_FACTORS`, `QUESTIONS_PER_FACTOR`, `WorkStyleRawQuestion`, `WorkStyleFactorTag` (Task 4).
- Produces: `drawThreePerFactor(bank: WorkStyleRawQuestion[]): WorkStyleRawQuestion[]` — exported for testing; returns 27 questions, 3 per factor, grouped by factor in `WORK_STYLE_FACTORS` order.

- [ ] **Step 1: Write the failing test**

Create `domain/tests/work-style-questioner.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { drawThreePerFactor } from '../src/work-style-questioner.js';
import { workStyleBank } from '../src/work_style_questions/index.js';
import { WORK_STYLE_FACTORS } from '../src/work_style_questions/work-style-question.js';

describe('drawThreePerFactor', () => {
    it('draws exactly 27 questions', () => {
        expect(drawThreePerFactor(workStyleBank)).toHaveLength(27);
    });

    it('draws exactly 3 from each of the nine factors', () => {
        const drawn = drawThreePerFactor(workStyleBank);
        for (const factor of WORK_STYLE_FACTORS) {
            const count = drawn.filter(q => q.factor === factor).length;
            expect(count, `factor ${factor}`).toBe(3);
        }
    });

    it('never repeats a question within a draw', () => {
        const drawn = drawThreePerFactor(workStyleBank);
        const texts = drawn.map(q => q.question);
        expect(new Set(texts).size).toBe(27);
    });

    it('draws only questions that exist in the bank', () => {
        const drawn = drawThreePerFactor(workStyleBank);
        const bankTexts = new Set(workStyleBank.map(q => q.question));
        for (const question of drawn) {
            expect(bankTexts.has(question.question)).toBe(true);
        }
    });

    it('varies the draw across calls', () => {
        // Communication has 15 questions; 20 draws landing on an identical
        // trio every time would mean the shuffle is not working.
        const signatures = new Set<string>();
        for (let i = 0; i < 20; i++) {
            const drawn = drawThreePerFactor(workStyleBank);
            signatures.add(
                drawn.filter(q => q.factor === 'communication').map(q => q.question).sort().join('|')
            );
        }
        expect(signatures.size).toBeGreaterThan(1);
    });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd domain && npx vitest run tests/work-style-questioner.test.ts`
Expected: FAIL — cannot resolve `../src/work-style-questioner.js`.

- [ ] **Step 3: Create the questioner file with the draw**

Create `domain/src/work-style-questioner.ts`:

```typescript
import {
    WorkStyleRawQuestion,
    WorkStyleFactorTag,
    WORK_STYLE_FACTORS,
    QUESTIONS_PER_FACTOR,
} from './work_style_questions/work-style-question.js';

/**
 * Returns a shuffled copy of the input, leaving the input untouched.
 */
function shuffled<T>(items: T[]): T[] {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
    }
    return copy;
}

/**
 * Draws QUESTIONS_PER_FACTOR questions at random from each of the nine factor
 * banks. The result is grouped by factor — call interleaveByFactor to spread
 * the factors out before presenting them.
 */
export function drawThreePerFactor(bank: WorkStyleRawQuestion[]): WorkStyleRawQuestion[] {
    const drawn: WorkStyleRawQuestion[] = [];
    for (const factor of WORK_STYLE_FACTORS) {
        const forFactor = bank.filter(question => question.factor === factor);
        drawn.push(...shuffled(forFactor).slice(0, QUESTIONS_PER_FACTOR));
    }
    return drawn;
}
```

The `WorkStyleFactorTag` import is used by later steps in Task 6 — if the linter flags it as unused now, leave the import out and add it in Task 6.

- [ ] **Step 4: Run test to verify it passes**

Run: `cd domain && npx vitest run tests/work-style-questioner.test.ts`
Expected: PASS — 5 tests.

- [ ] **Step 5: Commit**

```bash
git add domain/src/work-style-questioner.ts domain/tests/work-style-questioner.test.ts
git commit -m "feat(domain): draw three work-style questions per factor

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

### Task 6: WorkStyleQuestioner — interleaving

**Files:**
- Modify: `domain/src/work-style-questioner.ts`
- Test: `domain/tests/work-style-questioner.test.ts`

**Interfaces:**
- Consumes: `drawThreePerFactor` (Task 5).
- Produces: `interleaveByFactor(drawn: WorkStyleRawQuestion[]): WorkStyleRawQuestion[]` — round-robin ordering where each consecutive window of nine contains all nine factors exactly once.

- [ ] **Step 1: Write the failing test**

Append to `domain/tests/work-style-questioner.test.ts`:

```typescript
import { interleaveByFactor } from '../src/work-style-questioner.js';

describe('interleaveByFactor', () => {
    it('preserves all 27 drawn questions', () => {
        const drawn = drawThreePerFactor(workStyleBank);
        const ordered = interleaveByFactor(drawn);
        expect(ordered).toHaveLength(27);
        expect(new Set(ordered.map(q => q.question)).size).toBe(27);
    });

    it('puts all nine factors in each window of nine', () => {
        const ordered = interleaveByFactor(drawThreePerFactor(workStyleBank));
        for (const start of [0, 9, 18]) {
            const window = ordered.slice(start, start + 9);
            expect(new Set(window.map(q => q.factor)).size, `window at ${start}`).toBe(9);
        }
    });

    it('never places two questions of the same factor back to back', () => {
        const ordered = interleaveByFactor(drawThreePerFactor(workStyleBank));
        for (let i = 1; i < ordered.length; i++) {
            expect(ordered[i]?.factor, `index ${i}`).not.toBe(ordered[i - 1]?.factor);
        }
    });
});
```

Merge the new `import { interleaveByFactor }` into the existing import from `../src/work-style-questioner.js` rather than adding a second import statement.

- [ ] **Step 2: Run test to verify it fails**

Run: `cd domain && npx vitest run tests/work-style-questioner.test.ts`
Expected: FAIL — `interleaveByFactor is not a function`.

- [ ] **Step 3: Implement interleaving**

Append to `domain/src/work-style-questioner.ts`:

```typescript
/**
 * Reorders a grouped draw into round-robin factor order, so a candidate never
 * sees two questions from the same factor in a row and cannot pattern-match a
 * factor and answer to a perceived ideal. The factor order is reshuffled each
 * round so the sequence is not identical between sittings.
 *
 * Consecutive-factor collisions can only occur at a round boundary, so a round
 * whose first factor equals the previous round's last factor is rotated by one.
 */
export function interleaveByFactor(drawn: WorkStyleRawQuestion[]): WorkStyleRawQuestion[] {
    const remaining = new Map<WorkStyleFactorTag, WorkStyleRawQuestion[]>();
    for (const factor of WORK_STYLE_FACTORS) {
        remaining.set(factor, drawn.filter(question => question.factor === factor));
    }

    const ordered: WorkStyleRawQuestion[] = [];
    for (let round = 0; round < QUESTIONS_PER_FACTOR; round++) {
        const factorOrder = shuffled(WORK_STYLE_FACTORS);
        const previousFactor = ordered[ordered.length - 1]?.factor;
        if (factorOrder[0] === previousFactor) {
            factorOrder.push(factorOrder.shift() as WorkStyleFactorTag);
        }

        for (const factor of factorOrder) {
            const next = remaining.get(factor)?.shift();
            if (next) ordered.push(next);
        }
    }

    return ordered;
}
```

Ensure `WorkStyleFactorTag` is imported at the top of the file (see Task 5, Step 3).

- [ ] **Step 4: Run test to verify it passes**

Run: `cd domain && npx vitest run tests/work-style-questioner.test.ts`
Expected: PASS — 8 tests.

- [ ] **Step 5: Commit**

```bash
git add domain/src/work-style-questioner.ts domain/tests/work-style-questioner.test.ts
git commit -m "feat(domain): interleave work-style questions round-robin by factor

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

### Task 7: WorkStyleQuestioner — the class, scoring, and normalisation

**Files:**
- Modify: `domain/src/work-style-questioner.ts`
- Test: `domain/tests/work-style-questioner.test.ts`

**Interfaces:**
- Consumes: `drawThreePerFactor`, `interleaveByFactor` (Tasks 5–6); `IQuestioner` (Task 1); `Question` from `./question.js`.
- Produces: `class WorkStyleQuestioner implements IQuestioner` with `totalQuestionsNeeded = 27`, `getAnswerCount() = 5`, `getCurrentQuestionMmr() = 0`, `answer(guess)` returning `{ isCorrect: false, partialCredit: (guess + 1) / 5 }`, `getPersonalityScores()` returning nine factor slugs mapped to 0–100, and `getPersonalityType()` returning the highest-scoring factor's display label.

- [ ] **Step 1: Write the failing test**

Append to `domain/tests/work-style-questioner.test.ts`:

```typescript
import { WorkStyleQuestioner } from '../src/work-style-questioner.js';
import { WORK_STYLE_FACTOR_LABELS } from '../src/work_style_questions/work-style-question.js';

describe('WorkStyleQuestioner', () => {
    it('needs 27 questions to complete a sitting', () => {
        expect(new WorkStyleQuestioner().totalQuestionsNeeded).toBe(27);
    });

    it('offers five Likert choices', () => {
        const questioner = new WorkStyleQuestioner();
        expect(questioner.getAnswerCount()).toBe(5);
        const displayed = questioner.displayQuestionAndAnswers();
        expect(displayed).toHaveLength(7);
        expect(displayed[1]).toBe('Strongly Disagree');
        expect(displayed[5]).toBe('Strongly Agree');
        expect(displayed[6]).toBe('');
    });

    it('serves 27 distinct questions then runs dry', () => {
        const questioner = new WorkStyleQuestioner();
        const texts: string[] = [];
        for (let i = 0; i < 27; i++) {
            texts.push(questioner.displayQuestionAndAnswers()[0] as string);
        }
        expect(new Set(texts).size).toBe(27);
        expect(questioner.displayQuestionAndAnswers()[0]).toBe('');
    });

    it('keeps the drawn set fixed across the sitting', () => {
        const questioner = new WorkStyleQuestioner();
        const first = questioner.displayQuestionAndAnswers()[0];
        const second = questioner.displayQuestionAndAnswers()[0];
        expect(first).not.toBe(second);
        expect(questioner.getDrawnQuestionTexts()).toHaveLength(27);
        expect(questioner.getDrawnQuestionTexts()[0]).toBe(first);
        expect(questioner.getDrawnQuestionTexts()[1]).toBe(second);
    });

    it('awards no MMR and never marks an answer correct', () => {
        const questioner = new WorkStyleQuestioner();
        questioner.displayQuestionAndAnswers();
        const result = questioner.answer(4);
        expect(result.isCorrect).toBe(false);
        expect(result.partialCredit).toBe(1);
        expect(questioner.getCurrentQuestionMmr()).toBe(0);
    });

    it('never returns zero partial credit, so every answer advances the game', () => {
        const questioner = new WorkStyleQuestioner();
        questioner.displayQuestionAndAnswers();
        expect(questioner.answer(0).partialCredit).toBeGreaterThan(0);
    });

    it('scores every factor at 100 when all answers favour the factor', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 27; i++) {
            const displayed = questioner.displayQuestionAndAnswers();
            const isReversed = questioner.isCurrentQuestionReverseScored();
            // Strongly Agree on a normal item, Strongly Disagree on a reversed one.
            questioner.answer(isReversed ? 0 : 4);
            expect(displayed[0]).not.toBe('');
        }
        const scores = questioner.getPersonalityScores();
        expect(scores).not.toBeNull();
        for (const [factor, score] of Object.entries(scores as Record<string, number>)) {
            expect(score, `factor ${factor}`).toBe(100);
        }
    });

    it('scores every factor at 0 when all answers oppose the factor', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 27; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(questioner.isCurrentQuestionReverseScored() ? 4 : 0);
        }
        for (const score of Object.values(questioner.getPersonalityScores() as Record<string, number>)) {
            expect(score).toBe(0);
        }
    });

    it('scores a neutral sitting at 50 on every factor', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 27; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(2);
        }
        for (const score of Object.values(questioner.getPersonalityScores() as Record<string, number>)) {
            expect(score).toBe(50);
        }
    });

    it('reports all nine factors in the profile', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 27; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(2);
        }
        const scores = questioner.getPersonalityScores() as Record<string, number>;
        expect(Object.keys(scores).sort()).toEqual([...WORK_STYLE_FACTORS].sort());
    });

    it('names the strongest factor as the personality type', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 27; i++) {
            questioner.displayQuestionAndAnswers();
            const favoursPatience = questioner.getCurrentFactor() === 'patience';
            const reversed = questioner.isCurrentQuestionReverseScored();
            if (favoursPatience) {
                questioner.answer(reversed ? 0 : 4);
            } else {
                questioner.answer(reversed ? 4 : 0);
            }
        }
        expect(questioner.getPersonalityType()).toBe(WORK_STYLE_FACTOR_LABELS['patience']);
    });

    it('reports the current factor label as the statistics category', () => {
        const questioner = new WorkStyleQuestioner();
        questioner.displayQuestionAndAnswers();
        const factor = questioner.getCurrentFactor();
        expect(questioner.getCurrentCategory()).toBe(WORK_STYLE_FACTOR_LABELS[factor!]);
        expect(questioner.displayCategory()).toContain('Work Style');
        expect(questioner.getCurrentQuestionTags()).toEqual([factor]);
    });
});
```

Merge `WORK_STYLE_FACTORS` into the existing import from `work-style-question.js` rather than duplicating the statement.

- [ ] **Step 2: Run test to verify it fails**

Run: `cd domain && npx vitest run tests/work-style-questioner.test.ts`
Expected: FAIL — `WorkStyleQuestioner is not a constructor`.

- [ ] **Step 3: Implement the class**

Append to `domain/src/work-style-questioner.ts`:

```typescript
import { Question } from './question.js';
import { IQuestioner } from './questioner-interface.js';
import { workStyleBank } from './work_style_questions/index.js';
import { WORK_STYLE_FACTOR_LABELS } from './work_style_questions/work-style-question.js';

const LIKERT_ANSWERS: [string, string, string, string, string, string] = [
    'Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree', ''
];

const EMPTY_DISPLAY: [string, string, string, string, string, string, string] =
    ['', '', '', '', '', '', ''];

// A 3-question factor scores 3 (all opposed) to 15 (all in favour).
const MIN_RAW_FACTOR_SCORE = QUESTIONS_PER_FACTOR * 1;
const MAX_RAW_FACTOR_SCORE = QUESTIONS_PER_FACTOR * 5;

interface DrawnQuestion {
    question: Question;
    factor: WorkStyleFactorTag;
    reverseScored: boolean;
}

/**
 * A nine-factor work-style survey. Unlike the technical quizzes there is no
 * correct answer and no MMR — every answer is weighted 1-5 and accumulated
 * into its factor's raw score, then normalised to 0-100 for display.
 */
export class WorkStyleQuestioner implements IQuestioner {
    readonly totalQuestionsNeeded = QUESTIONS_PER_FACTOR * WORK_STYLE_FACTORS.length;

    private readonly drawn: DrawnQuestion[];
    private nextQuestionIndex = 0;
    private currentQuestion: DrawnQuestion | undefined;
    private readonly rawScores: Record<WorkStyleFactorTag, number>;

    constructor() {
        this.drawn = interleaveByFactor(drawThreePerFactor(workStyleBank)).map(raw => ({
            question: new Question(raw.question, LIKERT_ANSWERS, 0, [raw.factor]),
            factor: raw.factor,
            reverseScored: raw.reverseScored,
        }));

        this.rawScores = WORK_STYLE_FACTORS.reduce((scores, factor) => {
            scores[factor] = 0;
            return scores;
        }, {} as Record<WorkStyleFactorTag, number>);
    }

    public displayQuestionAndAnswers(): [string, string, string, string, string, string, string] {
        const next = this.drawn[this.nextQuestionIndex];
        if (!next) {
            return [...EMPTY_DISPLAY];
        }

        this.nextQuestionIndex++;
        this.currentQuestion = next;

        return [
            next.question.message(),
            next.question.answer(0) ?? '',
            next.question.answer(1) ?? '',
            next.question.answer(2) ?? '',
            next.question.answer(3) ?? '',
            next.question.answer(4) ?? '',
            next.question.answer(5) ?? '',
        ];
    }

    public displayCategory(): string {
        const factor = this.currentQuestion?.factor;
        return factor ? `Work Style: ${WORK_STYLE_FACTOR_LABELS[factor]}` : 'Work Style';
    }

    /**
     * Records the answer against its factor. Guess 0-4 maps to weight 1-5;
     * reverse-scored questions are inverted so agreement counts against the
     * factor. Partial credit is never zero, so every answer advances the game
     * through Player.addPartialCredit rather than the penalty path.
     */
    public answer(guess: number): { isCorrect: boolean; partialCredit: number } {
        const weight = guess + 1;

        if (this.currentQuestion) {
            const effectiveWeight = this.currentQuestion.reverseScored ? 6 - weight : weight;
            this.rawScores[this.currentQuestion.factor] += effectiveWeight;
        }

        return { isCorrect: false, partialCredit: weight / 5 };
    }

    public onAnswerResult(): { resetCorrect: boolean; resetWrong: boolean } {
        return { resetCorrect: false, resetWrong: false };
    }

    public getCurrentQuestion(): Question | undefined {
        return this.currentQuestion?.question;
    }

    // A survey moves no MMR. Note this cannot delegate to Question.mmr()
    // because the existing `|| 100` fallback treats a zero MMR as missing.
    public getCurrentQuestionMmr(): number {
        return 0;
    }

    public getCurrentQuestionTags(): string[] {
        return this.currentQuestion ? [this.currentQuestion.factor] : [];
    }

    public getCurrentAnswerOrdering(): number[] {
        return [0, 1, 2, 3, 4, 5];
    }

    public getCurrentCategory(): string {
        const factor = this.currentQuestion?.factor;
        return factor ? WORK_STYLE_FACTOR_LABELS[factor] : '';
    }

    public getAnswerCount(): number {
        return 5;
    }

    public getPersonalityType(): string | null {
        const scores = this.getPersonalityScores();
        if (!scores) return null;

        const strongest = WORK_STYLE_FACTORS.reduce((best, factor) =>
            (scores[factor] ?? 0) > (scores[best] ?? 0) ? factor : best
        );
        return WORK_STYLE_FACTOR_LABELS[strongest];
    }

    /**
     * The nine-factor profile, each normalised from its raw 3-15 range to
     * 0-100 so factors are comparable regardless of which questions were drawn.
     */
    public getPersonalityScores(): Record<string, number> | null {
        const range = MAX_RAW_FACTOR_SCORE - MIN_RAW_FACTOR_SCORE;
        return WORK_STYLE_FACTORS.reduce((profile, factor) => {
            const raw = this.rawScores[factor];
            profile[factor] = Math.round(((raw - MIN_RAW_FACTOR_SCORE) / range) * 100);
            return profile;
        }, {} as Record<string, number>);
    }

    // --- Test and presentation helpers ---

    public getCurrentFactor(): WorkStyleFactorTag | undefined {
        return this.currentQuestion?.factor;
    }

    public isCurrentQuestionReverseScored(): boolean {
        return this.currentQuestion?.reverseScored ?? false;
    }

    public getDrawnQuestionTexts(): string[] {
        return this.drawn.map(drawn => drawn.question.message());
    }
}
```

Move the `import` statements to the top of the file alongside the existing imports — TypeScript requires imports before other statements.

- [ ] **Step 4: Run test to verify it passes**

Run: `cd domain && npx vitest run tests/work-style-questioner.test.ts`
Expected: PASS — 20 tests.

A `getPersonalityScores()` result of 0 before any answers is expected: raw 0 normalises below the floor, so an unanswered sitting reads negative. The tests above always answer all 27 first. If you want a guard, clamp with `Math.max(0, ...)` — but do not add it speculatively.

- [ ] **Step 5: Build and lint**

Run: `cd domain && npm test && npm run build && npm run lint`
Expected: full suite green, clean build, no lint errors.

- [ ] **Step 6: Commit**

```bash
git add domain/src/work-style-questioner.ts domain/tests/work-style-questioner.test.ts
git commit -m "feat(domain): add WorkStyleQuestioner with nine-factor normalised scoring

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

### Task 8: Register the questioner in the factory

**Files:**
- Modify: `domain/src/questioner-factory.ts`
- Test: `domain/tests/questioner-factory.test.ts`

**Interfaces:**
- Consumes: `WorkStyleQuestioner` (Task 7).
- Produces: `QuestionerFactory.create('work-style')` returns a `WorkStyleQuestioner`.

- [ ] **Step 1: Write the failing test**

Append inside the existing `describe('QuestionerFactory', ...)` block in `domain/tests/questioner-factory.test.ts`:

```typescript
    it('creates a WorkStyleQuestioner for work-style type', () => {
        const q = QuestionerFactory.create('work-style');
        expect(q).toBeInstanceOf(WorkStyleQuestioner);
    });

    it('work-style questioner has totalQuestionsNeeded of 27', () => {
        const q = QuestionerFactory.create('work-style');
        expect(q.totalQuestionsNeeded).toBe(27);
    });
```

And add to the imports at the top of the file:

```typescript
import { WorkStyleQuestioner } from '../src/work-style-questioner.js';
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd domain && npx vitest run tests/questioner-factory.test.ts`
Expected: FAIL — the factory returns a `Questioner`, not a `WorkStyleQuestioner`.

- [ ] **Step 3: Register in the factory**

In `domain/src/questioner-factory.ts`, add to the imports:

```typescript
import { WorkStyleQuestioner } from './work-style-questioner.js';
```

And add before the final `return new Questioner();`:

```typescript
        if (questionerType === 'work-style') return new WorkStyleQuestioner();
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd domain && npx vitest run tests/questioner-factory.test.ts`
Expected: PASS.

- [ ] **Step 5: Build and lint**

Run: `cd domain && npm test && npm run build && npm run lint`
Expected: all green. The build must succeed here — Task 9 reads the compiled output from `server/src/dist/`.

- [ ] **Step 6: Commit**

```bash
git add domain/src/questioner-factory.ts domain/tests/questioner-factory.test.ts server/src/dist
git commit -m "feat(domain): register work-style in the questioner factory

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

### Task 9: Serve the profile from the statistics endpoint

**Files:**
- Modify: `server/src/app.js:165-188`
- Modify: `frontend/src/quizzes/statistics-types.ts`
- Test: `server/tests/` — add to the existing statistics test file

**Interfaces:**
- Consumes: `Game.getPersonalityScores()`, `Game.getPersonalityType()` (Task 1); `work-style` questioner type (Task 8).
- Produces: `GET /api/statistics` returns `workStyleProfile?: Record<string, number>` and `workStyleTopFactor?: string` when `questionerType === 'work-style'`, both `undefined` otherwise. `StatisticsData` gains matching optional fields.

- [ ] **Step 1: Write the failing test**

Find the existing statistics test in `server/tests/` (run `ls server/tests/` to locate it) and append a test following that file's established setup pattern for creating a session:

```javascript
it('returns a nine-factor profile for a work-style session', async () => {
    const startResponse = await fastify.inject({
        method: 'POST',
        url: '/api/start-game',
        payload: { playerName: 'Tester', questionerType: 'work-style' }
    });
    const { session_id: sessionId } = JSON.parse(startResponse.body);

    for (let i = 0; i < 27; i++) {
        await fastify.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        await fastify.inject({
            method: 'POST',
            url: `/api/answer-question?session_id=${sessionId}`,
            payload: { answerIdx: 2 }
        });
    }

    const response = await fastify.inject({
        method: 'GET',
        url: `/api/statistics?session_id=${sessionId}`
    });
    const stats = JSON.parse(response.body);

    expect(Object.keys(stats.workStyleProfile)).toHaveLength(9);
    expect(stats.workStyleProfile.patience).toBe(50);
    expect(typeof stats.workStyleTopFactor).toBe('string');
});

it('omits the work-style profile for a developer session', async () => {
    const startResponse = await fastify.inject({
        method: 'POST',
        url: '/api/start-game',
        payload: { playerName: 'Tester', questionerType: 'developer' }
    });
    const { session_id: sessionId } = JSON.parse(startResponse.body);

    const response = await fastify.inject({
        method: 'GET',
        url: `/api/statistics?session_id=${sessionId}`
    });
    expect(JSON.parse(response.body).workStyleProfile).toBeUndefined();
});
```

Adjust the route paths, payload keys, and session bootstrapping to match the conventions already used in that test file — read the neighbouring tests before writing.

- [ ] **Step 2: Run test to verify it fails**

Run: `cd server && npm test`
Expected: FAIL — `stats.workStyleProfile` is undefined.

- [ ] **Step 3: Add the fields to the statistics route**

In `server/src/app.js`, replace line 170:

```javascript
    const isMbti = session.questionerType === 'mbti';
```

with:

```javascript
    const isMbti = session.questionerType === 'mbti';
    const isWorkStyle = session.questionerType === 'work-style';
```

And replace line 185 (`mbtiScores: isMbti ? ... : undefined,`) with:

```javascript
        mbtiScores: isMbti ? session.game.getMBTIScores() : undefined,
        workStyleProfile: isWorkStyle ? session.game.getPersonalityScores() : undefined,
        workStyleTopFactor: isWorkStyle ? session.game.getPersonalityType() : undefined,
```

- [ ] **Step 4: Add the fields to the frontend type**

In `frontend/src/quizzes/statistics-types.ts`, add after line 46 (`mbtiScores?: MBTIScores;`):

```typescript
  // Nine work-style factor slugs mapped to a normalised 0-100 score.
  workStyleProfile?: Record<string, number>;
  workStyleTopFactor?: string;
```

- [ ] **Step 5: Run test to verify it passes**

Run: `cd server && npm test`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add server/src/app.js frontend/src/quizzes/statistics-types.ts server/tests
git commit -m "feat(server): serve the work-style nine-factor profile from statistics

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

### Task 10: Quiz definition and registry entry

**Files:**
- Create: `frontend/src/quizzes/work-style/work-style-quiz.definition.ts`
- Create: `frontend/src/quizzes/work-style/GameOver.vue` (placeholder body, filled in Task 11)
- Create: `frontend/src/quizzes/work-style/Statistics.vue` (placeholder body, filled in Task 12)
- Modify: `frontend/src/quiz-registry/quiz-registry.ts`

**Interfaces:**
- Consumes: `QuizDefinition` from `../../quiz-registry/quiz-registry`; questioner type `work-style` (Task 8).
- Produces: `workStyleQuizDefinition: QuizDefinition` with `id: 'work-style'`, `totalQuestions: 27`, `answerStyle: 'likert'`, `answerCount: 5`, `showTags: true`, `autoAdvance: true`.

Both `.vue` files are created here with minimal working bodies so the definition imports resolve and the registry compiles. Tasks 11 and 12 replace those bodies.

- [ ] **Step 1: Create the minimal GameOver component**

Create `frontend/src/quizzes/work-style/GameOver.vue`:

```vue
<script setup lang="ts">
defineProps<{
  sessionId: string;
  hostAddress: string;
}>();
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Work Style Survey.</p>
  </div>
</template>
```

- [ ] **Step 2: Create the minimal Statistics component**

Create `frontend/src/quizzes/work-style/Statistics.vue`:

```vue
<script setup lang="ts">
import type { StatisticsData } from '../statistics-types';

defineProps<{
  statistics: StatisticsData;
}>();
</script>

<template>
  <div>
    <p>{{ statistics.questionerType }}</p>
  </div>
</template>
```

Before finalising this file, open `frontend/src/quizzes/software-testing/Statistics.vue` and confirm the prop name and shape it receives — match it exactly rather than assuming `statistics`.

- [ ] **Step 3: Create the quiz definition**

Create `frontend/src/quizzes/work-style/work-style-quiz.definition.ts`:

```typescript
import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import WorkStyleGameOver from './GameOver.vue';
import WorkStyleStatistics from './Statistics.vue';

export const workStyleQuizDefinition: QuizDefinition = {
  id: 'work-style',
  label: 'Work Style & Character Traits',
  emoji: '🧭',
  buttonColor: 'bg-teal-600 hover:bg-teal-700 focus:bg-teal-700',
  totalQuestions: 27,
  questionerType: 'work-style',
  showTags: true,
  answerStyle: 'likert',
  autoAdvance: true,
  answerCount: 5,
  gameOverComponent: WorkStyleGameOver,
  statisticsComponent: WorkStyleStatistics,
};
```

- [ ] **Step 4: Register in the quiz registry**

In `frontend/src/quiz-registry/quiz-registry.ts`, add after line 11:

```typescript
import { workStyleQuizDefinition } from '../quizzes/work-style/work-style-quiz.definition';
```

And add `workStyleQuizDefinition,` as the last entry of the `quizRegistry` array, after `softwareTestingQuizDefinition,`.

- [ ] **Step 5: Verify the build and the lobby**

Run: `cd frontend && npm test && npm run build`
Expected: type-check and build both pass.

Then run the app and confirm the quiz is playable end to end — start the server (`npm run start:server` from the repo root) and the frontend (`npm run start:frontend`), pick "Work Style & Character Traits" from the lobby, and answer a few questions. Confirm five answer buttons render, the question text changes each time, and consecutive questions are not from the same factor.

- [ ] **Step 6: Commit**

```bash
git add frontend/src/quizzes/work-style/ frontend/src/quiz-registry/quiz-registry.ts
git commit -m "feat(frontend): register the work-style survey in the quiz registry

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

### Task 11: Work-style Game Over screen

**Files:**
- Modify: `frontend/src/quizzes/work-style/GameOver.vue`

**Interfaces:**
- Consumes: props `{ sessionId: string; hostAddress: string }`; `GET /api/statistics?session_id=` returning `workStyleProfile` and `workStyleTopFactor` (Task 9).
- Produces: nothing consumed by later tasks.

- [ ] **Step 1: Replace the component body**

Replace the entire contents of `frontend/src/quizzes/work-style/GameOver.vue`:

```vue
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';

const props = defineProps<{
  sessionId: string;
  hostAddress: string;
}>();

const FACTOR_LABELS: Record<string, string> = {
  'patience': 'Patience',
  'communication': 'Good Communication Skills',
  'cooperation': 'Cooperation with Peers',
  'do-it-now': 'Do It Now Approach',
  'ownership': 'Responsibility and Ownership',
  'perseverance': 'Commitment and Perseverance',
  'attention-to-detail': 'Attention to Detail',
  'openness-to-change': 'Openness to Change',
  'locus-of-control': 'Locus of Control',
};

const FACTOR_ORDER = Object.keys(FACTOR_LABELS);

const profile = ref<Record<string, number>>({});
const topFactor = ref<string>('');
const error = ref<string | null>(null);

const bandFor = (score: number): string => {
  if (score >= 75) return 'a defining strength';
  if (score >= 55) return 'a consistent strength';
  if (score >= 45) return 'balanced';
  if (score >= 25) return 'situational';
  return 'a development area';
};

const barClass = (score: number): string => {
  if (score >= 75) return 'bg-[#68d391]';
  if (score >= 55) return 'bg-[#63b3ed]';
  if (score >= 45) return 'bg-[#f6ad55]';
  return 'bg-[#fc8181]';
};

const orderedFactors = computed(() =>
  FACTOR_ORDER
    .filter(factor => factor in profile.value)
    .map(factor => ({
      slug: factor,
      label: FACTOR_LABELS[factor] ?? factor,
      score: profile.value[factor] ?? 0,
    }))
);

const fetchProfile = async () => {
  error.value = null;
  try {
    const response = await fetch(`${props.hostAddress}/api/statistics?session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const stats = await response.json();
    profile.value = stats.workStyleProfile ?? {};
    topFactor.value = stats.workStyleTopFactor ?? '';
  } catch {
    error.value = 'Failed to load your work style profile. Please try again.';
  }
};

onMounted(fetchProfile);
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Work Style Survey — 27 questions across nine factors.</p>

    <div
      v-if="error"
      class="flex items-center justify-between p-4 mb-4 bg-red-500 bg-opacity-20 border border-red-500 rounded text-red-300"
    >
      <span>{{ error }}</span>
      <button
        type="button"
        class="ml-4 px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded transition-colors text-sm"
        @click="fetchProfile"
      >
        Retry
      </button>
    </div>

    <div v-else class="my-8 p-8 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-lg border-2 border-teal-500/30">
      <p class="text-base text-gray-400 mb-2">Your strongest factor:</p>
      <p class="text-4xl font-bold my-4 text-teal-300">{{ topFactor || '...' }}</p>

      <div class="mt-8 space-y-4 text-left">
        <div v-for="factor in orderedFactors" :key="factor.slug">
          <div class="flex justify-between items-baseline mb-1">
            <span class="text-sm text-gray-300">{{ factor.label }}</span>
            <span class="text-sm text-gray-400">{{ factor.score }} — {{ bandFor(factor.score) }}</span>
          </div>
          <div class="w-full h-2 bg-gray-700 rounded">
            <div class="h-2 rounded transition-all" :class="barClass(factor.score)" :style="{ width: `${factor.score}%` }" />
          </div>
        </div>
      </div>

      <p class="text-sm text-gray-400 mt-8 italic">
        Each factor is based on 3 questions, so read these scores as indicative rather than precise.
      </p>
    </div>
  </div>
</template>
```

- [ ] **Step 2: Verify against a real sitting**

Run: `cd frontend && npm test && npm run build`
Expected: pass.

Then play a full 27-question sitting in the browser and confirm the Game Over screen shows nine bars, a named strongest factor, and the 3-question caveat.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/quizzes/work-style/GameOver.vue
git commit -m "feat(frontend): show the nine-factor profile on work-style game over

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

### Task 12: Work-style Statistics breakdown

**Files:**
- Modify: `frontend/src/quizzes/work-style/Statistics.vue`

**Interfaces:**
- Consumes: the `StatisticsData` prop shape used by the sibling quiz Statistics components, including `workStyleProfile` (Task 9).
- Produces: nothing consumed by later tasks.

- [ ] **Step 1: Read the sibling component first**

Run: `cat frontend/src/quizzes/software-testing/Statistics.vue`

Match its prop signature, its wrapper markup, and its use of `getPerformanceFillClass` / `getPerformanceChipClass` from `../statistics-types`. The code below assumes a `statistics: StatisticsData` prop — correct it to whatever the sibling actually declares.

- [ ] **Step 2: Replace the component body**

Replace the entire contents of `frontend/src/quizzes/work-style/Statistics.vue`:

```vue
<script setup lang="ts">
import { computed } from 'vue';
import { type StatisticsData, getPerformanceFillClass, getPerformanceChipClass } from '../statistics-types';

const props = defineProps<{
  statistics: StatisticsData;
}>();

const FACTOR_LABELS: Record<string, string> = {
  'patience': 'Patience',
  'communication': 'Good Communication Skills',
  'cooperation': 'Cooperation with Peers',
  'do-it-now': 'Do It Now Approach',
  'ownership': 'Responsibility and Ownership',
  'perseverance': 'Commitment and Perseverance',
  'attention-to-detail': 'Attention to Detail',
  'openness-to-change': 'Openness to Change',
  'locus-of-control': 'Locus of Control',
};

const FACTOR_ORDER = Object.keys(FACTOR_LABELS);

const factors = computed(() => {
  const profile = props.statistics.workStyleProfile ?? {};
  return FACTOR_ORDER
    .filter(factor => factor in profile)
    .map(factor => ({
      slug: factor,
      label: FACTOR_LABELS[factor] ?? factor,
      score: profile[factor] ?? 0,
    }));
});

const rankedFactors = computed(() => [...factors.value].sort((a, b) => b.score - a.score));
const strongestFactors = computed(() => rankedFactors.value.slice(0, 3));
const weakestFactors = computed(() => rankedFactors.value.slice(-3).reverse());
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="text-lg font-semibold mb-4">Nine-Factor Profile</h3>
      <div class="space-y-4">
        <div v-for="factor in factors" :key="factor.slug">
          <div class="flex justify-between items-baseline mb-1">
            <span class="text-sm">{{ factor.label }}</span>
            <span class="text-xs px-2 py-0.5 rounded" :class="getPerformanceChipClass(factor.score)">
              {{ factor.score }}
            </span>
          </div>
          <div class="w-full h-2 bg-gray-700 rounded">
            <div
              class="h-2 rounded transition-all"
              :class="getPerformanceFillClass(factor.score)"
              :style="{ width: `${factor.score}%` }"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h3 class="text-lg font-semibold mb-3">Strongest Factors</h3>
        <ul class="space-y-2">
          <li v-for="factor in strongestFactors" :key="factor.slug" class="flex justify-between text-sm">
            <span>{{ factor.label }}</span>
            <span class="text-gray-400">{{ factor.score }}</span>
          </li>
        </ul>
      </div>
      <div>
        <h3 class="text-lg font-semibold mb-3">Development Areas</h3>
        <ul class="space-y-2">
          <li v-for="factor in weakestFactors" :key="factor.slug" class="flex justify-between text-sm">
            <span>{{ factor.label }}</span>
            <span class="text-gray-400">{{ factor.score }}</span>
          </li>
        </ul>
      </div>
    </section>

    <p class="text-sm text-gray-400 italic">
      Each factor is scored from 3 of the 95 questions in the bank, drawn at random for this sitting.
      Scores are indicative rather than precise, and a repeat sitting will draw different questions.
    </p>
  </div>
</template>
```

- [ ] **Step 3: Verify the full flow**

Run: `cd frontend && npm test && npm run build`
Expected: pass.

Play a full sitting and open the statistics modal. Confirm nine factor bars, three strongest, three development areas, and the caveat text.

- [ ] **Step 4: Run everything**

```bash
cd domain && npm test && npm run build && npm run lint
cd ../server && npm test
cd ../frontend && npm test && npm run build
```

Expected: all green.

- [ ] **Step 5: Mark the stories done in the backlog**

In `docs/backlog/`, change the QUIZ-049 and QUIZ-050 summary-table rows from `No` to `Yes` in the `Complete?` column, and add `| **Status:** ✅ Done` to both story headers' metadata lines, matching the format used by QUIZ-011.

- [ ] **Step 6: Commit**

```bash
git add frontend/src/quizzes/work-style/Statistics.vue docs/backlog/
git commit -m "feat(frontend): add work-style statistics breakdown

Closes QUIZ-050.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>"
```

---

## Open Questions

These are decisions this plan made that the backlog left ambiguous. None block execution, but flag them if the answer differs:

1. **All 95 questions use one 5-point Likert scale.** `QuizDefinition.answerCount` is static per quiz and `GamePlay.vue` renders buttons from it, so per-question option counts are not supportable without changing that component. The situational scenarios in `9-questions-example.md` ("You hesitate" / "You refuse" / "You agree immediately") were rewritten as agree/disagree statements.
2. **No MMR movement.** `getCurrentQuestionMmr()` returns 0 so a survey does not report a competitive score. The MMR display in `GamePlay.vue` will show a flat 2000 — it is not hidden, because `QuizDefinition` has no `showProgressBar` field to hide it with. Adding one is a separate change.
3. **`getPersonalityType()` returns the strongest factor's label**, since a survey has no equivalent of a four-letter MBTI code. Ties resolve to the earliest factor in `WORK_STYLE_FACTORS` order.
4. **Random draw, not a fixed 27.** Two candidates answer different question sets. For head-to-head hiring comparisons a fixed set would be more defensible; that would mean replacing `shuffled()` with a stable slice in `drawThreePerFactor`.