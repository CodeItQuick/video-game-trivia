# System Design Questioner — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extract all adaptive difficulty logic from `Questioner` into a configurable `TieredQuestioner` base class, then add a `SystemDesignQuestioner` backed by 40 system design questions across four difficulty tiers.

**Architecture:** `TieredQuestioner` holds all shared logic and accepts question banks + category display strings via constructor. `Questioner` and `SystemDesignQuestioner` each extend it with one `super(...)` call. `QuestionerFactory` gains a `'system-design'` branch. No changes to `IQuestioner`, `Game`, or any existing tests.

**Tech Stack:** TypeScript 5, Vitest 4 (domain tests)

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `domain/src/tiered-questioner.ts` | All adaptive difficulty logic; accepts question banks + labels |
| Modify | `domain/src/questioner.ts` | Thin subclass — `extends TieredQuestioner` |
| Create | `domain/src/system-design-questioner.ts` | Thin subclass for system design questions |
| Create | `domain/src/system_design_questions/architect.ts` | 10 easy-tier questions (MMR 250) |
| Create | `domain/src/system_design_questions/principal.ts` | 10 medium-tier questions (MMR 300) |
| Create | `domain/src/system_design_questions/staff.ts` | 10 hard-tier questions (MMR 350) |
| Create | `domain/src/system_design_questions/distinguished.ts` | 10 extreme-tier questions (MMR 400) |
| Modify | `domain/src/questioner-factory.ts` | Add `'system-design'` branch |
| Create | `domain/tests/tiered-questioner.test.ts` | Unit tests for TieredQuestioner |
| Modify | `domain/tests/questioner-factory.test.ts` | Two new system-design factory tests |

> **Build note:** Domain tests (vitest) run directly against TypeScript — no build step needed. After all tasks pass, run `npm run build` in `domain/` to update `server/src/domain/dist/` for the server.

---

## Task 1: Create `TieredQuestioner` with tests

**Files:**
- Create: `domain/src/tiered-questioner.ts`
- Create: `domain/tests/tiered-questioner.test.ts`

- [ ] **Step 1: Write the failing tests**

Create `domain/tests/tiered-questioner.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { TieredQuestioner, RawQuestion } from '../src/tiered-questioner.js';

const makeStubs = (n: number, mmr: number = 100): RawQuestion[] =>
    Array.from({ length: n }, (_, i) => ({
        question: `Question ${i}?`,
        a: 'wrong1', b: 'wrong2', c: 'correct', d: 'partial',
        e: 'wrong3', f: 'wrong4',
        mmr,
        tags: ['test']
    }));

const labels = {
    easy:    'Easy Label',
    medium:  'Medium Label',
    hard:    'Hard Label',
    extreme: 'Extreme Label'
};

function makeQuestioner() {
    return new TieredQuestioner(
        makeStubs(20, 100),
        makeStubs(20, 200),
        makeStubs(20, 300),
        makeStubs(20, 400),
        labels
    );
}

describe('TieredQuestioner', () => {
    it('displayCategory() returns hard label at start (starts at hard)', () => {
        const q = makeQuestioner();
        expect(q.displayCategory()).toBe('Hard Label');
    });

    it('getAnswerCount() returns 6 at hard difficulty (starting difficulty)', () => {
        const q = makeQuestioner();
        expect(q.getAnswerCount()).toBe(6);
    });

    it('onAnswerResult(2, 0) increases difficulty from hard to extreme and signals resetCorrect', () => {
        const q = makeQuestioner();
        const result = q.onAnswerResult(2, 0);
        expect(result.resetCorrect).toBe(true);
        expect(result.resetWrong).toBe(false);
        expect(q.displayCategory()).toBe('Extreme Label');
    });

    it('onAnswerResult(0, 3) decreases difficulty from hard to medium and signals resetWrong', () => {
        const q = makeQuestioner();
        const result = q.onAnswerResult(0, 3);
        expect(result.resetCorrect).toBe(false);
        expect(result.resetWrong).toBe(true);
        expect(q.displayCategory()).toBe('Medium Label');
    });

    it('getAnswerCount() returns 4 after dropping to easy difficulty', () => {
        const q = makeQuestioner();
        // hard → medium → easy (two drops of 3 wrong each)
        q.onAnswerResult(0, 3);
        q.onAnswerResult(0, 3);
        expect(q.getAnswerCount()).toBe(4);
        expect(q.displayCategory()).toBe('Easy Label');
    });

    it('totalQuestionsNeeded is 10', () => {
        const q = makeQuestioner();
        expect(q.totalQuestionsNeeded).toBe(10);
    });

    it('getPersonalityType() returns null', () => {
        const q = makeQuestioner();
        expect(q.getPersonalityType()).toBeNull();
    });

    it('getPersonalityScores() returns null', () => {
        const q = makeQuestioner();
        expect(q.getPersonalityScores()).toBeNull();
    });

    it('displayQuestionAndAnswers() returns 7-element array', () => {
        const q = makeQuestioner();
        const result = q.displayQuestionAndAnswers();
        expect(result.length).toBe(7);
        expect(result[0]).toBeTruthy();
    });

    it('answer() returns isCorrect true when correct answer position is chosen', () => {
        const q = makeQuestioner();
        q.displayQuestionAndAnswers();
        const ordering = q.getCurrentAnswerOrdering();
        const correctIdx = ordering.indexOf(2);
        expect(q.answer(correctIdx).isCorrect).toBe(true);
    });

    it('answer() returns partialCredit 0.5 when partial answer position is chosen', () => {
        const q = makeQuestioner();
        q.displayQuestionAndAnswers();
        const ordering = q.getCurrentAnswerOrdering();
        const partialIdx = ordering.indexOf(3);
        expect(q.answer(partialIdx).partialCredit).toBe(0.5);
    });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
cd domain && npx vitest run tests/tiered-questioner.test.ts
```

