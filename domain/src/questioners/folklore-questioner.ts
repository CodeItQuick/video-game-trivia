import { Question } from '../question.js';
import { IQuestioner } from './questioner-interface.js';
import { citationsByStem, PracticeCitation, EvidenceGrade } from '../generated/practice-citations.js';

/**
The folklore hunt. QUIZ-080.

Four widely held claims about one area, three of them graded by the evidence
ledgers and one graded folklore. The player names the one the research does
not support.

Nothing here is authored. Every claim, its grade and its sources come from
`docs/research/practice/` through the generated citations module, so an area
with no ledger contributes no questions and the mode cannot outrun the
research behind it.
*/

/**
Grades a claim can carry and still be offered as supported.
*/
const SUPPORTED: Set<EvidenceGrade> = new Set(['strong', 'moderate']);

/**
Claims per question: one folklore and three supported.
*/
const SUPPORTED_PER_QUESTION = 3;

const AREA_LABELS: Record<string, string> = {
    software_testing: 'Software Testing',
    security: 'Security',
    system_design: 'System Design',
    agile: 'Agile',
    devops: 'DevOps',
    code_quality: 'Code Quality',
    frontend: 'Frontend',
    dsa: 'Data Structures & Algorithms'
};

/**
The area's name for a player, or the raw key when a new ledger has no label yet.
*/
export function areaLabel(area: string): string {
    return AREA_LABELS[area] ?? area;
}

/**
Every claim the ledgers carry, once each. The generated module is keyed by
question stem, so one claim appears under every question it backs.
*/
export function gradedClaims(): PracticeCitation[] {
    const byId = new Map<string, PracticeCitation>();
    const citationLists = Object.values(citationsByStem);
    for (const citations of citationLists) {
        for (const citation of citations) {byId.set(citation.claimId, citation);}
    }
    const uniqueClaims = Array.from(byId, ([, citation]) => citation);
    return uniqueClaims;
}

function shuffled<T>(items: T[]): T[] {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
        const randomPosition = Math.random() * (index + 1);
        const swap = Math.floor(randomPosition);
        const held = copy[index]!;
        copy[index] = copy[swap]!;
        copy[swap] = held;
    }
    return copy;
}

/**
One question per folklore claim, with three supported claims from the same
area beside it.

Same area on purpose: four claims drawn from four areas would be told apart
by their subject rather than by their evidence, which is not the question
being asked.
*/
export function folkloreQuestions(): Question[] {
    const claims = gradedClaims();
    const supportedByArea = new Map<string, PracticeCitation[]>();
    for (const claim of claims) {
        if (!SUPPORTED.has(claim.grade)) {continue;}
        const areaClaims = supportedByArea.get(claim.area) ?? [];
        supportedByArea.set(claim.area, [...areaClaims, claim]);
    }

    const questions: Question[] = [];
    for (const folklore of claims) {
        if (folklore.grade !== 'folklore') {continue;}
        const pool = supportedByArea.get(folklore.area) ?? [];
        if (pool.length < SUPPORTED_PER_QUESTION) {continue;}

        const shuffledPool = shuffled(pool);
        const supported = shuffledPool.slice(0, SUPPORTED_PER_QUESTION);
        const area = areaLabel(folklore.area);
        const stem = `Which of these claims about ${area} does the research not support?`;
        const explanation = `"${folklore.claim}" is graded folklore: no study in the ledger supports it. `
            + 'The other three are graded strong or moderate, and their sources are below.';
        const question = new Question(
            stem,
            // Slot 2 is the correct answer and slots 3 and 5 stay empty, the
            // same shape a tiered bank has, so Game reports the same review.
            [supported[0]!.claim, supported[1]!.claim, folklore.claim, '', supported[2]!.claim, ''],
            100,
            [area, 'folklore'],
            explanation,
            [folklore, ...supported],
            ''
        );
        questions.push(question);
    }
    return questions;
}

