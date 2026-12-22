import { Question } from '../question.js';
import { IQuestioner } from './questioner-interface.js';
import { citationsByStem } from '../generated/practice-citations.js';
import type { QuestionIntent } from '../question-intent.js';

export type {
    PracticeCitation,
    CitationRole,
    CitationSource,
    EvidenceGrade,
} from '../generated/practice-citations.js';

export type RawQuestion = {
    question: string;
    a: string; b: string; c: string; e: string;
    mmr?: number;
    tags?: string[];
    // Optional: why c is correct and why the others are not. Shown after answering.
    explanation?: string;
    // Optional: the scenario the question asks about, so the stem stays one sentence.
    setup?: string;
    // Optional: the word budget that the question gates measure it against. QUIZ-1203.
    // It never reaches a player. With none, the gates work the format out.
    // A string, because a bank array has no annotation and a literal widens to
    // string. The friction gate flags a format that it does not know.
    format?: string;
    // Optional: the key of the question, written before a cosmetic edit so that the
    // key stays the same. With none, the key is a hash of the text. ADR 0006.
    id?: string;
    // Optional: what the question is meant to test. It never reaches a player. QUIZ-1207.
    intent?: QuestionIntent;
};

export type CategoryLabels = {
    easy: string;
    medium: string;
    hard: string;
    extreme: string;
};

export type Difficulty = 'easy' | 'medium' | 'hard' | 'extreme';

function randomIndex(length: number): number {
    const randomPosition = Math.random() * length;
    const index = Math.floor(randomPosition);
    return index;
}

export class TieredQuestioner implements IQuestioner {
    // Original answer positions that reach the player: a, b, c, e. Position 2
    // (c) is the correct answer. Slots 3 and 5 are empty in a tiered bank.
    protected static readonly DISPLAYED_ANSWER_INDEXES = [0, 1, 2, 4];

    private easy: Question[] = [];
    private medium: Question[] = [];
    private hard: Question[] = [];
    private extreme: Question[] = [];
    private currentQuestionIdxOrdering = 0;
    // QUIZ-079. Questions this player got wrong before, drawn ahead of the
    // random pick when the tier holding them comes up. An array rather than a
    // Set because a session snapshot travels as JSON, where a Set encodes as
    // nothing at all and an array of questions travels as their keys.
    private prioritised: Question[] = [];
    private currentQuestion?: Question;
    private currentQuestionDifficulty: Difficulty = 'easy';
    /**
    Whether this sitting samples the whole bank instead of climbing. QUIZ-153.
    
    A branch sitting draws at random across the four tiers, so ten questions
    measure what a player knows across the spread rather than where they
    stop. The role test keeps the climb, because its Junior-to-Staff result
    is only meaningful as a stall point.
    
    A flag rather than a subclass: every bank is already its own subclass of
    this one, so a second hierarchy would mean fourteen more classes.
    */
    private drawsAtRandom = false;
    private readonly categoryLabels: CategoryLabels;

    readonly totalQuestionsNeeded = 10;

    // Every ordering of the four displayed answers, so c lands in each slot equally often.
    protected readonly randIdx: number[][] = [
        [0,1,2,4],
        [0,1,4,2],
        [0,2,1,4],
        [0,2,4,1],
        [0,4,1,2],
        [0,4,2,1],
        [1,0,2,4],
        [1,0,4,2],
        [1,2,0,4],
        [1,2,4,0],
        [1,4,0,2],
        [1,4,2,0],
        [2,0,1,4],
        [2,0,4,1],
        [2,1,0,4],
        [2,1,4,0],
        [2,4,0,1],
        [2,4,1,0],
        [4,0,1,2],
        [4,0,2,1],
        [4,1,0,2],
        [4,1,2,0],
        [4,2,0,1],
        [4,2,1,0]
    ];

    constructor(
        easyRaw: RawQuestion[],
        mediumRaw: RawQuestion[],
        hardRaw: RawQuestion[],
        extremeRaw: RawQuestion[],
        categoryLabels: CategoryLabels
    ) {
        this.categoryLabels = categoryLabels;
        // Every tier loads whole. Tiers are drawn from independently and a
        // sitting asks 10 questions, so an uneven bank costs nothing; the
        // previous Math.min across all four truncated every tier to the
        // smallest, which hid 349 of dev-questions' 552 from every player.
        this.easy    = this.loadQuestions(easyRaw,    100);
        this.medium  = this.loadQuestions(mediumRaw,  200);
        this.hard    = this.loadQuestions(hardRaw,    300);
        this.extreme = this.loadQuestions(extremeRaw, 400);
    }