Expected: FAIL — `Cannot find module '../src/tiered-questioner.js'`

- [ ] **Step 3: Create `domain/src/tiered-questioner.ts`**

```typescript
import { Question } from './question.js';
import { IQuestioner } from './questioner-interface.js';

export type RawQuestion = {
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

export class TieredQuestioner implements IQuestioner {
    private easy: Question[] = [];
    private medium: Question[] = [];
    private hard: Question[] = [];
    private extreme: Question[] = [];
    private currentQuestionIdxOrdering = 0;
    private currentQuestion?: Question;
    private currentQuestionDifficulty: 'easy' | 'medium' | 'hard' | 'extreme' = 'hard';
    private readonly categoryLabels: CategoryLabels;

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

    constructor(
        easyRaw: RawQuestion[],
        mediumRaw: RawQuestion[],
        hardRaw: RawQuestion[],
        extremeRaw: RawQuestion[],
        categoryLabels: CategoryLabels
    ) {
        this.categoryLabels = categoryLabels;
        const numberOfQuestions = Math.min(
            easyRaw.length, mediumRaw.length, hardRaw.length, extremeRaw.length, 160
        );
        this.easy    = this.loadQuestions(easyRaw,    100, numberOfQuestions);
        this.medium  = this.loadQuestions(mediumRaw,  200, numberOfQuestions);
        this.hard    = this.loadQuestions(hardRaw,    300, numberOfQuestions);
        this.extreme = this.loadQuestions(extremeRaw, 400, numberOfQuestions);
    }

    private loadQuestions(rawList: RawQuestion[], defaultMmr: number, limit: number): Question[] {
        return rawList.slice(0, limit).map(raw => new Question(
            raw.question,
            [raw.a, raw.b, raw.c, raw.d, raw.e, raw.f],
            raw.mmr ?? defaultMmr,
            raw.tags ?? []
        ));
    }

    public displayQuestionAndAnswers(): [string, string, string, string, string, string, string] {
        const diff = this.currentQuestionDifficulty;
        const hasSixAnswers = diff === 'hard' || diff === 'extreme';
        const totalOrderings = hasSixAnswers ? 28 : 24;
        this.currentQuestionIdxOrdering = Math.floor(Math.random() * totalOrderings);

        let arr: Question[];
        if (diff === 'easy') arr = this.easy;
        else if (diff === 'medium') arr = this.medium;
        else if (diff === 'hard') arr = this.hard;
        else arr = this.extreme;

        if (arr.length === 0) return ['', '', '', '', '', '', ''];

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

    public displayCategory(): string {
        return this.categoryLabels[this.currentQuestionDifficulty];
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
            if (this.currentQuestionDifficulty === 'easy')   this.currentQuestionDifficulty = 'medium';
            else if (this.currentQuestionDifficulty === 'medium') this.currentQuestionDifficulty = 'hard';
            else if (this.currentQuestionDifficulty === 'hard')   this.currentQuestionDifficulty = 'extreme';
            resetCorrect = true;
        } else if (consecutiveWrong >= 3) {
            if (this.currentQuestionDifficulty === 'extreme') this.currentQuestionDifficulty = 'hard';
            else if (this.currentQuestionDifficulty === 'hard')   this.currentQuestionDifficulty = 'medium';
            else if (this.currentQuestionDifficulty === 'medium') this.currentQuestionDifficulty = 'easy';
            resetWrong = true;
        }
        return { resetCorrect, resetWrong };
    }

    public answer(guess: number): { isCorrect: boolean; partialCredit: number } {
        const guessedOriginalIndex = this.randIdx[this.currentQuestionIdxOrdering][guess];
        if (guessedOriginalIndex === 2) return { isCorrect: true, partialCredit: 1.0 };
        if (guessedOriginalIndex === 3) return { isCorrect: false, partialCredit: 0.5 };
        return { isCorrect: false, partialCredit: 0 };
    }

    public getCurrentQuestionMmr(): number  { return this.currentQuestion?.mmr?.() ?? 100; }
    public getCurrentQuestionTags(): string[] { return this.currentQuestion?.tags?.() ?? []; }
    public getCurrentQuestion(): Question | undefined { return this.currentQuestion; }
    public getCurrentAnswerOrdering(): number[] { return this.randIdx[this.currentQuestionIdxOrdering]; }
    public getPersonalityType(): string | null { return null; }
    public getPersonalityScores(): null { return null; }
}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
cd domain && npx vitest run tests/tiered-questioner.test.ts
```

Expected: PASS — 11 tests

- [ ] **Step 5: Commit**

```bash
git add domain/src/tiered-questioner.ts domain/tests/tiered-questioner.test.ts
git commit -m "feat: add TieredQuestioner base class"
```

---

## Task 2: Refactor `Questioner` to extend `TieredQuestioner`

**Files:**
- Modify: `domain/src/questioner.ts`

- [ ] **Step 1: Replace `domain/src/questioner.ts` with the thin subclass**

