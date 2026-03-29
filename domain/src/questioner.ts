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
