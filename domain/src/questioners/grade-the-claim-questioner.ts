import { Question } from '../question.js';
import { IQuestioner } from './questioner-interface.js';
import { EvidenceGrade, PracticeCitation } from '../generated/practice-citations.js';
import { areaLabel, gradedClaims, interleaveByArea } from './folklore-questioner.js';

/**
Grade the claim. QUIZ-081.

One claim, and the player says how well the evidence supports it. Reading a
grade is the skill the ledgers are for: an LLM states a contested finding in
the same voice as a replicated one, and so does a confident colleague.
*/

/**
The ladder the grades sit on, weakest evidence last. A neighbour on this
ladder is a near miss; two apart is a different belief about the evidence.
*/
export const GRADE_LADDER: EvidenceGrade[] = ['strong', 'moderate', 'contested', 'folklore'];

/**
`unsupported` and `retired` are never offered, per the rubric: the first has
no evidence to grade and the second was withdrawn, so both would ask the
player to guess a bookkeeping state rather than read evidence.
*/
const OFFERED: EvidenceGrade[] = GRADE_LADDER;

const GRADE_LABELS: Record<string, string> = {
    strong: 'Strong: replicated, and the finding holds',
    moderate: 'Moderate: measured once or narrowly',
    contested: 'Contested: the studies disagree',
    folklore: 'Folklore: widely repeated, never shown'
};

/**
Half credit for a neighbouring grade, none for anything further.
*/
export function creditFor(guessed: EvidenceGrade, actual: EvidenceGrade): number {
    const guessedRung = GRADE_LADDER.indexOf(guessed);
    const actualRung = GRADE_LADDER.indexOf(actual);
    const signedDistance = guessedRung - actualRung;
    const distance = Math.abs(signedDistance);
    if (distance === 0) {return 1;}
    return distance === 1 ? 0.5 : 0;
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
One question per claim the rubric allows to be graded.
*/
export function gradeQuestions(): Question[] {
    const claims = gradedClaims();
    const offered = claims.filter(claim => {
        const isOffered = OFFERED.includes(claim.grade);
        return isOffered;
    });
    const questions = offered.map(claim => gradeQuestion(claim));
    return questions;
}

function gradeQuestion(claim: PracticeCitation): Question {
    // The true grade sits in slot 2, which is what Game reads as correct, and
    // the other three fill the displayed slots around it.
    const others = OFFERED.filter(grade => grade !== claim.grade);
    const area = areaLabel(claim.area);
    const stem = `How well does the evidence support this ${area} claim?`;
    const tags = [area, 'evidence grading'];
    const boundary = claim.boundary || 'The ledger records no boundary for this one.';
    const explanation = `Graded ${claim.grade}. ${boundary}`;
    const question = new Question(
        stem,
        [
            GRADE_LABELS[others[0]!]!,
            GRADE_LABELS[others[1]!]!,
            GRADE_LABELS[claim.grade]!,
            '',
            GRADE_LABELS[others[2]!]!,
            ''
        ],
        100,
        tags,
        explanation,
        [claim],
        claim.claim
    );
    return question;
}

function interleavedGradeQuestions(): Question[] {
    const questions = gradeQuestions();
    const interleavedQuestions = interleaveByArea(questions);
    return interleavedQuestions;
}

export class GradeTheClaimQuestioner implements IQuestioner {
    // Interleaved by area for the reason QUIZ-080 gives: the stems differ
    // only by area, and a repeated stem reads as the same question twice.
    private questions: Question[] = interleavedGradeQuestions();
    private currentQuestion?: Question;
    private currentGrades: EvidenceGrade[] = [];
    private currentOrdering: number[] = [0, 1, 2, 4];

    readonly totalQuestionsNeeded = 10;

    public displayQuestionAndAnswers(): [string, string, string, string, string, string, string] {
        const next = this.questions.shift();
        if (!next) {return ['', '', '', '', '', '', ''];}

        this.currentQuestion = next;
        const displayed = shuffled([0, 1, 2, 4]);
        this.currentOrdering = displayed;
        this.currentGrades = displayed.map(slot => {
            const answer = next.answer(slot);
            const grade = gradeOf(answer);
            return grade;
        });

        const questionAndAnswers: [string, string, string, string, string, string, string] = [
            next.message(),
            next.answer(displayed[0]!),
            next.answer(displayed[1]!),
            next.answer(displayed[2]!),
            next.answer(displayed[3]!),
            '',
            ''
        ];
        return questionAndAnswers;
    }

    public displayCategory(): string {
        const category = this.getCurrentCategory();
        return `The category is ${category}`;
    }

    public getCurrentCategory(): string {
        const tags = this.currentQuestion?.tags();
        return tags?.[0] ?? 'Evidence';
    }

    /**
    A neighbouring grade earns half credit. Calling `moderate` a `strong`
    misreads how far a finding generalises; calling folklore `strong` is a
    different mistake, and the score says so.
    */
    public answer(guess: number): { isCorrect: boolean; partialCredit: number } {
        const actual = this.currentGrades[this.currentOrdering.indexOf(2)];
        const guessed = this.currentGrades[guess];
        if (!actual || !guessed) {return { isCorrect: false, partialCredit: 0 };}

        const credit = creditFor(guessed, actual);
        return { isCorrect: credit === 1, partialCredit: credit };
    }

    /**
    No tiers: a claim is as hard to grade as its evidence made it.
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

/**
The grade an offered option stands for, read back off its label.
*/
function gradeOf(label: string): EvidenceGrade {
    const found = OFFERED.find(grade => GRADE_LABELS[grade] === label);
    return found ?? 'folklore';
}