```typescript
import { TieredQuestioner } from './tiered-questioner.js';
import easyQuestions from './dev_questions/junior_dev.js';
import mediumQuestions from './dev_questions/mid_level_dev.js';
import hardQuestions from './dev_questions/senior_dev.js';
import extremeQuestions from './dev_questions/staff_dev.js';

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

- [ ] **Step 2: Run all domain tests**

```bash
cd domain && npx vitest run
```

Expected: all tests PASS (11 new + 43 existing = 54 total). The `Questioner` subclass behaviour is identical to the old implementation so no test changes are needed.

- [ ] **Step 3: Commit**

```bash
git add domain/src/questioner.ts
git commit -m "refactor: Questioner extends TieredQuestioner"
```

---

## Task 3: Create the four system design question files

**Files:**
- Create: `domain/src/system_design_questions/architect.ts`
- Create: `domain/src/system_design_questions/principal.ts`
- Create: `domain/src/system_design_questions/staff.ts`
- Create: `domain/src/system_design_questions/distinguished.ts`

These are data files — no new tests. The `SystemDesignQuestioner` in Task 4 will exercise them indirectly.

- [ ] **Step 1: Create `domain/src/system_design_questions/architect.ts`**

```typescript
const architectQuestions = [
    {
        question: 'What is the primary purpose of a load balancer in a distributed system?',
        a: 'To encrypt traffic between services',
        b: 'To compress data before transmission',
        c: 'To distribute incoming traffic across multiple servers to improve availability and throughput',
        d: 'To route requests evenly so no single server is overwhelmed',
        e: 'To cache responses at the network edge',
        f: 'To translate between different network protocols',
        mmr: 250,
        tags: ['Load Balancing', 'Scalability']
    },
    {
        question: 'What is the key difference between horizontal and vertical scaling?',
        a: 'Horizontal scaling is always cheaper than vertical scaling',
        b: 'Vertical scaling requires more complex software changes',
        c: 'Horizontal scaling adds more machines; vertical scaling adds more resources to an existing machine',
        d: 'Horizontal scaling distributes load across nodes; vertical scaling upgrades a single node\'s capacity',
        e: 'Horizontal scaling is only suitable for stateless applications',
        f: 'Vertical scaling eliminates the need for load balancing',
        mmr: 250,
        tags: ['Scalability', 'Distributed Systems']
    },
    {
        question: 'What is the primary role of a Content Delivery Network (CDN)?',
        a: 'To provide database replication across data centres',
        b: 'To encrypt end-to-end traffic between users and servers',
        c: 'To serve static assets from edge nodes close to the user, reducing latency',
        d: 'To cache content geographically near users so they experience lower load times',
        e: 'To load balance requests across multiple origin servers',
        f: 'To compress and minify assets before delivery',
        mmr: 250,
        tags: ['Scalability', 'Caching']
    },
    {
        question: 'What does the CAP theorem state?',
        a: 'A system must choose between cost, availability, and performance',
        b: 'Consistency requires atomic transactions in all cases',
        c: 'A distributed system can guarantee at most two of: Consistency, Availability, and Partition tolerance',
        d: 'In the presence of a network partition, you must choose between consistency and availability',
        e: 'CAP only applies to relational databases, not NoSQL systems',
        f: 'Partition tolerance can be achieved without sacrificing either consistency or availability',
        mmr: 250,
        tags: ['Distributed Systems', 'Database Selection']
    },
    {
        question: 'What is a message queue used for in a distributed system?',
        a: 'To synchronise clocks between distributed services',
        b: 'To compress and batch network requests',
        c: 'To decouple producers and consumers so they can operate at different rates and independently',
        d: 'To buffer work between services and enable asynchronous communication',
        e: 'To provide guaranteed at-most-once delivery of messages',
        f: 'To replace the need for a database in event-driven systems',
        mmr: 250,
        tags: ['Messaging', 'Microservices']
    },
    {
        question: 'What is database sharding?',
        a: 'Creating read-only replicas of a primary database',
        b: 'Compressing database records to save storage',
        c: 'Partitioning data across multiple database instances so each holds a subset of the total data',
        d: 'Splitting a large database horizontally across nodes to scale write throughput',
        e: 'Encrypting sensitive columns within a single database',
        f: 'Caching query results in memory to reduce database load',
        mmr: 250,
        tags: ['Database Selection', 'Scalability']
    },
    {
        question: 'What is a reverse proxy and what is its primary use?',
        a: 'A server that encrypts outbound traffic on behalf of clients',
        b: 'A database proxy that caches query results',
        c: 'A server that sits in front of backend servers, forwarding client requests and returning responses on their behalf',
        d: 'An intermediary that handles routing, SSL termination, and load balancing for backend services',
        e: 'A proxy that anonymises client requests to protect user identity',
        f: 'A caching layer that stores entire web pages at the edge',
        mmr: 250,
        tags: ['Load Balancing', 'API Design']
    },
    {
        question: 'What is the difference between latency and throughput?',
        a: 'Latency measures data size; throughput measures request count',
        b: 'They are two names for the same metric in distributed systems',
        c: 'Latency is the time to complete one request; throughput is the number of requests completed per unit time',
        d: 'Latency measures response time for a single operation; throughput measures how many operations a system handles per second',
        e: 'Latency decreases as throughput increases in all distributed systems',
        f: 'Throughput measures CPU usage; latency measures network delay',
        mmr: 250,
        tags: ['Scalability', 'Distributed Systems']
    },
    {
        question: 'What is REST and what makes an API RESTful?',
        a: 'REST is a binary protocol like gRPC that uses protocol buffers',
        b: 'REST requires a stateful server that remembers client sessions',
        c: 'REST is an architectural style where resources are addressed by URL, accessed via HTTP verbs, with a stateless server',
        d: 'REST uses HTTP verbs (GET, POST, PUT, DELETE) and treats everything as a resource identified by a URL',
        e: 'REST requires JSON for all request and response payloads',
        f: 'REST is defined by a formal specification maintained by the IETF',
        mmr: 250,
        tags: ['API Design']
    },
    {
        question: 'What is the primary trade-off when adding a caching layer to a system?',
        a: 'Caches always improve both read and write latency equally',
        b: 'Caching removes the need for a persistent database layer',
        c: 'Caching improves read performance at the cost of potential data staleness and cache invalidation complexity',
        d: 'Faster reads at the risk of serving stale data if invalidation is not handled correctly',
        e: 'Caching is only effective for static content and not dynamic queries',
        f: 'A caching layer reduces write latency but increases read latency',
        mmr: 250,
        tags: ['Caching', 'Distributed Systems']
    }
];