/**
The questions of each area in turn, so two questions running never name the
same area. Their stems differ only by area, and a repeated stem reads as the
same question asked twice.
*/
export function interleaveByArea(questions: Question[]): Question[] {
    const byArea = new Map<string, Question[]>();
    for (const question of questions) {
        const area = question.tags()[0] ?? '';
        const areaQuestions = byArea.get(area) ?? [];
        byArea.set(area, [...areaQuestions, question]);
    }

    const questionsPerArea = byArea.values();
    const shuffledAreas = Array.from(questionsPerArea, area => shuffled(area));
    const queues = shuffled(shuffledAreas);
    const ordered: Question[] = [];
    const hasQueuedQuestion = () => queues.some(queue => queue.length > 0);
    while (hasQueuedQuestion()) {
        for (const queue of queues) {
            const next = queue.shift();
            if (next) {ordered.push(next);}
        }
    }
    return ordered;
}

/**
Every ordering of four answers, so the folklore claim lands in each slot equally often.
*/
function orderingsOf(slots: number[]): number[][] {
    if (slots.length <= 1) {return [slots];}
    const orderings = slots.flatMap((slot, index) => {
        const nextIndex = index + 1;
        const others = [...slots.slice(0, index), ...slots.slice(nextIndex)];
        const orderingsOfOthers = orderingsOf(others);
        const orderingsStartingWithSlot = orderingsOfOthers.map(rest => [slot, ...rest]);
        return orderingsStartingWithSlot;
    });
    return orderings;
}

function interleavedFolkloreQuestions(): Question[] {
    const questions = folkloreQuestions();
    const interleavedQuestions = interleaveByArea(questions);
    return interleavedQuestions;
}

export class FolkloreQuestioner implements IQuestioner {
    private questions: Question[] = interleavedFolkloreQuestions();
    private currentQuestion?: Question;
    private currentOrdering: number[] = [0, 1, 2, 4];
    private readonly orderings = orderingsOf([0, 1, 2, 4]);

    readonly totalQuestionsNeeded = 10;

    public displayQuestionAndAnswers(): [string, string, string, string, string, string, string] {
        const next = this.questions.shift();
        if (!next) {return ['', '', '', '', '', '', ''];}

        this.currentQuestion = next;
        const randomPosition = Math.random() * this.orderings.length;
        const orderingIndex = Math.floor(randomPosition);
        this.currentOrdering = this.orderings[orderingIndex]!;

        const questionAndAnswers: [string, string, string, string, string, string, string] = [
            next.message(),
            next.answer(this.currentOrdering[0]!),
            next.answer(this.currentOrdering[1]!),
            next.answer(this.currentOrdering[2]!),
            next.answer(this.currentOrdering[3]!),
            '',
            ''
        ];
        return questionAndAnswers;
    }

    public displayCategory(): string {
        const category = this.getCurrentCategory();
        return `The category is ${category}`;
    }

    /**
    The area the claims came from, which is what the statistics break down by.
    */
    public getCurrentCategory(): string {
        const tags = this.currentQuestion?.tags();
        return tags?.[0] ?? 'Evidence';
    }

    public answer(guess: number): { isCorrect: boolean; partialCredit: number } {
        const isCorrect = this.currentOrdering[guess] === 2;
        return { isCorrect, partialCredit: isCorrect ? 1 : 0 };
    }

    /**
    No tiers to climb: every claim is as hard as the ledger made it.
    */
    public onAnswerResult(): { resetCorrect: boolean; resetWrong: boolean } {
        return { resetCorrect: false, resetWrong: false };
    }

    public getAnswerCount(): number { return 4; }
    public getCurrentQuestion(): Question | undefined { return this.currentQuestion; }
    public getCurrentQuestionMmr(): number {
        const mmr = this.currentQuestion?.mmr();
        return mmr ?? 100;
    }
    public getCurrentQuestionTags(): string[] {
        const tags = this.currentQuestion?.tags();
        return tags ?? [];
    }
    public getCurrentAnswerOrdering(): number[] { return this.currentOrdering; }
    public getPersonalityType(): undefined { return; }
    public getPersonalityScores(): undefined { return; }

    /**
    Every question it holds. QUIZ-885: `topTierMmrFor` reads this.
    */
    public allQuestions(): Question[] { return [...this.questions]; }
}