    private loadQuestions(rawList: RawQuestion[], defaultMmr: number): Question[] {
        const questions = rawList.map(raw => {
            const mmr = raw.mmr ?? defaultMmr;
            const tags = raw.tags ?? [];
            const explanation = raw.explanation ?? '';
            // Keyed by stem, since a bank array carries no file identity here.
            // domain/scripts/generate-citations.mjs fails the build if a ledger
            // reference stops resolving, so a miss here means "not researched",
            // never "stem was reworded".
            const citations = citationsByStem[raw.question] ?? [];
            const setup = raw.setup ?? '';
            const question = new Question(
                raw.question,
                // Slots 3 and 5 stay empty. Question holds a six-tuple because the
                // Likert questioners fill all six; a tiered bank offers four.
                [raw.a, raw.b, raw.c, '', raw.e, ''],
                mmr,
                tags,
                explanation,
                citations,
                setup,
                raw.id ?? ''
            );
            return question;
        });
        return questions;
    }

    /**
    The tier this question comes from: the player's own, or the nearest one
    that still holds a question.
    
    A tier can empty inside one sitting, and QUIZ-074 lets a returning player
    arrive with it already empty. Without the walk, the pool answers a tuple
    of empty strings and the player is shown a blank question. The difficulty
    moves with the draw, so the category and the statistics say where the
    question actually came from.
    */
    private poolToDrawFrom(): Question[] {
        const tiers: [Difficulty, Question[]][] = [
            ['easy', this.easy],
            ['medium', this.medium],
            ['hard', this.hard],
            ['extreme', this.extreme],
        ];

        const stocked = tiers.filter(([, questions]) => questions.length > 0);
        if (this.drawsAtRandom) {
            // QUIZ-153. Every stocked tier is equally likely, so one sitting
            // samples the bank rather than one rung of it. An empty tier is out
            // of the draw for the same reason the walk below skips it: a blank
            // question is reachable in normal play otherwise.
            if (stocked.length === 0) {return [];}

            // QUIZ-079 comes first. A requeued question sits in the tier it came
            // from, and a uniform pick would step over that tier and leave the
            // second attempt to chance. Narrowing the draw to the tiers holding
            // one keeps the requeue a promise rather than a lottery.
            const holdingRequeued = stocked.filter(([, questions]) => {
                const hasRequeued = questions.some(question => this.prioritised.includes(question));
                return hasRequeued;
            });
            const pool = holdingRequeued.length > 0 ? holdingRequeued : stocked;

            const picked = pool[randomIndex(pool.length)];
            this.currentQuestionDifficulty = picked[0];
            return picked[1];
        }

        const start = tiers.findIndex(([tier]) => tier === this.currentQuestionDifficulty);
        const byDistance = [...tiers];
        byDistance.sort((left, right) => {
            const leftOffset = tiers.indexOf(left) - start;
            const leftDistance = Math.abs(leftOffset);
            const rightOffset = tiers.indexOf(right) - start;
            const rightDistance = Math.abs(rightOffset);
            return leftDistance - rightDistance;
        });

        const found = byDistance.find(([, questions]) => questions.length > 0);
        if (!found) {return [];}

        this.currentQuestionDifficulty = found[0];
        return found[1];
    }

    public displayQuestionAndAnswers(): [string, string, string, string, string, string, string] {
        this.currentQuestionIdxOrdering = randomIndex(this.randIdx.length);

        const pool = this.poolToDrawFrom();
        if (pool.length === 0) {return ['', '', '', '', '', '', ''];}

        // A requeued question is asked before the tier's unseen ones, so it is
        // a second attempt at something explained rather than a lottery.
        const requeuedIndex = pool.findIndex(question => this.prioritised.includes(question));
        const questionIndex = requeuedIndex === -1 ? randomIndex(pool.length) : requeuedIndex;
        this.currentQuestion = pool[questionIndex];
        pool.splice(questionIndex, 1);

        const idxs = this.randIdx[this.currentQuestionIdxOrdering];
        const q = this.currentQuestion!;
        const questionAndAnswers: [string, string, string, string, string, string, string] = [
            q.message(),
            q.answer(idxs[0]),
            q.answer(idxs[1]),
            q.answer(idxs[2]),
            q.answer(idxs[3]),
            '',
            ''
        ];
        return questionAndAnswers;
    }