export default architectQuestions;
```

- [ ] **Step 2: Create `domain/src/system_design_questions/principal.ts`**

```typescript
const principalQuestions = [
    {
        question: 'What is the difference between optimistic and pessimistic locking?',
        a: 'Optimistic locking is always faster because it never blocks reads',
        b: 'Pessimistic locking prevents all concurrent writes regardless of conflict likelihood',
        c: 'Optimistic locking assumes no conflict and validates at commit; pessimistic locking acquires a lock upfront to prevent concurrent access',
        d: 'Optimistic locking checks for conflicts at write time; pessimistic locking locks the record before reading it',
        e: 'Pessimistic locking is only used in NoSQL databases',
        f: 'Optimistic locking uses two-phase commit; pessimistic locking uses timestamps',
        mmr: 300,
        tags: ['Database Selection', 'Distributed Systems']
    },
    {
        question: 'What problem does consistent hashing solve in distributed systems?',
        a: 'It ensures all nodes hold identical copies of the data',
        b: 'It prevents hash collisions in distributed hash tables',
        c: 'It minimises key remapping when nodes are added or removed from a distributed cache or database cluster',
        d: 'It ensures only the keys affected by topology changes need to be moved when cluster membership changes',
        e: 'It guarantees that every node receives the same number of keys at all times',
        f: 'It provides strong consistency guarantees for distributed key-value stores',
        mmr: 300,
        tags: ['Distributed Systems', 'Scalability']
    },
    {
        question: 'What is the main trade-off between SQL and NoSQL databases?',
        a: 'SQL databases cannot scale horizontally under any circumstances',
        b: 'NoSQL databases are always faster than SQL databases for all workloads',
        c: 'SQL databases provide strong consistency and rich querying at the cost of rigid schema and harder horizontal scaling; NoSQL trades some of that for flexibility and scale',
        d: 'SQL gives ACID guarantees and relational queries; NoSQL gives flexible schemas and easier horizontal partitioning at the cost of weaker consistency models',
        e: 'NoSQL databases do not support any form of transactions',
        f: 'SQL databases are only suitable for OLTP, not analytical workloads',
        mmr: 300,
        tags: ['Database Selection']
    },
    {
        question: 'What is the difference between write-through and write-behind (write-back) caching?',
        a: 'Write-through is faster because it writes only to cache, not to the database',
        b: 'Write-behind is safer because it immediately persists data to the database',
        c: 'Write-through writes to the cache and the database synchronously; write-behind writes to the cache immediately and flushes to the database asynchronously',
        d: 'Write-through ensures data is always persisted on write; write-behind batches database writes for higher throughput at the risk of data loss on cache failure',
        e: 'Write-behind is only suitable for read-heavy workloads',
        f: 'Write-through and write-behind produce identical consistency guarantees',
        mmr: 300,
        tags: ['Caching', 'Database Selection']
    },
    {
        question: 'What is the circuit breaker pattern and when do you use it?',
        a: 'A pattern to prevent too many concurrent threads from accessing a shared resource',
        b: 'A retry strategy that exponentially increases wait time between retries',
        c: 'A pattern that detects repeated failures to a downstream service and stops calling it temporarily, allowing it to recover',
        d: 'A resilience pattern that opens to prevent cascading failures when a downstream dependency is unhealthy',
        e: 'A deployment pattern for rolling back failed releases automatically',
        f: 'A pattern for routing traffic away from overloaded database shards',
        mmr: 300,
        tags: ['Microservices', 'Distributed Systems']
    },
    {
        question: 'What does eventual consistency mean in a distributed system?',
        a: 'The system guarantees that all writes are immediately visible to all nodes',
        b: 'The system will eventually fail if consistency is not maintained',
        c: 'Given no new updates, all replicas will eventually converge to the same value, but reads may temporarily return stale data',
        d: 'Reads may see different values across nodes temporarily, but the system converges if writes stop',
        e: 'Eventual consistency and strong consistency are equivalent with enough replication',
        f: 'Eventual consistency only applies to key-value stores, not document databases',
        mmr: 300,
        tags: ['Distributed Systems', 'Database Selection']
    },
    {
        question: 'What are the primary trade-offs between microservices and a monolith?',
        a: 'Microservices are always faster than monoliths because of independent deployability',
        b: 'Monoliths cannot be scaled horizontally under any circumstances',
        c: 'Microservices enable independent deployability and scaling per service but introduce distributed systems complexity; monoliths are simpler operationally but harder to scale and change at large team sizes',
        d: 'Microservices reduce coupling and allow teams to deploy independently, but add network overhead, operational complexity, and require careful data ownership boundaries',
        e: 'A monolith is always the right starting point for any new system',
        f: 'Microservices eliminate the need for a shared database by design',
        mmr: 300,
        tags: ['Microservices', 'Distributed Systems']
    },
    {
        question: 'What is the role of an API gateway in a microservices architecture?',
        a: 'It replaces all service-to-service communication with a centralised bus',
        b: 'It provides a persistent database connection pool shared across services',
        c: 'It acts as a single entry point for external clients, handling routing, authentication, rate limiting, and protocol translation',
        d: 'It aggregates requests from clients and routes them to the correct downstream services, offloading cross-cutting concerns like auth and throttling',
        e: 'An API gateway is only needed when using GraphQL as the client protocol',
        f: 'It provides synchronous communication between all internal microservices',
        mmr: 300,
        tags: ['API Design', 'Microservices']
    },
    {
        question: 'What is the publish-subscribe (pub/sub) pattern and how does it differ from direct messaging?',
        a: 'Pub/sub requires the publisher to know each subscriber\'s address',
        b: 'Pub/sub is a synchronous communication pattern; direct messaging is asynchronous',
        c: 'In pub/sub, publishers emit events to a topic without knowing who receives them; subscribers receive only events from topics they are subscribed to, decoupling producers from consumers',
        d: 'Pub/sub decouples producers from consumers through a broker; direct messaging couples sender and receiver together',
        e: 'Pub/sub guarantees exactly-once delivery; direct messaging does not',
        f: 'Pub/sub is only used for real-time streaming and cannot handle batch workloads',
        mmr: 300,
        tags: ['Messaging', 'Microservices']
    },
    {
        question: 'What is the saga pattern and what problem does it address?',
        a: 'A pattern for coordinating read queries across multiple database shards',
        b: 'A retry pattern that chains failed operations until one succeeds',
        c: 'A way to manage long-running distributed transactions as a sequence of local transactions with compensating actions on failure, avoiding the need for two-phase commit',
        d: 'A distributed transaction pattern where each service executes a local transaction and publishes an event; compensating transactions undo work if a later step fails',
        e: 'The saga pattern requires a centralised coordinator to function correctly',
        f: 'Sagas guarantee ACID properties across distributed services',
        mmr: 300,
        tags: ['Microservices', 'Distributed Systems', 'Database Selection']
    }
];

