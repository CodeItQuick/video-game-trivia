import {Question} from "./question";
import easyQuestions from "./dev_questions/junior_dev";
import mediumQuestions from "./dev_questions/mid_level_dev";
import hardQuestions from "./dev_questions/senior_dev";
import extremeQuestions from "./dev_questions/staff_dev";

// entity, has behaviour
export class Questioner {
    private easy: Question[] = [];
    private medium: Question[] = [];
    private hard: Question[] = [];
    private extreme: Question[] = [];
    private currentQuestionIdxOrdering = 0;
    private currentQuestion?: Question;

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

    public displayQuestionAndAnswers(
        difficulty: 'easy' | 'medium' | 'hard' | 'extreme',
        randIdxOrdering: number = 0
    ): [string, string, string, string, string, string, string] {
        this.currentQuestionIdxOrdering = randIdxOrdering;
        let arr: Question[];
        if (difficulty === 'easy') arr = this.easy;
        else if (difficulty === 'medium') arr = this.medium;
        else if (difficulty === 'hard') arr = this.hard;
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

    public displayCategory(difficulty: 'easy' | 'medium' | 'hard' | 'extreme'): string {
        switch (difficulty) {
            case 'easy': return "The category is Junior Developer";
            case 'medium': return "The category is Mid-Level Developer";
            case 'hard': return "The category is Senior Developer";
            case 'extreme': return "The category is Staff Developer";
            default: return "";
        }
    }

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