    /**
    Starts this sitting at the tier a returning player reached. QUIZ-075.
    
    `onAnswerResult` already climbs and drops; only the memory was missing,
    so this stores its result rather than re-tuning it. A new player is
    never told a tier and starts at easy.
    */
    public resumeAt(tier: Difficulty): void {
        // QUIZ-153. A random draw has nowhere to resume to, and honouring a
        // stored tier would say the sitting starts somewhere it does not.
        if (this.drawsAtRandom) {return;}
        this.currentQuestionDifficulty = tier;
    }

    /**
    Makes this sitting sample every tier instead of climbing. QUIZ-153.
    
    Set before the first question is drawn. The role test never calls it:
    `RoleTrackQuestioner` drives its branches through `resumeAt`, and a
    branch that ignored that would break the one climb the role test has.
    */
    public drawEveryTierAtRandom(): void {
        this.drawsAtRandom = true;
    }

    /**
    Whether this sitting samples at random rather than climbing.
    */
    public isRandomDraw(): boolean {
        return this.drawsAtRandom;
    }

    /**
    The questions to ask before the unseen ones. QUIZ-079.
    
    They stay in the tier they came from, so the category and the statistics
    still say where a question belongs, and a player who has not climbed to
    that tier does not meet it early.
    */
    public prioritise(questions: Question[]): void {
        this.prioritised = [...questions];
    }

    /**
    Every question the four tiers hold, easy first. QUIZ-885: the player
    filter and the top-tier MMR read the bank through this, not through the
    private fields.
    */
    public allQuestions(): Question[] {
        return [...this.easy, ...this.medium, ...this.hard, ...this.extreme];
    }

    /**
    Takes out every question that fails the test, in each tier. QUIZ-885.
    */
    public keepOnly(isKept: (question: Question) => boolean): void {
        this.easy = this.easy.filter(question => isKept(question));
        this.medium = this.medium.filter(question => isKept(question));
        this.hard = this.hard.filter(question => isKept(question));
        this.extreme = this.extreme.filter(question => isKept(question));
    }

    public displayCategory(): string {
        return this.categoryLabels[this.currentQuestionDifficulty];
    }

    public getCurrentCategory(): string {
        return this.currentQuestionDifficulty;
    }

    public getAnswerCount(): number {
        return TieredQuestioner.DISPLAYED_ANSWER_INDEXES.length;
    }

    public onAnswerResult(
        consecutiveCorrect: number,
        consecutiveWrong: number
    ): { resetCorrect: boolean; resetWrong: boolean } {
        // QUIZ-153. A random draw has no rung to climb, and moving one would
        // change which tier the next question is reported as coming from.
        if (this.drawsAtRandom) {return { resetCorrect: false, resetWrong: false };}

        let isResetCorrect = false;
        let isResetWrong = false;
        if (consecutiveCorrect >= 2) {
            switch (this.currentQuestionDifficulty) {
                case 'easy': { this.currentQuestionDifficulty = 'medium'; break; }
                case 'medium': { this.currentQuestionDifficulty = 'hard'; break; }
                case 'hard': { this.currentQuestionDifficulty = 'extreme'; break; }
            }
            isResetCorrect = true;
        } else if (consecutiveWrong >= 3) {
            switch (this.currentQuestionDifficulty) {
                case 'extreme': { this.currentQuestionDifficulty = 'hard'; break; }
                case 'hard': { this.currentQuestionDifficulty = 'medium'; break; }
                case 'medium': { this.currentQuestionDifficulty = 'easy'; break; }
            }
            isResetWrong = true;
        }
        return { resetCorrect: isResetCorrect, resetWrong: isResetWrong };
    }

    public answer(guess: number): { isCorrect: boolean; partialCredit: number } {
        const guessedOriginalIndex = this.randIdx[this.currentQuestionIdxOrdering][guess];
        const isCorrect = guessedOriginalIndex === 2;
        return { isCorrect, partialCredit: isCorrect ? 1 : 0 };
    }

    public getCurrentQuestionMmr(): number {
        const mmr = this.currentQuestion?.mmr?.();
        return mmr ?? 100;
    }
    public getCurrentQuestionTags(): string[] {
        const tags = this.currentQuestion?.tags?.();
        return tags ?? [];
    }
    public getCurrentQuestion(): Question | undefined { return this.currentQuestion; }
    public getCurrentAnswerOrdering(): number[] { return this.randIdx[this.currentQuestionIdxOrdering]; }
    public getPersonalityType(): undefined { return; }
    public getPersonalityScores(): undefined { return; }
}