export default principalQuestions;
```

- [ ] **Step 3: Create `domain/src/system_design_questions/staff.ts`**

```typescript
const staffQuestions = [
    {
        question: 'When is CQRS (Command Query Responsibility Segregation) the right architectural choice?',
        a: 'Whenever you want to use a relational database for writes and NoSQL for reads',
        b: 'CQRS is always preferable to a traditional CRUD architecture',
        c: 'When read and write workloads have significantly different scaling, consistency, or modelling needs that cannot be served efficiently by a single data model',
        d: 'When queries and commands have divergent scalability or consistency requirements, making separate optimised models beneficial',
        e: 'CQRS is only useful when combined with event sourcing',
        f: 'When your team size exceeds 10 engineers working on the same service',
        mmr: 350,
        tags: ['Distributed Systems', 'Database Selection']
    },
    {
        question: 'What is the fundamental difference between at-least-once and exactly-once delivery in messaging systems?',
        a: 'At-least-once delivery is always preferable because it guarantees no message loss',
        b: 'Exactly-once delivery is achievable without any coordination overhead in distributed systems',
        c: 'At-least-once delivery may deliver duplicates that consumers must handle idempotently; exactly-once delivery prevents duplicates but requires coordination overhead and is harder to implement',
        d: 'At-least-once may cause duplicate processing; exactly-once prevents it at the cost of broker-side deduplication state and transaction support',
        e: 'Exactly-once delivery is only available in Kafka and not in other messaging systems',
        f: 'At-least-once and exactly-once produce identical results if consumers are stateless',
        mmr: 350,
        tags: ['Messaging', 'Distributed Systems']
    },
    {
        question: 'What is a hot partition (or hot key) problem and how do you address it?',
        a: 'A hot partition occurs when a database node runs out of disk space',
        b: 'It is caused by using a weak hashing function for partition key selection',
        c: 'A hot partition is when a disproportionate share of traffic is routed to a single shard or node; it is addressed by adding randomness to the partition key, caching, or splitting the partition',
        d: 'When one shard receives significantly more load than others; mitigations include key salting, caching hot keys, or adaptive repartitioning',
        e: 'Hot partitions only occur in write-heavy workloads and not in read-heavy systems',
        f: 'Hot partitions are solved by switching from consistent hashing to range-based partitioning',
        mmr: 350,
        tags: ['Scalability', 'Database Selection', 'Distributed Systems']
    },
    {
        question: 'When is event sourcing the right architectural choice?',
        a: 'Event sourcing is a best practice for all new systems regardless of domain',
        b: 'Event sourcing is required whenever you use a message queue',
        c: 'Event sourcing is appropriate when you need a full audit trail, temporal queries, or the ability to replay history to reconstruct state or build new projections',
        d: 'When auditability, temporal debugging, or deriving multiple views from the same history justifies the query complexity and storage overhead',
        e: 'Event sourcing is only appropriate for financial systems requiring regulatory compliance',
        f: 'Event sourcing eliminates the need for a separate read model',
        mmr: 350,
        tags: ['Distributed Systems', 'Database Selection']
    },
    {
        question: 'What is the two-phase commit (2PC) protocol and what is its primary weakness?',
        a: 'Two-phase commit guarantees availability during network partitions',
        b: 'Two-phase commit is a pattern for rolling back single-node database transactions',
        c: 'Two-phase commit is a distributed protocol where a coordinator asks all participants to prepare, then commits only if all agree; its weakness is that the coordinator is a single point of failure that can leave participants blocked',
        d: 'A distributed transaction protocol with a prepare phase and commit phase; if the coordinator fails after prepare, participants are stuck holding locks until the coordinator recovers',
        e: '2PC is stateless and handles network partitions without any blocking',
        f: '2PC is the recommended approach for all distributed transactions in microservices',
        mmr: 350,
        tags: ['Distributed Systems', 'Database Selection']
    },
    {
        question: 'What is the difference between read replicas and leader-follower failover?',
        a: 'Read replicas can also accept write traffic if the primary is unavailable',
        b: 'Leader-follower failover requires synchronous replication to function correctly',
        c: 'Read replicas serve read traffic to reduce primary load but cannot become writable; leader-follower failover promotes a replica to primary when the leader fails to restore write availability',
        d: 'Read replicas offload reads; failover is the process of promoting a replica to primary when the leader becomes unavailable',
        e: 'Leader-follower replication guarantees zero data loss during failover',
        f: 'Read replicas are only available in cloud-managed database services',
        mmr: 350,
        tags: ['Database Selection', 'Scalability']
    },
    {
        question: 'What is back-pressure in a streaming or event-driven system and why does it matter?',
        a: 'Back-pressure is a TCP mechanism for preventing packet loss on lossy networks',
        b: 'Back-pressure causes producers to fail if the consumer queue is full',
        c: 'Back-pressure is a flow-control mechanism where a slower consumer signals upstream producers to slow down, preventing unbounded buffer growth and system overload',
        d: 'A signal from a consumer to its upstream that it cannot keep up, allowing producers to throttle, buffer, or drop work rather than overwhelming the consumer',
        e: 'Back-pressure only applies to real-time video streaming systems',
        f: 'Back-pressure is automatically handled by all message queue implementations',
        mmr: 350,
        tags: ['Messaging', 'Scalability']
    },
    {
        question: 'What is the difference between a service mesh and an API gateway?',
        a: 'A service mesh is only used for east-west traffic in Kubernetes environments',
        b: 'An API gateway and service mesh provide identical functionality and are interchangeable',
        c: 'An API gateway manages north-south traffic from external clients to services; a service mesh manages east-west service-to-service communication, providing observability, mTLS, and traffic policies',
        d: 'The API gateway handles external ingress; the service mesh handles internal inter-service traffic with per-request observability and security',
        e: 'A service mesh replaces the need for an API gateway in microservices architectures',
        f: 'An API gateway requires a service mesh to function in production environments',
        mmr: 350,
        tags: ['Microservices', 'API Design']
    },
    {
        question: 'What is the trade-off between database normalisation and denormalisation?',
        a: 'Denormalisation always leads to data inconsistency and should be avoided',
        b: 'Normalisation eliminates all write anomalies and is always the correct choice',
        c: 'Normalisation reduces data redundancy and prevents update anomalies at the cost of join-heavy reads; denormalisation improves read performance by duplicating data, trading write complexity and storage for query speed',
        d: 'Normalise to reduce duplication and simplify writes; denormalise to pre-compute or co-locate data for faster reads, accepting that updates must maintain multiple copies',
        e: 'Denormalisation is only appropriate for OLAP workloads, not OLTP',
        f: 'Normalisation and denormalisation only matter for relational databases',
        mmr: 350,
        tags: ['Database Selection']
    },
    {
        question: 'How does a distributed cache handle cache invalidation across multiple nodes?',
        a: 'Distributed caches automatically detect when source data changes via change data capture',
        b: 'Cache invalidation is not needed in distributed caches because TTLs handle all staleness',
        c: 'Distributed caches use TTL expiry, explicit invalidation on write, or event-driven invalidation via change streams; each strategy trades consistency for complexity or latency',
        d: 'Common strategies: TTL-based expiry (simple, may serve stale data), write-through invalidation (consistent but adds write latency), and pub/sub change events (decoupled but operationally complex)',
        e: 'Distributed caches always use write-through invalidation for consistency guarantees',
        f: 'Cache invalidation in distributed systems is solved by using consistent hashing for key placement',
        mmr: 350,
        tags: ['Caching', 'Distributed Systems']
    }
];

