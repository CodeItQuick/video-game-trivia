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

// From the least to the most difficult.
const DIFFICULTIES: readonly Difficulty[] = ['easy', 'medium', 'hard', 'extreme'];

/**
How many questions of each tier one branch sitting plans. QUIZ-1350. This is the one setting of the
mix: two junior, five mid, three senior and no staff questions. The counts add up to `totalQuestionsNeeded`.

It is a target. A repeated mistake, a drafted topic and an empty tier come before it.
*/
export const DIFFICULTY_MIX: Readonly<Record<Difficulty, number>> = {
    easy: 2,
    medium: 5,
    hard: 3,
    extreme: 0,
};

function plannedSlots(): Difficulty[] {
    const slots = DIFFICULTIES.flatMap(tier => Array.from({ length: DIFFICULTY_MIX[tier] }, () => tier));
    return slots;
}

/**
The candidate that is the fewest tiers away from `target`. The candidates come easiest first, so the
easier one wins a tie.
*/
function nearestTier(target: Difficulty, candidates: readonly Difficulty[]): Difficulty {
    const start = DIFFICULTIES.indexOf(target);
    const distanceOf = (tier: Difficulty) => Math.abs(DIFFICULTIES.indexOf(tier) - start);
    const byDistance = [...candidates];
    byDistance.sort((left, right) => {
        const distanceDifference = distanceOf(left) - distanceOf(right);
        return distanceDifference;
    });
    return byDistance[0];
}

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
    Whether this sitting samples the bank instead of climbing. QUIZ-153.
    
    A branch sitting draws the planned mix of tiers in a random order, so ten
    questions measure what a player knows across the spread rather than where
    they stop. The role test keeps the climb, because its Junior-to-Staff result
    is only meaningful as a stall point.
    
    A flag rather than a subclass: every bank is already its own subclass of
    this one, so a second hierarchy would mean fourteen more classes.
    */
    private drawsAtRandom = false;
    // QUIZ-1350. The tiers of the mix that this sitting did not draw yet.
    // Empty until the first draw, and undefined in a snapshot from before this field.
    private slotsLeft?: Difficulty[] = [];
    private readonly categoryLabels: CategoryLabels;
    private readonly researchArea: string;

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
        categoryLabels: CategoryLabels,
        // The ledger area that this bank cites. Empty for a bank with no research.
        researchArea = ''
    ) {
        this.categoryLabels = categoryLabels;
        this.researchArea = researchArea;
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
            // never "stem was reworded". Two areas can share a stem, so only
            // the citations of this area count. QUIZ-247.
            const stemCitations = citationsByStem[raw.question] ?? [];
            const citations = stemCitations.filter(citation => citation.area === this.researchArea);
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
        const tiers: Record<Difficulty, Question[]> = {
            easy: this.easy,
            medium: this.medium,
            hard: this.hard,
            extreme: this.extreme,
        };
        const stocked = DIFFICULTIES.filter(tier => tiers[tier].length > 0);
        if (stocked.length === 0) {return [];}

        if (this.drawsAtRandom) {
            // QUIZ-079 comes before the mix. A requeued question sits in the
            // tier it came from, and the mix can step over that tier. The draw
            // from the tiers holding one keeps the requeue a promise.
            const holdingRequeued = stocked.filter(tier => {
                const hasRequeued = tiers[tier].some(question => this.prioritised.includes(question));
                return hasRequeued;
            });
            this.currentQuestionDifficulty = holdingRequeued.length > 0
                ? this.tierOfRequeued(holdingRequeued)
                : this.tierOfNextSlot(stocked);
        } else {
            this.currentQuestionDifficulty = nearestTier(this.currentQuestionDifficulty, stocked);
        }
        return tiers[this.currentQuestionDifficulty];
    }

    /**
    A tier with a requeued question. It uses the slot of the mix nearest to it,
    so a repeated mistake takes the place of a planned question. QUIZ-1350.
    */
    private tierOfRequeued(holdingRequeued: Difficulty[]): Difficulty {
        const tier = holdingRequeued[randomIndex(holdingRequeued.length)];
        const slots = this.openSlots();
        const slot = nearestTier(tier, slots);
        slots.splice(slots.indexOf(slot), 1);
        return tier;
    }

    /**
    The tier of a random slot of the mix, or the nearest tier that still holds
    a question. QUIZ-1350.
    */
    private tierOfNextSlot(stocked: Difficulty[]): Difficulty {
        const slots = this.openSlots();
        const [slot] = slots.splice(randomIndex(slots.length), 1);
        return nearestTier(slot, stocked);
    }

    /**
    The slots left to draw. A draw past the last slot starts the mix again:
    a page load during a sitting draws one more question.
    */
    private openSlots(): Difficulty[] {
        if (!this.slotsLeft?.length) {this.slotsLeft = plannedSlots();}
        return this.slotsLeft;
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
    Makes this sitting draw DIFFICULTY_MIX instead of climbing. QUIZ-153, QUIZ-1350.
    
    Set before the first question is drawn. The role test never calls it:
    `RoleTrackQuestioner` drives its branches through `resumeAt`, and a
    branch that ignored that would break the one climb the role test has.
    */
    public drawPlannedMix(): void {
        this.drawsAtRandom = true;
    }

    /**
    Whether this sitting draws the mix in a random order rather than climbing.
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