export default staffQuestions;
```

- [ ] **Step 4: Create `domain/src/system_design_questions/distinguished.ts`**

```typescript
const distinguishedQuestions = [
    {
        question: 'What is the core difference between the Paxos and Raft consensus algorithms?',
        a: 'Paxos is faster than Raft because it uses fewer message rounds',
        b: 'Raft cannot handle leader failures; Paxos can',
        c: 'Both achieve the same safety guarantees but Raft is designed around understandability with a strong leader and explicit log structure; Paxos is more flexible but notoriously difficult to implement correctly',
        d: 'Raft uses a strong leader that owns all log decisions making the protocol easier to reason about; Paxos is more general but its flexibility makes correct implementation significantly harder',
        e: 'Paxos is used for leader election; Raft is used for data replication only',
        f: 'Raft requires synchronous replication; Paxos supports asynchronous replication',
        mmr: 400,
        tags: ['Distributed Systems']
    },
    {
        question: 'How do you design a system for multi-region active-active writes with strong consistency requirements?',
        a: 'Use synchronous cross-region replication for all writes with zero tolerance for latency',
        b: 'Active-active strong consistency is not achievable due to the speed of light',
        c: 'Accept the latency cost of synchronous cross-region consensus (e.g. via Paxos/Raft across regions), or relax the consistency requirement by using CRDTs or accepting eventual consistency for specific data types',
        d: 'Either pay the latency cost of cross-region synchronous consensus, or redesign the data model to use conflict-free data types (CRDTs) or partition data so each region owns its subset',
        e: 'Active-active strong consistency is achievable using two-phase commit across regions',
        f: 'Use a global coordinator node in a neutral region to serialise all cross-region writes',
        mmr: 400,
        tags: ['Distributed Systems', 'Scalability']
    },
    {
        question: 'What is the difference between an LSM tree and a B-tree storage engine, and when would you choose each?',
        a: 'B-trees are always better for write-heavy workloads because they write in-place',
        b: 'LSM trees are only used in NoSQL databases; B-trees are only used in relational databases',
        c: 'LSM trees optimise write throughput by batching sequential disk writes but amplify reads and compaction overhead; B-trees optimise read performance with predictable page access but suffer higher write amplification for random writes',
        d: 'LSM trees convert random writes to sequential writes for high write throughput but require compaction and have read amplification; B-trees give faster point reads with lower read amplification but have higher write amplification for random insertions',
        e: 'LSM trees always outperform B-trees on SSDs because of sequential access patterns',
        f: 'B-trees guarantee O(1) reads; LSM trees have O(log n) reads in all cases',
        mmr: 400,
        tags: ['Database Selection']
    },
    {
        question: 'What is write amplification and why does it matter in storage systems?',
        a: 'Write amplification is when a write operation fails and must be retried multiple times',
        b: 'Write amplification is the latency added to writes when a write-through cache is used',
        c: 'Write amplification is the ratio of actual bytes written to storage versus the bytes in the original write; high write amplification increases SSD wear, reduces throughput, and shortens hardware lifespan',
        d: 'The ratio of physical bytes written to disk compared to logical bytes the application wrote; high write amplification degrades SSD endurance and can become a throughput bottleneck at scale',
        e: 'Write amplification only matters in HDD-based storage systems, not SSDs',
        f: 'Write amplification is eliminated by using RAID storage configurations',
        mmr: 400,
        tags: ['Database Selection', 'Scalability']
    },
    {
        question: 'How do vector clocks differ from Lamport timestamps for tracking causality in distributed systems?',
        a: 'Lamport timestamps detect concurrent events; vector clocks only detect sequential ordering',
        b: 'Vector clocks require a central coordinator; Lamport timestamps are fully decentralised',
        c: 'Lamport timestamps establish a total order but cannot distinguish causally unrelated concurrent events; vector clocks track per-node logical time, enabling detection of causality, concurrency, and conflict between events',
        d: 'Lamport clocks give a partial order but cannot tell if two events are concurrent; vector clocks can detect whether event A caused B, B caused A, or they are concurrent',
        e: 'Vector clocks and Lamport timestamps provide identical causality guarantees',
        f: 'Vector clocks scale linearly with the number of nodes making them impractical beyond 10 nodes',
        mmr: 400,
        tags: ['Distributed Systems']
    },
    {
        question: 'What are the trade-offs between fanout-on-write and fanout-on-read in social feed systems?',
        a: 'Fanout-on-write is always preferable for social feeds because it guarantees real-time delivery',
        b: 'Fanout-on-read is always preferable because it avoids unnecessary precomputation',
        c: 'Fanout-on-write pre-pushes content to each follower\'s feed at write time (fast reads, expensive writes for high-follower accounts); fanout-on-read computes the feed at query time (cheaper writes, slower reads)',
        d: 'Fanout-on-write precomputes feeds at write time for O(1) reads but is expensive for celebrities with millions of followers; fanout-on-read is write-cheap but merges and sorts at read time',
        e: 'Fanout-on-write is only used for push notifications, not feed generation',
        f: 'Fanout-on-read eliminates all storage requirements for precomputed feeds',
        mmr: 400,
        tags: ['Scalability', 'Distributed Systems']
    },
    {
        question: 'When would you choose a column-oriented database over a row-oriented one?',
        a: 'Column-oriented databases are always faster for OLTP workloads because of their compression',
        b: 'You should use column-oriented databases when your queries update individual rows frequently',
        c: 'Column-oriented databases excel at analytical workloads that scan a few columns across many rows, benefiting from columnar compression and vectorised execution; row-oriented databases are better for OLTP that reads or writes entire rows',
        d: 'Use column stores for OLAP queries that aggregate across many rows on a small set of columns; use row stores for OLTP that accesses all columns of individual rows with random lookups',
        e: 'Column-oriented databases support ACID transactions; row-oriented databases do not',
        f: 'Column-oriented databases are only used in big data systems like Hadoop',
        mmr: 400,
        tags: ['Database Selection']
    },
    {
        question: 'How do you handle distributed transactions across microservices without using two-phase commit?',
        a: 'Avoid all cross-service data mutations by aggregating all data into a single service',
        b: 'Use synchronous HTTP calls with rollback endpoints to coordinate transactions',
        c: 'Use the saga pattern with compensating transactions, or design services to own their data boundaries and use eventual consistency with idempotent event-driven coordination',
        d: 'Replace 2PC with sagas (each step publishes events; compensating transactions undo on failure) or redesign boundaries so transactions are local to a single service',
        e: 'Distributed transactions across services are always handled using XA transactions',
        f: 'Use a shared database for all services to avoid distributed transaction complexity',
        mmr: 400,
        tags: ['Microservices', 'Distributed Systems', 'Database Selection']
    },
    {
        question: 'What is the read-your-writes consistency model and why is it important?',
        a: 'Read-your-writes means all users can immediately read any other user\'s writes',
        b: 'Read-your-writes is only achievable with synchronous replication across all nodes',
        c: 'Read-your-writes guarantees that after a client writes a value, any subsequent reads by the same client will see that value, preventing confusing experiences where edits appear to disappear',
        d: 'A consistency guarantee where a client always sees its own writes in subsequent reads; ensures a user who updates their profile does not immediately see the old version, even on a replica',
        e: 'Read-your-writes is a stronger guarantee than linearisability',
        f: 'Read-your-writes is automatically provided by all distributed databases',
        mmr: 400,
        tags: ['Distributed Systems', 'Database Selection']
    },
    {
        question: 'What is the difference between leader-based and leaderless replication architecture?',
        a: 'Leaderless replication is always preferred because it eliminates single points of failure',
        b: 'Leader-based replication cannot scale reads; leaderless replication cannot scale writes',
        c: 'Leader-based replication serialises writes through one node for strong consistency; leaderless systems accept writes on any node using quorum reads/writes, offering higher availability at the cost of potential conflicts',
        d: 'In leader-based systems, the leader serialises all writes ensuring ordering; in leaderless systems, any replica accepts writes and quorum is used to resolve conflicts, improving availability but requiring conflict resolution',
        e: 'Leaderless replication guarantees linearisability by default through quorum reads',
        f: 'Leader-based replication requires a service mesh for inter-node communication',
        mmr: 400,
        tags: ['Distributed Systems', 'Database Selection']
    }
];

export default distinguishedQuestions;
```

- [ ] **Step 5: Run all domain tests to verify question files parse correctly**

```bash
cd domain && npx vitest run
```

Expected: all tests still PASS (no new tests — question files are just data)

- [ ] **Step 6: Commit**

```bash
git add domain/src/system_design_questions/
git commit -m "feat: add 40 system design questions across four tiers"
```

---

## Task 4: Create `SystemDesignQuestioner`, update factory and tests

**Files:**
- Create: `domain/src/system-design-questioner.ts`
- Modify: `domain/src/questioner-factory.ts`
- Modify: `domain/tests/questioner-factory.test.ts`

- [ ] **Step 1: Write the two failing factory tests**

Add to `domain/tests/questioner-factory.test.ts` (insert before the closing `}`):

```typescript
import { SystemDesignQuestioner } from '../src/system-design-questioner.js';
```

Add this import at the top of the file alongside the existing imports. Then add two tests inside the `describe` block:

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

- [ ] **Step 2: Run tests to verify they fail**

```bash
cd domain && npx vitest run tests/questioner-factory.test.ts
```

Expected: FAIL — `Cannot find module '../src/system-design-questioner.js'`

- [ ] **Step 3: Create `domain/src/system-design-questioner.ts`**

```typescript
import { TieredQuestioner } from './tiered-questioner.js';
import architectQuestions from './system_design_questions/architect.js';
import principalQuestions from './system_design_questions/principal.js';
import staffQuestions from './system_design_questions/staff.js';
import distinguishedQuestions from './system_design_questions/distinguished.js';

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

- [ ] **Step 4: Update `domain/src/questioner-factory.ts`**

```typescript
import { IQuestioner } from './questioner-interface.js';
import { Questioner } from './questioner.js';
import { MBTIQuestioner } from './mbti-questioner.js';
import { SystemDesignQuestioner } from './system-design-questioner.js';

export type QuestionerType = string;

export class QuestionerFactory {
    static create(questionerType: QuestionerType): IQuestioner {
        if (questionerType === 'mbti') return new MBTIQuestioner();
        if (questionerType === 'system-design') return new SystemDesignQuestioner();
        return new Questioner();
    }
}
```

- [ ] **Step 5: Run all domain tests**

```bash
cd domain && npx vitest run
```

Expected: all tests PASS — 56 total (54 existing + 2 new factory tests)

- [ ] **Step 6: Build the domain to update server dist files**

```bash
cd domain && npm run build
```

Expected: exits with code 0, no TypeScript errors

- [ ] **Step 7: Run server tests to verify nothing broke**

```bash
cd server && npx vitest run
```

Expected: all 35 server tests PASS

- [ ] **Step 8: Commit**

```bash
git add domain/src/system-design-questioner.ts domain/src/questioner-factory.ts domain/tests/questioner-factory.test.ts server/src/domain/dist/
git commit -m "feat: add SystemDesignQuestioner and wire into QuestionerFactory"
```
